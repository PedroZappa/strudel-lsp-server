#!/usr/bin/env node
/**
 * Opt-in startup and full-corpus timing harness.
 *
 * Measures (a) cold server startup to `initialize` and first diagnostics over
 * stdio JSON-RPC with fresh processes and (b) in-process Map index
 * construction plus parse/analysis of every clean example in the pinned real
 * corpus. Advisory only: no thresholds, no `npm run check` or CI gate.
 *
 * Usage: node scripts/benchmark-startup-corpus.mjs [--out benchmarks/startup-corpus.json]
 */

import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { arch, cpus, platform, totalmem } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';

import { reference } from '@strudel/reference';

import {
  createCatalogFromLanguageDatabase,
  createDefaultLanguageDatabase,
} from '../dist/src/languageDatabase/index.js';
import { createSemanticEngine } from '../dist/src/semantic/index.js';
import { createSyntaxAdapter } from '../dist/src/syntax/index.js';
import { percentile, round } from './lib/benchmarkStats.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SERVER = join(ROOT, 'dist/src/server.js');
const CORPUS_REPORT = join(ROOT, 'validation/real-corpus.json');
const STARTUP_ITERATIONS = 10;
const CORPUS_ITERATIONS = 5;
const WARMUP = 1;

function sha256(value) {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

function summarize(samples) {
  const sorted = [...samples].sort((a, b) => a - b);
  return {
    samples: sorted.length,
    min_ms: round(sorted[0]),
    p50_ms: round(percentile(sorted, 0.5)),
    p95_ms: round(percentile(sorted, 0.95)),
    p99_ms: round(percentile(sorted, 0.99)),
    max_ms: round(sorted.at(-1)),
  };
}

function tryCommand(command, args) {
  try {
    return execFileSync(command, args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

function peakRssMib(pid) {
  try {
    const status = readFileSync(`/proc/${pid}/status`, 'utf8');
    const match = /^VmHWM:\s+(\d+)\s+kB$/m.exec(status);
    return match ? round(Number(match[1]) / 1024) : null;
  } catch {
    return null;
  }
}

function loadCleanCorpus() {
  const report = JSON.parse(readFileSync(CORPUS_REPORT, 'utf8'));
  const examples = [];
  for (const doc of reference.docs ?? []) {
    for (const value of Array.isArray(doc.examples) ? doc.examples : []) {
      if (typeof value !== 'string' || value.trim() === '') continue;
      examples.push({ id: sha256(value), text: value });
    }
  }
  examples.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  assert.equal(
    sha256(examples.map((example) => example.id).join('\n')),
    report.corpus.corpusHash,
    'Real corpus provenance drifted',
  );
  const gaps = new Set(report.parserGaps.map((gap) => gap.id));
  return {
    clean: examples.filter((example) => !gaps.has(example.id)),
    corpusHash: report.corpus.corpusHash,
  };
}

function encode(message) {
  const body = Buffer.from(JSON.stringify(message), 'utf8');
  return Buffer.concat([Buffer.from(`Content-Length: ${body.length}\r\n\r\n`, 'ascii'), body]);
}

async function measureStartup() {
  const initializeMs = [];
  const firstDiagnosticsMs = [];
  const rss = [];
  let capabilities = null;

  for (let i = 0; i < STARTUP_ITERATIONS; i += 1) {
    const started = performance.now();
    const child = spawn(process.execPath, [SERVER], { stdio: ['pipe', 'pipe', 'pipe'] });
    let buffer = Buffer.alloc(0);
    let didOpenSentAt = null;
    let resolveInit;
    let resolveDiagnostics;
    const initialized = new Promise((done) => {
      resolveInit = done;
    });
    const diagnostics = new Promise((done) => {
      resolveDiagnostics = done;
    });
    let diagnosticsSeen = false;

    child.stdout.on('data', (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      while (true) {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd < 0) break;
        const header = buffer.subarray(0, headerEnd).toString('ascii');
        const match = /Content-Length:\s*(\d+)/i.exec(header);
        if (!match) break;
        const length = Number(match[1]);
        if (buffer.length < headerEnd + 4 + length) break;
        const body = buffer.subarray(headerEnd + 4, headerEnd + 4 + length).toString('utf8');
        buffer = buffer.subarray(headerEnd + 4 + length);
        let message;
        try {
          message = JSON.parse(body);
        } catch {
          continue;
        }
        if (message.id === 1) {
          initializeMs.push(performance.now() - started);
          capabilities = message.result?.capabilities ?? null;
          resolveInit();
        }
        if (
          message.method === 'textDocument/publishDiagnostics' &&
          didOpenSentAt !== null &&
          !diagnosticsSeen
        ) {
          diagnosticsSeen = true;
          firstDiagnosticsMs.push(performance.now() - didOpenSentAt);
          resolveDiagnostics();
        }
      }
    });

    child.stdin.write(
      encode({
        jsonrpc: '2.0',
        id: 1,
        method: 'initialize',
        params: {
          processId: process.pid,
          rootUri: null,
          capabilities: {},
          clientInfo: { name: 'strudel-startup-bench', version: '1.0.0' },
        },
      }),
    );
    await Promise.race([
      initialized,
      new Promise((_, fail) => setTimeout(() => fail(new Error('initialize timed out')), 15000)),
    ]);
    child.stdin.write(encode({ jsonrpc: '2.0', method: 'notifications/initialized' }));
    didOpenSentAt = performance.now();
    child.stdin.write(
      encode({
        jsonrpc: '2.0',
        method: 'textDocument/didOpen',
        params: {
          textDocument: {
            uri: 'file:///startup-bench.strudel',
            languageId: 'strudel',
            version: 1,
            text: 'stack(s("bd sd"), note("c3 e3 g3").slow(2)).layer(x => x.echo(2, 1/8))',
          },
        },
      }),
    );
    await Promise.race([
      diagnostics,
      new Promise((_, fail) =>
        setTimeout(() => fail(new Error('first diagnostics timed out')), 15000),
      ),
    ]);
    const peak = peakRssMib(child.pid);
    if (peak !== null) rss.push(peak);
    child.kill('SIGTERM');
    await new Promise((done) => child.once('exit', () => done()));
  }

  return {
    startup_profile: {
      serverInfo: null,
      capabilities,
      clientInfo: { name: 'strudel-startup-bench', version: '1.0.0' },
    },
    initialize_ms: summarize(initializeMs),
    first_diagnostics_ms: summarize(firstDiagnosticsMs),
    peak_rss_mib: rss.length ? summarize(rss) : null,
  };
}

function measureCorpus(clean) {
  const adapter = createSyntaxAdapter();
  const databaseBuildMs = [];
  const catalogBuildMs = [];
  const corpusMs = [];
  let database;
  let engine;

  for (let i = 0; i < WARMUP + CORPUS_ITERATIONS; i += 1) {
    let started = performance.now();
    database = createDefaultLanguageDatabase();
    databaseBuildMs.push(performance.now() - started);
    started = performance.now();
    const catalog = createCatalogFromLanguageDatabase(database);
    catalogBuildMs.push(performance.now() - started);
    engine = createSemanticEngine(catalog);
    started = performance.now();
    let analyzed = 0;
    for (const [index, example] of clean.entries()) {
      const syntax = adapter.parse({
        uri: `file:///corpus-${index}.strudel`,
        version: 1,
        text: example.text,
      });
      engine.analyze(syntax);
      analyzed += 1;
    }
    assert.equal(analyzed, clean.length);
    if (i >= WARMUP) corpusMs.push(performance.now() - started);
  }

  return {
    database_build_ms: summarize(databaseBuildMs.slice(WARMUP)),
    catalog_build_ms: summarize(catalogBuildMs.slice(WARMUP)),
    full_corpus_parse_analyze_ms: summarize(corpusMs),
    corpus_examples: clean.length,
    map_indexes: ['globals', 'methods', 'samples', 'indexes'],
  };
}

const outIndex = process.argv.indexOf('--out');
const out = resolve(
  outIndex !== -1 ? process.argv[outIndex + 1] : join(ROOT, 'benchmarks/startup-corpus.json'),
);
const { clean, corpusHash } = loadCleanCorpus();
const report = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  advisoryOnly: true,
  noThresholds: true,
  provenance: {
    gitCommit: tryCommand('git', ['rev-parse', 'HEAD']),
    gitDirty: tryCommand('git', ['status', '--porcelain']) !== '',
    nodeVersion: process.version,
    packageVersion: JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version,
    platform: platform(),
    arch: arch(),
    cpuModel: cpus()[0]?.model ?? null,
    logicalCpus: cpus().length,
    totalMemoryBytes: totalmem(),
    corpusHash,
  },
  startup: await measureStartup(),
  corpus: measureCorpus(clean),
};
writeFileSync(out, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Wrote ${out}`);
console.log(
  `startup initialize p50/p95/p99: ${report.startup.initialize_ms.p50_ms}/` +
    `${report.startup.initialize_ms.p95_ms}/${report.startup.initialize_ms.p99_ms} ms; ` +
    `full corpus (${clean.length} examples) p50/p95/p99: ` +
    `${report.corpus.full_corpus_parse_analyze_ms.p50_ms}/` +
    `${report.corpus.full_corpus_parse_analyze_ms.p95_ms}/` +
    `${report.corpus.full_corpus_parse_analyze_ms.p99_ms} ms`,
);
