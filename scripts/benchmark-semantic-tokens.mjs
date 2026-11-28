import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { arch, platform } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

import {
  BATCH_COUNT,
  SAMPLE_COUNT,
  SAMPLES_PER_BATCH,
  WARMUP_ITERATIONS,
  round,
  summarizeBatches,
} from './lib/benchmarkStats.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER_MODULE = join(ROOT, 'dist', 'src', 'server.js');
const DOCUMENT_URI = 'file:///benchmark/semantic-tokens.strudel';
const REQUEST_TIMEOUT_MS = 10_000;
const WORKLOADS = ['full', 'range', 'delta'];

function documentText(version) {
  return [
    'const pat = s("bd sd").fast(2)',
    `pat.fast(${version})`,
    's("[hh hh]*4")',
    'const buried = "sd"',
    's(buried)',
    '',
  ].join('\n');
}

class StdioClient {
  constructor() {
    this.child = spawn(process.execPath, [SERVER_MODULE], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    this.buffer = Buffer.alloc(0);
    this.pending = new Map();
    this.nextId = 1;
    this.stderr = '';
    this.child.stdout.on('data', (chunk) => this.handleStdout(chunk));
    this.child.stderr.on('data', (chunk) => {
      this.stderr += chunk.toString('utf8');
    });
  }

  write(message) {
    const body = JSON.stringify(message);
    this.child.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
  }

  handleStdout(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    for (;;) {
      const headerEnd = this.buffer.indexOf('\r\n\r\n');
      if (headerEnd < 0) {
        return;
      }
      const header = this.buffer.subarray(0, headerEnd).toString('utf8');
      const match = /^Content-Length:\s*(\d+)$/i.exec(header);
      assert.ok(match, `malformed LSP header: ${header}`);
      const bodyStart = headerEnd + 4;
      const bodyEnd = bodyStart + Number(match[1]);
      if (this.buffer.length < bodyEnd) {
        return;
      }
      const message = JSON.parse(this.buffer.subarray(bodyStart, bodyEnd).toString('utf8'));
      this.buffer = this.buffer.subarray(bodyEnd);
      if (message.id === undefined) {
        continue;
      }
      const waiter = this.pending.get(message.id);
      if (waiter === undefined) {
        continue;
      }
      this.pending.delete(message.id);
      clearTimeout(waiter.timer);
      if (message.error) {
        waiter.reject(new Error(JSON.stringify(message.error)));
      } else {
        waiter.resolve(message.result);
      }
    }
  }

  request(method, params) {
    const id = this.nextId;
    this.nextId += 1;
    return new Promise((resolveRequest, rejectRequest) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        rejectRequest(new Error(`timed out waiting for ${method}`));
      }, REQUEST_TIMEOUT_MS);
      this.pending.set(id, { resolve: resolveRequest, reject: rejectRequest, timer });
      this.write({ jsonrpc: '2.0', id, method, params });
    });
  }

  notify(method, params) {
    this.write({ jsonrpc: '2.0', method, params });
  }

  async initialize() {
    const result = await this.request('initialize', {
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
    assert.deepEqual(result.capabilities.semanticTokensProvider.full, { delta: true });
    assert.equal(result.capabilities.semanticTokensProvider.range, true);
    this.notify('initialized', {});
  }

  async close() {
    for (const waiter of this.pending.values()) {
      clearTimeout(waiter.timer);
      waiter.reject(new Error('client closed before a pending request completed'));
    }
    this.pending.clear();
    if (this.child.exitCode === null && this.child.signalCode === null) {
      this.child.kill();
    }
    assert.equal(this.stderr, '', `server wrote to stderr: ${this.stderr}`);
  }
}

async function measure(workload) {
  const client = new StdioClient();
  try {
    await client.initialize();
    client.notify('textDocument/didOpen', {
      textDocument: {
        uri: DOCUMENT_URI,
        languageId: 'strudel',
        version: 1,
        text: documentText(1),
      },
    });

    const full = await client.request('textDocument/semanticTokens/full', {
      textDocument: { uri: DOCUMENT_URI },
    });
    assert.ok(Array.isArray(full.data));
    assert.equal(typeof full.resultId, 'string');
    let previousResultId = full.resultId;

    let version = 2;
    const changeDocument = () => {
      client.notify('textDocument/didChange', {
        textDocument: { uri: DOCUMENT_URI, version },
        contentChanges: [{ text: documentText(version) }],
      });
      version += 1;
    };

    const issue = () => {
      if (workload === 'full') {
        return client.request('textDocument/semanticTokens/full', {
          textDocument: { uri: DOCUMENT_URI },
        });
      }
      if (workload === 'range') {
        return client.request('textDocument/semanticTokens/range', {
          textDocument: { uri: DOCUMENT_URI },
          range: { start: { line: 0, character: 0 }, end: { line: 3, character: 0 } },
        });
      }
      return client.request('textDocument/semanticTokens/full/delta', {
        textDocument: { uri: DOCUMENT_URI },
        previousResultId,
      });
    };

    const consume = (result) => {
      if (workload === 'delta') {
        assert.ok(Array.isArray(result.edits), 'delta request returned a full result');
        assert.equal(typeof result.resultId, 'string');
        previousResultId = result.resultId;
      } else {
        assert.ok(Array.isArray(result.data), 'token request returned no data');
      }
    };

    for (let warmup = 0; warmup < WARMUP_ITERATIONS; warmup += 1) {
      changeDocument();
      consume(await issue());
    }

    const batches = [];
    for (let batch = 0; batch < BATCH_COUNT; batch += 1) {
      const samples = [];
      for (let sample = 0; sample < SAMPLES_PER_BATCH; sample += 1) {
        changeDocument();
        const start = performance.now();
        const result = await issue();
        samples.push(performance.now() - start);
        consume(result);
      }
      batches.push(samples);
    }

    return { workload, ...summarizeBatches(batches) };
  } finally {
    await client.close();
  }
}

console.log('Semantic-token JSON-RPC benchmark (advisory, separate from the layer baseline)');
console.log(`environment: ${platform()}-${arch()} Node ${process.version}`);
console.log('workload                        p50      p95      p99      samples');
for (const workload of WORKLOADS) {
  const result = await measure(workload);
  console.log(
    `${result.workload.padEnd(31)} ${round(result.p50)
      .toFixed(3)
      .padStart(7)} ${round(result.p95).toFixed(3).padStart(8)} ${round(result.p99)
      .toFixed(3)
      .padStart(8)} ${String(result.samples).padStart(8)}`,
  );
}
console.log(
  `Warmup: ${WARMUP_ITERATIONS} per workload; batches: ${BATCH_COUNT}; samples: ${SAMPLE_COUNT}; batch size: ${SAMPLES_PER_BATCH}.`,
);
console.log('No thresholds are stored; these workloads are not part of benchmark:check.');
