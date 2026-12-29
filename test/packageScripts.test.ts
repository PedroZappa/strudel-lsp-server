import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const packageJson = JSON.parse(readFileSync(join(repositoryRoot, 'package.json'), 'utf8')) as {
  name: string;
  version: string;
  license: string;
  repository: { type: string; url: string };
  homepage: string;
  bugs: { url: string };
  engines: { node: string; npm: string };
  files: string[];
  bin: Record<string, string>;
  scripts: Record<string, string>;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  overrides?: Record<string, unknown>;
  optionalDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

function testPattern(scriptName: string): string {
  const script = packageJson.scripts[scriptName];
  assert.ok(script, `${scriptName} script is missing`);

  const match = /node --test\s+("[^"]+")$/.exec(script);
  assert.ok(match, `${scriptName} must pass a quoted glob pattern to node --test`);

  return match[1].slice(1, -1);
}

void test('test scripts use glob patterns supported by Node 24 and 26', () => {
  const fullPattern = testPattern('test');
  assert.equal(fullPattern, 'dist/test/**/*.test.js');

  const suiteNames = [
    'test:parser',
    'test:semantic',
    'test:metadata',
    'test:configuration',
    'test:lsp',
    'test:features',
    'test:mini',
    'test:protocol',
    'test:formatting',
    'test:soak',
  ];
  const suiteFiles = suiteNames
    .flatMap((name) => globSync(testPattern(name), { cwd: repositoryRoot }))
    .sort();
  const rootOnlyTests = [
    'dist/test/compatibilityPolicy.test.js',
    'dist/test/packageScripts.test.js',
    'dist/test/releaseWorkflow.test.js',
    'dist/test/server.test.js',
  ];
  const compiledTests = globSync(fullPattern, { cwd: repositoryRoot })
    .filter((path) => !rootOnlyTests.includes(path))
    .sort();

  assert.ok(compiledTests.length > 0, 'compiled test files must be present');
  assert.deepEqual(suiteFiles, compiledTests);
});

void test('verification scripts and clean npm configuration are preserved', () => {
  assert.match(packageJson.scripts['verify:package'], /verify-package\.mjs$/);
  assert.match(packageJson.scripts['verify:contents'], /--contents-only$/);
  assert.match(packageJson.scripts['verify:consumer'], /verify-consumer\.mjs$/);
  assert.match(packageJson.scripts['verify:release'], /verify-release\.mjs$/);
  assert.equal(packageJson.scripts.release, 'node scripts/publish-release.mjs');
  assert.equal(existsSync(join(repositoryRoot, 'scripts', 'publish-release.mjs')), true);
  assert.equal(
    existsSync(join(repositoryRoot, '.npmrc')),
    false,
    'repository npm configuration must not reintroduce legacy-peer-deps',
  );
});

void test('end-to-end benchmark is advisory and separate from the layer baseline', () => {
  assert.match(packageJson.scripts['benchmark:e2e'], /scripts\/benchmark-e2e\.mjs$/);
  assert.match(packageJson.scripts['benchmark:e2e:write'], /--write-report$/);

  const report = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'end-to-end.json'), 'utf8'),
  ) as {
    schemaVersion: number;
    advisory: boolean;
    workload: {
      id: string;
      samples: number;
      batches: number;
      p50: number;
      p95: number;
      p99: number;
      thresholds?: unknown;
    };
  };
  assert.equal(report.schemaVersion, 1);
  assert.equal(report.advisory, true);
  assert.equal(report.workload.id, 'jsonrpc-installed-document-symbol');
  assert.equal(report.workload.samples, 100);
  assert.equal(report.workload.batches, 5);
  for (const percentile of ['p50', 'p95', 'p99'] as const) {
    assert.ok(
      Number.isFinite(report.workload[percentile]) && report.workload[percentile] > 0,
      `${percentile} must be a positive measurement`,
    );
  }
  assert.equal(report.workload.thresholds, undefined);

  const baseline = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'baseline.json'), 'utf8'),
  ) as { workloads: { id: string }[] };
  assert.ok(
    !baseline.workloads.some((workload) => workload.id === report.workload.id),
    'the installed-binary workload must not enter the layer-level baseline',
  );
});

