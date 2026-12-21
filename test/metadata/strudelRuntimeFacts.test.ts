import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { test } from 'node:test';

import {
  createDefaultLanguageDatabase,
  findHydraGlobalFact,
  STRUDEL_RUNTIME_FACTS,
  STRUDEL_RUNTIME_PROVENANCE,
} from '../../src/languageDatabase/index.js';
import { generatedMetadata } from '../../src/languageDatabase/generated.js';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

void test('runtime facts carry exact 1.4.0 provenance and licence evidence', () => {
  assert.deepEqual(STRUDEL_RUNTIME_PROVENANCE.repl, {
    packageName: '@strudel/repl',
    version: '1.4.0',
    tarball: 'https://registry.npmjs.org/@strudel/repl/-/repl-1.4.0.tgz',
    integrity:
      'sha512-7JlJHEf9wnFE/fJg10gAlvhsSrMkqaXz349EKx25Nz6Np8LjSBrUlmrj1FWpiFohgZErdQ81YDHRW+wNrHk2Mg==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  });
  assert.deepEqual(STRUDEL_RUNTIME_PROVENANCE.web, {
    packageName: '@strudel/web',
    version: '1.4.0',
    tarball: 'https://registry.npmjs.org/@strudel/web/-/web-1.4.0.tgz',
    integrity:
      'sha512-M4beBfJibOzBs8boXICAJ5JUH91M6GT08tweCRVCi528c48oyYnUVTEBz4f/3wsKnBKaUA30OHBWnk5KXSK/0A==',
    license: 'AGPL-3.0-or-later',
    repository: 'git+https://codeberg.org/uzu/strudel.git',
  });
  for (const fact of STRUDEL_RUNTIME_FACTS) {
    assert.match(
      fact.description ?? '',
      /@strudel\/(repl|web)@1\.4\.0|@strudel\/reference@1\.2\.2/,
    );
  }
});

void test('generated snapshot uses pinned core return types and registered globals', () => {
  const database = createDefaultLanguageDatabase();
  const attack = generatedMetadata.symbols.find((symbol) => symbol.longName === 'attack');
  const drawLine = generatedMetadata.symbols.find((symbol) => symbol.name === 'drawLine');
  assert.equal(attack?.returnType, 'Pattern');
  assert.equal(drawLine?.returnType, 'String');
  assert.equal(drawLine?.patternMethod, true);

  for (const name of ['rev', 'fast', 'range', 'when']) {
    assert.equal(
      generatedMetadata.symbols.some((s) => s.name === name && s.runtimeGlobal),
      true,
    );
    assert.ok(database.getGlobalRecord(name) !== undefined, `${name} is not callable as a global`);
  }
  assert.equal(database.getGlobalRecord('osc'), undefined);
  assert.equal(database.getGlobalRecord('H'), undefined);
  assert.equal(findHydraGlobalFact('osc')?.name, 'osc');
});

void test('runtime facts add methods and signals without vendoring runtime packages', () => {
  const database = createDefaultLanguageDatabase();
  assert.equal(database.getGlobalRecord('setCps')?.origin, 'runtime');
  assert.deepEqual(database.getGlobalRecord('rand')?.returnType, 'Pattern');
  assert.equal(database.getGlobalRecord('s_polymeter')?.origin, 'runtime');
  assert.equal(database.getMethodRecord('s_polymeter')?.returnType, 'Pattern');
  assert.equal(database.getMethodRecord('scale')?.origin, 'runtime');
  assert.deepEqual(database.getMethodRecord('add')?.receiverKinds, ['String']);
  for (const name of ['_pianoroll', '_punchcard', '_scope', '_pitchwheel', '_print']) {
    assert.equal(database.getMethodRecord(name)?.origin, 'runtime', `${name} is missing`);
  }

  const manifest = JSON.parse(readFileSync(join(repositoryRoot, 'package.json'), 'utf8')) as {
    readonly dependencies: Record<string, string>;
    readonly devDependencies: Record<string, string>;
  };
  // Strudel packages are build-time metadata inputs, never runtime dependencies.
  assert.deepEqual(
    Object.keys(manifest.dependencies).filter((name) => name.startsWith('@strudel/')),
    [],
  );
  assert.equal(manifest.devDependencies['@strudel/repl'], '1.4.0');
  assert.equal(manifest.devDependencies['@strudel/web'], '1.4.0');
});
