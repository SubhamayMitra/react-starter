import {
  ReadableStream,
  WritableStream,
  TransformStream,
} from "node:stream/web";
import { Blob, File } from "node:buffer";
import {
  MessageChannel,
  MessagePort,
  BroadcastChannel,
} from "node:worker_threads";
import { performance } from "node:perf_hooks";

// Must run before polyfills.fetch.ts (undici reads these globals at
// import time), hence a separate, ordered setupFiles entry.
Object.assign(global, {
  ReadableStream,
  WritableStream,
  TransformStream,
  Blob,
  File,
  MessageChannel,
  MessagePort,
  BroadcastChannel,
  performance,
});
