import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { reference } from '@strudel/reference';
import { format, resolveConfig } from 'prettier';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '..');
const defaultOutput = join(repositoryRoot, 'src', 'languageDatabase', 'generated.ts');

const expectedSources = [
  {
    packageName: '@strudel/reference',
    version: '1.2.2',
    tarball: 'https://registry.npmjs.org/@strudel/reference/-/reference-1.2.2.tgz',
    integrity:
      'sha512-1zJwv4U2NVWhw/T2fDL6XJjSKi8ltetw9qX79Lum51g7x0CX1naf6imbkdBzS7QKYyKnUYyHCtxsgFIKyGyiDg==',
    role: 'record-source',
  },
  {
    packageName: '@strudel/core',
    version: '1.2.6',
    tarball: 'https://registry.npmjs.org/@strudel/core/-/core-1.2.6.tgz',
    integrity:
      'sha512-FA5Kxv3U+UhNRLIeuEpXck2o2J5AjHZbkAdSAK9Q2N3Az1G9Vnc+bXXfgDFyY3yRH9mXXQvTerz8jr876pGGng==',
    role: 'integrity-input',
  },
  {
    packageName: '@strudel/mini',
    version: '1.2.6',
    tarball: 'https://registry.npmjs.org/@strudel/mini/-/mini-1.2.6.tgz',
    integrity:
      'sha512-I5GFPLHI3TPcJuD2RdDcurA+lTogaSQ0TB+EimKTgEtSAbU6ZMEkSUOXZIFO5eaAcJcMucgKaBcmTKpD4oZjPA==',
    role: 'integrity-input',
  },
  {
    packageName: '@strudel/transpiler',
    version: '1.2.6',
    tarball: 'https://registry.npmjs.org/@strudel/transpiler/-/transpiler-1.2.6.tgz',
    integrity:
      'sha512-NzmyQDS4BqjafOPzHGFowxILDx3ZRAPD47YszxNaPB7PggMA2rMo9t3rLz80G0GxA0ZAyMbVMR3px9jDWnJ5hg==',
    role: 'integrity-input',
  },
  ...[
    [
      'tonal',
      'sha512-I2ev0IJFmqvDt/vFkL8vIDXNanK5EZF+MNhlio3nHt1d6ngZZJyCNzC1OxoaiQKxZNN7+mpGIC3Cx/zcBC3weQ==',
    ],
    [
      'xen',
      'sha512-eIeejbfm98KyVeejOMlS5oCV1tPA9n+OVpeuKkER+RiuESxVMsE1IBrr8lS4Eq4XA0fZVD6NX1Oj0StIO/KxPA==',
    ],
    [
      'draw',
      'sha512-7UPJ4xgDi2bt12KWSVAEt4rZjcOajxhHBJikvNA3LQT5IA/FTfD+TRSNu0CSB7zhmFM0Njgq6t7ttgsC8fdKCg==',
    ],
    [
      'webaudio',
      'sha512-4LnyNvyeAXYNmXQGGw2f0chIkDr9Rbwo+SK6Y0p8C3W8juDiOfKq2ihSVph95yaBBPRYFJ5Kttj1kLknRHYsog==',
    ],
    [
      'midi',
      'sha512-H3heSKnfjrAfWZB7zoFdq3fsA4pepxYWHTRmSy4/vsukyvXxK/NoOyRRKS0dIysu/n8dvdX8D+j3IIIGrAiQQg==',
    ],
    [
      'osc',
      'sha512-IBXOzS31T8z7XN6d7LtsH8v8TAFGpue/pPV5NW9iYM8W0k5mLHA6bRHi5VmrC7r/gDsyzA5XOCXOnF/iDL+Ikg==',
    ],
    [
      'mqtt',
      'sha512-hCeZtvFEk0aZyAK1IPy54lkETwjMa/orTxzljlCAtO2IJBgOvmEkEt6MvRiU2q2GcgLZHma1ujjR2QwOwGhPhg==',
    ],
    [
      'serial',
      'sha512-vaTkuMvIedBryfPOMLzM3lG1r0RfDDuA4fL8S6Ocsu/B2q6CDs7S96n/4XC++YDqvqqa8sfjOUwRd84M05qVbQ==',
    ],
    [
      'soundfonts',
      'sha512-F7eBhohkCXCMo8WiufSAhD3JCfL5GTgCh9RlOJVT+1swiFeIss1vUAWJR3WjonB6moL8BiuNpcYOqO6i6cFy4A==',
    ],
    [
      'csound',
      'sha512-R01zVcguT6DY6ixlk5hqkN+iKgVTS7IBi0xLtZWTM/2Zw/TpU3HZDREptVyhrtvtOqx60lGLwVNcnfeZGdlBOQ==',
    ],
    [
      'codemirror',
      'sha512-zjKbnbnOY40dlIAQu1poq28rcngYliLsuDwXXVnJsaXzCZSVuXEOMq91LqY4IGz/2QUOIDGm663ziz6Nb4IXeg==',
    ],
    [
      'web',
      'sha512-e6VltuX90zZz8JVe1FtN23DCaXA9p8zGDakp5OuUb5kZ5hC6cySFkkOsHdGC6dJ0EAsZSCKXMihRxgk9GhBwKA==',
    ],
  ].map(([packageName, integrity]) => ({
    packageName: `@strudel/${packageName}`,
    version: '1.2.6',
    tarball: `https://registry.npmjs.org/@strudel/${packageName}/-/${packageName}-1.2.6.tgz`,
    integrity,
    role: 'pattern-method-input',
  })),
];