void test('semantic-token benchmark is advisory and separate from the layer baseline', () => {
  assert.match(
    packageJson.scripts['benchmark:semantic-tokens'],
    /scripts\/benchmark-semantic-tokens\.mjs$/,
  );
  assert.doesNotMatch(packageJson.scripts['benchmark:semantic-tokens'], /--write-report/);

  const baseline = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'baseline.json'), 'utf8'),
  ) as { workloads: { id: string }[] };
  assert.ok(
    !baseline.workloads.some((workload) => workload.id.startsWith('semantic-token-')),
    'semantic-token workloads must not enter the layer-level baseline',
  );
  assert.equal(
    existsSync(join(repositoryRoot, 'benchmarks', 'semantic-tokens.json')),
    false,
    'the advisory semantic-token benchmark must not write a committed report',
  );
});

void test('local timing is opt-in and performance thresholds remain advisory', () => {
  assert.match(packageJson.scripts['benchmark:timing'], /scripts\/benchmark\.mjs --timing$/);

  const workflow = readFileSync(join(repositoryRoot, '.github', 'workflows', 'ci.yml'), 'utf8');
  const performanceStart = workflow.indexOf('  performance:');
  const auditStart = workflow.indexOf('  audit:');
  assert.ok(performanceStart >= 0 && auditStart > performanceStart);
  const performanceJob = workflow.slice(performanceStart, auditStart);
  assert.match(performanceJob, /name: Advisory benchmark check/);
  assert.equal(performanceJob.match(/continue-on-error: true/g)?.length, 2);

  const baseline = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'baseline.json'), 'utf8'),
  ) as {
    methodology: { realCorpusSampleSize?: number };
    workloads: { id: string }[];
  };
  assert.equal(baseline.methodology.realCorpusSampleSize, 24);
  for (const id of ['parse-analyze-real-corpus', 'incremental-edit-real-corpus']) {
    assert.ok(
      baseline.workloads.some((workload) => workload.id === id),
      `${id} must be part of the layer baseline`,
    );
  }
});

void test('editor-client smoke evidence is separate from the published package', () => {
  assert.match(packageJson.scripts['smoke:clients'], /scripts\/smoke-clients\.mjs$/);
  assert.match(packageJson.scripts['smoke:clients:write'], /--write-report$/);
  assert.match(packageJson.scripts['smoke:vscode'], /--client vscode$/);
  assert.match(packageJson.scripts['smoke:nvim'], /--client nvim$/);

  const dependencyGroups = [
    packageJson.dependencies,
    packageJson.devDependencies,
    packageJson.optionalDependencies ?? {},
    packageJson.peerDependencies ?? {},
  ];
  for (const dependency of ['vscode', 'vscode-languageclient', '@vscode/test-electron']) {
    for (const group of dependencyGroups) {
      assert.equal(group[dependency], undefined);
    }
  }

  const report = JSON.parse(
    readFileSync(join(repositoryRoot, 'validation', 'client-smoke.json'), 'utf8'),
  ) as {
    schemaVersion: number;
    serverModule: string;
    serverVersion: string;
    transport: string;
    clients: {
      client: string;
      editorVersion: string;
      status: string;
      behaviours: string[];
    }[];
  };

  assert.equal(report.schemaVersion, 2);
  assert.equal(report.serverModule, 'installed strudel-lsp-server@1.0.0');
  assert.equal(report.serverVersion, '1.0.0');
  assert.equal(report.transport, 'stdio');
  assert.deepEqual(report.clients.map((client) => client.client).sort(), ['nvim', 'vscode']);

  const requiredBehaviours = [
    'initialize/capabilities',
    'diagnostic',
    'completion',
    'document symbols',
    'didChange',
    'shutdown',
    'ADR-077 relative import-path completion',
    'ADR-077 source-local mini-notation step completion',
    'ADR-077 source-local mini-notation step hover',
    'ADR-077 deprecation metadata in completion, resolve and hover',
    'ADR-077 document highlights',
  ];
  for (const client of report.clients) {
    assert.equal(client.status, 'pass');
    assert.ok(client.editorVersion.length > 0);
    for (const behaviour of requiredBehaviours) {
      assert.ok(
        client.behaviours.some((observed) => observed.includes(behaviour)),
        `${client.client} did not exercise ${behaviour}`,
      );
    }
  }
});

