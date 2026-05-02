import { Buffer } from 'buffer';

// Must run before any import that pulls crypto/stream polyfills (e.g. sdk-dapp).
// ES modules evaluate all imports before main.tsx body; put this file first in main.tsx.
globalThis.Buffer = Buffer;

type BrowserProcess = NodeJS.Process & { browser?: boolean };
const g = globalThis as typeof globalThis & { process?: BrowserProcess };
const proc = (g.process ??= {} as BrowserProcess);
if (!proc.env || typeof proc.env !== 'object') proc.env = {};
Object.assign(proc, {
  browser: true,
  version: typeof proc.version === 'string' ? proc.version : 'v20.0.0',
});
