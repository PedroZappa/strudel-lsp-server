import assert from 'node:assert/strict';
import { test } from 'node:test';

import { RawStdioClient, type JsonRpcMessage } from '../helpers/rawStdioClient.js';

const TOKEN_URI = 'file:///test/semantic.strudel';
const TOKEN_TEXT = 'const pat = s("bd sd").fast(2)\npat\n';
const EDITED_TEXT = 'const pat = s("bd sd")\npat.fast(2)\n';

interface SemanticTokenProviderCapabilities {
  legend?: {
    tokenTypes?: readonly string[];
    tokenModifiers?: readonly string[];
  };
  range?: unknown;
  full?: unknown;
}

interface ServerCapabilities {
  semanticTokensProvider?: SemanticTokenProviderCapabilities;
}

interface SemanticTokenEdit {
  start?: number;
  deleteCount?: number;
  data?: number[];
}

interface SemanticTokenResult {
  data?: number[];
  edits?: SemanticTokenEdit[];
  resultId?: string;
}

function capabilitiesOf(response: JsonRpcMessage): ServerCapabilities {
  assert.equal(response.error, undefined);
  assert.ok(
    typeof response.result === 'object' &&
      response.result !== null &&
      !Array.isArray(response.result),
  );
  const capabilities = (response.result as { capabilities?: unknown }).capabilities;
  assert.ok(
    typeof capabilities === 'object' && capabilities !== null && !Array.isArray(capabilities),
  );
  return capabilities;
}

function semanticResultOf(response: JsonRpcMessage): SemanticTokenResult {
  assert.equal(response.error, undefined);
  assert.ok(
    typeof response.result === 'object' &&
      response.result !== null &&
      !Array.isArray(response.result),
  );
  return response.result;
}

function decodeSemanticTokens(data: readonly number[]): {
  line: number;
  character: number;
  length: number;
  type: number;
  modifiers: number;
}[] {
  const tokens: {
    line: number;
    character: number;
    length: number;
    type: number;
    modifiers: number;
  }[] = [];
  let line = 0;
  let character = 0;
  for (let index = 0; index < data.length; index += 5) {
    const deltaLine = data[index] ?? 0;
    const deltaStart = data[index + 1] ?? 0;
    if (deltaLine > 0) {
      line += deltaLine;
      character = deltaStart;
    } else {
      character += deltaStart;
    }
    tokens.push({
      line,
      character,
      length: data[index + 2] ?? 0,
      type: data[index + 3] ?? 0,
      modifiers: data[index + 4] ?? 0,
    });
  }
  return tokens;
}

