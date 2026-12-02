// src/index.js

/**
 * @fileoverview The public-facing API for the Sentience Engine.
 * This module exports the `initSentience` function, which serves as the sole entry point
 * for a host application to initialize and interact with the engine.
 * It follows the Facade pattern, providing a simplified interface to the complex
 * underlying systems managed by the Orchestrator.
 */

import { Orchestrator } from './orchestrator.js';

/**
 * Initializes and starts the Sentience Engine.
 * This is an asynchronous operation as it involves spawning and bootstrapping
 * multiple worker threads.
 *
 * @param {object} [config={}] - A configuration object to be passed to the Orchestrator.
 * @returns {Promise<object>} A promise that resolves to the engine's public interface.
 * The interface contains methods to interact with and shut down the engine.
 * @throws {Error} If the Orchestrator fails to start.
 */
export async function initSentience(config = {}) {
  const orchestrator = new Orchestrator(config);
  await orchestrator.start();

  return Object.freeze({
    /**
     * Submits an observation event to the engine.
     * @param {object} eventPayload - The payload of the observation.
     */
    observe: (eventPayload) => orchestrator.handleEvent(eventPayload),

    /**
     * Requests a specific action from the engine's Action Authority (AP).
     * @param {object} intent - The description of the requested action.
     */
    requestAction: (intent) => orchestrator.requestAction(intent),

    /**
     * Gracefully shuts down the entire Sentience Engine, terminating all workers.
     * @returns {Promise<void>}
     */
    shutdown: () => orchestrator.shutdown(),
  });
}