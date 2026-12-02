// src/schemas/event.schema.js

/**
 * @fileoverview Defines the strict JSON Schema for the core 'event' object.
 * This schema acts as the foundational data contract for all inter-worker communication,
 * ensuring message integrity, consistency, and validity across the Sentience Engine.
 * It is consumed by the AJV validator utility.
 */

// We use the draft-07 JSON Schema standard, which is widely supported.
const eventSchema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  title: 'Sentience Engine Core Event',
  description: 'Defines the structure of a standardized event packet used for IPC.',
  type: 'object',
  properties: {
    id: {
      description: 'A unique identifier for the event, compliant with UUIDv4 format.',
      type: 'string',
      format: 'uuid',
    },
    type: {
      description: 'The specific type of the event, determining its purpose and handler.',
      type: 'string',
      enum: [
        // Observation & Perception
        'observe:message:incoming',
        'observe:user:typing:start',
        'observe:user:typing:stop',
        // Internal State & Vitals
        'state:heartbeat:tick',
        'state:emotion:update',
        'state:dopamine:spike',
        // Memory Operations
        'memory:query:request',
        'memory:query:response',
        'memory:store:request',
        // Action & Policy
        'action:request',
        'action:response',
        'policy:check:request',
        'policy:check:response',
        // System & Telemetry
        'system:worker:ready',
        'system:log:info',
        'system:log:error',
      ],
    },
    source: {
      description: 'The name of the worker or module that originated the event.',
      type: 'string',
      enum: [
        'HostApp',
        'Orchestrator',
        'HeartWorker',
        'EmotionWorker',
        'MemoryWorker',
        'APWorker',
        'LLMProxyWorker',
        'PolicyWorker',
        'MetaCognitionWorker',
        'TelemetryWorker',
      ],
    },
    timestamp: {
      description: 'The exact moment the event was created, as a UTC Unix timestamp (milliseconds).',
      type: 'integer',
      minimum: 1609459200000, // Roughly Jan 1, 2021, to prevent bogus old timestamps
    },
    payload: {
      description: 'A flexible object containing the data specific to the event type.',
      type: 'object',
      properties: {},
      additionalProperties: true, // Allows any structure within the payload
    },
    metadata: {
        description: 'Optional metadata for tracing, debugging, or routing.',
        type: 'object',
        properties: {
            traceId: {
                type: 'string',
                format: 'uuid'
            },
            originEventId: {
                type: 'string',
                format: 'uuid'
            }
        },
        additionalProperties: false
    }
  },
  required: ['id', 'type', 'source', 'timestamp', 'payload'],
  additionalProperties: false, // Disallow any properties not explicitly defined in this schema
};

export default eventSchema;