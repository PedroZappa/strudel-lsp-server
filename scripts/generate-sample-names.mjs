import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { format, resolveConfig } from 'prettier';

/**
 * Deterministic build-time extraction of Strudel sound and sample names.
 *
 * Two provenance families:
 * - pinned AGPL npm packages already in package-lock.json (code-defined synth
 *   waveforms, noises, zzfx sounds and GM soundfont instrument names);
 * - name-only snapshots of the remote JSON maps loaded by the web REPL, pinned
 *   to exact GitHub commit SHAs (no audio, no sample data files are vendored).
 *
 * The generated TypeScript module is an offline JSON string literal consumed by
 * the compiled server. Network access is needed only to regenerate this file,
 * never at LSP runtime or during tests.
 */

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '..');
const defaultOutput = join(repositoryRoot, 'src', 'languageDatabase', 'sampleNames.ts');

const pinnedPackages = {
  superdough: {
    packageName: 'superdough',
    version: '1.4.0',
    integrity:
      'sha512-AGcPub70kcY2ZckoC57xJU3QzKSKJVnXt5T2Yqje0uvy2FYJd9KPc78WNrQ/Euq1v2XePatii1GSp5Xo6OTc0w==',
    license: 'AGPL-3.0-or-later',
  },
  soundfonts: {
    packageName: '@strudel/soundfonts',
    version: '1.4.0',
    integrity:
      'sha512-j0+kMnO7HPULDXbDDGbCCYXWOXrmGMblihP8OAwU3gB0iKJPmh4gCgKu+Wj0/0dIj/RUaoXYFxz91DmQIA9wog==',
    license: 'AGPL-3.0-or-later',
  },
};

const remoteSources = [
  {
    id: 'dough-tidal-drum-machines',
    repo: 'felixroos/dough-samples',
    commit: '9eacfc86ec4393e68a463ff52b01c19cfaa77f38',
    path: 'tidal-drum-machines.json',
    origin: 'sample-map',
    expectedKeys: 683,
    expectedDigest: 'sha256-0651f9335be81b75347ef4392ad3e20520c9935681d91092927f41669f240c94',
    licenseNote: 'No repository licence; mixed per-sample licences in README; name-only snapshot.',
  },
  {
    id: 'dough-piano',
    repo: 'felixroos/dough-samples',
    commit: '9eacfc86ec4393e68a463ff52b01c19cfaa77f38',
    path: 'piano.json',
    origin: 'sample-map',
    expectedKeys: 1,
    expectedDigest: 'sha256-635d7ca83500996eaf971db5e599008b730ea91f43bdeb040986806c3c04b824',
    licenseNote: 'No repository licence; name-only snapshot.',
  },
  {
    id: 'dough-dirt-samples',
    repo: 'felixroos/dough-samples',
    commit: '9eacfc86ec4393e68a463ff52b01c19cfaa77f38',
    path: 'Dirt-Samples.json',
    origin: 'sample-map',
    expectedKeys: 9,
    expectedDigest: 'sha256-045f20aa452d51b59abe3361ff75e74d6784de51e8eee9375374c1c2221bc51d',
    licenseNote: 'No repository licence; name-only snapshot.',
  },
  {
    id: 'dough-vcsl',
    repo: 'felixroos/dough-samples',
    commit: '9eacfc86ec4393e68a463ff52b01c19cfaa77f38',
    path: 'vcsl.json',
    origin: 'sample-map',
    expectedKeys: 128,
    expectedDigest: 'sha256-e4b96ea8e57a94c9797a8251f166482ffa78b9ff9702e2716a97679069ab6e78',
    licenseNote: 'No repository licence; name-only snapshot.',
  },
  {
    id: 'dough-mridangam',
    repo: 'felixroos/dough-samples',
    commit: '9eacfc86ec4393e68a463ff52b01c19cfaa77f38',
    path: 'mridangam.json',
    origin: 'sample-map',
    expectedKeys: 13,
    expectedDigest: 'sha256-f38a162b76b01924c38982e58961c4c0ef006b54441a25d057936e927d290d5b',
    licenseNote: 'No repository licence; name-only snapshot.',
  },
  {
    id: 'uzu-drumkit',
    repo: 'tidalcycles/uzu-drumkit',
    commit: '2f3e05c70ab4d73ad053a1467adec89bd27377a0',
    path: 'strudel.json',
    origin: 'sample-map',
    expectedKeys: 16,
    expectedDigest: 'sha256-b2188ca483d3201a56ffa226bbd94a595853335db06dbf08c3284074f034402b',
    licenseNote: 'Unlicense (public domain dedication); name-only snapshot.',
  },
  {
    id: 'todepond-bank-aliases',
    repo: 'todepond/samples',
    commit: 'f58b317308194e9a8523a4ccd687684375f72da5',
    path: 'tidal-drum-machines-alias.json',
    origin: 'bank-alias',
    expectedKeys: 67,
    expectedDigest: 'sha256-a4067ce3c76c491ea92f0c1382361b1590bda046d9c8713ad5d1e7b82eb20c33',
    licenseNote: 'No repository licence; name-only snapshot.',
  },
];

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function verifyPinnedPackages(lock) {
  for (const expected of Object.values(pinnedPackages)) {
    const entry = lock.packages?.[`node_modules/${expected.packageName}`];
    if (entry?.version !== expected.version || entry?.integrity !== expected.integrity) {
      throw new Error(`Pinned package drift for ${expected.packageName}`);
    }
    const manifest = readJson(
      join(repositoryRoot, 'node_modules', expected.packageName, 'package.json'),
    );
    if (manifest.version !== expected.version || manifest.license !== expected.license) {
      throw new Error(`Installed package drift for ${expected.packageName}`);
    }
  }
}

