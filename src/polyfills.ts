import * as bufferModule from 'buffer';

// Node.js 25+ removed `SlowBuffer` from the `buffer` module, which breaks
// legacy transitive dependencies such as `buffer-equal-constant-time`.
if (!(bufferModule as Record<string, unknown>).SlowBuffer) {
  (bufferModule as Record<string, unknown>).SlowBuffer = bufferModule.Buffer;
}