function applyEdits(previous: readonly number[], edits: readonly SemanticTokenEdit[]): number[] {
  const result = [...previous];
  for (const edit of [...edits].sort((left, right) => (right.start ?? 0) - (left.start ?? 0))) {
    result.splice(edit.start ?? 0, edit.deleteCount ?? 0, ...(edit.data ?? []));
  }
  return result;
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

async function initializeWithSemanticTokens(client: RawStdioClient): Promise<void> {
  await client.initialize({
    capabilities: {
      textDocument: {
        semanticTokens: {
          requests: { range: true, full: { delta: true } },
          tokenTypes: ['function', 'method', 'variable', 'parameter', 'number', 'operator'],
          tokenModifiers: ['declaration', 'defaultLibrary'],
          formats: ['relative'],
        },
      },
    },
  });
}

void test('semantic-token range and delta requests are negotiated and produce valid results', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  const initializeResponse = await client.request('initialize', {
    processId: process.pid,
    rootUri: null,
    capabilities: {
      textDocument: {
        semanticTokens: {
          requests: { range: true, full: { delta: true } },
          tokenTypes: ['function', 'method', 'variable', 'parameter', 'number', 'operator'],
          tokenModifiers: ['declaration', 'defaultLibrary'],
          formats: ['relative'],
        },
      },
    },
    workspaceFolders: null,
  });
  const provider = capabilitiesOf(initializeResponse).semanticTokensProvider;
  assert.equal(provider?.range, true);
  assert.deepEqual(provider?.full, { delta: true });
  assert.deepEqual(provider?.legend?.tokenTypes, [
    'function',
    'method',
    'variable',
    'parameter',
    'number',
    'operator',
  ]);
  client.notify('initialized', {});

  client.notify('textDocument/didOpen', {
    textDocument: { uri: TOKEN_URI, languageId: 'strudel', version: 1, text: TOKEN_TEXT },
  });

  const full = semanticResultOf(
    await client.request('textDocument/semanticTokens/full', { textDocument: { uri: TOKEN_URI } }),
  );
  assert.equal(typeof full.resultId, 'string');
  assert.deepEqual(
    decodeSemanticTokens(full.data ?? []).map((token) => [
      token.line,
      token.character,
      token.length,
      token.type,
      token.modifiers,
    ]),
    [
      [0, 6, 3, 2, 1],
      [0, 12, 1, 0, 2],
      [0, 23, 4, 1, 2],
      [1, 0, 3, 2, 0],
    ],
  );

  const range = semanticResultOf(
    await client.request('textDocument/semanticTokens/range', {
      textDocument: { uri: TOKEN_URI },
      range: { start: { line: 1, character: 0 }, end: { line: 2, character: 0 } },
    }),
  );
  assert.equal(range.resultId, undefined);
  assert.deepEqual(
    decodeSemanticTokens(range.data ?? []).map((token) => [token.line, token.character]),
    [[1, 0]],
  );

  client.notify('textDocument/didChange', {
    textDocument: { uri: TOKEN_URI, version: 2 },
    contentChanges: [{ text: '' }],
  });
  client.notify('textDocument/didChange', {
    textDocument: { uri: TOKEN_URI, version: 3 },
    contentChanges: [{ text: EDITED_TEXT }],
  });
  const delta = semanticResultOf(
    await client.request('textDocument/semanticTokens/full/delta', {
      textDocument: { uri: TOKEN_URI },
      previousResultId: full.resultId,
    }),
  );
  assert.equal(typeof delta.resultId, 'string');
  assert.notEqual(delta.resultId, full.resultId);
  assert.ok((delta.edits?.length ?? 0) > 0);
  assert.equal(delta.data, undefined);

  const fresh = semanticResultOf(
    await client.request('textDocument/semanticTokens/full', { textDocument: { uri: TOKEN_URI } }),
  );
  assert.deepEqual(applyEdits(full.data ?? [], delta.edits ?? []), fresh.data);

  const unknown = semanticResultOf(
    await client.request('textDocument/semanticTokens/full/delta', {
      textDocument: { uri: TOKEN_URI },
      previousResultId: 'not-a-result-id',
    }),
  );
  assert.equal(typeof unknown.resultId, 'string');
  assert.ok((unknown.data?.length ?? 0) > 0);
  assert.equal(unknown.edits, undefined);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('full-document semantic tokens remain the fallback without new client capabilities', async (t) => {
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
  const provider = capabilitiesOf(initializeResponse).semanticTokensProvider;
  assert.equal(provider?.range, false);
  assert.equal(provider?.full, true);
  client.notify('initialized', {});

  client.notify('textDocument/didOpen', {
    textDocument: { uri: TOKEN_URI, languageId: 'strudel', version: 1, text: TOKEN_TEXT },
  });

  const full = semanticResultOf(
    await client.request('textDocument/semanticTokens/full', { textDocument: { uri: TOKEN_URI } }),
  );
  assert.equal(full.resultId, undefined);
  assert.equal((full.data?.length ?? 0) > 0, true);

  const range = semanticResultOf(
    await client.request('textDocument/semanticTokens/range', {
      textDocument: { uri: TOKEN_URI },
      range: { start: { line: 0, character: 0 }, end: { line: 5, character: 0 } },
    }),
  );
  assert.equal(range.resultId, undefined);
  assert.deepEqual(range.data, full.data);

  const delta = semanticResultOf(
    await client.request('textDocument/semanticTokens/full/delta', {
      textDocument: { uri: TOKEN_URI },
      previousResultId: 'not-a-result-id',
    }),
  );
  assert.equal(typeof delta.resultId, 'string');
  assert.ok((delta.data?.length ?? 0) > 0);
  assert.equal(delta.edits, undefined);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('semantic-token requests for unknown documents return an empty full result', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  await initializeWithSemanticTokens(client);
  const full = semanticResultOf(
    await client.request('textDocument/semanticTokens/full', {
      textDocument: { uri: 'file:///test/unknown.strudel' },
    }),
  );
  assert.deepEqual(full, { data: [] });

  const range = semanticResultOf(
    await client.request('textDocument/semanticTokens/range', {
      textDocument: { uri: 'file:///test/unknown.strudel' },
      range: { start: { line: 0, character: 0 }, end: { line: 1, character: 0 } },
    }),
  );
  assert.deepEqual(range, { data: [] });

  const delta = semanticResultOf(
    await client.request('textDocument/semanticTokens/full/delta', {
      textDocument: { uri: 'file:///test/unknown.strudel' },
      previousResultId: 'not-a-result-id',
    }),
  );
  assert.deepEqual(delta, { data: [] });

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});
