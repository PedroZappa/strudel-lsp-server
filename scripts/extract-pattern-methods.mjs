import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Build-time extraction of Pattern.prototype registrations from the pinned
 * @strudel packages. Runs in a short-lived child process so package stdout,
 * stderr and globalThis side effects never reach the LSP stdio transport.
 *
 * This is an implementation of the path recorded in ADR-124, extended by the
 * ADR for the complete method inventory: only the two exact specifier rewrites
 * below are applied, no upstream file is edited, and REPL packages are never
 * imported because their names are injected dynamically during evaluate().
 */

const sentinel = 'STRUDEL_PATTERN_METHODS=';
const extractorRevision = 1;

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '..');
const nodeModules = join(repositoryRoot, 'node_modules');
const packageRoot = (name) => join(nodeModules, '@strudel', name);
const moduleUrl = (name, file) => pathToFileURL(join(packageRoot(name), file)).href;

const coreSource = pathToFileURL(join(packageRoot('core'), 'index.mjs')).href;
const kabelsalatPath = join(nodeModules, '@kabelsalat', 'web', 'dist', 'index.mjs');
const kabelsalatSource = pathToFileURL(kabelsalatPath).href;

if (
  !readFileSync(join(packageRoot('core'), 'index.mjs'), 'utf8').includes(
    "export * from './pattern.mjs'",
  )
) {
  throw new Error('ADR-124 core source check failed: pattern.mjs re-export missing');
}
if (!readFileSync(kabelsalatPath, 'utf8').includes('SalatRepl')) {
  throw new Error('ADR-124 @kabelsalat/web ESM check failed: SalatRepl export missing');
}

const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@strudel/core') {
      return { url: coreSource, shortCircuit: true };
    }
    if (specifier === '@kabelsalat/web') {
      return { url: kabelsalatSource, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
});

const modules = [
  ['core', 'pattern.mjs'],
  ['core', 'controls.mjs'],
  ['core', 'euclid.mjs'],
  ['core', 'pick.mjs'],
  ['core', 'signal.mjs'],
  ['core', 'impure.mjs'],
  ['core', 'speak.mjs'],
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
  ['webaudio', 'supradough.mjs'],
  ['webaudio', 'webaudio.mjs'],
  ['midi', 'midi.mjs'],
  ['osc', 'osc.mjs'],
  ['mqtt', 'mqtt.mjs'],
  ['serial', 'serial.mjs'],
  ['codemirror', 'widget.mjs'],
];

const methods = new Map();
let prototypeNames = () => [];

for (const [packageName, file] of modules) {
  const before =
    packageName === 'core' && file === 'pattern.mjs' ? undefined : new Set(prototypeNames());
  if (before === undefined) {
    const { Pattern } = await import(moduleUrl(packageName, file));
    prototypeNames = () => Object.getOwnPropertyNames(Pattern.prototype);
    for (const name of prototypeNames()) {
      methods.set(name, { packageName, module: file, evidence: 'runtime' });
    }
    continue;
  }
  await import(moduleUrl(packageName, file));
  for (const name of prototypeNames()) {
    if (!before.has(name) && !methods.has(name)) {
      methods.set(name, { packageName, module: file, evidence: 'runtime' });
    }
  }
}

/**
 * Three packages cannot be imported in Node without browser-only globals or
 * Vite `?raw` imports. Their registrations are recovered from explicit source
 * assignments with recorded source lines; `register()` arity is derived from
 * the callback parameter count using the same rule as core's register().
 */
const staticModules = [
  ['csound', 'index.mjs', 22],
  ['soundfonts', 'sfumato.mjs', 5],
  ['web', 'web.mjs', 48],
  ['codemirror', 'codemirror.mjs', 386],
];

for (const [packageName, file, line] of staticModules) {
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
      line: lineIndex + 1 || line,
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