function parseOutputPath(argv) {
  const args = [...argv];
  const outputIndex = args.indexOf('--output');
  let outputPath = defaultOutput;

  if (outputIndex >= 0) {
    const value = args[outputIndex + 1];
    if (value === undefined) {
      throw new Error('--output requires a file path');
    }
    outputPath = resolve(value);
    args.splice(outputIndex, 2);
  }

  if (args.length > 0) {
    throw new Error(`Unexpected arguments: ${args.join(' ')}`);
  }

  return outputPath;
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function verifyPinnedSources(lock) {
  const sources = [];

  for (const expected of expectedSources) {
    const lockEntry = lock.packages?.[`node_modules/${expected.packageName}`];
    if (lockEntry === undefined) {
      throw new Error(`Missing package-lock entry for ${expected.packageName}`);
    }
    if (lockEntry.version !== expected.version) {
      throw new Error(
        `Version drift for ${expected.packageName}: expected ${expected.version}, found ${lockEntry.version}`,
      );
    }
    if (lockEntry.integrity !== expected.integrity) {
      throw new Error(`Integrity drift for ${expected.packageName}`);
    }

    const packagePath = join(repositoryRoot, 'node_modules', expected.packageName, 'package.json');
    const packageMetadata = readJson(packagePath);
    if (packageMetadata.version !== expected.version) {
      throw new Error(`Installed version drift for ${expected.packageName}`);
    }
    if (packageMetadata.license !== 'AGPL-3.0-or-later') {
      throw new Error(`Unexpected licence for ${expected.packageName}: ${packageMetadata.license}`);
    }
    if (packageMetadata.repository?.url !== 'git+https://codeberg.org/uzu/strudel.git') {
      throw new Error(`Unexpected repository provenance for ${expected.packageName}`);
    }

    sources.push({
      packageName: expected.packageName,
      version: expected.version,
      tarball: expected.tarball,
      integrity: expected.integrity,
      license: packageMetadata.license,
      repository: packageMetadata.repository.url,
      role: expected.role,
    });
  }

  return sources;
}

function compareStrings(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

function stripHtml(value) {
  if (typeof value !== 'string') {
    return undefined;
  }

  const text = value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

  return text === '' ? undefined : text;
}

function normalizeKind(kind) {
  switch (kind) {
    case 'function':
    case 'member':
    case 'constant':
    case 'class':
    case 'package':
      return kind;
    default:
      return 'value';
  }
}

function normalizeScope(scope) {
  switch (scope) {
    case 'global':
    case 'static':
    case 'instance':
    case 'inner':
      return scope;
    default:
      return 'unknown';
  }
}

function formatSignatureParameter(parameter) {
  const prefix = parameter.rest === true ? '...' : '';
  const name = parameter.name ?? 'arg';
  const suffix = parameter.optional === true && parameter.rest !== true ? '?' : '';
  const types = parameter.types.join(' | ');
  return types === '' ? `${prefix}${name}${suffix}` : `${prefix}${name}${suffix}: ${types}`;
}

function signatureFromParameters(name, parameters) {
  return {
    label: `${name}(${parameters.map(formatSignatureParameter).join(', ')})`,
    parameters: parameters.map((parameter) => ({
      label: formatSignatureParameter(parameter),
      ...(parameter.description === undefined ? {} : { documentation: parameter.description }),
      ...(parameter.optional === true ? { optional: true } : {}),
      ...(parameter.rest === true ? { rest: true } : {}),
    })),
    source: 'catalog',
  };
}

function inferReturnType(doc) {
  const tokens = [];

  for (const value of doc.returns ?? []) {
    tokens.push(...(value.type?.names ?? []));
    tokens.push(stripHtml(value.description) ?? '');
  }

  const text = tokens.join(' ').toLowerCase();
  if (/\bpattern\b/.test(text)) {
    return 'Pattern';
  }
  if (/\bnumber\b/.test(text)) {
    return 'Number';
  }
  if (/\bstring\b/.test(text)) {
    return 'String';
  }
  if (/\bboolean\b/.test(text)) {
    return 'Boolean';
  }
  if (/\barray\b/.test(text)) {
    return 'Array';
  }
  if (/\bobject\b/.test(text)) {
    return 'Object';
  }
  return 'Unknown';
}

/**
 * Strudel registers controls, pattern functions, visualizers, runtime-injected
 * names and draw/xen/tonal helpers at runtime. Reference JSDoc does not record
 * `@memberof Pattern` or a return type for registered globals, so the pinned
 * runtime modules are authoritative for Pattern membership, Pattern-returning
 * names and registered global functions. `isControlName` excludes prototype
 * methods such as `drawLine` that genuinely do not return a Pattern.
 *
 * Method membership is extracted across all pinned packages by a short-lived
 * child process so package output cannot reach the LSP stdio transport (ADR-167).
 */
async function collectRuntimeFacts(extractedMethods) {
  const coreRoot = join(repositoryRoot, 'node_modules', '@strudel', 'core');
  const patternModule = pathToFileURL(join(coreRoot, 'pattern.mjs')).href;
  const controlsModule = pathToFileURL(join(coreRoot, 'controls.mjs')).href;
  const evaluateModule = pathToFileURL(join(coreRoot, 'evaluate.mjs')).href;
  const { Pattern } = await import(patternModule);
  const { isControlName } = await import(controlsModule);
  const { strudelScope } = await import(evaluateModule);
  const prototypeNames = Object.getOwnPropertyNames(Pattern.prototype);
  const extractedNames = Object.keys(extractedMethods);
  const registeredScopeNames = new Set(Object.keys(strudelScope));
  // `drawLine` is the only pinned prototype method whose reference record is
  // not Pattern-returning; it logs a drawing and must keep its own type.
  const nonPatternPrototypeMethods = new Set(['drawLine']);
  return {
    patternMethods: new Set(extractedNames),
    patternReturningNames: new Set([
      ...prototypeNames.filter((name) => !nonPatternPrototypeMethods.has(name)),
      ...registeredScopeNames,
      ...extractedNames.filter((name) => !nonPatternPrototypeMethods.has(name)),
    ]),
    registeredScopeNames,
    controlNames: new Set(prototypeNames.filter(isControlName)),
  };
}

/**
 * Child-process extraction of Pattern registrations from every pinned
 * `@strudel@1.2.6` package (ADR-167). The child applies the ADR-124 hook path.
 */
function extractPatternMethods() {
  const extractor = join(scriptDirectory, 'extract-pattern-methods.mjs');
  const output = execFileSync(process.execPath, [extractor], {
    cwd: repositoryRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const prefix = 'STRUDEL_PATTERN_METHODS=';
  const line = output
    .split('\n')
    .reverse()
    .find((value) => value.startsWith(prefix));
  if (line === undefined) {
    throw new Error('Pattern method extractor produced no result');
  }
  const result = JSON.parse(line.slice(prefix.length));
  if (result.schemaVersion !== 1 || result.extractorRevision !== 1) {
    throw new Error(`Unsupported pattern method extractor result: ${JSON.stringify(result)}`);
  }
  if (Object.keys(result.methods).length < 1000) {
    throw new Error('Pattern method extractor returned an incomplete inventory');
  }
  return result.methods;
}

const inlineWidgetMethods = new Set([
  '_pianoroll',
  '_pitchwheel',
  '_punchcard',
  '_scope',
  '_spectrum',
  '_spiral',
]);

function referenceIndexes(docs) {
  const byName = new Map();
  const aliases = new Map();
  const owners = new Map();

  for (const doc of docs) {
    if (typeof doc.name !== 'string' || doc.name === '') {
      continue;
    }
    const records = byName.get(doc.name) ?? [];
    records.push(doc);
    byName.set(doc.name, records);
    for (const synonym of doc.synonyms ?? []) {
      const candidates = owners.get(synonym) ?? new Set();
      candidates.add(doc.name);
      owners.set(synonym, candidates);
    }
  }
  for (const [alias, candidates] of owners) {
    if (candidates.size === 1) {
      aliases.set(alias, [...candidates][0]);
    }
  }
  return { byName, aliases };
}

function runtimeMethodSymbol(name, origin, indexes, existingLongNames) {
  // A documented synonym stays an alias of its canonical record so the
  // database resolves it in both namespaces (e.g. sound -> s).
  if (indexes.byName.has(name) || indexes.aliases.has(name)) {
    return undefined;
  }
  const longName = `Pattern.${name}`;
  if (existingLongNames.has(longName)) {
    return undefined;
  }

  const baseName = name.startsWith('_') ? name.slice(1) : undefined;
  const baseDoc =
    (baseName === undefined ? undefined : indexes.byName.get(baseName)?.[0]) ??
    (indexes.aliases.has(name) ? indexes.byName.get(indexes.aliases.get(name))?.[0] : undefined) ??
    (baseName !== undefined && indexes.aliases.has(baseName)
      ? indexes.byName.get(indexes.aliases.get(baseName))?.[0]
      : undefined);
  const tier = inlineWidgetMethods.has(name)
    ? 'inline-widget'
    : name.startsWith('_')
      ? 'plain-variant'
      : 'runtime-only';
  const description =
    baseDoc?.description === undefined ? undefined : stripHtml(baseDoc.description);
  const source = `@strudel/${origin.packageName}/${origin.module}`;

  let documentation;
  if (tier === 'inline-widget' && description !== undefined) {
    documentation = `Inline variant of \`${baseName}\`: ${description} With the \`_\` prefix, the visual renders inside the code editor and multiple visuals can be active; without it, it renders to the page background.`;
  } else if (tier === 'plain-variant' && description !== undefined) {
    documentation = `Internal plain-value variant of \`${baseName}\`: ${description} This runtime-generated variant applies the operation directly to plain values without patternifying its arguments.`;
  } else if (description !== undefined) {
    documentation = `Runtime Pattern method registered by ${source}: ${description}`;
  } else {
    documentation = `Runtime Pattern method registered by ${source}. No reference JSDoc is available for this name.`;
  }

  const record = {
    name,
    longName,
    kind: 'member',
    scope: 'static',
    memberOf: 'Pattern',
    patternMethod: true,
    methodFactTier: tier,
    returnType: 'Pattern',
    examples:
      tier === 'inline-widget' && baseDoc !== undefined ? [...(baseDoc.examples ?? [])] : [],
    parameters:
      baseDoc === undefined
        ? []
        : (baseDoc.params ?? []).map((parameter) => {
            const entry = { types: parameter.type?.names ?? [] };
            if (typeof parameter.name === 'string' && parameter.name !== '') {
              entry.name = parameter.name;
            }
            const parameterDescription = stripHtml(parameter.description);
            if (parameterDescription !== undefined) {
              entry.description = parameterDescription;
            }
            if (parameter.optional === true) {
              entry.optional = true;
            }
            if (parameter.variable === true) {
              entry.rest = true;
            }
            return entry;
          }),
    returns: [],
    synonyms: [],
    description: documentation,
    sourceFile: source,
  };
  if (origin.line !== undefined) {
    record.sourceLine = origin.line;
  }
  if (record.parameters.length > 0) {
    record.signatures = [signatureFromParameters(name, record.parameters)];
  }
  return record;
}

function toSymbol(doc, runtime) {
  if (typeof doc.name !== 'string' || doc.name === '') {
    return undefined;
  }

  const symbol = {
    name: doc.name,
    longName: typeof doc.longname === 'string' ? doc.longname : doc.name,
    kind: normalizeKind(doc.kind),
    scope: normalizeScope(doc.scope),
    returnType: runtime.patternReturningNames.has(doc.name) ? 'Pattern' : inferReturnType(doc),
    examples: Array.isArray(doc.examples) ? doc.examples : [],
    parameters: (doc.params ?? []).map((parameter) => {
      const entry = {
        types: parameter.type?.names ?? [],
      };
      const name = parameter.name;
      const description = stripHtml(parameter.description);
      if (typeof name === 'string' && name !== '') {
        entry.name = name;
      }
      if (description !== undefined) {
        entry.description = description;
      }
      if (parameter.optional === true) {
        entry.optional = true;
      }
      if (parameter.variable === true) {
        entry.rest = true;
      }
      return entry;
    }),
    returns: (doc.returns ?? []).map((value) => {
      const entry = {
        types: value.type?.names ?? [],
      };
      const description = stripHtml(value.description);
      if (description !== undefined) {
        entry.description = description;
      }
      return entry;
    }),
    synonyms: Array.isArray(doc.synonyms) ? [...doc.synonyms] : [],
  };

  if (symbol.parameters.length > 0) {
    symbol.signatures = [signatureFromParameters(symbol.name, symbol.parameters)];
  }

  const description = stripHtml(doc.description);
  if (description !== undefined) {
    symbol.description = description;
  }
  if (typeof doc.memberof === 'string' && doc.memberof !== '') {
    symbol.memberOf = doc.memberof;
  }
  if (symbol.scope === 'global' && runtime.patternMethods.has(symbol.name)) {
    symbol.patternMethod = true;
  }
  if (symbol.scope !== 'global' && runtime.registeredScopeNames.has(symbol.name)) {
    symbol.runtimeGlobal = true;
  }
  if (doc.deprecated === true) {
    symbol.deprecated = true;
  }
  if (typeof doc.meta?.filename === 'string' && doc.meta.filename !== '') {
    symbol.sourceFile = doc.meta.filename;
  }
  if (Number.isInteger(doc.meta?.lineno)) {
    symbol.sourceLine = doc.meta.lineno;
  }

  return symbol;
}

function createSnapshot(sources, runtime, methodOrigins) {
  const symbols = reference.docs
    .map((doc) => toSymbol(doc, runtime))
    .filter((symbol) => symbol !== undefined);
  const indexes = referenceIndexes(reference.docs);
  const existingLongNames = new Set(symbols.map((symbol) => symbol.longName));

  for (const [name, origin] of Object.entries(methodOrigins)) {
    const record = runtimeMethodSymbol(name, origin, indexes, existingLongNames);
    if (record !== undefined) {
      symbols.push(record);
      existingLongNames.add(record.longName);
    }
  }

  symbols.sort(
    (left, right) =>
      compareStrings(left.longName, right.longName) || compareStrings(left.name, right.name),
  );

  return {
    schemaVersion: 1,
    id: 'strudel-1.2.6',
    strudelVersion: '1.2.6',
    sources,
    symbols,
  };
}

async function main() {
  const outputPath = parseOutputPath(process.argv.slice(2));
  const lock = readJson(join(repositoryRoot, 'package-lock.json'));
  const sources = verifyPinnedSources(lock);
  const methodOrigins = extractPatternMethods();
  const runtime = await collectRuntimeFacts(methodOrigins);
  const snapshot = createSnapshot(sources, runtime, methodOrigins);

  // A large inline object literal makes TypeScript build an unrepresentable
  // union (TS2590). The snapshot is authoritative JSON from the pinned inputs;
  // parse it with one explicit boundary type instead.
  const snapshotJson = JSON.stringify(snapshot);
  const chunks = snapshotJson.match(/[\s\S]{1,4000}/g) ?? [snapshotJson];
  const chunkLiterals = chunks.map((chunk) => `  ${JSON.stringify(chunk)},`).join('\n');
  const source = `import type { GeneratedMetadataSnapshot } from './types.js';\n\nconst snapshotJson = [\n${chunkLiterals}\n].join('');\n\nexport const generatedMetadata = JSON.parse(snapshotJson) as GeneratedMetadataSnapshot;\n`;
  const prettierConfig = (await resolveConfig(defaultOutput)) ?? {};
  const formatted = await format(source, {
    ...prettierConfig,
    filepath: defaultOutput,
  });

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, formatted, 'utf8');
  console.log(`Generated ${outputPath} from ${snapshot.symbols.length} reference records`);
}

await main();
