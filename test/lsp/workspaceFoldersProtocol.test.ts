import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

import { RawStdioClient, type JsonRpcMessage } from '../helpers/rawStdioClient.js';

async function respondToServerRequest(
  client: RawStdioClient,
  method: string,
  result: unknown = null,
): Promise<JsonRpcMessage> {
  const request = await client.waitForMessage(
    (message) => message.method === method && message.id !== undefined,
  );
  assert.notEqual(request.id, undefined, `missing ${method} request`);
  client.sendRawBody(JSON.stringify({ jsonrpc: '2.0', id: request.id, result }));
  return request;
}

async function initializeWithDynamicFolders(client: RawStdioClient, rootUri: string | null) {
  await client.initialize({
    capabilities: { workspace: { workspaceFolders: true } },
    rootUri,
    workspaceFolders: rootUri === null ? [] : [{ uri: rootUri, name: 'initial' }],
  });
  const registration = await respondToServerRequest(client, 'client/registerCapability');
  const params = registration.params as {
    registrations?: readonly { method?: unknown }[];
  };
  assert.deepEqual(
    params.registrations?.map((entry) => entry.method),
    ['workspace/didChangeWorkspaceFolders'],
  );
}

function notifyFolderChange(
  client: RawStdioClient,
  added: readonly string[],
  removed: readonly string[],
): void {
  client.notify('workspace/didChangeWorkspaceFolders', {
    event: {
      added: added.map((uri, index) => ({ uri, name: `added-${index}` })),
      removed: removed.map((uri, index) => ({ uri, name: `removed-${index}` })),
    },
  });
}

function symbolNames(result: unknown): string[] {
  assert.ok(Array.isArray(result), 'workspace symbols must be an array');
  return (result as readonly { name?: unknown }[])
    .flatMap((item) => (typeof item?.name === 'string' ? [item.name] : []))
    .sort();
}

async function completionLabels(
  client: RawStdioClient,
  uri: string,
  text: string,
): Promise<string[]> {
  const response = await client.request('textDocument/completion', {
    textDocument: { uri },
    position: { line: 0, character: text.length },
    context: { triggerKind: 1 },
  });
  assert.equal(response.error, undefined);
  const result = response.result;
  const items = Array.isArray(result)
    ? result
    : ((result as { items?: unknown } | null)?.items ?? []);
  assert.ok(Array.isArray(items), 'completion result must contain items');
  return (items as readonly { label?: unknown }[])
    .flatMap((item) => (typeof item?.label === 'string' ? [item.label] : []))
    .sort();
}

async function definitionUris(
  client: RawStdioClient,
  uri: string,
  character: number,
): Promise<string[]> {
  const response = await client.request('textDocument/definition', {
    textDocument: { uri },
    position: { line: 0, character },
  });
  assert.equal(response.error, undefined);
  const locations = Array.isArray(response.result) ? response.result : [];
  return (locations as readonly { uri?: unknown }[])
    .flatMap((item) => (typeof item?.uri === 'string' ? [item.uri] : []))
    .sort();
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

void test('workspace folder changes update symbols, completion and cross-file navigation', async (t) => {
  const base = await mkdtemp(join(tmpdir(), 'strudel-workspace-folders-'));
  const initialRoot = join(base, 'initial');
  const addedRoot = join(base, 'added');
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
    await rm(base, { recursive: true, force: true });
  });

  await mkdir(initialRoot, { recursive: true });
  await mkdir(addedRoot, { recursive: true });
  await writeFile(join(initialRoot, 'alpha.strudel'), 'const initialOnly = s("bd");', 'utf8');
  await writeFile(
    join(addedRoot, 'beta.strudel'),
    'const workspaceFolderMarker = s("sd");',
    'utf8',
  );
  await writeFile(join(addedRoot, 'lib.strudel'), 'export const kick = s("hh");', 'utf8');

  const initialUri = pathToFileURL(initialRoot).href;
  const addedUri = pathToFileURL(addedRoot).href;
  await initializeWithDynamicFolders(client, initialUri);

  const completionText = 'import { addedOnly } from "../';
  const completionUri = pathToFileURL(join(initialRoot, 'completion.strudel')).href;
  client.notify('textDocument/didOpen', {
    textDocument: { uri: completionUri, languageId: 'strudel', version: 1, text: completionText },
  });

  const navigationText = 'import { kick } from "../added/lib.strudel";\nconst pat = kick;';
  const navigationUri = pathToFileURL(join(initialRoot, 'navigate.strudel')).href;
  client.notify('textDocument/didOpen', {
    textDocument: { uri: navigationUri, languageId: 'strudel', version: 1, text: navigationText },
  });
  const navigationCharacter = navigationText.indexOf('kick') + 1;

  const initialSymbols = await client.request('workspace/symbol', { query: 'initialOnly' });
  assert.deepEqual(symbolNames(initialSymbols.result), ['initialOnly']);
  assert.deepEqual(
    symbolNames(
      (await client.request('workspace/symbol', { query: 'workspaceFolderMarker' })).result,
    ),
    [],
  );
  assert.equal(
    (await completionLabels(client, completionUri, completionText)).includes(
      '../added/beta.strudel',
    ),
    false,
  );
  assert.equal(
    (await definitionUris(client, navigationUri, navigationCharacter)).includes(
      pathToFileURL(join(addedRoot, 'lib.strudel')).href,
    ),
    false,
  );

  notifyFolderChange(client, [addedUri], []);
  assert.deepEqual(
    symbolNames(
      (await client.request('workspace/symbol', { query: 'workspaceFolderMarker' })).result,
    ),
    ['workspaceFolderMarker'],
  );
  assert.equal(
    (await completionLabels(client, completionUri, completionText)).includes(
      '../added/beta.strudel',
    ),
    true,
  );
  assert.equal(
    (await definitionUris(client, navigationUri, navigationCharacter)).includes(
      pathToFileURL(join(addedRoot, 'lib.strudel')).href,
    ),
    true,
  );

  notifyFolderChange(client, [], [addedUri]);
  assert.deepEqual(
    symbolNames(
      (await client.request('workspace/symbol', { query: 'workspaceFolderMarker' })).result,
    ),
    [],
  );
  assert.equal(
    (await completionLabels(client, completionUri, completionText)).includes(
      '../added/beta.strudel',
    ),
    false,
  );
  assert.equal(
    (await definitionUris(client, navigationUri, navigationCharacter)).includes(
      pathToFileURL(join(addedRoot, 'lib.strudel')).href,
    ),
    false,
  );

  assert.equal(await client.shutdownAndExit(), 0);
  assertCleanTransport(client);
});

