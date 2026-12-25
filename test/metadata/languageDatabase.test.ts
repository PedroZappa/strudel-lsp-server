import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { test } from 'node:test';

import {
  createCatalogFromLanguageDatabase,
  createDefaultLanguageDatabase,
  createLanguageDatabase,
  type GeneratedMetadataSnapshot,
  type RuntimeSymbolMetadata,
} from '../../src/languageDatabase/index.js';
import { generatedMetadata } from '../../src/languageDatabase/generated.js';
import { manualSemanticSnapshot } from '../../src/languageDatabase/manual.js';
import { createSemanticEngine, NUMBER_TYPE, PATTERN_TYPE } from '../../src/semantic/index.js';
import type { FixtureNodeSpec } from '../semantic/fixtures.js';
import { createFixtureDocument } from '../semantic/fixtures.js';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');

void test('metadata generation is reproducible from pinned inputs', () => {
  const temporaryDirectory = mkdtempSync(join(tmpdir(), 'strudel-metadata-'));

  try {
    const outputPath = join(temporaryDirectory, 'generated.ts');
    execFileSync(
      process.execPath,
      [join(repositoryRoot, 'scripts/generate-metadata.mjs'), '--output', outputPath],
      {
        cwd: repositoryRoot,
        stdio: 'pipe',
      },
    );

    const generatedFile = readFileSync(
      join(repositoryRoot, 'src', 'languageDatabase', 'generated.ts'),
      'utf8',
    );
    assert.equal(readFileSync(outputPath, 'utf8'), generatedFile);
    assert.equal(generatedFile.includes('/Users/'), false);
  } finally {
    rmSync(temporaryDirectory, { recursive: true, force: true });
  }
});

void test('generated snapshot records authoritative provenance', () => {
  const snapshot = createDefaultLanguageDatabase().getSnapshot();

  assert.equal(snapshot.version, 'strudel-1.3.0');
  assert.equal(snapshot.generated.schemaVersion, 1);
  assert.equal(snapshot.generated.strudelVersion, '1.3.0');
  assert.equal(snapshot.generated.sources.length, 17);
  assert.equal(snapshot.generated.symbols.length, 1301);
  assert.equal(
    snapshot.generated.sources.filter((source) => source.role === 'pattern-method-input').length,
    12,
  );

  const referenceSource = snapshot.generated.sources.find(
    (source) => source.packageName === '@strudel/reference',
  );
  assert.ok(referenceSource !== undefined);
  assert.equal(referenceSource.version, '1.2.2');
  assert.equal(referenceSource.role, 'record-source');
  assert.equal(referenceSource.license, 'AGPL-3.0-or-later');
  assert.equal(referenceSource.repository, 'git+https://codeberg.org/uzu/strudel.git');
  assert.equal(
    referenceSource.integrity,
    'sha512-1zJwv4U2NVWhw/T2fDL6XJjSKi8ltetw9qX79Lum51g7x0CX1naf6imbkdBzS7QKYyKnUYyHCtxsgFIKyGyiDg==',
  );
  assert.equal(
    snapshot.generated.sources.every((source) => source.license === 'AGPL-3.0-or-later'),
    true,
  );
});

void test('generated snapshot preserves authoritative optional and rest parameters', () => {
  const snapshot = createDefaultLanguageDatabase().getSnapshot();
  const lfo = snapshot.generated.symbols.find((symbol) => symbol.longName === 'lfo');
  const cat = snapshot.generated.symbols.find((symbol) => symbol.longName === 'cat');

  assert.ok(lfo !== undefined);
  assert.equal(
    lfo.parameters.find((parameter) => parameter.name === 'config.rate')?.optional,
    true,
  );
  assert.match(lfo.signatures?.[0]?.label ?? '', /config\.rate\?: number \| Pattern/);

  assert.ok(cat !== undefined);
  assert.equal(cat.parameters[0]?.rest, true);
  assert.equal(cat.signatures?.[0]?.label, 'cat(...items: any)');
});

