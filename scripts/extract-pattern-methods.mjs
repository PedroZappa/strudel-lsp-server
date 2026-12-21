import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Build-time extraction of Pattern.prototype registrations from the pinned
 * Strudel packages. Runs in a short-lived child process so package stdout,
 * stderr and globalThis side effects never reach the LSP stdio transport.
 *
 * Implements the ADR-124 hook path, extended for the 1.3.0 @strudel/pattern
 * split: both @strudel/core and @strudel/pattern are rewritten to their declared
 * ESM source entry points so all packages share one Pattern class. The
 * @kabelsalat/web rewrite applies only when that older transitive package is
 * installed. No upstream file is edited and REPL packages are never imported.
 */

const sentinel = 'STRUDEL_PATTERN_METHODS=';
const extractorRevision = 2;

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '..');
const nodeModules = join(repositoryRoot, 'node_modules');
const packageRoot = (name) => join(nodeModules, '@strudel', name);
const moduleUrl = (name, file) => pathToFileURL(join(packageRoot(name), file)).href;

const coreSource = pathToFileURL(join(packageRoot('core'), 'index.mjs')).href;
const patternSource = pathToFileURL(join(packageRoot('pattern'), 'index.mjs')).href;
const kabelsalatPath = join(nodeModules, '@kabelsalat', 'web', 'dist', 'index.mjs');

if (
  !readFileSync(join(packageRoot('pattern'), 'index.mjs'), 'utf8').includes(
    "export * from './pattern.mjs'",
  )
) {
  throw new Error('ADR-124 pattern source check failed: pattern.mjs re-export missing');
}
if (
  !readFileSync(join(packageRoot('core'), 'index.mjs'), 'utf8').includes(
    "export * from '@strudel/pattern'",
  )
) {
  throw new Error('ADR-124 core source check failed: @strudel/pattern re-export missing');
}

const rewrites = new Map([
  ['@strudel/core', coreSource],
  ['@strudel/pattern', patternSource],
]);
if (existsSync(kabelsalatPath)) {
  if (!readFileSync(kabelsalatPath, 'utf8').includes('SalatRepl')) {
    throw new Error('ADR-124 @kabelsalat/web ESM check failed: SalatRepl export missing');
  }
  rewrites.set('@kabelsalat/web', pathToFileURL(kabelsalatPath).href);
}

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    const rewrite = rewrites.get(specifier);
    if (rewrite !== undefined) {
      return { url: rewrite, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const modules = [
  ['pattern', 'pattern.mjs'],
  ['core', 'controls.mjs'],
  ['core', 'speak.mjs'],
  ['pattern', 'euclid.mjs'],
  ['pattern', 'pick.mjs'],
  ['pattern', 'signal.mjs'],
  ['pattern', 'impure.mjs'],
  ['tonal', 'tonal.mjs'],
  ['tonal', 'voicings.mjs'],
  ['xen', 'xen.mjs'],
  ['xen', 'tune.mjs'],
  ['draw', 'draw.mjs'],
  ['draw', 'animate.mjs'],
  ['draw', 'pianoroll.mjs'],
  ['draw', 'pitchwheel.mjs'],
  ['draw', 'spiral.mjs'],
  ['webaudio', 'scope.mjs'],
  ['webaudio', 'spectrum.mjs'],
  ['webaudio', 'webaudio.mjs'],
  ['midi', 'midi.mjs'],
  ['osc', 'osc.mjs'],
  ['mqtt', 'mqtt.mjs'],
  ['serial', 'serial.mjs'],
  ['codemirror', 'widget.mjs'],
];

const methods = new Map();
const failedModules = [];
let prototypeNames = () => [];

for (const [packageName, file] of modules) {
  const isBase = packageName === 'pattern' && file === 'pattern.mjs';
  const before = isBase ? undefined : new Set(prototypeNames());
  try {
    const loaded = await import(moduleUrl(packageName, file));
    if (isBase) {
      prototypeNames = () => Object.getOwnPropertyNames(loaded.Pattern.prototype);
      for (const name of prototypeNames()) {
        methods.set(name, { packageName, module: file, evidence: 'runtime' });
      }
      continue;
    }
    for (const name of prototypeNames()) {
      if (!before.has(name) && !methods.has(name)) {
        methods.set(name, { packageName, module: file, evidence: 'runtime' });
      }
    }
  } catch (error) {
    // Node cannot import a few browser-only packages. Their explicit source
    // assignments are recovered below with recorded line numbers.
    failedModules.push({ packageName, file, error: String(error?.message ?? error) });
  }
}

/**
 * Modules that cannot be imported in Node, plus packages whose registrations
 * are static-only. Names come from explicit `Pattern.prototype` / `register` /
 * `registerControl` source assignments with recorded line numbers; `register()`
 * arity is derived from the callback parameter count using the same rule as
 * pattern's register().
 */
const staticModules = [
  ['csound', 'index.mjs', 22],
  ['soundfonts', 'sfumato.mjs', 5],
  ['web', 'web.mjs', 76],
  ['codemirror', 'codemirror.mjs', 412],
  ...failedModules.map(({ packageName, file }) => [packageName, file, 1]),
];

for (const [packageName, file, fallbackLine] of staticModules) {
  const source = readFileSync(join(packageRoot(packageName), file), 'utf8');
  const sourceLines = source.split('\n');
  const assignments = [...source.matchAll(/Pattern\.prototype\.([A-Za-z_$][\w$]*)\s*=/g)].map(
    (match) => match[1],
  );
  const controlRegistrations = [
    ...source.matchAll(/registerControl\(\s*['"]([A-Za-z_$][\w$]*)['"]/g),
  ].map((match) => match[1]);
  const registrations = [
    ...source.matchAll(/register\(\s*['"]([A-Za-z_$][\w$]*)['"]\s*,\s*\(([^)]*)\)/g),
  ].flatMap((match) => {
    const name = match[1];
    const parameters = match[2]
      .split(',')
      .map((parameter) => parameter.trim())
      .filter((parameter) => parameter !== '');
    return parameters.length > 1 ? [name, `_${name}`] : [name];
  });

  for (const name of [...assignments, ...registrations, ...controlRegistrations]) {
    if (methods.has(name)) {
      continue;
    }
    const lookupName = name.startsWith('_') ? name.slice(1) : name;
    const lineIndex = sourceLines.findIndex((text) =>
      new RegExp(
        `Pattern\\.prototype\\.${lookupName}\\s*=|register(?:Control)?\\(\\s*['"]${lookupName}['"]`,
      ).test(text),
    );
    methods.set(name, {
      packageName,
      module: file,
      evidence: 'static',
      line: lineIndex + 1 || fallbackLine,
    });
  }
}

hooks.deregister();

const result = {
  schemaVersion: 1,
  extractorRevision,
  methods: Object.fromEntries(
    [...methods.entries()].sort((left, right) =>
      left[0] < right[0] ? -1 : left[0] > right[0] ? 1 : 0,
    ),
  ),
};

console.log(`${sentinel}${JSON.stringify(result)}`);
