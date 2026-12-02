// src/orchestrator.js
import { Worker } from 'worker_threads';
import { EventEmitter } from 'events';
import { fileURLToPath } from 'url';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { validateEvent } from './core/validator.js';
import { createLogger } from './core/logger.js';

const logger = createLogger('Orchestrator');
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class Orchestrator extends EventEmitter {
  constructor(config = {}) {
    super();
    this.config = config;
    this.workers = new Map();
    this.isShuttingDown = false;
    this.currentEmotionalState = { valence: 0.0, arousal: 0.1 };
  }

  async start() {
    logger.info('Booting Sentience Engine...');
    const workerPaths = {
      heart: './workers/heart.worker.js',
      emotion: './workers/emotion.worker.js',
      llmProxy: './workers/llm-proxy.worker.js',
      memory: './workers/memory.worker.js',
      ap: './workers/ap.worker.js',
      policy: './workers/policy.worker.js',
    };
    const spawnPromises = Object.entries(workerPaths).map(([name, filePath]) =>
      this._spawnWorker(name, path.join(__dirname, filePath))
    );
    await Promise.all(spawnPromises);
    logger.info('All workers initialized. Engine is sentient.');
  }

  async shutdown() {
    if (this.isShuttingDown) return;
    this.isShuttingDown = true;
    logger.info('Shutdown sequence initiated...');
    const terminationPromises = Array.from(this.workers.values()).map(worker => worker.terminate());
    await Promise.all(terminationPromises);
    this.workers.clear();
    logger.info('All workers terminated. Engine is dormant.');
  }

  handleEvent(eventPayload) {
    const fullEvent = {
      id: uuidv4(),
      type: eventPayload.type || 'observe:message:incoming',
      source: 'HostApp',
      timestamp: Date.now(),
      payload: eventPayload,
      metadata: { traceId: uuidv4() },
    };
    this._onMessage('HostApp', fullEvent);
  }

  requestAction(intent) {
    logger.info({ intent }, 'Received action request.');
  }

  _spawnWorker(name, workerPath) {
    return new Promise((resolve, reject) => {
      const worker = new Worker(workerPath, { workerData: { name } });
      worker.on('message', (message) => this._onMessage(name, message));
      worker.on('error', (error) => this._onError(name, error));
      worker.on('exit', (code) => this._onExit(name, code));
      const readyTimeout = setTimeout(() => reject(new Error(`Worker ${name} failed to report ready in time.`)), 5000);
      worker.once('message', (message) => {
        if (message?.type === 'system:worker:ready') {
          clearTimeout(readyTimeout);
          logger.info(`Worker '${name}' reported ready.`);
          this.workers.set(name, worker);
          resolve();
        }
      });
    });
  }

  _onMessage(workerName, message) {
    const isValid = validateEvent(message);
    if (!isValid) {
      logger.error({ msg: `Invalid event received from '${workerName}'. Discarding.`, errors: validateEvent.errors, event: message });
      return;
    }

    switch (message.type) {
      case 'state:heartbeat:tick':
        this.workers.get('emotion')?.postMessage(message);
        this.workers.get('ap')?.postMessage(message);
        break;
      case 'state:emotion:update':
        this.currentEmotionalState = message.payload;
        this.workers.get('memory')?.postMessage(message);
        break;
      case 'observe:message:incoming': {
        const messageWithContext = { ...message, payload: { ...message.payload, context: { emotionalState: { ...this.currentEmotionalState } } } };
        this.workers.get('emotion')?.postMessage(message);
        this.workers.get('memory')?.postMessage(message);
        this.workers.get('llmProxy')?.postMessage(messageWithContext);
        this.workers.get('ap')?.postMessage(message);
        break;
      }
      case 'action:request':
        this.workers.get('policy')?.postMessage(message);
        break;
      case 'action:approved':
        this.workers.get('llmProxy')?.postMessage(message);
        break;
      case 'action:response':
        logger.info(`✅ Final Response for user '${message.payload.targetUser}': "${message.payload.text}"`);
        this.emit('response', message.payload);
        break;
      case 'memory:query:request':
        this.workers.get('memory')?.postMessage(message);
        break;
      case 'memory:query:response': {
        const originEvent = message.metadata?.originEvent;
        if (originEvent && originEvent.source === 'APWorker') {
          const contextResponse = {
            id: uuidv4(),
            type: 'context:query:response',
            source: 'Orchestrator',
            timestamp: Date.now(),
            payload: { memories: message.payload.results, emotionalState: { ...this.currentEmotionalState } },
            metadata: { originEventId: originEvent.id },
          };
          this.workers.get('APWorker')?.postMessage(contextResponse);
        } else {
          this.workers.get('llmProxy')?.postMessage(message);
        }
        break;
      }
      case 'context:query:request': {
        this.workers.get('memory')?.postMessage({
          id: uuidv4(),
          type: 'memory:query:request',
          source: 'Orchestrator',
          timestamp: Date.now(),
          payload: { queryText: message.payload.queryText },
          metadata: { originEvent: message },
        });
        break;
      }
      default:
        logger.warn(`No route defined for event type '${message.type}' from '${workerName}'.`);
    }
  }

  _onError(workerName, error) {
    logger.error({ err: error }, `💥 Critical error in worker '${workerName}'.`);
  }

  _onExit(workerName, exitCode) {
    if (this.isShuttingDown) return;
    logger.warn(`⚠️ Worker '${workerName}' exited unexpectedly with code ${exitCode}.`);
    this.workers.delete(workerName);
  }
}