void test('generated signatures group overloads and deduplicate identical records', () => {
  const first: GeneratedMetadataSnapshot['symbols'][number] = {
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
  };
  const second: typeof first = {
    ...first,
    signatures: [
      {
        label: 'pick(value: string, mode?: string)',
        parameters: [{ label: 'value: string' }, { label: 'mode?: string', optional: true }],
        source: 'catalog',
      },
    ],
  };
  const generated: GeneratedMetadataSnapshot = {
    schemaVersion: 1,
    id: 'strudel-generated-overloads',
    strudelVersion: 'test',
    sources: [],
    symbols: [first, second, first],
  };
  const database = createLanguageDatabase({
    versions: [{ generated, manual: { schemaVersion: 1, entries: [] } }],
  });
  const record = database.getGlobalRecord('pick');

  assert.equal(record?.signatures, undefined);
  assert.deepEqual(
    record?.generatedSignatures?.map((signature) => signature.label),
    ['pick(value: number)', 'pick(value: string, mode?: string)'],
  );
});

void test('language database serves offline global and pattern method metadata', () => {
  const database = createDefaultLanguageDatabase();
  const catalog = createCatalogFromLanguageDatabase(database);

  assert.match(catalog.version, /^strudel-1\.3\.0:/);

  const globalEntry = catalog.getGlobal('s');
  assert.ok(globalEntry !== undefined);
  assert.equal(globalEntry.kind, 'function');
  assert.equal(globalEntry.type.kind, 'Function');
  assert.equal(globalEntry.type.returnType?.kind, 'Pattern');
  assert.deepEqual(globalEntry.miniNotationArguments, [0]);

  const methodEntry = catalog.getMethod('fast', PATTERN_TYPE);
  assert.ok(methodEntry !== undefined);
  assert.equal(methodEntry.kind, 'method');
  assert.equal(methodEntry.type.kind, 'PatternMethod');
  assert.equal(methodEntry.type.returnType?.kind, 'Pattern');

  assert.equal(catalog.getMethod('fast', NUMBER_TYPE), undefined);
  assert.equal(catalog.getSample('bd')?.kind, 'sample');

  const sRecord = database.getGlobalRecord('s');
  assert.ok(sRecord !== undefined);
  assert.equal(sRecord.origin, 'manual');
  assert.equal(sRecord.description?.startsWith('Select a sound / sample by name.'), true);
  assert.equal(sRecord.examples.includes('s("bd hh")'), true);
});

void test('version selection and runtime-derived entries are explicit', () => {
  const runtime: readonly RuntimeSymbolMetadata[] = [
    { name: 'bd', kind: 'sample', returnType: 'SampleName' },
    { name: 'runtimeOnly', kind: 'global', returnType: 'Pattern' },
  ];
  const alternate = {
    ...generatedMetadata,
    id: 'strudel-test',
    strudelVersion: 'test',
  } satisfies GeneratedMetadataSnapshot;

  const database = createLanguageDatabase({
    versions: [
      { generated: generatedMetadata, manual: manualSemanticSnapshot, runtime },
      { generated: alternate, manual: manualSemanticSnapshot },
    ],
    defaultVersion: generatedMetadata.id,
  });
  const catalog = createCatalogFromLanguageDatabase(database);

  assert.deepEqual(database.listVersions(), ['strudel-1.3.0', 'strudel-test']);
  assert.equal(database.getSnapshot('strudel-test').generated.strudelVersion, 'test');
  assert.throws(() => database.getSnapshot('missing'), /Unknown Strudel metadata version/);
  assert.throws(
    () =>
      createLanguageDatabase({
        versions: [
          { generated: generatedMetadata, manual: manualSemanticSnapshot },
          { generated: generatedMetadata, manual: manualSemanticSnapshot },
        ],
      }),
    /Duplicate Strudel metadata version/,
  );

  assert.equal(catalog.getSample('bd')?.type.kind, 'SampleName');
  assert.equal(catalog.getGlobal('runtimeOnly')?.type.returnType?.kind, 'Pattern');
});

