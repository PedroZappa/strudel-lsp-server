import assert from 'node:assert/strict';

import { test } from 'node:test';

import { RawStdioClient } from './helpers/rawStdioClient.js';

interface LspPosition {
  readonly line: number;
  readonly character: number;
}

interface LspTextEdit {
  readonly range: { readonly start: LspPosition; readonly end: LspPosition };
  readonly newText: string;
}

function editsOf(result: unknown): LspTextEdit[] {
  assert.ok(Array.isArray(result));
  return result as LspTextEdit[];
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

function openDocument(client: RawStdioClient, uri: string, text: string, version = 1): void {
  client.notify('textDocument/didOpen', {
    textDocument: { uri, languageId: 'strudel', version, text },
  });
}

function formattingParams(
  uri: string,
  options: { tabSize: number; insertSpaces: boolean },
): object {
  return { textDocument: { uri }, options };
}

const SPACES = { tabSize: 2, insertSpaces: true };

void test('stdio formatting returns the external formatter edit for whole and range requests', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatter.strudel';
  openDocument(client, uri, 'function f() {\n    return s("bd")\n  }');

  const expected: LspTextEdit[] = [
    {
      range: { start: { line: 0, character: 0 }, end: { line: 2, character: 3 } },
      newText: 'function f() {\n  return s("bd")\n}',
    },
  ];
  const whole = editsOf(
    (await client.request('textDocument/formatting', formattingParams(uri, SPACES))).result,
  );
  assert.deepEqual(whole, expected);

  const range = editsOf(
    (
      await client.request('textDocument/rangeFormatting', {
        ...formattingParams(uri, SPACES),
        range: { start: { line: 1, character: 0 }, end: { line: 2, character: 0 } },
      })
    ).result,
  );
  assert.deepEqual(range, expected);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('stdio formatting maps client tab preferences to formatter options', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatterOptions.strudel';
  const text = 'function f() {\n    return 1\n  }';
  openDocument(client, uri, text);

  const fourSpaces = editsOf(
    (
      await client.request(
        'textDocument/formatting',
        formattingParams(uri, { tabSize: 4, insertSpaces: true }),
      )
    ).result,
  );
  assert.equal(fourSpaces[0]?.newText.includes('    return'), true);

  const tabs = editsOf(
    (
      await client.request(
        'textDocument/formatting',
        formattingParams(uri, { tabSize: 4, insertSpaces: false }),
      )
    ).result,
  );
  assert.equal(tabs[0]?.newText.includes('\treturn'), true);

  const invalidTabSize = editsOf(
    (
      await client.request(
        'textDocument/formatting',
        formattingParams(uri, { tabSize: 0, insertSpaces: true }),
      )
    ).result,
  );
  assert.equal(invalidTabSize[0]?.newText.includes('  return'), true);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('stdio formatting preserves UTF-16 content and CRLF line endings', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatterUnicode.strudel';
  openDocument(client, uri, '$: note("c😀3")\r\n    note("e3")');

  const edits = editsOf(
    (await client.request('textDocument/formatting', formattingParams(uri, SPACES))).result,
  );
  assert.equal(edits.length, 1);
  assert.equal(edits[0]?.newText, '$: note("c😀3")\r\nnote("e3")');
  assert.deepEqual(edits[0]?.range.end, { line: 1, character: 14 });

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('empty and malformed documents receive no edits without disabling the server', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const emptyUri = 'file:///test/formatterEmpty.strudel';
  openDocument(client, emptyUri, '');
  assert.deepEqual(
    (await client.request('textDocument/formatting', formattingParams(emptyUri, SPACES))).result,
    [],
  );

  const malformedUri = 'file:///test/formatterMalformed.strudel';
  openDocument(client, malformedUri, 'note("c3").gain(');
  assert.deepEqual(
    (await client.request('textDocument/formatting', formattingParams(malformedUri, SPACES)))
      .result,
    [],
  );

  const hover = await client.request('textDocument/hover', {
    textDocument: { uri: malformedUri },
    position: { line: 0, character: 0 },
  });
  assert.equal(hover.error, undefined);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('formatting observes the latest document version after incremental edits', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatterSync.strudel';
  openDocument(client, uri, 'function f() {\n  return 1\n}');
  client.notify('textDocument/didChange', {
    textDocument: { uri, version: 2 },
    contentChanges: [{ text: 'function g() {\n    return 2\n  }' }],
  });

  const edits = editsOf(
    (await client.request('textDocument/formatting', formattingParams(uri, SPACES))).result,
  );
  assert.deepEqual(edits, [
    {
      range: { start: { line: 0, character: 0 }, end: { line: 2, character: 3 } },
      newText: 'function g() {\n  return 2\n}',
    },
  ]);

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('cancelled and concurrent formatting requests keep the transport consistent', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });
  await client.initialize();

  const uri = 'file:///test/formatterCancel.strudel';
  openDocument(client, uri, 'function f() {\n    return 1\n  }');

  const cancelled = await client.requestAndCancel(
    'textDocument/formatting',
    formattingParams(uri, SPACES),
    901,
  );
  assert.ok(cancelled.error !== undefined || Array.isArray(cancelled.result));

  const concurrent = await Promise.all(
    [0, 1, 2].map((index) =>
      client.request('textDocument/formatting', formattingParams(uri, SPACES), 910 + index),
    ),
  );
  for (const response of concurrent) {
    assert.equal(response.error, undefined);
    assert.deepEqual(editsOf(response.result), [
      {
        range: { start: { line: 0, character: 0 }, end: { line: 2, character: 3 } },
        newText: 'function f() {\n  return 1\n}',
      },
    ]);
  }

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});
