import { Transform, type Readable, type TransformCallback } from 'node:stream';

/**
 * Bounded LSP `Content-Length` framing on stdin.
 *
 * `vscode-jsonrpc`'s `ReadableStreamMessageReader` parses Content-Length with
 * `parseInt` and has no body-size or pending-buffer quota, so a malformed or
 * adversarial client can grow the server's memory without limit. This stream
 * validates each header strictly (`/^[0-9]+$/`) and caps body size before
 * forwarding complete frames to the connection.
 */

export const MAX_CONTENT_LENGTH_BYTES = 16 * 1024 * 1024;
export const MAX_HEADER_BYTES = 8 * 1024;

export function createBoundedStdin(
  input: Readable,
  maxBodyBytes: number = MAX_CONTENT_LENGTH_BYTES,
  onInvalidFrame: (message: string) => void = (message) =>
    console.error(`Strudel LSP framing rejected: ${message}`),
): Transform {
  let pending: Buffer<ArrayBufferLike> = Buffer.alloc(0);
  let expectedLength: number | undefined;
  let headerEnd = -1;
  let closed = false;

  const stream = new Transform({
    transform(chunk: Buffer, _encoding: BufferEncoding, callback: TransformCallback) {
      if (closed) {
        callback();
        return;
      }
      pending = pending.length === 0 ? chunk : Buffer.concat([pending, chunk]);

      for (;;) {
        if (expectedLength === undefined) {
          headerEnd = pending.indexOf('\r\n\r\n');
          if (headerEnd < 0) {
            if (pending.length > MAX_HEADER_BYTES) {
              closed = true;
              onInvalidFrame('Content-Length header exceeded the size limit');
              this.push(null);
              input.destroy();
            }
            break;
          }
          if (headerEnd > MAX_HEADER_BYTES) {
            closed = true;
            onInvalidFrame('Content-Length header exceeded the size limit');
            this.push(null);
            input.destroy();
            break;
          }
          const header = pending.subarray(0, headerEnd).toString('latin1');
          const matches = [...header.matchAll(/^Content-Length:[ \t]*([^\r\n]*)$/gim)];
          if (matches.length !== 1 || !/^[0-9]+$/.test(matches[0]?.[1] ?? '')) {
            closed = true;
            onInvalidFrame('Invalid or missing Content-Length header');
            this.push(null);
            input.destroy();
            break;
          }
          const length = Number(matches[0][1]);
          if (!Number.isSafeInteger(length) || length < 1 || length > maxBodyBytes) {
            closed = true;
            onInvalidFrame('Content-Length body exceeded the size limit');
            this.push(null);
            input.destroy();
            break;
          }
          expectedLength = length;
        }

        const frameEnd = headerEnd + 4 + expectedLength;
        if (pending.length < frameEnd) {
          if (pending.length > MAX_HEADER_BYTES + maxBodyBytes) {
            closed = true;
            onInvalidFrame('Pending stdin buffer exceeded the size limit');
            this.push(null);
            input.destroy();
          }
          break;
        }
        this.push(pending.subarray(0, frameEnd));
        pending = pending.subarray(frameEnd);
        expectedLength = undefined;
        headerEnd = -1;
        if (pending.length === 0) {
          break;
        }
      }
      callback();
    },
    flush(callback: TransformCallback) {
      if (!closed && pending.length > 0) {
        onInvalidFrame('Truncated stdin frame');
      }
      callback();
    },
  });

  input.pipe(stream);
  return stream;
}