void test('semantic engine consumes the generated language database', () => {
  const text = 'const pat = s("bd sd").fast(2)';
  const call: FixtureNodeSpec = {
    kind: 'callExpression',
    text: 's("bd sd")',
    children: [
      { kind: 'identifier', text: 's' },
      {
        kind: 'arguments',
        text: '("bd sd")',
        children: [{ kind: 'string', text: '"bd sd"' }],
      },
    ],
  };
  const chainedCall: FixtureNodeSpec = {
    kind: 'callExpression',
    text: 's("bd sd").fast(2)',
    children: [
      {
        kind: 'memberExpression',
        text: 's("bd sd").fast',
        children: [call, { kind: 'token', text: '.' }, { kind: 'identifier', text: 'fast' }],
      },
      {
        kind: 'arguments',
        text: '(2)',
        children: [{ kind: 'number', text: '2' }],
      },
    ],
  };
  const { document } = createFixtureDocument(text, [
    {
      kind: 'variableDeclaration',
      text,
      children: [
        { kind: 'token', text: 'const' },
        {
          kind: 'variableDeclarator',
          text: 'pat = s("bd sd").fast(2)',
          children: [
            { kind: 'identifier', text: 'pat' },
            { kind: 'token', text: '=' },
            chainedCall,
          ],
        },
      ],
    },
  ]);
  const catalog = createCatalogFromLanguageDatabase(createDefaultLanguageDatabase());
  const result = createSemanticEngine(catalog).analyze(document);
  const patSymbol = [...result.symbols.values()].find((symbol) => symbol.name === 'pat');

  assert.ok(patSymbol !== undefined);
  assert.equal(patSymbol.type.kind, 'Pattern');
  assert.equal(result.miniNotationArguments.length, 1);
  assert.equal(result.miniNotationArguments[0]?.ownerName, 's');
});

void test('indexes runtime-registered globals as pattern methods and globals', () => {
  const snapshot = createDefaultLanguageDatabase().getSnapshot();
  const sound = snapshot.generated.symbols.find((symbol) => symbol.longName === 's');
  assert.ok(sound !== undefined);
  assert.equal(sound.patternMethod, true);

  const database = createDefaultLanguageDatabase();
  assert.equal(database.getMethodRecord('s')?.name, 's');
  assert.equal(database.getMethodRecord('sound')?.aliasOf, 's');
  for (const name of ['s', 'n', 'gain', 'lpf', 'stack']) {
    assert.ok(database.getGlobalRecord(name) !== undefined, `${name} missing as a global`);
    assert.ok(database.getMethodRecord(name) !== undefined, `${name} missing as a method`);
  }
  assert.equal(database.getMethodRecord('sine'), undefined);
});

void test('indexes the complete pinned runtime Pattern method inventory', () => {
  const database = createDefaultLanguageDatabase();

  // Documented instance doclets were excluded by the static-only rule.
  for (const name of ['struct', 'mask', 'reset', 'restart', 'hush', 'choose', 'midi', 'fmap']) {
    assert.ok(database.getMethodRecord(name) !== undefined, `${name} missing as a method`);
  }

  // Documented globals registered by packages the generator did not import.
  for (const name of [
    'spectrum',
    'scope',
    'fscope',
    'pianoroll',
    'pick',
    'scale',
    'voicing',
    'csoundm',
  ]) {
    assert.ok(database.getMethodRecord(name) !== undefined, `${name} missing as a method`);
  }

  // Public inline widgets and other runtime facts with no reference JSDoc.
  for (const name of [
    '_spectrum',
    '_scope',
    '_pianoroll',
    '_punchcard',
    '_spiral',
    '_pitchwheel',
    '_add',
    '_mul',
    'fft',
    'analyze',
    'play',
    'soundfont',
  ]) {
    assert.ok(database.getMethodRecord(name) !== undefined, `${name} missing as a method`);
  }

  const inlineSpectrum = database.getMethodRecord('_spectrum');
  assert.ok(inlineSpectrum !== undefined);
  assert.match(inlineSpectrum.description ?? '', /Inline variant/);

  const plainAdd = database.getMethodRecord('_add');
  assert.ok(plainAdd !== undefined);
  assert.match(plainAdd.description ?? '', /plain-value variant/);

  // These names do not exist on the pinned Pattern.prototype.
  for (const name of ['_fscope', '_tscope', '_sound', '_lpf', '_gain']) {
    assert.equal(database.getMethodRecord(name), undefined, `${name} must not be invented`);
  }
});

