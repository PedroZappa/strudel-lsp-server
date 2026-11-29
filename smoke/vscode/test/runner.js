'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const vscode = require('vscode');
const { LanguageClient, TransportKind } = require('vscode-languageclient/node');

const ROOT = process.env.STRUDEL_SMOKE_ROOT || path.resolve(__dirname, '..', '..', '..');
const SERVER_MODULE =
  process.env.STRUDEL_SERVER_MODULE || path.join(ROOT, 'dist', 'src', 'server.js');
const SERVER_LABEL = process.env.STRUDEL_SERVER_LABEL || 'dist/src/server.js';
const RESULT_PATH = process.env.STRUDEL_SMOKE_RESULT_PATH;
const LINES = [
  'import { kick } from "./li"',
  'samples({ bd: "bd.wav" })',
  's("bd").fa',
  'const tempo = 120',
  'tempo',
  'cpm',
  'missingGlobal()',
];
const DOCUMENT_TEXT = LINES.join('\n');

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function waitFor(label, predicate, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await predicate()) {
      return;
    }
    await sleep(50);
  }
  throw new Error(`timed out waiting for ${label}`);
}

function diagnosticCode(diagnostic) {
  const code = diagnostic.code;
  if (typeof code === 'string') {
    return code;
  }
  if (code && typeof code === 'object' && typeof code.value === 'string') {
    return code.value;
  }
  return undefined;
}

function symbolNames(symbols) {
  return symbols.flatMap((symbol) => [symbol.name, ...symbolNames(symbol.children || [])]);
}

function findItem(items, label) {
  return (items || []).find((item) => item.label === label);
}

function textOf(contents) {
  const values = Array.isArray(contents) ? contents : [contents];
  return values
    .map((value) => (typeof value === 'string' ? value : value && value.value ? value.value : ''))
    .join('\n');
}

function writeResult(result) {
  if (!RESULT_PATH) {
    return;
  }
  fs.mkdirSync(path.dirname(RESULT_PATH), { recursive: true });
  fs.writeFileSync(RESULT_PATH, `${JSON.stringify(result, null, 2)}\n`, 'utf8');
}

