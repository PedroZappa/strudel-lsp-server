import assert from 'node:assert/strict';
import { test } from 'node:test';

import { RawStdioClient, type JsonRpcMessage } from '../helpers/rawStdioClient.js';

const SIGNATURE_URI = 'file:///test/signature.strudel';
const NESTED_TEXT = 'const p = sound( s("bd").fast(2) )';

interface ProtocolPosition {
  readonly line: number;
  readonly character: number;
}

interface ProtocolRange {
  readonly start: ProtocolPosition;
  readonly end: ProtocolPosition;
}

interface SignatureHelpPayload {
  readonly signatures: readonly { readonly label: string }[];
  readonly activeSignature?: number;
  readonly activeParameter?: number;
  readonly range?: ProtocolRange;
}

function rangeOf(text: string, fragment: string): ProtocolRange {
  const start = text.indexOf(fragment);
  assert.notEqual(start, -1, `missing fixture fragment: ${fragment}`);
  return {
    start: { line: 0, character: start },
    end: { line: 0, character: start + fragment.length },
  };
}

function resultOf(response: JsonRpcMessage): SignatureHelpPayload {
  assert.equal(response.error, undefined);
  assert.ok(
    typeof response.result === 'object' &&
      response.result !== null &&
      !Array.isArray(response.result),
  );
  return response.result as SignatureHelpPayload;
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

void test('signature help returns the innermost call range over stdio', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  const initializeResponse = await client.request('initialize', {
    processId: process.pid,
    rootUri: null,
    capabilities: {},
    workspaceFolders: null,
  });
  assert.equal(initializeResponse.error, undefined);
  const capabilities = (initializeResponse.result as { capabilities?: Record<string, unknown> })
    ?.capabilities;
  assert.deepEqual(capabilities?.signatureHelpProvider, { triggerCharacters: ['(', ','] });
  client.notify('initialized', {});

  client.notify('textDocument/didOpen', {
    textDocument: { uri: SIGNATURE_URI, languageId: 'strudel', version: 1, text: NESTED_TEXT },
  });

  const requestHelp = async (character: number): Promise<SignatureHelpPayload> =>
    resultOf(
      await client.request('textDocument/signatureHelp', {
        textDocument: { uri: SIGNATURE_URI },
        position: { line: 0, character },
      }),
    );

  const outer = await requestHelp(NESTED_TEXT.indexOf('sound(') + 'sound('.length);
  assert.match(outer.signatures[0]?.label ?? '', /^sound\(/);
  assert.deepEqual(outer.range, rangeOf(NESTED_TEXT, 'sound( s("bd").fast(2) )'));

  const innerSample = await requestHelp(NESTED_TEXT.indexOf('bd') + 1);
  assert.match(innerSample.signatures[0]?.label ?? '', /^s\(/);
  assert.deepEqual(innerSample.range, rangeOf(NESTED_TEXT, 's("bd")'));

  const innerMethod = await requestHelp(NESTED_TEXT.indexOf('fast(2)') + 'fast('.length);
  assert.match(innerMethod.signatures[0]?.label ?? '', /^fast\(/);
  assert.deepEqual(innerMethod.range, rangeOf(NESTED_TEXT, 's("bd").fast(2)'));
  assert.equal(innerMethod.activeSignature, 0);
  assert.equal(innerMethod.activeParameter, 0);

  assert.equal(await client.shutdownAndExit(), 0);
  assertCleanTransport(client);
});