void test('indexes unambiguous generated synonyms and curated signatures', () => {
  const database = createDefaultLanguageDatabase();
  const sound = database.getGlobalRecord('sound');
  assert.ok(sound !== undefined);
  assert.equal(sound.aliasOf, 's');
  assert.equal(sound.name, 'sound');

  const density = database.getMethodRecord('density');
  assert.ok(density !== undefined);
  assert.equal(density.aliasOf, undefined);
  assert.equal(density.generatedSignatures?.[0]?.label, 'density(density: number | Pattern)');

  assert.equal(database.getGlobalRecord('ir'), undefined);
  assert.equal(database.getGlobalRecord('dt'), undefined);

  assert.equal(database.getGlobalRecord('s')?.signatures?.[0]?.label, 's(sound: string | Pattern)');
  assert.equal(database.getMethodRecord('euclid')?.signatures?.[0]?.parameters.length, 2);
  assert.equal(database.getGlobalRecord('stack')?.signatures?.[0]?.parameters[0]?.rest, true);
});

void test('curated signatures record pinned source provenance', () => {
  const curated = manualSemanticSnapshot.entries.filter((entry) => entry.signatures !== undefined);
  // 18 pinned-signature entries plus 22 upstream web-REPL precision overrides (ADR-188).
  assert.equal(curated.length, 40);
  assert.equal(
    curated.reduce((count, entry) => count + (entry.signatures?.length ?? 0), 0),
    40,
  );

  for (const entry of curated) {
    for (const signature of entry.signatures ?? []) {
      assert.ok(signature.provenance !== undefined, `${entry.longName} lacks provenance`);
      assert.ok(signature.provenance.length > 0, `${entry.longName} has empty provenance`);
      assert.equal(
        signature.provenance.some(
          (record) =>
            record.startsWith('@strudel/core@1.2.6 ') ||
            record.startsWith('@strudel/reference@1.2.2 ') ||
            record.startsWith('23e2663873b3 packages/'),
        ),
        true,
        `${entry.longName} lacks a pinned source reference`,
      );
    }
  }

  const database = createDefaultLanguageDatabase();
  assert.equal(database.getGlobalRecord('scale')?.signatures?.[0]?.label, 'scale(scale: string)');
  assert.equal(
    database.getGlobalRecord('lpf')?.signatures?.[0]?.provenance?.[0],
    '@strudel/core@1.2.6 controls.mjs:1190-1204 JSDoc @param frequency; lpq is a mini-notation control, not a positional argument',
  );
  assert.equal(database.getMethodRecord('echo')?.signatures?.[0]?.parameters.length, 3);
  assert.equal(database.getMethodRecord('rev')?.signatures?.[0]?.label, 'rev()');
  assert.equal(
    database.getMethodRecord('sound')?.signatures?.[0]?.label,
    's(sound: string | Pattern)',
  );
  assert.equal(
    manualSemanticSnapshot.entries.find((entry) => entry.longName === 'note')?.signatures,
    undefined,
  );
});

void test('generated deprecation metadata reaches language records', () => {
  const database = createDefaultLanguageDatabase();
  const snapshot = database.getSnapshot();

  assert.deepEqual(
    snapshot.generated.symbols
      .filter((symbol) => symbol.deprecated === true)
      .map((symbol) => symbol.longName),
    ['cpm'],
  );

  const deprecated = database.getGlobalRecord('cpm');
  assert.ok(deprecated !== undefined);
  assert.equal(deprecated.deprecated, true);
  assert.match(deprecated.description ?? '', /cycles per minute/);

  const current = database.getGlobalRecord('speed');
  assert.ok(current !== undefined);
  assert.equal(current.deprecated, undefined);
});