function parseArrayLiteral(source, marker) {
  const start = source.indexOf(marker);
  if (start < 0) {
    throw new Error(`Marker missing: ${marker}`);
  }
  const open = source.indexOf('[', start + marker.length);
  const close = source.indexOf(']', open);
  if (open < 0 || close < 0) {
    throw new Error(`Array literal missing after ${marker}`);
  }
  const items = [...source.slice(open, close + 1).matchAll(/['"]([A-Za-z_$][\w$]*)['"]/g)].map(
    (match) => match[1],
  );
  if (items.length === 0) {
    throw new Error(`Invalid string array literal after ${marker}`);
  }
  return items;
}

async function collectCodeDefinedNames() {
  const root = join(repositoryRoot, 'node_modules');
  const synth = readFileSync(join(root, 'superdough', 'synth.mjs'), 'utf8');
  const helpers = readFileSync(join(root, 'superdough', 'helpers.mjs'), 'utf8');
  const zzfx = readFileSync(join(root, 'superdough', 'zzfx.mjs'), 'utf8');
  const waveforms = parseArrayLiteral(synth, 'const waveforms =');
  const noises = parseArrayLiteral(helpers, 'export const noises =');
  const zzfxSounds = parseArrayLiteral(zzfx, 'export function registerZZFXSounds()');
  const gmNames = Object.keys(
    (await import(pathToFileURL(join(root, '@strudel', 'soundfonts', 'gm.mjs')).href)).default,
  );

  return [
    ...waveforms.map((name) => ({
      name,
      origin: 'synth-waveform',
      source: 'superdough@1.4.0 synth.mjs:23',
    })),
    ...noises.map((name) => ({
      name,
      origin: 'synth-noise',
      source: 'superdough@1.4.0 helpers.mjs:7',
    })),
    ...zzfxSounds.map((name) => ({
      name,
      origin: 'zzfx-synth',
      source: 'superdough@1.4.0 zzfx.mjs:82',
    })),
    ...gmNames.map((name) => ({
      name,
      origin: 'soundfont',
      source: '@strudel/soundfonts@1.4.0 gm.mjs',
    })),
  ];
}

const MAX_REMOTE_BYTES = 2 * 1024 * 1024;
const VALID_NAME = /^[A-Za-z0-9_]{1,64}$/;

async function collectRemoteNames() {
  const sources = [];
  const names = [];
  for (const remote of remoteSources) {
    const url = `https://raw.githubusercontent.com/${remote.repo}/${remote.commit}/${remote.path}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }
    const declaredLength = Number(response.headers.get('content-length'));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_REMOTE_BYTES) {
      throw new Error(`Sample map ${url} exceeds the response size limit`);
    }
    const body = Buffer.from(await response.arrayBuffer());
    if (body.length > MAX_REMOTE_BYTES) {
      throw new Error(`Sample map ${url} exceeds the response size limit`);
    }
    const digest = `sha256-${createHash('sha256').update(body).digest('hex')}`;
    if (digest !== remote.expectedDigest) {
      throw new Error(`Digest drift for ${url}: expected ${remote.expectedDigest}, got ${digest}`);
    }
    const parsed = JSON.parse(body.toString('utf8'));
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`Unexpected JSON root in ${url}`);
    }
    const keys = Object.keys(parsed).filter((key) => key !== '_base' && key.length > 0);
    if (keys.length !== remote.expectedKeys) {
      throw new Error(
        `Sample map key drift for ${url}: expected ${remote.expectedKeys}, got ${keys.length}`,
      );
    }
    for (const name of keys) {
      if (!VALID_NAME.test(name)) {
        throw new Error(`Unexpected sample key ${JSON.stringify(name)} in ${url}`);
      }
    }
    const source = `${remote.repo}@${remote.commit.slice(0, 12)} ${remote.path}`;
    sources.push({
      id: remote.id,
      repo: remote.repo,
      commit: remote.commit,
      path: remote.path,
      url,
      digest,
      origin: remote.origin,
      licenseNote: remote.licenseNote,
      count: keys.length,
    });
    for (const name of keys) {
      names.push({ name, origin: remote.origin, source });
    }
  }
  return { sources, names };
}

function parseOutputPath(argv) {
  const index = argv.indexOf('--output');
  if (index < 0) {
    return defaultOutput;
  }
  const value = argv[index + 1];
  if (value === undefined) {
    throw new Error('--output requires a file path');
  }
  return resolve(value);
}

async function main() {
  const args = process.argv.slice(2);
  const checkOnly = args.includes('--check');
  const outputPath = parseOutputPath(args.filter((arg) => arg !== '--check'));
  const lock = readJson(join(repositoryRoot, 'package-lock.json'));
  verifyPinnedPackages(lock);
  const codeDefined = await collectCodeDefinedNames();
  const remote = await collectRemoteNames();

  const byName = new Map();
  for (const entry of [...codeDefined, ...remote.names]) {
    if (!byName.has(entry.name)) {
      byName.set(entry.name, entry);
    }
  }
  const names = [...byName.values()].sort((left, right) =>
    left.name < right.name ? -1 : left.name > right.name ? 1 : 0,
  );
  const snapshot = {
    schemaVersion: 1,
    id: 'strudel-samples-2026-12-25',
    packages: Object.values(pinnedPackages),
    sources: remote.sources,
    names,
  };

  // A large inline object literal makes TypeScript build an unrepresentable
  // union (TS2590). Use one explicit boundary type with a chunked JSON string.
  const snapshotJson = JSON.stringify(snapshot);
  const chunks = snapshotJson.match(/[\s\S]{1,4000}/g) ?? [snapshotJson];
  const chunkLiterals = chunks.map((chunk) => `  ${JSON.stringify(chunk)},`).join('\n');
  const source = `import type { GeneratedSampleNameSnapshot } from './types.js';\n\nconst snapshotJson = [\n${chunkLiterals}\n].join('');\n\nexport const generatedSampleNames = JSON.parse(snapshotJson) as GeneratedSampleNameSnapshot;\n`;
  const prettierConfig = (await resolveConfig(defaultOutput)) ?? {};
  const formatted = await format(source, { ...prettierConfig, filepath: defaultOutput });

  if (checkOnly) {
    const committed = readFileSync(outputPath, 'utf8');
    if (committed !== formatted) {
      throw new Error(`Sample-name snapshot drift in ${outputPath}; run npm run generate:samples`);
    }
    console.log(
      `Sample-name snapshot check passed: ${names.length} unique names from ${remote.sources.length} pinned remote maps`,
    );
    return;
  }

  writeFileSync(outputPath, formatted, 'utf8');
  console.log(
    `Generated ${outputPath}: ${names.length} unique sample names from ${remote.sources.length} remote maps and pinned packages`,
  );
}

await main();
