import assert from 'node:assert/strict';

import { Readable } from 'node:stream';
import { test } from 'node:test';

import { createBoundedStdin, MAX_CONTENT_LENGTH_BYTES } from '../../src/lsp/boundedStdio.js';

function frame(body: string, declaredLength: number | string = Buffer.byteLength(body)): string {
  return `Content-Length: ${String(declaredLength)}\r\n\r\n${body}`;
}

async function collect(
  chunks: readonly string[],
  maxBodyBytes?: number,
): Promise<{ output: string; errors: string[] }> {
  const errors: string[] = [];
  const input = Readable.from(chunks.map((chunk) => Buffer.from(chunk, 'utf8')));
  const bounded = createBoundedStdin(input, maxBodyBytes, (message) => errors.push(message));
  const parts: Uint8Array[] = [];
  for await (const chunk of bounded) {
    const value: unknown = chunk;
    parts.push(Buffer.isBuffer(value) ? value : Buffer.from(String(value)));
  }
  return { output: Buffer.concat(parts).toString('utf8'), errors };
}

void test('bounded stdin forwards valid frames across split chunks', async () => {
  const first = frame('{"jsonrpc":"2.0","id":1,"method":"shutdown"}');
  const second = frame('{"jsonrpc":"2.0","method":"exit"}');
  const combined = first + second;
  const splitAt = first.indexOf('\r\n\r\n') + 2;

  const result = await collect([combined.slice(0, splitAt), combined.slice(splitAt)]);
  assert.deepEqual(result.errors, []);
  assert.equal(result.output, first + second);
});

void test('bounded stdin rejects oversized, negative and malformed Content-Length headers', async () => {
  const oversized = await collect([frame('{}', MAX_CONTENT_LENGTH_BYTES + 1)]);
  assert.equal(oversized.output, '');
  assert.deepEqual(oversized.errors, ['Content-Length body exceeded the size limit']);

  const negative = await collect([frame('{}', -1)]);
  assert.equal(negative.output, '');
  assert.deepEqual(negative.errors, ['Invalid or missing Content-Length header']);

  const trailingGarbage = await collect([frame('{}', '999junk')]);
  assert.equal(trailingGarbage.output, '');
  assert.deepEqual(trailingGarbage.errors, ['Invalid or missing Content-Length header']);

  const smallLimit = await collect([frame('{"ok":true}')], 4);
  assert.equal(smallLimit.output, '');
  assert.deepEqual(smallLimit.errors, ['Content-Length body exceeded the size limit']);
});