void test('package metadata describes the published server', () => {
  assert.equal(packageJson.name, 'strudel-lsp-server');
  assert.match(packageJson.version, /^\d+\.\d+\.\d+$/);
  assert.equal(packageJson.license, 'AGPL-3.0-or-later');
  assert.equal(packageJson.repository.type, 'git');
  assert.equal(packageJson.repository.url, 'https://github.com/PedroZappa/strudel-lsp-server.git');
  assert.equal(packageJson.homepage, 'https://github.com/PedroZappa/strudel-lsp-server#readme');
  assert.equal(packageJson.bugs.url, 'https://github.com/PedroZappa/strudel-lsp-server/issues');
  assert.equal(packageJson.engines.node, '^24.0.0 || ^26.0.0');
  assert.equal(packageJson.engines.npm, '>=11 <12');
  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);
  assert.equal(packageJson.bin['strudel-lsp-server'], './dist/src/server.js');
});

function workflowStep(workflow: string, name: string): string {
  const start = workflow.indexOf(`      - name: ${name}\n`);
  assert.notEqual(start, -1, `${name} step is missing`);
  const end = workflow.indexOf('\n      - ', start + 1);
  return workflow.slice(start, end === -1 ? undefined : end);
}

void test('dependency audits separate the blocking runtime gate from the advisory full audit', () => {
  for (const workflowName of ['ci.yml', 'release.yml']) {
    const workflow = readFileSync(
      join(repositoryRoot, '.github', 'workflows', workflowName),
      'utf8',
    );

    const runtimeAudit = workflowStep(workflow, 'Audit runtime dependencies');
    assert.match(runtimeAudit, /run: npm audit --omit=dev/);
    assert.doesNotMatch(runtimeAudit, /continue-on-error/);

    const fullAudit = workflowStep(workflow, 'Audit all dependencies');
    assert.match(fullAudit, /continue-on-error: true/);
    assert.match(fullAudit, /run: npm audit\n/);
  }
});

