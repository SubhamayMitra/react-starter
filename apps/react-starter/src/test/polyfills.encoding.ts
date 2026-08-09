import { TextEncoder, TextDecoder } from "node:util";

// Must run before anything (e.g. undici) that reads these globals at
// import time, hence a separate setupFiles entry ordered before polyfills.ts.
Object.assign(global, { TextEncoder, TextDecoder });
