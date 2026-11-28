import assert from 'node:assert/strict';
import { test } from 'node:test';

import { RawStdioClient, type JsonRpcMessage } from '../helpers/rawStdioClient.js';

const PULL_URI = 'file:///test/pull.strudel';
const OTHER_URI = 'file:///test/other.strudel';

interface PullCapabilities {
  diagnosticProvider?: {
    identifier?: string;
    interFileDependencies?: boolean;
    workspaceDiagnostics?: boolean;
  };
}

interface DiagnosticItem {
  code?: string;
  severity?: number;
  tags?: unknown;
}

interface DiagnosticReport {
  kind?: string;
  items?: DiagnosticItem[];
  resultId?: string;
}

function capabilitiesOf(response: JsonRpcMessage): PullCapabilities {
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

function reportOf(response: JsonRpcMessage): DiagnosticReport {
  assert.equal(response.error, undefined);
  assert.ok(
    typeof response.result === 'object' &&
      response.result !== null &&
      !Array.isArray(response.result),
  );
  return response.result;
}

function assertCleanTransport(client: RawStdioClient): void {
  assert.deepEqual(client.stdoutViolations, []);
  assert.equal(client.pendingStdoutBytes, 0);
  assert.equal(client.stderrText, '');
}

async function initializeWithPullDiagnostics(client: RawStdioClient): Promise<void> {
  await client.initialize({
    capabilities: {
      textDocument: {
        diagnostic: { dynamicRegistration: true, tagSupport: { valueSet: [1, 2] } },
      },
    },
  });
}

void test('pull diagnostics are capability-negotiated and replace only pull-mode push publication', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  const initialize = await client.request('initialize', {
    processId: process.pid,
    rootUri: null,
    capabilities: {
      textDocument: {
        diagnostic: { dynamicRegistration: true, tagSupport: { valueSet: [1, 2] } },
      },
    },
    workspaceFolders: null,
  });
  const capabilities = capabilitiesOf(initialize);
  assert.deepEqual(capabilities.diagnosticProvider, {
    interFileDependencies: false,
    workspaceDiagnostics: false,
  });
  client.notify('initialized', {});

  client.notify('textDocument/didOpen', {
    textDocument: {
      uri: PULL_URI,
      languageId: 'strudel',
      version: 1,
      text: 'unknownFn()',
    },
  });
  const full = reportOf(
    await client.request('textDocument/diagnostic', { textDocument: { uri: PULL_URI } }),
  );
  assert.equal(full.kind, 'full');
  assert.equal(full.resultId, undefined);
  assert.equal(full.items?.[0]?.code, 'unknown-global');
  assert.equal(full.items?.[0]?.severity, 3);
  assert.equal(full.items?.[0]?.tags, undefined);
  assert.equal(
    client.messages.some(
      (message) =>
        message.method === 'textDocument/publishDiagnostics' &&
        typeof message.params === 'object' &&
        message.params !== null &&
        (message.params as { uri?: unknown }).uri === PULL_URI,
    ),
    false,
  );

  client.notify('textDocument/didChange', {
    textDocument: { uri: PULL_URI, version: 2 },
    contentChanges: [{ text: '' }],
  });
  const cleared = reportOf(
    await client.request('textDocument/diagnostic', { textDocument: { uri: PULL_URI } }),
  );
  assert.deepEqual(cleared, { kind: 'full', items: [] });

  const unknown = reportOf(
    await client.request('textDocument/diagnostic', { textDocument: { uri: OTHER_URI } }),
  );
  assert.deepEqual(unknown, { kind: 'full', items: [] });

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('pull diagnostics wait for the latest analysis and report cancellation', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  await initializeWithPullDiagnostics(client);
  client.notify('textDocument/didOpen', {
    textDocument: {
      uri: PULL_URI,
      languageId: 'strudel',
      version: 1,
      text: 'unknownFn()',
    },
  });
  client.notify('textDocument/didChange', {
    textDocument: { uri: PULL_URI, version: 2 },
    contentChanges: [{ text: 'unknownFn()' }],
  });
  client.notify('textDocument/didChange', {
    textDocument: { uri: PULL_URI, version: 3 },
    contentChanges: [{ text: '' }],
  });

  const latest = reportOf(
    await client.request('textDocument/diagnostic', { textDocument: { uri: PULL_URI } }),
  );
  assert.deepEqual(latest, { kind: 'full', items: [] });

  client.notify('textDocument/didChange', {
    textDocument: { uri: PULL_URI, version: 4 },
    contentChanges: [{ text: 'unknownFn()' }],
  });
  const id = 900;
  const pending = client.request(
    'textDocument/diagnostic',
    { textDocument: { uri: PULL_URI } },
    id,
  );
  client.cancel(id);
  const cancelled = await pending;
  assert.equal(cancelled.error?.code, -32802);
  assert.deepEqual((cancelled.error as { data?: unknown } | undefined)?.data, {
    retriggerRequest: true,
  });

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});

void test('pull diagnostics honor disabled configuration without publishing push diagnostics', async (t) => {
  const client = new RawStdioClient();
  t.after(async () => {
    await client.terminate();
  });

  await initializeWithPullDiagnostics(client);
  client.notify('textDocument/didOpen', {
    textDocument: {
      uri: PULL_URI,
      languageId: 'strudel',
      version: 1,
      text: 'unknownFn()',
    },
  });
  const enabled = reportOf(
    await client.request('textDocument/diagnostic', { textDocument: { uri: PULL_URI } }),
  );
  assert.equal(enabled.items?.[0]?.code, 'unknown-global');

  client.notify('workspace/didChangeConfiguration', {
    settings: { strudelLsp: { diagnostics: { enabled: false } } },
  });
  let disabled: DiagnosticReport | undefined;
  for (let attempt = 0; attempt < 50; attempt += 1) {
    disabled = reportOf(
      await client.request('textDocument/diagnostic', { textDocument: { uri: PULL_URI } }),
    );
    if (disabled.items?.length === 0) {
      break;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  assert.deepEqual(disabled, { kind: 'full', items: [] });
  assert.equal(
    client.messages.some((message) => message.method === 'textDocument/publishDiagnostics'),
    false,
  );

  assertCleanTransport(client);
  assert.equal(await client.shutdownAndExit(), 0);
});
