import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const target = resolve(
  process.argv[2] ?? join(repositoryRoot, 'node_modules', 'typedoc', 'dist', 'node-utils.js'),
);

const vulnerableInit = `  const mini = new Minimatch2(pattern);
  const shouldIncludeNodeModules = pattern.includes("node_modules");`;
const patchedInit = `  const mini = new Minimatch2(pattern);
  const recurseMini = new Minimatch2(pattern, { flipNegate: true });
  const shouldIncludeNodeModules = pattern.includes("node_modules");`;
const vulnerableRecurse = `      return mini.set.some((row) => mini.matchOne(
        childPath,
        row,
        /* partial */
        true
      ));`;
const patchedRecurse = `      return recurseMini.match(childPath.join("/"), /* partial */ true);`;

const source = readFileSync(target, 'utf8');
const patchedInitPresent = source.includes(patchedInit);
const patchedRecursePresent = source.includes(patchedRecurse);
if (patchedInitPresent && patchedRecursePresent) {
  console.log(`TypeDoc minimatch patch already applied: ${target}`);
  process.exit(0);
}

if (
  !patchedInitPresent &&
  !patchedRecursePresent &&
  source.includes(vulnerableInit) &&
  source.includes(vulnerableRecurse)
) {
  const patched = source
    .replace(vulnerableInit, patchedInit)
    .replace(vulnerableRecurse, patchedRecurse);
  writeFileSync(target, patched);
  console.log(`Applied TypeDoc minimatch compatibility patch: ${target}`);
  process.exit(0);
}

throw new Error(
  `Unsupported TypeDoc node-utils.js shape at ${target}; expected the unpatched minimatch 10 code or the applied compatibility patch`,
);