void test('docs-open generates and opens the typeref API reference with a browser fallback', () => {
  const makefile = readFileSync(join(repositoryRoot, 'Makefile'), 'utf8');

  assert.match(makefile, /^DOCS_INDEX := \$\(DOCS_DIR\)\/api\/index\.html$/m);
  assert.match(
    makefile,
    /^FALLBACK_BROWSER := \$\(if \$\(filter Darwin,\$\(HOST_OS\)\),open -a "Google Chrome",xdg-open\)$/m,
  );
  assert.match(makefile, /^BROWSER \?= \$\(FALLBACK_BROWSER\)$/m);
  assert.match(makefile, /^ifeq \(\$\(BROWSER\),\$\(FALLBACK_BROWSER\)\)$/m);
  assert.match(makefile, /^DOCS_OPEN = \$\(BROWSER\) "\$\(DOCS_INDEX\)"$/m);
  assert.match(
    makefile,
    /^DOCS_OPEN = \$\(BROWSER\) "\$\(DOCS_INDEX\)" \|\| \$\(FALLBACK_BROWSER\) "\$\(DOCS_INDEX\)"$/m,
  );
  assert.match(makefile, /^docs-open: docs-api\t## .*falls back to Google Chrome on macOS\)$/m);
  assert.match(makefile, /^\t@\$\(DOCS_OPEN\)$/m);
});

void test('typeref API documentation is wired as a local generated artifact', () => {
  assert.equal(packageJson.devDependencies.typeref, '0.2.0');
  assert.equal(packageJson.devDependencies.typedoc, undefined);
  assert.equal(packageJson.scripts['docs:api'], 'npm run build && typeref');
  assert.equal(
    packageJson.scripts['docs:api:check'],
    'npm run build && node scripts/check-api-docs.mjs',
  );
  assert.equal(packageJson.scripts['predocs:api'], undefined);
  assert.equal(packageJson.scripts['predocs:api:check'], undefined);
  assert.match(packageJson.scripts.check, /npm run docs:api:check/);

  const typerefConfig = readFileSync(join(repositoryRoot, 'typeref.config.mjs'), 'utf8');
  assert.match(typerefConfig, /globSync\('dist\/src\/\*\*\/\*\.d\.ts'/);
  assert.match(typerefConfig, /exclude: \['dist\/src\/languageDatabase\/generated\.d\.ts'\]/);
  assert.match(typerefConfig, /out: 'docs\/api'/);

  const checkScript = readFileSync(join(repositoryRoot, 'scripts', 'check-api-docs.mjs'), 'utf8');
  assert.match(checkScript, /loadProject/);
  assert.match(checkScript, /renderHtml/);
  assert.match(checkScript, /files\.has\('index\.html'\)/);

  const lockfile = JSON.parse(readFileSync(join(repositoryRoot, 'package-lock.json'), 'utf8')) as {
    packages: Record<string, { version: string }>;
  };
  assert.equal(lockfile.packages['node_modules/typeref']?.version, '0.2.0');
  assert.equal(lockfile.packages['node_modules/typedoc'], undefined);

  const makefile = readFileSync(join(repositoryRoot, 'Makefile'), 'utf8');
  assert.match(makefile, /^docs-api:\t## Generate typeref API reference into docs\/api$/m);
  assert.match(
    makefile,
    /^docs-api-check:\t## Validate typeref API documentation without emitting files$/m,
  );
  assert.match(makefile, /docs docs-open docs-api docs-api-check$/m);

  const gitignore = readFileSync(join(repositoryRoot, '.gitignore'), 'utf8');
  assert.match(gitignore, /^\/docs\/api\/$/m);

  const prettierIgnore = readFileSync(join(repositoryRoot, '.prettierignore'), 'utf8');
  assert.match(prettierIgnore, /^\/docs\/api\/$/m);

  const eslintConfig = readFileSync(join(repositoryRoot, 'eslint.config.mjs'), 'utf8');
  assert.match(eslintConfig, /'docs\/api\/\*\*'/);

  const workflow = readFileSync(join(repositoryRoot, '.github', 'workflows', 'ci.yml'), 'utf8');
  assert.match(workflow, /npm run docs:api:check/);

  const releaseWorkflow = readFileSync(
    join(repositoryRoot, '.github', 'workflows', 'release.yml'),
    'utf8',
  );
  assert.match(releaseWorkflow, /npm run docs:api:check/);
});

void test('ADR-131 removes the TypeDoc minimatch backport', () => {
  const lockfile = JSON.parse(readFileSync(join(repositoryRoot, 'package-lock.json'), 'utf8')) as {
    packages: Record<string, { version: string }>;
  };

  assert.equal(packageJson.scripts['predocs:api'], undefined);
  assert.equal(packageJson.scripts['predocs:api:check'], undefined);
  assert.equal(existsSync(join(repositoryRoot, 'typedoc.json')), false);
  assert.equal(existsSync(join(repositoryRoot, 'scripts', 'patch-typedoc.mjs')), false);
  assert.equal(lockfile.packages['node_modules/typedoc'], undefined);
  assert.equal(lockfile.packages['node_modules/typedoc/node_modules/minimatch'], undefined);
});

void test('lockfile records every declared Oxc parser optional binding', () => {
  const lockfile = JSON.parse(readFileSync(join(repositoryRoot, 'package-lock.json'), 'utf8')) as {
    packages: Record<
      string,
      { version?: string; integrity?: string; optionalDependencies?: Record<string, string> }
    >;
  };
  const oxcParser = lockfile.packages['node_modules/oxc-parser'];
  assert.ok(oxcParser);

  const optionalDependencies = oxcParser.optionalDependencies ?? {};
  assert.equal(Object.keys(optionalDependencies).length, 19);
  for (const [name, version] of Object.entries(optionalDependencies)) {
    const binding = lockfile.packages[`node_modules/${name}`];
    assert.ok(binding, `missing lockfile entry for ${name}`);
    assert.equal(binding.version, version);
    assert.match(binding.integrity ?? '', /^sha512-/);
  }
});

void test('startup-corpus benchmark stays advisory and outside the check gate', () => {
  const script = packageJson.scripts['benchmark:startup-corpus'];
  assert.match(script, /scripts\/benchmark-startup-corpus\.mjs$/);
  assert.doesNotMatch(packageJson.scripts.check, /benchmark:startup-corpus/);
  const report: {
    advisoryOnly: boolean;
    noThresholds: boolean;
    corpus: { corpus_examples: number };
    provenance: { corpusHash: string };
  } = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'startup-corpus.json'), 'utf8'),
  ) as {
    advisoryOnly: boolean;
    noThresholds: boolean;
    corpus: { corpus_examples: number };
    provenance: { corpusHash: string };
  };
  assert.equal(report.advisoryOnly, true);
  assert.equal(report.noThresholds, true);
  assert.equal(report.corpus.corpus_examples, 484);
  assert.ok(report.provenance.corpusHash);
});
