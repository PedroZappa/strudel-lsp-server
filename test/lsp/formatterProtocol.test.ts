import assert from 'node:assert/strict';
import type { PartialFormatConfig } from 'strudel-formatter';

import { test } from 'node:test';

import {
  createFormatter,
  expectedNarrowEdit,
  offsetToPosition,
  positionToOffset,
  rangeToSourceRange,
} from '../helpers/formatterModule.js';
import { RawStdioClient } from '../helpers/rawStdioClient.js';

interface LspPosition {
  readonly line: number;
  readonly character: number;
}

interface LspRange {
  readonly start: LspPosition;
  readonly end: LspPosition;
}

interface LspEdit {
  readonly range: LspRange;
  readonly newText: string;
}

interface FormattingOptions {
  readonly tabSize: number;
  readonly insertSpaces: boolean;
}

const SPACE_OPTIONS: FormattingOptions = { tabSize: 2, insertSpaces: true };
const SPACE_CONFIG: PartialFormatConfig = { tabWidth: 2, useTabs: false };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asEdits(value: unknown): LspEdit[] {
  assert.ok(Array.isArray(value), 'formatting response must be an array of edits');
  for (const edit of value) {
    assert.ok(isRecord(edit));
    assert.ok(isRecord(edit.range));
    assert.ok(isRecord(edit.range.start));
    assert.ok(isRecord(edit.range.end));
    assert.equal(typeof edit.newText, 'string');
  }
  return value as LspEdit[];
}

function applyEdits(text: string, edits: readonly LspEdit[]): string {
  let result = text;
  const ordered = [...edits].sort(
    (left, right) =>
      positionToOffset(text, right.range.start) - positionToOffset(text, left.range.start),
  );
  for (const edit of ordered) {
    const start = positionToOffset(text, edit.range.start);
    const end = positionToOffset(text, edit.range.end);
    result = result.slice(0, start) + edit.newText + result.slice(end);
  }
  return result;
}

async function openDocument(
  client: RawStdioClient,
  uri: string,
  text: string,
  version = 1,
): Promise<void> {
  const diagnostics = client.waitForNotification(
    'textDocument/publishDiagnostics',
    (params) => isRecord(params) && params.uri === uri,
  );
  client.notify('textDocument/didOpen', {
    textDocument: { uri, languageId: 'strudel', version, text },
  });
  await diagnostics;
}

async function changeDocument(
  client: RawStdioClient,
  uri: string,
  text: string,
  version: number,
): Promise<void> {
  const diagnostics = client.waitForNotification(
    'textDocument/publishDiagnostics',
    (params) => isRecord(params) && params.uri === uri,
  );
  client.notify('textDocument/didChange', {
    textDocument: { uri, version },
    contentChanges: [{ text }],
  });
  await diagnostics;
}

async function format(
  client: RawStdioClient,
  uri: string,
  options: FormattingOptions = SPACE_OPTIONS,
  id?: number,
): Promise<LspEdit[]> {
  const response = await client.request(
    'textDocument/formatting',
    { textDocument: { uri }, options },
    id,
  );
  assert.equal(response.error, undefined);
  return asEdits(response.result);
}