void test('no-root workspace adopts added folders and ignores unreadable roots', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'strudel-workspace-no-root-'));
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
    await rm(root, { recursive: true, force: true });
  });

  await writeFile(join(root, 'remote.strudel'), 'const remoteOnly = s("bd");', 'utf8');
  await initializeWithDynamicFolders(client, null);

  const emptyQuery = client.request('workspace/symbol', { query: 'remoteOnly' }, 91);
  await respondToServerRequest(client, 'workspace/workspaceFolders', null);
  assert.deepEqual(symbolNames((await emptyQuery).result), []);

  const rootUri = pathToFileURL(root).href;
  const unreadableUri = pathToFileURL(join(root, 'missing-root')).href;
  notifyFolderChange(client, [unreadableUri, rootUri], []);
  assert.deepEqual(
    symbolNames((await client.request('workspace/symbol', { query: 'remoteOnly' })).result),
    ['remoteOnly'],
  );

  notifyFolderChange(client, [], [rootUri, unreadableUri]);
  assert.deepEqual(
    symbolNames((await client.request('workspace/symbol', { query: 'remoteOnly' })).result),
    [],
  );

  assert.equal(await client.shutdownAndExit(), 0);
  assertCleanTransport(client);
});

void test('folder changes supersede an in-flight workspace-folder query', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'strudel-workspace-race-'));
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
    await rm(root, { recursive: true, force: true });
  });

  await writeFile(join(root, 'race.strudel'), 'const raceOnly = s("bd");', 'utf8');
  await initializeWithDynamicFolders(client, null);

  const query = client.request('workspace/symbol', { query: 'raceOnly' }, 93);
  const staleQuery = await client.waitForMessage(
    (message) => message.method === 'workspace/workspaceFolders' && message.id !== undefined,
  );
  assert.notEqual(staleQuery.id, undefined);
  notifyFolderChange(client, [pathToFileURL(root).href], []);
  client.sendRawBody(JSON.stringify({ jsonrpc: '2.0', id: staleQuery.id, result: null }));

  assert.deepEqual(symbolNames((await query).result), ['raceOnly']);
  assert.equal(await client.shutdownAndExit(), 0);
  assertCleanTransport(client);
});

void test('workspace folder changes are ignored without client support', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'strudel-workspace-unsupported-'));
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
    await rm(root, { recursive: true, force: true });
  });

  await writeFile(join(root, 'ignored.strudel'), 'const ignoredOnly = s("bd");', 'utf8');
  await client.initialize();
  notifyFolderChange(client, [pathToFileURL(root).href], []);

  assert.deepEqual(
    symbolNames((await client.request('workspace/symbol', { query: 'ignoredOnly' })).result),
    [],
  );
  assert.equal(
    client.messages.some((message) => message.method === 'client/registerCapability'),
    false,
  );

  assert.equal(await client.shutdownAndExit(), 0);
  assertCleanTransport(client);
});
