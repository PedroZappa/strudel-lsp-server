import assert from 'node:assert/strict';

import { test } from 'node:test';

import {
  provideCompletion,
  provideWorkspaceSymbols,
  resolveCompletion,
  resolveWorkspaceSymbol,
} from '../../src/features/index.js';
import {
  createLanguageDatabase,
  type GeneratedMetadataSnapshot,
  type ManualSemanticSnapshot,
} from '../../src/languageDatabase/index.js';

import { createFeatureHarness } from './helpers.js';

void test('completion resolve enriches items from a valid metadata token', () => {
  const text = 'sp';
  const { context } = createFeatureHarness(text, text.length);
  const candidate = provideCompletion(context, text.length).find((item) => item.label === 'speed');
  assert.ok(candidate?.data !== undefined);

  const resolved = resolveCompletion({ label: 'speed', data: candidate.data }, context.database);
  assert.equal(resolved.detail, 'speed(speed: number | Pattern)');
  assert.match(resolved.documentation ?? '', /speed of sample playback/);
  assert.match(resolved.documentation ?? '', /negative numbers play the sample backwards/);
});

void test('completion resolve details curated overloads without promoting generated signatures', () => {
  const generated: GeneratedMetadataSnapshot = {
    schemaVersion: 1,
    id: 'fixture-resolve-signatures',
    strudelVersion: '1.2.6',
    sources: [],
    symbols: [
      {
        name: 'pick',
        longName: 'pick',
        kind: 'function',
        scope: 'global',
        returnType: 'Pattern',
        examples: [],
        parameters: [],
        returns: [],
        synonyms: [],
        signatures: [
          {
            label: 'pick(value: number)',
            parameters: [{ label: 'value: number' }],
            source: 'catalog',
          },
        ],
      },
      {
        name: 'plain',
        longName: 'plain',
        kind: 'function',
        scope: 'global',
        returnType: 'Pattern',
        examples: [],
        parameters: [],
        returns: [],
        synonyms: [],
        signatures: [
          {
            label: 'plain(value: number)',
            parameters: [{ label: 'value: number' }],
            source: 'catalog',
          },
        ],
      },
    ],
  };
  const manual: ManualSemanticSnapshot = {
    schemaVersion: 1,
    entries: [
      {
        longName: 'pick',
        returnType: 'Pattern',
        signatures: [
          {
            label: 'pick(value: number)',
            documentation: 'numeric overload',
            parameters: [{ label: 'value: number', documentation: 'a number' }],
            source: 'catalog',
          },
          {
            label: 'pick(value: string, mode?: string)',
            documentation: 'string overload',
            parameters: [
              { label: 'value: string', documentation: 'a string' },
              { label: 'mode?: string', documentation: 'a mode', optional: true },
            ],
            source: 'catalog',
          },
        ],
        evidence: [],
      },
    ],
  };
  const database = createLanguageDatabase({ versions: [{ generated, manual }] });
  const text = 'pick';
  const { context } = createFeatureHarness(text, text.length, { database });
  const candidate = provideCompletion(context, text.length).find((item) => item.label === 'pick');
  assert.ok(candidate?.data !== undefined);

  const resolved = resolveCompletion({ label: 'pick', data: candidate.data }, database);
  assert.equal(resolved.detail, 'pick(value: number)');
  assert.match(resolved.documentation ?? '', /numeric overload/);
  assert.match(resolved.documentation ?? '', /string overload/);
  assert.match(resolved.documentation ?? '', /- `mode\?: string`: a mode/);

  const plainText = 'plain';
  const plainHarness = createFeatureHarness(plainText, plainText.length, { database });
  const plainCandidate = provideCompletion(plainHarness.context, plainText.length).find(
    (item) => item.label === 'plain',
  );
  assert.ok(plainCandidate?.data !== undefined);
  assert.equal(
    resolveCompletion({ label: 'plain', data: plainCandidate.data }, database).detail,
    'Pattern',
  );
});

void test('completion resolve rejects stale, mismatched and malformed tokens', () => {
  const text = 'sp';
  const { context } = createFeatureHarness(text, text.length);
  const candidate = provideCompletion(context, text.length).find((item) => item.label === 'speed');
  assert.ok(candidate?.data !== undefined);

  assert.deepEqual(
    resolveCompletion(
      { label: 'speed', data: { ...candidate.data, metadataVersion: 'stale' } },
      context.database,
    ),
    {},
  );
  assert.deepEqual(
    resolveCompletion({ label: 'other', data: candidate.data }, context.database),
    {},
  );
  assert.deepEqual(
    resolveCompletion(
      { label: 'speed', data: { ...candidate.data, recordKind: 'unknown' } },
      context.database,
    ),
    {},
  );
  assert.deepEqual(resolveCompletion({ label: 'speed' }, context.database), {});
});

void test('workspace symbol resolve returns only a verified location range', () => {
  const { context } = createFeatureHarness('const alpha = 1;', 7);
  const symbol = provideWorkspaceSymbols([context], 'alpha')[0];
  assert.ok(symbol?.data !== undefined);

  const resolved = resolveWorkspaceSymbol({ name: 'alpha', data: symbol.data }, context.database);
  assert.deepEqual(resolved.range, symbol.range);
});

void test('workspace symbol resolve rejects client-supplied or mismatched data', () => {
  const { context } = createFeatureHarness('const alpha = 1;', 7);
  const symbol = provideWorkspaceSymbols([context], 'alpha')[0];
  assert.ok(symbol?.data !== undefined);

  assert.deepEqual(
    resolveWorkspaceSymbol(
      { name: 'alpha', data: { ...symbol.data, range: { ...symbol.range, startOffset: -1 } } },
      context.database,
    ),
    {},
  );
  assert.deepEqual(
    resolveWorkspaceSymbol({ name: 'other', data: symbol.data }, context.database),
    {},
  );
  assert.deepEqual(
    resolveWorkspaceSymbol(
      { name: 'alpha', data: { uri: 'file:///etc/passwd' } },
      context.database,
    ),
    {},
  );
});