async function run() {
  const behaviours = [];
  const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), 'strudel-lsp-vscode-smoke-'));
  const libDirectory = path.join(temporaryDirectory, 'lib');
  const documentPath = path.join(temporaryDirectory, 'smoke.strudel');
  let client;

  try {
    fs.mkdirSync(libDirectory, { recursive: true });
    fs.writeFileSync(path.join(libDirectory, 'kick.strudel'), 'export const kick = 1;', 'utf8');
    fs.writeFileSync(documentPath, DOCUMENT_TEXT, 'utf8');

    const serverOptions = {
      run: {
        command: process.execPath,
        args: [SERVER_MODULE],
        transport: TransportKind.stdio,
      },
      debug: {
        command: process.execPath,
        args: [SERVER_MODULE],
        transport: TransportKind.stdio,
      },
    };
    const clientOptions = {
      documentSelector: [
        { scheme: 'file', language: 'strudel' },
        { scheme: 'untitled', language: 'strudel' },
      ],
      diagnosticCollectionName: 'strudel-lsp-smoke',
      synchronize: { configurationSection: 'strudelLsp', workspaceFolders: true },
      workspaceFolder: {
        uri: vscode.Uri.file(temporaryDirectory),
        name: 'strudel-lsp-smoke',
        index: 0,
      },
    };

    client = new LanguageClient(
      'strudelLspSmoke',
      'Strudel LSP smoke client',
      serverOptions,
      clientOptions,
    );
    await client.start();

    const capabilities = client.initializeResult?.capabilities;
    assert.ok(capabilities, 'initialize result must be available');
    assert.ok(capabilities.completionProvider, 'completion capability is missing');
    assert.ok(capabilities.documentSymbolProvider, 'document symbol capability is missing');
    assert.equal(capabilities.textDocumentSync, 2, 'incremental sync was not advertised');
    assert.deepEqual(capabilities.completionProvider.triggerCharacters, ['.']);
    assert.equal(capabilities.completionProvider.resolveProvider, true);
    assert.equal(capabilities.hoverProvider, true);
    assert.equal(capabilities.documentHighlightProvider, true);
    assert.equal(capabilities.codeLensProvider, undefined);
    assert.equal(capabilities.inlineValueProvider, undefined);
    assert.equal(capabilities.diagnosticProvider, undefined);
    behaviours.push('initialize/capabilities match the published v1 surface');

    const document = await vscode.workspace.openTextDocument(vscode.Uri.file(documentPath));
    assert.equal(document.languageId, 'strudel', 'Strudel language contribution was not applied');
    const editor = await vscode.window.showTextDocument(document, { preview: true });
    const uri = document.uri.toString();
    const request = (method, params) => client.sendRequest(method, params);

    await waitFor('unknown-global diagnostic', async () =>
      vscode.languages
        .getDiagnostics(document.uri)
        .some((diagnostic) => diagnosticCode(diagnostic) === 'unknown-global'),
    );
    behaviours.push('didOpen publishes diagnostics for an unresolved global');

    const localCompletion = await vscode.commands.executeCommand(
      'vscode.executeCompletionItemProvider',
      document.uri,
      new vscode.Position(4, 'tempo'.length),
    );
    const localLabels = localCompletion.items.map((item) =>
      typeof item.label === 'string' ? item.label : item.label.label,
    );
    assert.ok(
      localLabels.includes('tempo'),
      `local completion missing from ${localLabels.join(', ')}`,
    );
    behaviours.push('position-aware completion returns the local declaration');

    const symbols = await vscode.commands.executeCommand(
      'vscode.executeDocumentSymbolProvider',
      document.uri,
    );
    assert.ok(symbolNames(symbols).includes('tempo'));
    behaviours.push('document symbols expose the declared pattern');

    await editor.edit((builder) => {
      builder.insert(new vscode.Position(6, 0), 'const changed = 3;\n');
    });
    await waitFor('updated document symbols', async () => {
      const updated = await vscode.commands.executeCommand(
        'vscode.executeDocumentSymbolProvider',
        document.uri,
      );
      return symbolNames(updated).includes('changed');
    });
    behaviours.push('didChange is synchronized and updates document symbols');

    const importItems = await request('textDocument/completion', {
      textDocument: { uri },
      position: { line: 0, character: LINES[0].indexOf('./li') + 4 },
    });
    assert.ok(
      findItem(importItems.items || importItems, './lib/kick.strudel'),
      'bounded relative import-path completion did not offer the workspace file',
    );
    behaviours.push('ADR-077 relative import-path completion uses the editor workspace folder');

    const stepCharacter = LINES[2].indexOf('bd') + 1;
    const stepItems = await request('textDocument/completion', {
      textDocument: { uri },
      position: { line: 2, character: stepCharacter },
    });
    const stepItem = findItem(stepItems.items || stepItems, 'bd');
    assert.ok(stepItem, 'source-local sample-key completion omitted bd');
    assert.equal(stepItem.textEdit?.range?.start?.character, stepCharacter - 1);
    behaviours.push('ADR-077 source-local mini-notation step completion');

    const stepHover = await request('textDocument/hover', {
      textDocument: { uri },
      position: { line: 2, character: stepCharacter },
    });
    assert.match(textOf(stepHover?.contents), /sample key/);
    behaviours.push('ADR-077 source-local mini-notation step hover');

    const deprecatedItems = await request('textDocument/completion', {
      textDocument: { uri },
      position: { line: 5, character: 1 },
    });
    const cpmItem = findItem(deprecatedItems.items || deprecatedItems, 'cpm');
    assert.equal(cpmItem?.deprecated, true, 'completion did not mark cpm deprecated');
    const resolvedDeprecated = await request('completionItem/resolve', {
      label: 'cpm',
      data: cpmItem?.data,
    });
    assert.equal(resolvedDeprecated.deprecated, true);
    assert.match(textOf(resolvedDeprecated.documentation), /Deprecated/);
    const deprecatedHover = await request('textDocument/hover', {
      textDocument: { uri },
      position: { line: 5, character: 1 },
    });
    assert.match(textOf(deprecatedHover?.contents), /Deprecated/);
    behaviours.push('ADR-077 deprecation metadata in completion, resolve and hover');

    const highlights = await request('textDocument/documentHighlight', {
      textDocument: { uri },
      position: { line: 4, character: 1 },
    });
    assert.deepEqual(
      highlights.map((highlight) => [
        highlight.range.start.line,
        highlight.range.start.character,
        highlight.range.end.character,
        highlight.kind,
      ]),
      [
        [3, 6, 11, 3],
        [4, 0, 5, 2],
      ],
    );
    behaviours.push('ADR-077 document highlights resolve declarations and reads');

    await client.stop();
    client = undefined;
    behaviours.push('shutdown and language-client stop complete');

    const clientPackage = JSON.parse(
      fs.readFileSync(
        path.join(ROOT, 'client', 'node_modules', 'vscode-languageclient', 'package.json'),
        'utf8',
      ),
    );
    writeResult({
      schemaVersion: 2,
      client: 'vscode',
      editorVersion: vscode.version,
      clientLibraryVersion: clientPackage.version,
      serverModule: SERVER_LABEL,
      transport: 'stdio',
      status: 'pass',
      behaviours,
    });
  } catch (error) {
    writeResult({
      schemaVersion: 2,
      client: 'vscode',
      status: 'fail',
      behaviours,
      error: error instanceof Error ? error.message : String(error),
    });
    throw error;
  } finally {
    if (client) {
      await client.stop();
    }
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
  }
}

module.exports = { run };