async function formatRange(
  client: RawStdioClient,
  uri: string,
  range: LspRange,
  options: FormattingOptions = SPACE_OPTIONS,
  id?: number,
): Promise<LspEdit[]> {
  const response = await client.request(
    'textDocument/rangeFormatting',
    { textDocument: { uri }, range, options },
    id,
  );
  assert.equal(response.error, undefined);
  return asEdits(response.result);
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

void test('formatting capabilities are advertised by the installed formatter', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  const response = await client.request('initialize', {
    processId: process.pid,
    rootUri: null,
    capabilities: {},
    workspaceFolders: null,
  });
  assert.equal(response.error, undefined);
  const capabilities = (response.result as { capabilities: Record<string, unknown> }).capabilities;
  assert.equal(capabilities.documentFormattingProvider, true);
  assert.equal(capabilities.documentRangeFormattingProvider, true);
  client.notify('initialized', {});

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('whole-document formatting matches createFormatter exactly', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-full.strudel';
  const text = 'function f() {\n    return s("bd")\n  }';
  await openDocument(client, uri, text);

  const expected = createFormatter(SPACE_CONFIG).format(text, SPACE_CONFIG);
  const edits = await format(client, uri);
  assert.deepEqual(edits, [expectedNarrowEdit(text, expected)]);
  assert.equal(applyEdits(text, edits), expected.formatted);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('client tab preferences reach the formatter without custom settings', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-options.strudel';
  const text = 'function f() {\n    return s("bd")\n  }';
  await openDocument(client, uri, text);

  const tabs: PartialFormatConfig = { tabWidth: 4, useTabs: true };
  const tabEdits = await format(client, uri, { tabSize: 4, insertSpaces: false });
  assert.deepEqual(tabEdits, [expectedNarrowEdit(text, createFormatter(tabs).format(text, tabs))]);
  assert.match(tabEdits[0]?.newText ?? '', /\treturn/);

  const fallbackEdits = await format(client, uri, { tabSize: 0, insertSpaces: true });
  assert.deepEqual(fallbackEdits, [
    expectedNarrowEdit(text, createFormatter(SPACE_CONFIG).format(text, SPACE_CONFIG)),
  ]);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('range formatting leaves source outside the requested range unchanged', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-range.strudel';
  const text = 'const a=1;\nfunction f() {\n    return s("😀")\n}\nconst b=2;';
  await openDocument(client, uri, text);
  const range: LspRange = {
    start: { line: 1, character: 0 },
    end: { line: 3, character: 1 },
  };

  const expected = createFormatter(SPACE_CONFIG).formatRange(
    text,
    rangeToSourceRange(text, range),
    SPACE_CONFIG,
  );
  const edits = await formatRange(client, uri, range);
  assert.deepEqual(edits, [expectedNarrowEdit(text, expected)]);

  const formatted = applyEdits(text, edits);
  assert.equal(formatted, expected.formatted);
  const originalLines = text.split('\n');
  const formattedLines = formatted.split('\n');
  assert.equal(formattedLines[0], originalLines[0]);
  assert.equal(formattedLines.at(-1), originalLines.at(-1));

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('Unicode and CRLF positions use the formatter UTF-16 adapter', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-unicode.strudel';
  const text = 'const a=1;\r\nfunction f() {\r\n    return s("😀")\r\n}\r\nconst b=2;\r\n';
  await openDocument(client, uri, text);

  const expected = createFormatter(SPACE_CONFIG).format(text, SPACE_CONFIG);
  const edits = await format(client, uri);
  assert.deepEqual(edits, [expectedNarrowEdit(text, expected)]);
  assert.notDeepEqual(edits[0]?.range.end, offsetToPosition(text, text.length));
  assert.equal(applyEdits(text, edits), expected.formatted);

  const line = text.split('\n')[2] ?? '';
  const range: LspRange = {
    start: { line: 2, character: 0 },
    end: { line: 2, character: line.length },
  };
  assert.ok(line.includes('😀'));
  const rangeExpected = createFormatter(SPACE_CONFIG).formatRange(
    text,
    rangeToSourceRange(text, range),
    SPACE_CONFIG,
  );
  const rangeEdits = await formatRange(client, uri, range);
  assert.deepEqual(rangeEdits, [expectedNarrowEdit(text, rangeExpected)]);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('empty and invalid documents return no edits and keep server diagnostics', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const emptyUri = 'file:///test/formatter-empty.strudel';
  await openDocument(client, emptyUri, '');
  assert.deepEqual(await format(client, emptyUri), []);
  assert.deepEqual(
    await formatRange(client, emptyUri, {
      start: { line: 0, character: 0 },
      end: { line: 0, character: 0 },
    }),
    [],
  );

  const invalidUri = 'file:///test/formatter-invalid.strudel';
  const invalidText = 'const pat = s("bd").fast(';
  const diagnostics = client.waitForNotification(
    'textDocument/publishDiagnostics',
    (params) => isRecord(params) && params.uri === invalidUri,
  );
  client.notify('textDocument/didOpen', {
    textDocument: { uri: invalidUri, languageId: 'strudel', version: 1, text: invalidText },
  });
  const published = await diagnostics;
  assert.ok(isRecord(published));
  const items = published.diagnostics as { code?: string }[];
  assert.equal(
    items.some((item) => item.code?.startsWith('SYNTAX_ERROR') === true),
    false,
  );

  assert.deepEqual(await format(client, invalidUri), []);
  assert.deepEqual(
    await formatRange(client, invalidUri, {
      start: { line: 0, character: 0 },
      end: { line: 0, character: invalidText.length },
    }),
    [],
  );

  const followUp = await client.request('textDocument/documentSymbol', {
    textDocument: { uri: invalidUri },
  });
  assert.equal(Array.isArray(followUp.result), true);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('stale document versions never produce stale formatting', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-stale.strudel';
  const original = 'const first=1;\nfirst';
  const current = 'const second=2;\nsecond';
  await openDocument(client, uri, original);
  await changeDocument(client, uri, current, 3);
  client.notify('textDocument/didChange', {
    textDocument: { uri, version: 2 },
    contentChanges: [{ text: 'const stale=3;\nstale' }],
  });

  const expected = createFormatter(SPACE_CONFIG).format(current, SPACE_CONFIG);
  assert.deepEqual(await format(client, uri), [expectedNarrowEdit(current, expected)]);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('cancelled formatting requests return no edits', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-cancel.strudel';
  const text = Array.from({ length: 2_000 }, (_, index) => `const p${index}=s("bd");`).join('\n');
  client.notify('textDocument/didOpen', {
    textDocument: { uri, languageId: 'strudel', version: 1, text },
  });

  const cancelled = await client.requestAndCancel(
    'textDocument/formatting',
    { textDocument: { uri }, options: SPACE_OPTIONS },
    501,
  );
  assert.deepEqual(cancelled.result, []);

  const followUp = await client.request(
    'textDocument/formatting',
    { textDocument: { uri }, options: SPACE_OPTIONS },
    502,
  );
  assert.equal(Array.isArray(followUp.result), true);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('concurrent formatting requests stay independent', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-concurrent.strudel';
  const text = 'function f() {\n    return s("bd")\n  }';
  await openDocument(client, uri, text);

  const requests = Array.from({ length: 6 }, (_, index) => {
    const options: FormattingOptions =
      index % 2 === 0 ? SPACE_OPTIONS : { tabSize: 4, insertSpaces: false };
    const config: PartialFormatConfig =
      index % 2 === 0 ? SPACE_CONFIG : { tabWidth: 4, useTabs: true };
    return format(client, uri, options, 600 + index).then((edits) => ({
      edits,
      expected: expectedNarrowEdit(text, createFormatter(config).format(text, config)),
    }));
  });

  for (const response of await Promise.all(requests)) {
    assert.deepEqual(response.edits, [response.expected]);
  }

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('document synchronization feeds the formatter the latest text', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter-sync.strudel';
  const original = 'const a=1;\nfunction f() {\n    return 1\n}';
  await openDocument(client, uri, original);
  const firstExpected = createFormatter(SPACE_CONFIG).format(original, SPACE_CONFIG);
  assert.deepEqual(await format(client, uri), [expectedNarrowEdit(original, firstExpected)]);

  const updated = 'const b = 2;\nfunction g() {\n      return s("sd")\n  }';
  await changeDocument(client, uri, updated, 2);
  const secondExpected = createFormatter(SPACE_CONFIG).format(updated, SPACE_CONFIG);
  assert.deepEqual(await format(client, uri), [expectedNarrowEdit(updated, secondExpected)]);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});
