import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const workflow = readFileSync(join(repositoryRoot, '.github', 'workflows', 'release.yml'), 'utf8');
const verifier = readFileSync(join(repositoryRoot, 'scripts', 'verify-release.mjs'), 'utf8');
const makefile = readFileSync(join(repositoryRoot, 'Makefile'), 'utf8');
const changelog = readFileSync(join(repositoryRoot, 'CHANGELOG.md'), 'utf8');
const readme = readFileSync(join(repositoryRoot, 'README.md'), 'utf8');
const developmentNotes = readFileSync(join(repositoryRoot, 'docs', 'DEVELOPMENT_NOTES.md'), 'utf8');
const roadmap = readFileSync(join(repositoryRoot, 'docs', 'ROADMAP_ARCHIVE.md'), 'utf8');
const currentRoadmap = readFileSync(join(repositoryRoot, 'docs', 'ROADMAP.md'), 'utf8');
const roadmapArchive = readFileSync(join(repositoryRoot, 'docs', 'ROADMAP_ARCHIVE.md'), 'utf8');
const decisions = readFileSync(join(repositoryRoot, 'docs', 'DECISIONS.md'), 'utf8');
const testingStrategy = readFileSync(join(repositoryRoot, 'docs', 'TESTING_STRATEGY.md'), 'utf8');
const performanceDoc = readFileSync(join(repositoryRoot, 'docs', 'PERFORMANCE.md'), 'utf8');
const featuresDoc = readFileSync(join(repositoryRoot, 'docs', 'LSP_FEATURES.md'), 'utf8');
const architectureDoc = readFileSync(join(repositoryRoot, 'docs', 'ARCHITECTURE.md'), 'utf8');
const semanticEngineDoc = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');
const serverSource = readFileSync(join(repositoryRoot, 'src', 'server.ts'), 'utf8');
const capabilityContract = readFileSync(
  join(repositoryRoot, 'test', 'lsp', 'frozenBaselineContract.test.ts'),
  'utf8',
);
const serverTest = readFileSync(join(repositoryRoot, 'test', 'server.test.ts'), 'utf8');
const releaseTemplate = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_TEMPLATE.md'),
  'utf8',
);
const packageVerifier = readFileSync(join(repositoryRoot, 'scripts', 'verify-package.mjs'), 'utf8');
const packageJson = JSON.parse(readFileSync(join(repositoryRoot, 'package.json'), 'utf8')) as {
  name: string;
  version: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
  overrides?: Record<string, unknown>;
  files: string[];
  bin: Record<string, string>;
  scripts: Record<string, string>;
};
const packageLock = JSON.parse(readFileSync(join(repositoryRoot, 'package-lock.json'), 'utf8')) as {
  version: string;
  packages: Record<string, { version?: string }>;
};
// 1.9.4 is a working-tree candidate: no publication has been authorized or
// performed, so release notes and publication evidence remain pinned to the
// latest published release (1.8.0).
const latestPublishedVersion = '1.8.0';
const latestPublishedReleaseNotes = readFileSync(
  join(repositoryRoot, '.github', `RELEASE_NOTES_v${latestPublishedVersion}.md`),
  'utf8',
);
const latestPublishedReleaseReportPath = join(
  repositoryRoot,
  'validation',
  `release-${latestPublishedVersion}.json`,
);
const latestPublishedReleaseReport = readFileSync(latestPublishedReleaseReportPath, 'utf8');
const releaseReportV1_7_0 = readFileSync(
  join(repositoryRoot, 'validation', 'release-1.7.0.json'),
  'utf8',
);
const releaseReportV1_4_0 = readFileSync(
  join(repositoryRoot, 'validation', 'release-1.4.0.json'),
  'utf8',
);
const releaseNotesV1_4_0 = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.4.0.md'),
  'utf8',
);
const releaseReportV1_5_0 = readFileSync(
  join(repositoryRoot, 'validation', 'release-1.5.0.json'),
  'utf8',
);
const releaseNotesV1_5_0 = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.5.0.md'),
  'utf8',
);
const releaseReportV1_6_0 = readFileSync(
  join(repositoryRoot, 'validation', 'release-1.6.0.json'),
  'utf8',
);
const releaseNotesV1_6_0 = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.6.0.md'),
  'utf8',
);
const releaseNotesV1_0_0 = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.0.0.md'),
  'utf8',
);
const releaseNotesV1_1_0 = readFileSync(
  join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.1.0.md'),
  'utf8',
);

void test('active roadmap contains only post-v1 planning and links the completed-phase archive', () => {
  assert.match(roadmap, /^# Roadmap$/m);
  assert.match(roadmap, /^Status: `v1\.0\.0` is published/m);
  assert.match(roadmap, /\[roadmap archive\]\(ROADMAP_ARCHIVE\.md\)/);
  assert.match(roadmap, /^### Phase 28 — v1\.1 live-coding semantics/m);
  assert.match(roadmap, /^### Phase 29 — v1\.x protocol efficiency/m);
  assert.match(roadmap, /^### Phase 30 — v1\.x semantic depth and workspace navigation/m);
  assert.match(roadmap, /^### Phase 31 — v1\.x compatibility and release engineering/m);
  assert.doesNotMatch(currentRoadmap, /^### Phase (?:[0-9]|[12][0-9]|3[01]) —/m);
  const archivedLive = roadmap.slice(roadmap.indexOf('## Archived live roadmap'));
  const phase28Start = archivedLive.indexOf('### Phase 28 —');
  const phase29Start = archivedLive.indexOf('### Phase 29 —');
  assert.ok(phase28Start >= 0 && phase29Start > phase28Start);
  const phase28Section = archivedLive.slice(phase28Start, phase29Start);
  assert.equal(phase28Section.match(/^- \[x\]/gm)?.length ?? 0, 11);
  assert.equal(archivedLive.match(/^- \[x\]/gm)?.length ?? 0, 55);
  assert.match(roadmap, /workspace\/didChangeWorkspaceFolders/);
  assert.match(roadmap, /signature-help `range`/);
  assert.match(roadmap, /optional, rest and overloaded parameters/);
  assert.match(roadmap, /bounded cross-file rename/);

  assert.match(roadmapArchive, /^# Roadmap archive — completed phases through v1\.0\.0$/m);
  for (let phase = 0; phase <= 27; phase += 1) {
    assert.match(roadmapArchive, new RegExp(`^#{2,3} Phase ${phase} —`, 'm'));
  }
  assert.match(roadmapArchive, /^### Phase 27 — `v1\.0\.0` controlled release \(complete\)$/m);
  assert.match(roadmapArchive, /Phase 27 published that exact commit/m);

  const agents = readFileSync(join(repositoryRoot, 'AGENTS.md'), 'utf8');
  for (const document of [agents, decisions, testingStrategy, featuresDoc, performanceDoc]) {
    assert.match(document, /ROADMAP_ARCHIVE\.md/);
  }
});

void test('Phase 28 active-pattern ADR records pinned evidence and static-only scope', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );

  assert.match(decisions, /^## ADR-087 — Phase 28 `\$:` active-pattern declarations$/m);
  assert.match(decisions, /@strudel\/transpiler@1\.2\.6/);
  assert.match(decisions, /labelToP/);
  assert.match(decisions, /no playback or scheduler state inferred/);
  assert.match(decisions, /Named labels, `_?\$`, `S\$`/);
  assert.match(languageSpec, /ADR-087/);
  assert.match(languageSpec, /static active-pattern declarations/);
  assert.match(featuresDoc, /active pattern marker/);
});

void test('Phase 28 unknown-sample gate records catalog failure and preserves frozen codes', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );

  assert.match(decisions, /^## ADR-088 — Phase 28 unknown-sample diagnostic catalog gate$/m);
  assert.match(decisions, /Fail the completeness gate/);
  assert.match(decisions, /Do not add a global `unknown-sample` diagnostic/);
  assert.match(decisions, /mutable GitHub `main` branches/);
  assert.match(capabilityContract, /FROZEN_DIAGNOSTIC_CODES\.includes\('unknown-sample'\), false/);
  assert.match(featuresDoc, /Phase 28 catalog gate \(ADR-088\)/);
  assert.match(languageSpec, /blocked by ADR-088/);
});

void test('ADR-089 records scoped TypeDoc remediation without changing runtime policy', () => {
  assert.match(decisions, /^## ADR-089 — TypeDoc minimatch advisory remediation$/m);
  assert.match(decisions, /GHSA-g3hv-75wg-m249 \/ CVE-2026-118764/);
  assert.match(decisions, /TypeStrong\/typedoc#3150/);
  assert.match(decisions, /TypeStrong\/typedoc#3151/);
  assert.match(decisions, /npm audit --omit=dev --json` reports zero vulnerabilities/);
  assert.match(testingStrategy, /ADR-089 supersedes the accepted TypeDoc development advisory/);
  assert.match(roadmap, /Remove the ADR-089 local minimatch backport/);
  assert.match(changelog, /local backport of TypeDoc PR #3151 \(ADR-089\)/);
});

void test('ADR-090 records pinned scale completion without changing frozen contracts', () => {
  assert.match(decisions, /^## ADR-090 — Phase 28 note\/scale-aware mini-notation completion$/m);
  assert.match(decisions, /@strudel\/tonal@1\.2\.6/);
  assert.match(decisions, /not a closed set of valid source tokens|runtime value transform/);
  assert.match(decisions, /Do not filter, rank by validity, or suppress `note\(\)` candidates/);
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  assert.match(languageSpec, /ADR-090/);
  assert.match(languageSpec, /transforms values after the pattern is written/);
  assert.match(featuresDoc, /pinned scale type names inside explicit `scale\("…"\)` strings/);
  assert.match(featuresDoc, /No capability, trigger, configuration or diagnostic-code change/);
  assert.match(testingStrategy, /^## Phase 28 note\/scale-aware completion \(working tree\)$/m);
  assert.match(roadmap, /ADR-090 adds pinned scale-type completion/);
  assert.match(changelog, /Pinned scale-type completion and hover/);
});

void test('ADR-091 records the malformed mini-notation gate without new diagnostics', () => {
  assert.match(
    decisions,
    /^## ADR-091 — Phase 28 additional malformed mini-notation diagnostic gate$/m,
  );
  assert.match(decisions, /Fail the additional-diagnostic gate/);
  assert.match(decisions, /Do not add a new diagnostic code/);
  assert.match(decisions, /Misplaced `%` is the first candidate to revisit/);
  assert.match(decisions, /krill\.pegjs:107-110/);
  assert.match(featuresDoc, /Phase 28 malformed-input gate \(ADR-091\)/);
  assert.match(
    featuresDoc,
    /the seven-code diagnostic vocabulary, severities, configuration schema, quick fixes and capability matrix are unchanged/,
  );
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  assert.match(languageSpec, /ADR-091 found no additional form/);
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');
  assert.match(semanticEngine, /ADR-091 closes the Phase 28 malformed-input investigation/);
  assert.match(
    testingStrategy,
    /^## Phase 28 malformed mini-notation diagnostic gate \(working tree\)$/m,
  );
  assert.match(roadmap, /ADR-091 rejects additional malformed mini-notation diagnostics/);
});

void test('ADR-092 recommends bounded template attachment without implementation', () => {
  assert.match(
    decisions,
    /^## ADR-092 — Phase 28 template-literal mini-notation attachment gate$/m,
  );
  assert.match(decisions, /Accept a bounded extension as a future recommendation/);
  assert.match(decisions, /substitution-free backticks/);
  assert.match(decisions, /quasis\[0\]\.value\.raw/);
  assert.match(decisions, /Do not analyze the first quasi of a substituted template/);
  assert.match(featuresDoc, /Phase 28 template-literal gate \(ADR-092\)/);
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  assert.match(languageSpec, /ADR-092 recommends analyzing only substitution-free backticks/);
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');
  assert.match(semanticEngine, /ADR-092 recommends a future bounded extension/);
  assert.match(
    testingStrategy,
    /^## Phase 28 template-literal mini-notation attachment gate \(working tree\)$/m,
  );
  assert.match(roadmap, /ADR-092 recommends a bounded extension/);
});

void test('ADR-093 implements bounded template attachment without new contracts', () => {
  assert.match(
    decisions,
    /^## ADR-093 — Phase 28 bounded template-literal mini-notation attachment$/m,
  );
  assert.match(decisions, /supersedes the double-quoted-only lexical seam/);
  assert.match(decisions, /no direct `templateSubstitution` child/);
  assert.match(decisions, /additive MINOR behaviour change under ADR-063/);
  assert.match(featuresDoc, /Phase 28 template-literal implementation \(ADR-093\)/);
  assert.match(featuresDoc, /Substituted templates remain silent in mini notation/);
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  assert.match(languageSpec, /ADR-093 implements that bounded seam/);
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');
  assert.match(semanticEngine, /ADR-093 implements it/);
  assert.match(
    testingStrategy,
    /^## Phase 28 bounded template-literal attachment \(working tree\)$/m,
  );
  assert.match(roadmap, /ADR-093 implements that bounded extension/);
  assert.match(changelog, /substitution-free backtick templates/);
});

void test('ADR-094 refreshes corpus evidence without changing semantics', () => {
  assert.match(
    decisions,
    /^## ADR-094 — Phase 28 corpus evidence refresh for active-pattern symbols$/m,
  );
  assert.match(
    decisions,
    /accept `747` symbols, `2023` references and `1256` unresolved references/,
  );
  assert.match(
    decisions,
    /This is an evidence correction, not a language-semantics or SemVer behaviour change/,
  );
  assert.match(testingStrategy, /^## Phase 28 corpus evidence refresh \(working tree\)$/m);
  assert.match(roadmap, /ADR-094 refreshes the corpus evidence/);
  assert.match(changelog, /committed real-corpus evidence.*ADR-094/);

  const compatibilityPolicy = readFileSync(
    join(repositoryRoot, 'test', 'compatibilityPolicy.test.ts'),
    'utf8',
  );
  // ADR-204 deliberately updated the current-state literal totals after the
  // parser 3.0.2 corpus regeneration; the ADR-094 historical record above is unchanged.
  assert.match(compatibilityPolicy, /assert\.equal\(corpusReport\.totals\.symbols, 1805\);/);
  assert.match(compatibilityPolicy, /assert\.equal\(corpusReport\.totals\.references, 2170\);/);
  assert.match(
    compatibilityPolicy,
    /assert\.equal\(corpusReport\.totals\.unresolvedReferences, 291\);/,
  );

  const validationReadme = readFileSync(join(repositoryRoot, 'validation', 'README.md'), 'utf8');
  assert.match(validationReadme, /Phase 28 then refreshed the current totals to 747 symbols/);
  const parserIntegration = readFileSync(
    join(repositoryRoot, 'docs', 'PARSER_INTEGRATION.md'),
    'utf8',
  );
  assert.match(parserIntegration, /current Phase 28 report was deliberately refreshed in ADR-094/);
});

void test('ADR-095 records the eval/hush code lens research gate without a command', () => {
  assert.match(decisions, /^## ADR-095 — Phase 28 eval\/hush code lens research gate$/m);
  assert.match(decisions, /Fail the command-contract gate/);
  assert.match(decisions, /Do not add a code lens provider/);
  assert.match(decisions, /does not support block-based evaluation/);
  assert.match(decisions, /@strudel\/codemirror@1\.2\.6/);
  assert.match(decisions, /@strudel\/core@1\.2\.6/);
  assert.match(featuresDoc, /Phase 28 eval\/hush code lens research \(ADR-095\)/);
  assert.match(capabilityContract, /'codeLensProvider'/);
  assert.match(
    serverTest,
    /assert\.equal\(initializeResult\.capabilities\.codeLensProvider, undefined\)/,
  );
  assert.match(roadmap, /ADR-095 records that eval\/hush code lenses fail/);
  assert.match(changelog, /eval\/hush code lenses fail the Phase 28 command-contract gate/);
});

void test('ADR-096 adds negotiated pull diagnostics without changing diagnostic semantics', () => {
  assert.match(decisions, /^## ADR-096 — Phase 29 capability-negotiated pull diagnostics$/m);
  assert.match(
    decisions,
    /diagnosticProvider: \{ interFileDependencies: false, workspaceDiagnostics: false \}/,
  );
  assert.match(decisions, /Do not emit `resultId`/);
  assert.match(decisions, /Diagnostic tags are not emitted/);
  assert.match(
    serverSource,
    /pullDiagnosticsSupported = params\?\.capabilities\?\.textDocument\?\.diagnostic !== undefined/,
  );
  assert.match(serverSource, /connection\.languages\.diagnostics\.on/);
  assert.match(serverSource, /LSPErrorCodes\.ServerCancelled/);
  assert.match(serverSource, /awaitStableDocumentAnalysis/);
  assert.match(capabilityContract, /'diagnosticProvider'/);
  assert.match(featuresDoc, /Phase 29 pull diagnostics \(ADR-096\)/);
  assert.match(architectureDoc, /ADR-096 adds document pull diagnostics/);
  assert.match(
    testingStrategy,
    /^## Phase 29 capability-negotiated pull diagnostics \(working tree\)$/m,
  );
  assert.match(performanceDoc, /Phase 29 working-tree pull diagnostics under ADR-096/);
  assert.match(roadmap, /ADR-096 implements capability-negotiated document pull diagnostics/);
  assert.match(changelog, /Capability-negotiated document pull diagnostics/);
});

void test('ADR-097 adds negotiated semantic-token range and delta requests with a full fallback', () => {
  assert.match(
    decisions,
    /^## ADR-097 — Phase 29 capability-negotiated semantic-token range and delta requests$/m,
  );
  assert.match(decisions, /Full-document tokens remain the fallback/);
  assert.match(decisions, /bounded, document-scoped result-id cache/);
  assert.match(decisions, /VS Code `1\.148\.0` with `vscode-languageclient@9\.0\.1`/);
  assert.match(decisions, /Neovim `0\.12\.6`/);
  assert.match(serverSource, /semanticTokenRangeSupported/);
  assert.match(serverSource, /semanticTokenDeltaSupported/);
  assert.match(serverSource, /connection\.languages\.semanticTokens\.onRange/);
  assert.match(serverSource, /connection\.languages\.semanticTokens\.onDelta/);
  assert.match(serverSource, /computeSemanticTokenEdits/);
  assert.match(serverSource, /semanticTokenResults\.clear/);
  assert.match(featuresDoc, /ADR-097 working tree/);
  assert.match(architectureDoc, /ADR-097 adds capability-negotiated semantic-token/);
  assert.match(
    testingStrategy,
    /^## Phase 29 capability-negotiated semantic tokens \(working tree\)$/m,
  );
  assert.match(performanceDoc, /Phase 29 semantic-token range and delta requests under ADR-097/);
  assert.match(roadmap, /ADR-097 evaluates VS Code and Neovim range\/delta workloads/);
  assert.match(changelog, /Capability-negotiated semantic-token range and delta requests/);
  assert.match(
    packageJson.scripts['benchmark:semantic-tokens'],
    /scripts\/benchmark-semantic-tokens\.mjs$/,
  );
  assert.match(makefile, /^benchmark-semantic-tokens:/m);
});

void test('ADR-098 records the deferred-provider review without changing capabilities', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );

  assert.match(decisions, /^## ADR-098 — Phase 29 deferred-provider review \(research only\)$/m);
  assert.match(decisions, /Keep every reviewed candidate unimplemented and unadvertised/);
  assert.match(decisions, /Do not treat client protocol support/);
  assert.match(languageSpec, /without defining separate declaration\/definition sites/);
  assert.match(featuresDoc, /^## Phase 29 deferred-provider review \(ADR-098\)$/m);
  assert.match(architectureDoc, /ADR-098 is a research-only deferred-provider review/);
  assert.match(testingStrategy, /^## Phase 29 deferred-provider review evidence \(ADR-098\)$/m);
  assert.match(performanceDoc, /ADR-098 is a research-only review/);
  assert.match(roadmap, /ADR-098 reviews the remaining deferred providers/);
  assert.match(changelog, /Phase 29 review of the remaining deferred providers/);
  assert.match(capabilityContract, /'documentLinkProvider'/);
  assert.match(serverSource, /triggerCharacters: \['\.'\]/);
  assert.doesNotMatch(
    serverSource,
    /connection\.(?:onDeclaration|onTypeDefinition|onImplementation|onDocumentLinks|onDocumentColor|onLinkedEditingRange|onInlineValue|onMoniker|onDocumentOnTypeFormatting)\b/,
  );
  assert.doesNotMatch(
    serverSource,
    /\b(?:declarationProvider|typeDefinitionProvider|implementationProvider|documentLinkProvider|colorProvider|linkedEditingRangeProvider|inlineValueProvider|monikerProvider|onTypeFormattingProvider)\b/,
  );
});

void test('ADR-099 records Phase 28 authorization without accepting a release', () => {
  assert.match(decisions, /^## ADR-099 — Phase 28 authorization$/m);
  assert.match(
    decisions,
    /phase-specific authorization for Phase 28 implementation, validation and release-preparation work/,
  );
  assert.match(decisions, /does not accept the phase/);
  assert.match(
    decisions,
    /separate explicit authorization naming the exact npm version, Git tag and operator/,
  );
  assert.match(roadmap, /Phase 28 is authorized by ADR-099/);
  assert.match(roadmap, /ADR-099 records the user's phase-specific authorization/);
});

void test('ADR-100 accepts Phase 28 as additive MINOR scope without a release', () => {
  assert.match(decisions, /^## ADR-100 — Phase 28 acceptance$/m);
  assert.match(decisions, /Accept Phase 28 as complete under ADR-063/);
  assert.match(decisions, /additive MINOR scope/);
  assert.match(decisions, /does not authorize a version bump, tag/);
  assert.match(roadmap, /^### Phase 28 — v1\.1 live-coding semantics \(accepted, post-v1\)$/m);
  assert.match(roadmap, /ADR-100 accepts Phase 28 as complete under the ADR-063 SemVer framework/);
  assert.match(featuresDoc, /accepted as additive MINOR scope by ADR-100 without a release/);
  const phase28Section = roadmap.slice(
    roadmap.indexOf('### Phase 28 —'),
    roadmap.indexOf('### Phase 29 —'),
  );
  assert.equal(phase28Section.match(/^- \[x\]/gm)?.length ?? 0, 11);
});

void test('ADR-101 records Phase 29 authorization', () => {
  assert.match(decisions, /^## ADR-101 — Phase 29 authorization$/m);
  assert.match(
    decisions,
    /phase-specific authorization for Phase 29 implementation, validation and release-preparation work/,
  );
  assert.match(decisions, /does not accept the phase/);
  assert.match(
    decisions,
    /separate explicit authorization naming the exact npm version, Git tag and operator/,
  );
  assert.match(roadmap, /Phase 29 is authorized by ADR-101/);
  assert.match(roadmap, /ADR-101 records the user's phase-specific authorization/);
  assert.match(
    roadmap,
    /^### Phase 29 — v1\.x protocol efficiency and workspace correctness \(accepted, post-v1\)$/m,
  );
  assert.match(featuresDoc, /Phase 29 was authorized by ADR-101 and accepted by ADR-107/);
});

void test('ADR-102 pins additive signature-help range propagation', () => {
  assert.match(decisions, /^## ADR-102 — Phase 29 signature-help range propagation$/m);
  assert.match(decisions, /additive protocol-response candidate under ADR-063/);
  assert.match(decisions, /no standard callable-range property/);
  assert.match(decisions, /Return `range` from `connection\.onSignatureHelp`/);
  assert.match(
    decisions,
    /No version, tag, changelog release section, publication or registry mutation is performed/,
  );
  assert.match(roadmap, /ADR-102 propagates the provider-computed signature-help call range/);
  assert.match(
    featuresDoc,
    /ADR-102 adds a signature-help response range as an additive working-tree candidate/,
  );
  assert.match(architectureDoc, /additive JSON-RPC property under ADR-102/);
  assert.match(testingStrategy, /## Phase 29 signature-help range evidence \(ADR-102\)/);
  assert.match(performanceDoc, /ADR-102 adds one exact range/);
  assert.match(changelog, /\(ADR-102\)\./);
  assert.match(serverSource, /interface SignatureHelpWithRange/);
  assert.match(serverSource, /range: toLspRange\(result\.range\)/);
});

void test('ADR-103 pins dynamic workspace-folder correctness', () => {
  assert.match(decisions, /^## ADR-103 — Phase 29 dynamic workspace-folder updates$/m);
  assert.match(decisions, /backward-compatible correctness candidate under ADR-063/);
  assert.match(
    decisions,
    /Register `connection\.workspace\.onDidChangeWorkspaceFolders` only when the client advertised/,
  );
  assert.match(
    decisions,
    /No version, tag, changelog release section, publication or registry mutation is performed/,
  );
  assert.match(
    roadmap,
    /ADR-103 updates workspace roots from `workspace\/didChangeWorkspaceFolders`/,
  );
  assert.match(featuresDoc, /ADR-103 keeps workspace roots synchronized with dynamic folder/);
  assert.match(
    architectureDoc,
    /Workspace roots are updated from `workspace\/didChangeWorkspaceFolders`/,
  );
  assert.match(testingStrategy, /## Phase 29 dynamic workspace-folder evidence \(ADR-103\)/);
  assert.match(performanceDoc, /ADR-103 changes only the workspace-root set/);
  assert.match(changelog, /\(ADR-103\)\./);
  assert.match(serverSource, /function applyWorkspaceFolderChange/);
  assert.match(serverSource, /connection\.workspace\.onDidChangeWorkspaceFolders/);
  assert.match(serverSource, /workspaceRootsKnown/);
  assert.match(serverSource, /workspaceRootsGeneration/);
});

void test('ADR-104 pins parser-dominant edit profiling and line indexing', () => {
  const adapterSource = readFileSync(
    join(repositoryRoot, 'src', 'syntax', 'treeSitterSyntaxAdapter.ts'),
    'utf8',
  );
  const coordinatesSource = readFileSync(
    join(repositoryRoot, 'src', 'syntax', 'textCoordinates.ts'),
    'utf8',
  );
  const baseline = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'baseline.json'), 'utf8'),
  ) as {
    workloads: readonly { id: string; p50: number; p95: number; p99: number }[];
  };
  const incrementalLarge = baseline.workloads.find(
    (workload) => workload.id === 'incremental-edit-large',
  );

  assert.match(
    decisions,
    /^## ADR-104 — Phase 29 incremental-edit profiling and syntax position indexing$/m,
  );
  assert.match(decisions, /internal performance correctness candidate under ADR-063/);
  assert.match(decisions, /Do not adopt native point values/);
  assert.match(roadmap, /ADR-104 profiles incremental edits/);
  assert.match(architectureDoc, /ephemeral per-document line-start index under ADR-104/);
  assert.match(featuresDoc, /ADR-104 records a parser-independent syntax position index/);
  assert.match(testingStrategy, /^## Phase 29 incremental-edit profiling evidence \(ADR-104\)$/m);
  assert.match(performanceDoc, /ADR-104 replaces repeated document-prefix scans/);
  assert.match(changelog, /ephemeral per-document line index/);
  assert.match(adapterSource, /createTextLineIndex/);
  assert.match(adapterSource, /lineIndexes/);
  assert.match(coordinatesSource, /offsetToPositionWithIndex/);
  assert.deepEqual(
    incrementalLarge && {
      p50: incrementalLarge.p50,
      p95: incrementalLarge.p95,
      p99: incrementalLarge.p99,
    },
    { p50: 6.532, p95: 6.668, p99: 6.918 },
  );
});

void test('ADR-105 pins advisory layer workloads and the frozen baseline', () => {
  const benchmarkSource = readFileSync(join(repositoryRoot, 'scripts', 'benchmark.mjs'), 'utf8');
  const baseline = JSON.parse(
    readFileSync(join(repositoryRoot, 'benchmarks', 'baseline.json'), 'utf8'),
  ) as {
    workloads: readonly { id: string }[];
  };
  const baselineIds = new Set(baseline.workloads.map((workload) => workload.id));

  assert.match(
    decisions,
    /^## ADR-105 — Phase 29 dedicated layer benchmarks for import completion and document highlights$/m,
  );
  assert.match(decisions, /Keep.*benchmarks\/baseline\.json.*unchanged/s);
  assert.match(roadmap, /ADR-105 adds advisory `completion-import-path`/);
  assert.match(performanceDoc, /ADR-105 adds dedicated advisory layer workloads/);
  assert.match(testingStrategy, /^## Phase 29 advisory layer benchmark evidence \(ADR-105\)$/m);
  assert.match(changelog, /Added advisory layer workloads for relative import-path completion/);
  assert.match(benchmarkSource, /id: 'completion-import-path'/);
  assert.match(benchmarkSource, /id: 'document-highlight-large'/);
  assert.match(benchmarkSource, /advisory: true/);
  assert.match(benchmarkSource, /if \(result\.advisory === true\) \{\s*continue;\s*\}/);
  assert.equal(baseline.workloads.length, 20);
  assert.equal(baselineIds.has('completion-import-path'), false);
  assert.equal(baselineIds.has('document-highlight-large'), false);
});

void test('ADR-106 pins published-v1 editor-client smoke evidence and current-state reconciliation', () => {
  const smokeOrchestrator = readFileSync(
    join(repositoryRoot, 'scripts', 'smoke-clients.mjs'),
    'utf8',
  );
  const vsCodeRunner = readFileSync(
    join(repositoryRoot, 'smoke', 'vscode', 'test', 'runner.js'),
    'utf8',
  );
  const neovimConfig = readFileSync(join(repositoryRoot, 'smoke', 'nvim', 'init.lua'), 'utf8');
  const smokeReport = JSON.parse(
    readFileSync(join(repositoryRoot, 'validation', 'client-smoke.json'), 'utf8'),
  ) as {
    schemaVersion: number;
    serverModule: string;
    serverVersion: string;
    clients: readonly { client: string; status: string; behaviours: readonly string[] }[];
  };

  assert.match(decisions, /^## ADR-106 — Phase 29 published-v1 editor-client smoke refresh$/m);
  assert.match(decisions, /eleven behaviours each/);
  assert.match(roadmap, /ADR-106 refreshes VS Code and Neovim smoke evidence/);
  assert.match(testingStrategy, /^## Phase 29 editor-client smoke evidence \(ADR-106\)$/m);
  assert.match(featuresDoc, /ADR-106 refreshes the report against the installed public/);
  assert.match(changelog, /installed public `1\.0\.0` package/);
  assert.match(architectureDoc, /ADR-106 keeps editor clients outside the package/);
  assert.match(smokeOrchestrator, /STRUDEL_SMOKE_SERVER_MODULE/);
  assert.match(smokeOrchestrator, /schemaVersion: 2/);
  assert.match(vsCodeRunner, /ADR-077 relative import-path completion/);
  assert.match(vsCodeRunner, /ADR-077 document highlights/);
  assert.match(neovimConfig, /ADR-077 source-local mini-notation step hover/);
  assert.equal(smokeReport.schemaVersion, 2);
  assert.equal(smokeReport.serverModule, 'installed strudel-lsp-server@1.0.0');
  assert.equal(smokeReport.serverVersion, '1.0.0');
  assert.deepEqual(smokeReport.clients.map((client) => client.client).sort(), ['nvim', 'vscode']);
  for (const client of smokeReport.clients) {
    assert.equal(client.status, 'pass');
    assert.equal(client.behaviours.length, 11);
  }

  assert.match(serverSource, /ADR-082 re-froze the ADR-077 resolved-symbol provider/);
  assert.doesNotMatch(serverSource, /deliberately not advertised until an explicit re-freeze/);
  assert.match(featuresDoc, /89 provider tests/);
  assert.match(featuresDoc, /26 isolated tests/);
  assert.match(featuresDoc, /ten parser-integration tests/);
  assert.match(featuresDoc, /ten isolated tests/);
  assert.match(featuresDoc, /336 tests in the current working tree/);
  assert.doesNotMatch(featuresDoc, /175\/175/);
  assert.doesNotMatch(featuresDoc, /174 tests/);
  assert.match(testingStrategy, /current working-tree gate is 275\/275/);
  assert.doesNotMatch(testingStrategy, /current working-tree gate is 179\/179/);
  assert.match(testingStrategy, /`documentHighlightProvider` is advertised/);
  assert.doesNotMatch(testingStrategy, /documentHighlightProvider.*remain absent/);
  assert.match(testingStrategy, /post-audit working-tree gate is 272\/272/);
  assert.doesNotMatch(roadmap, /currently have no dedicated workloads/);
  assert.match(roadmap, /ADR-105 added the advisory workloads/);
  assert.match(roadmap, /ADR-106 completed the refresh/);
});

void test('ADR-107 accepts Phase 29 without a release', () => {
  assert.match(decisions, /^## ADR-107 — Phase 29 acceptance$/m);
  assert.match(decisions, /Accept Phase 29 as complete under ADR-063/);
  assert.match(decisions, /additive MINOR and backward-compatible PATCH candidates/);
  assert.match(decisions, /does not select a version/);
  assert.match(roadmap, /ADR-107 accepts Phase 29 as complete under ADR-063/);
  assert.match(
    roadmap,
    /^### Phase 29 — v1\.x protocol efficiency and workspace correctness \(accepted, post-v1\)$/m,
  );
  assert.match(featuresDoc, /accepted by ADR-107 without a release/);
  assert.match(testingStrategy, /^## Phase 29 acceptance evidence \(ADR-107\)$/m);
  assert.match(changelog, /Accepted Phase 29 under ADR-107/);
  const phase29Section = roadmap.slice(
    roadmap.indexOf('### Phase 29 —'),
    roadmap.indexOf('### Phase 30 —'),
  );
  assert.equal(phase29Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase29Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-108 authorizes Phases 30 and 31 without acceptance or release', () => {
  assert.match(decisions, /^## ADR-108 — Phase 30 and 31 authorization$/m);
  assert.match(
    decisions,
    /authorized for implementation, research, validation and roadmap preparation/,
  );
  assert.match(decisions, /They are not accepted as complete/);
  assert.match(decisions, /no release is authorized/);
  assert.match(
    roadmap,
    /^### Phase 30 — v1\.x semantic depth and workspace navigation \(accepted, post-v1\)$/m,
  );
  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(
    roadmap,
    /Phase 30 is authorized by ADR-108 and accepted by ADR-133; Phase 31 is authorized by ADR-108 and accepted by ADR-134/,
  );
  assert.match(
    featuresDoc,
    /Phase 30 is accepted by ADR-133 as an additive MINOR and PATCH candidate scope without a release; Phase 31 is accepted by ADR-134 as research, advisory, preflight and toolchain work without a release/,
  );
  assert.match(testingStrategy, /^## Phase 30 and 31 authorization evidence \(ADR-108\)$/m);
  assert.match(changelog, /Authorized Phases 30 and 31 for `v1\.1\.0` roadmap work/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-109 completes the first Phase 30 task without release authority', () => {
  assert.match(decisions, /^## ADR-109 — Generated optional\/rest and overload representation$/m);
  assert.match(decisions, /additive metadata and presentation decision/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /No current authoritative doclet set provides distinct overloads/);
  assert.match(roadmap, /ADR-109 completes the first task/);
  assert.match(roadmap, /^- \[x\] Define a semantic representation/m);
  assert.match(featuresDoc, /ADR-109 adds authoritatively generated optional\/rest/);
  assert.match(testingStrategy, /^## Phase 30 generated signature evidence \(ADR-109\)$/m);
  assert.match(changelog, /Authoritative optional\/rest markers and generated signatures/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-110 completes the second Phase 30 task without release authority', () => {
  assert.match(decisions, /^## ADR-110 — Provenance-backed curated signature expansion$/m);
  assert.match(decisions, /additive metadata and presentation decision/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Every curated signature now names at least one pinned source/);
  assert.match(roadmap, /ADR-110 completes the second task/);
  assert.match(roadmap, /^- \[x\] Expand curated signatures only from pinned official/m);
  assert.match(featuresDoc, /ADR-110 expands provenance-backed curated signatures/);
  assert.match(testingStrategy, /^## Phase 30 curated signature evidence \(ADR-110\)$/m);
  assert.match(changelog, /Provenance-backed curated signatures for high-frequency/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-111 completes the third Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-111 — Phase 30 numeric folding and mini-evaluator gate$/m);
  assert.match(decisions, /research-only outcome for the third Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Defer bounded numeric constant folding/);
  assert.match(decisions, /Reject an evaluable mini-notation AST/);
  assert.match(roadmap, /ADR-111 completes the third task/);
  assert.match(roadmap, /^- \[x\] Research bounded numeric constant folding/m);
  assert.match(featuresDoc, /ADR-111 defers bounded numeric constant folding/);
  assert.match(
    testingStrategy,
    /^## Phase 30 numeric folding and mini-evaluator research evidence \(ADR-111\)$/m,
  );
  assert.match(changelog, /research-only gate for bounded numeric constant folding/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-112 completes the fourth Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-112 — Phase 30 bounded local declaration gate$/m);
  assert.match(decisions, /research-only outcome for the fourth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the closed-world gate/);
  assert.match(decisions, /Reject a bounded local-declaration diagnostic mode/);
  assert.match(roadmap, /ADR-112 completes the fourth task/);
  assert.match(roadmap, /^- \[x\] Research a bounded local declaration mechanism/m);
  assert.match(featuresDoc, /ADR-112 finds no closed-world contract/);
  assert.match(
    testingStrategy,
    /^## Phase 30 local declaration soundness research evidence \(ADR-112\)$/m,
  );
  assert.match(changelog, /research-only gate for unresolved-value diagnostics/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-113 completes the fifth Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-113 — Phase 30 dynamic sample key gate$/m);
  assert.match(decisions, /research-only outcome for the fifth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the dynamic\/spread gate/);
  assert.match(decisions, /Do not infer sample names from computed keys/);
  assert.match(roadmap, /ADR-113 completes the fifth task/);
  assert.match(roadmap, /^- \[x\] Research dynamic and spread sample-key inference/m);
  assert.match(featuresDoc, /ADR-113 fails the dynamic\/spread gate/);
  assert.match(testingStrategy, /^## Phase 30 dynamic sample key research evidence \(ADR-113\)$/m);
  assert.match(changelog, /research-only gate for dynamic sample keys/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-114 completes the sixth Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-114 — Phase 30 bounded cross-file rename gate$/m);
  assert.match(decisions, /research-only outcome for the sixth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the multi-file rename gate/);
  assert.match(decisions, /Do not implement cross-file rename/);
  assert.match(roadmap, /ADR-114 completes the sixth task/);
  assert.match(roadmap, /^- \[x\] Research bounded cross-file rename/m);
  assert.match(featuresDoc, /ADR-114 records that cross-file rename fails/);
  assert.match(
    testingStrategy,
    /^## Phase 30 bounded cross-file rename research evidence \(ADR-114\)$/m,
  );
  assert.match(changelog, /research-only gate for bounded cross-file rename/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-115 completes the seventh Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-115 — Phase 30 bounded cross-file call hierarchy gate$/m);
  assert.match(decisions, /research-only outcome for the seventh Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the bounded cross-file call hierarchy gate/);
  assert.match(decisions, /Do not implement or advertise cross-file call hierarchy/);
  assert.match(roadmap, /ADR-115 completes the seventh task/);
  assert.match(roadmap, /^- \[x\] Research bounded cross-file call hierarchy/m);
  assert.match(featuresDoc, /ADR-115 records that bounded cross-file call hierarchy lacks/);
  assert.match(
    testingStrategy,
    /^## Phase 30 bounded cross-file call hierarchy research evidence \(ADR-115\)$/m,
  );
  assert.match(changelog, /research-only gate for bounded cross-file call hierarchy/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-116 completes the eighth Phase 30 task as research only', () => {
  assert.match(decisions, /^## ADR-116 — Phase 30 workspace symbol relevance ranking gate$/m);
  assert.match(decisions, /research-only outcome for the eighth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the relevance-ranking gate/);
  assert.match(decisions, /Do not add relevance scoring/);
  assert.match(roadmap, /ADR-116 completes the eighth task/);
  assert.match(roadmap, /^- \[x\] Evaluate relevance ranking for workspace symbols/m);
  assert.match(featuresDoc, /ADR-116 records that workspace symbol relevance ranking fails/);
  assert.match(
    testingStrategy,
    /^## Phase 30 workspace symbol relevance ranking research evidence \(ADR-116\)$/m,
  );
  assert.match(changelog, /research-only gate for workspace symbol relevance ranking/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-117 completes the ninth Phase 30 task as research only', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');

  assert.match(decisions, /^## ADR-117 — Phase 30 mini-notation step semantic token gate$/m);
  assert.match(decisions, /research-only outcome for the ninth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the verified mini-notation step token gate/);
  assert.match(decisions, /Do not add step semantic tokens or a new legend entry/);
  assert.match(decisions, /Do not infer unknown sample identity or runtime pitch/);
  assert.match(roadmap, /ADR-117 completes the ninth task/);
  assert.match(roadmap, /^- \[x\] Evaluate verified mini-notation step semantic tokens/m);
  assert.match(
    featuresDoc,
    /ADR-117 records that verified mini-notation step tokens fail the frozen-legend gate/,
  );
  assert.match(languageSpec, /ADR-117 finds no independent semantic-token or pitch claim/);
  assert.match(semanticEngine, /ADR-117 keeps step text outside the semantic token model/);
  assert.match(
    testingStrategy,
    /^## Phase 30 mini-notation step semantic token research evidence \(ADR-117\)$/m,
  );
  assert.match(changelog, /research-only gate for verified mini-notation step semantic tokens/);
  assert.match(
    capabilityContract,
    /tokenTypes: \['function', 'method', 'variable', 'parameter', 'number', 'operator'\]/,
  );
  assert.match(capabilityContract, /tokenModifiers: \['declaration', 'defaultLibrary'\]/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-118 completes the tenth Phase 30 task as research only', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');

  assert.match(decisions, /^## ADR-118 — Phase 30 inlay hint and resolve token enrichment gate$/m);
  assert.match(decisions, /research-only outcome for the tenth Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the additional inlay-hint and resolve enrichment gate/);
  assert.match(decisions, /Do not add new hint types or resolve-token enrichment/);
  assert.match(decisions, /Keep inlay hints opt-in, type-only/);
  assert.match(decisions, /Keep stale, mismatched and malformed tokens inert/);
  assert.match(roadmap, /ADR-118 completes the tenth task/);
  assert.match(
    roadmap,
    /^- \[x\] Evaluate additional inlay-hint types and resolve-token enrichment/m,
  );
  assert.match(
    featuresDoc,
    /ADR-118 records that additional inlay-hint types and resolve-token enrichment fail/,
  );
  assert.match(
    languageSpec,
    /ADR-118 finds no sound inference beyond resolved Strudel types and authoritative metadata/,
  );
  assert.match(
    semanticEngine,
    /ADR-118 keeps inlay hints limited to resolved types and resolve tokens inert on stale snapshots/,
  );
  assert.match(
    testingStrategy,
    /^## Phase 30 inlay hint and resolve token enrichment research evidence \(ADR-118\)$/m,
  );
  assert.match(
    changelog,
    /research-only gate for additional inlay-hint types and resolve-token enrichment/,
  );
  assert.match(capabilityContract, /inlayHintProvider: true,/);
  assert.match(capabilityContract, /workspaceSymbolProvider: \{ resolveProvider: true \},/);
  assert.match(capabilityContract, /inlayHints: \{ enabled: true \},/);
  assert.match(capabilityContract, /inlayHints: \{ enabled: 1 \},/);
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-119 completes the eleventh Phase 30 task as research only', () => {
  const languageSpec = readFileSync(
    join(repositoryRoot, 'docs', 'LANGUAGE_SPECIFICATION.md'),
    'utf8',
  );
  const semanticEngine = readFileSync(join(repositoryRoot, 'docs', 'SEMANTIC_ENGINE.md'), 'utf8');

  assert.match(
    decisions,
    /^## ADR-119 — Phase 30 causal diagnostic suppression and additional quick fixes gate$/m,
  );
  assert.match(decisions, /research-only outcome for the eleventh Phase 30 task/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /Fail the causal diagnostic suppression and additional quick fixes gate/);
  assert.match(decisions, /Do not add diagnostic codes, severities or quick fixes/);
  assert.match(
    decisions,
    /Keep the seven diagnostic codes, five severities and three code-action kinds unchanged/,
  );
  assert.match(
    decisions,
    /Keep suppression and fixes derived only from fresh current-snapshot diagnostics/,
  );
  assert.match(
    decisions,
    /no client-supplied diagnostic array or stale range can authorize an edit/,
  );
  assert.match(roadmap, /ADR-119 completes the eleventh task/);
  assert.match(
    roadmap,
    /^- \[x\] Evaluate causal diagnostic suppression and additional quick fixes/m,
  );
  assert.match(
    featuresDoc,
    /ADR-119 records that causal diagnostic suppression and additional quick fixes fail/,
  );
  assert.match(
    featuresDoc,
    /the seven diagnostic codes, five severities, configuration schema, four actionable mini codes, three advertised code-action kinds/,
  );
  assert.match(languageSpec, /ADR-119 finds no before\/after fixture evidence/);
  assert.match(
    semanticEngine,
    /ADR-119 keeps suppression and fixes derived only from fresh current-snapshot diagnostics/,
  );
  assert.match(
    testingStrategy,
    /^## Phase 30 causal diagnostic suppression and additional quick fixes research evidence \(ADR-119\)$/m,
  );
  assert.match(
    changelog,
    /research-only gate for causal diagnostic suppression and additional quick fixes/,
  );
  assert.match(
    capabilityContract,
    /codeActionKinds: \['quickfix', 'refactor\.inline', 'refactor\.extract'\]/,
  );
  assert.match(capabilityContract, /resolveProvider: false,/);
  assert.match(
    capabilityContract,
    /FROZEN_DIAGNOSTIC_CODES = \[\s*'syntax-error',\s*'unknown-global',\s*'unknown-pattern-method',\s*'empty-group',\s*'unmatched-close',\s*'mismatched-close',\s*'empty-step',\s*\]/,
  );
  assert.match(
    capabilityContract,
    /FROZEN_SEVERITIES = \['error', 'warning', 'information', 'hint', 'off'\]/,
  );
  const phase30And31 = roadmap.slice(roadmap.indexOf('### Phase 30 —'));
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-120 verifies Phase 30 exit criteria without accepting Phase 30 or a release', () => {
  assert.match(decisions, /^## ADR-120 — Phase 30 exit-criteria verification$/m);
  assert.match(decisions, /verifies all five Phase 30 exit criteria/);
  assert.match(decisions, /does not accept Phase 30/);
  assert.match(decisions, /does not select `v1\.1\.0` as a released version/);
  assert.match(decisions, /does not authorize a version bump, tag or publication/);

  assert.match(
    roadmap,
    /^### Phase 30 — v1\.x semantic depth and workspace navigation \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /ADR-120 verifies all five Phase 30 exit criteria/);
  assert.match(roadmap, /ADR-133 accepts Phase 30/);
  assert.doesNotMatch(roadmap, /Phase 30 remains unaccepted/);
  assert.match(
    roadmap,
    /^- \[x\] Every new semantic claim has pinned evidence and a documented conservative fallback on malformed or incomplete input \(ADR-120\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Cross-file behaviour uses only the existing bounded workspace-scan contexts; no persistent index, file watcher or arbitrary filesystem access is introduced \(ADR-120\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Multi-file edits are deterministic, cancellable and validated against current source text before any edit is returned; no multi-file edit mechanism was introduced \(ADR-120\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Frozen capability, configuration and diagnostic-code contracts change only through an accepted ADR and corresponding tests \(ADR-120\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Research tasks end with a written recommendation; they do not advertise capabilities by default \(ADR-120\)\.$/m,
  );

  assert.match(
    featuresDoc,
    /ADR-120 verifies all five Phase 30 exit criteria without accepting Phase 30/,
  );
  assert.match(testingStrategy, /^## Phase 30 exit-criteria verification \(ADR-120\)$/m);
  assert.match(changelog, /Verified all five Phase 30 exit criteria under ADR-120/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  const phase30Start = roadmap.indexOf('### Phase 30 —');
  const phase31Start = roadmap.indexOf('### Phase 31 —');
  const phase30Section = roadmap.slice(phase30Start, phase31Start);
  const phase31Section = roadmap.slice(phase31Start);
  assert.equal(phase30Section.match(/^- \[x\]/gm)?.length ?? 0, 16);
  assert.equal(phase30Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-121 records the multi-snapshot design without exposing a setting', () => {
  const configurationIndex = readFileSync(
    join(repositoryRoot, 'src', 'configuration', 'index.ts'),
    'utf8',
  );
  const projectSpec = readFileSync(join(repositoryRoot, 'docs', 'PROJECT_SPEC.md'), 'utf8');

  assert.match(decisions, /^## ADR-121 — Phase 31 multi-snapshot metadata design spike$/m);
  assert.match(decisions, /design-only outcome for the first Phase 31 task/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /does not expose a compatibility setting/);
  assert.match(decisions, /`strudelLsp\.compatibility\.strudelVersion` with value `auto`/);
  assert.match(decisions, /The registry must reject duplicate active public versions/);
  assert.match(decisions, /workspace-first selection with bounded per-document automation/);
  assert.match(decisions, /Never mix records, signatures or provenance across snapshots/);
  assert.match(decisions, /^Recommendation: proceed only with the documented design\./m);

  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(
    roadmap,
    /ADR-121 records the first task as an unexposed multi-snapshot metadata design/,
  );
  assert.match(roadmap, /No compatibility setting is present/);
  assert.match(
    roadmap,
    /^- \[x\] Complete the multi-snapshot metadata design spike:.*\(ADR-121\)\.$/m,
  );

  assert.match(projectSpec, /ADR-121 records that design/);
  assert.match(projectSpec, /current working-tree language snapshot is `1\.3\.0`/);
  assert.match(architectureDoc, /ADR-121 designs future snapshot identity/);
  assert.match(architectureDoc, /server still constructs one default `1\.3\.0` catalog/);
  assert.match(
    featuresDoc,
    /ADR-121 records an unexposed multi-snapshot metadata design without changing the frozen configuration or capability contracts/,
  );
  assert.match(
    testingStrategy,
    /^## Phase 31 multi-snapshot metadata design evidence \(ADR-121\)$/m,
  );
  assert.match(changelog, /unexposed multi-snapshot metadata design under ADR-121/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.doesNotMatch(configurationIndex, /compatibility|strudelVersion/);
  assert.doesNotMatch(configurationIndex, /parseCompatibilityConfiguration/);
  assert.match(capabilityContract, /parseDiagnosticsConfiguration/);
  assert.match(capabilityContract, /parseInlayHintsConfiguration/);
  assert.doesNotMatch(capabilityContract, /parseCompatibilityConfiguration/);

  const phase30Start = roadmap.indexOf('### Phase 30 —');
  const phase31Start = roadmap.indexOf('### Phase 31 —');
  const phase30Section = roadmap.slice(phase30Start, phase31Start);
  const phase31Section = roadmap.slice(phase31Start);
  assert.equal(phase30Section.match(/^- \[x\]/gm)?.length ?? 0, 16);
  assert.equal(phase30Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-122 completes the upstream parser-gap revisit without release authorization', () => {
  assert.match(
    decisions,
    /^## ADR-122 — Upstream parser-gap revisit \(tree-sitter-strudel 2\.0\.3\)$/m,
  );
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /does not vendor, patch or copy the grammar/);
  assert.match(decisions, /Five of the seven 2\.0\.2 corpus gaps/);
  assert.match(decisions, /482 clean parses and two remaining parser gaps/);

  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /^- \[x\] Revisit upstream parser gaps for .*\(ADR-122\)\.$/m);
  assert.match(roadmap, /ADR-122 records the upstream parser revisit/);

  assert.match(
    featuresDoc,
    /ADR-122 closes the .+-inside-strings parser gap .+records the remaining upstream parser gaps/,
  );
  assert.match(testingStrategy, /^## Phase 31 upstream parser-gap revisit evidence \(ADR-122\)$/m);
  assert.match(changelog, /upstream parser-gap revisit under ADR-122/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');
  assert.equal(packageLock.packages['node_modules/tree-sitter-strudel']?.version, '3.0.2');

  const phase30Start = roadmap.indexOf('### Phase 30 —');
  const phase31Start = roadmap.indexOf('### Phase 31 —');
  const phase30And31 = roadmap.slice(phase30Start);
  const phase31Section = roadmap.slice(phase31Start);
  assert.equal(phase30And31.match(/^- \[x\]/gm)?.length ?? 0, 30);
  assert.equal(phase30And31.match(/^- \[ \] /gm)?.length ?? 0, 0);
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-123 records advisory platform evidence without release authorization', () => {
  const projectSpec = readFileSync(join(repositoryRoot, 'docs', 'PROJECT_SPEC.md'), 'utf8');

  assert.match(
    decisions,
    /^## ADR-123 — Advisory platform evidence for remaining prebuild targets$/m,
  );
  assert.match(decisions, /advisory observed evidence only/);
  assert.match(decisions, /does not expand the supported matrix/);
  assert.match(decisions, /All six final jobs passed/);

  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /ADR-123 records passing advisory clean-install evidence/);
  assert.match(roadmap, /^- \[x\] Gather best-effort platform evidence.*\(ADR-123\)\.$/m);
  assert.match(projectSpec, /ADR-123 records passing advisory clean-install evidence/);
  assert.match(
    featuresDoc,
    /ADR-123 records advisory installation evidence on Linux arm64, macOS x64 and Windows arm64/,
  );
  assert.match(testingStrategy, /^## Phase 31 advisory platform evidence \(ADR-123\)$/m);
  assert.match(changelog, /advisory platform evidence under ADR-123/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-124 records runtime extraction research without an implemented extractor', () => {
  const projectSpec = readFileSync(join(repositoryRoot, 'docs', 'PROJECT_SPEC.md'), 'utf8');

  assert.match(decisions, /^## ADR-124 — Node-compatible runtime fact extraction research$/m);
  assert.match(decisions, /research-only/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /module\.registerHooks\(\)/);
  assert.match(decisions, /It adds no extractor implementation, runtime import/);
  assert.match(decisions, /Function\.length/);
  assert.match(decisions, /ADR-088's sample-completeness gate remains unchanged/);

  assert.match(roadmap, /ADR-124 records a build-time-only Node resolution path/);
  assert.match(
    roadmap,
    /^- \[x\] Research a Node-compatible runtime extraction path.*\(ADR-124\)\.$/m,
  );
  assert.match(projectSpec, /ADR-124 records a build-time-only Node resolution path/);
  assert.match(architectureDoc, /ADR-124 records a research-only, build-time Node path/);
  assert.match(featuresDoc, /ADR-124 records a research-only Node runtime-extraction path/);
  assert.match(
    testingStrategy,
    /^## Phase 31 runtime fact extraction research evidence \(ADR-124\)$/m,
  );
  assert.match(changelog, /Node-compatible runtime-extraction research under ADR-124/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageJson.dependencies['@strudel/core'], undefined);
  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');
  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-125 records npm-release tag-policy preflight without a workflow change', () => {
  assert.match(decisions, /^## ADR-125 — npm-release tag-policy preflight$/m);
  assert.match(decisions, /release-preflight evidence only/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /deployment-branch-policies/);
  assert.match(decisions, /68615060/);
  assert.match(decisions, /No `v1\.1\.0` tag policy exists/);
  assert.match(decisions, /wildcard branch policy `v\*` is not sufficient/);
  assert.match(decisions, /does not add or broaden a wildcard tag rule/);

  assert.match(roadmap, /ADR-125 records the `npm-release` tag-policy preflight/);
  assert.match(roadmap, /^- \[x\] Verify the exact `vN\.N\.N` tag policy.*\(ADR-125\)\.$/m);
  assert.match(
    testingStrategy,
    /^## Phase 31 release environment tag-policy preflight evidence \(ADR-125\)$/m,
  );
  assert.match(featuresDoc, /ADR-125 records `npm-release` tag-policy preflight/);
  assert.match(changelog, /`npm-release` tag-policy preflight under ADR-125/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageJson.dependencies['@strudel/core'], undefined);
  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');
  assert.doesNotMatch(workflow, /v1\.1\.0/);
  assert.match(workflow, /environment:\n[ ]{6}name: npm-release/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-126 records published-package evidence review without a release change', () => {
  assert.match(decisions, /^## ADR-126 — Published-package evidence surface review$/m);
  assert.match(decisions, /research-only release-preflight evidence/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /needs no new dependency/);
  assert.match(decisions, /not byte-reproducible/);
  assert.match(decisions, /attestations: write/);
  assert.match(decisions, /Record the sixth Phase 31 task complete/);

  assert.match(roadmap, /ADR-126 retains the minimal package allowlist/);
  assert.match(
    roadmap,
    /^- \[x\] Reevaluate the published-package evidence surface.*\(ADR-126\)\.$/m,
  );
  assert.match(testingStrategy, /^## Phase 31 published-package evidence review \(ADR-126\)$/m);
  assert.match(featuresDoc, /ADR-126 retains the minimal package allowlist/);
  assert.match(changelog, /published-package evidence review under ADR-126/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);
  assert.doesNotMatch(JSON.stringify(packageJson.scripts), /sbom|cyclonedx|spdx/i);
  assert.match(
    packageVerifier,
    /const allowedPrefixes = \['LICENSE', 'README\.md', 'package\.json', 'dist\/src\/'\]/,
  );
  assert.match(
    verifier,
    /JSON\.stringify\(packageJson\.files\) !== JSON\.stringify\(\['dist\/src', 'LICENSE'\]\)/,
  );
  assert.doesNotMatch(workflow, /actions\/attest/);
  assert.doesNotMatch(workflow, /attestations: write/);
  assert.doesNotMatch(workflow, /sbom/i);
  assert.match(workflow, /npm audit signatures --prefix/);

  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageJson.dependencies['@strudel/core'], undefined);
  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-127 records the original TypeDoc backport gate as point-in-time evidence', () => {
  assert.match(decisions, /^## ADR-127 — TypeDoc backport removal gate recheck$/m);
  assert.match(decisions, /research-only Phase 31 toolchain recheck/);
  assert.match(decisions, /`state: open`, `merged: false` and `merged_at: null`/);
  assert.match(decisions, /`latest: 0\.28\.20`/);
  assert.match(decisions, /`minimatch: \^10\.2\.5`/);
  assert.match(decisions, /Retain the ADR-089 backport and scoped override/);
  assert.match(decisions, /Keep the roadmap task unchecked/);
  assert.match(decisions, /ADR-131 supersedes this toolchain decision/);

  assert.match(
    roadmap,
    /ADR-127 records that the ADR-089 TypeDoc backport removal gate remains closed/,
  );
  assert.match(testingStrategy, /^## Phase 31 TypeDoc backport removal gate recheck \(ADR-127\)$/m);
  assert.match(featuresDoc, /ADR-127 records a read-only recheck/);
  assert.match(changelog, /Rechecked the ADR-089 TypeDoc backport removal gate/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-128 quarantines legacy prototype directories without deletion', () => {
  assert.match(decisions, /^## ADR-128 — Legacy prototype quarantine$/m);
  assert.match(decisions, /Quarantine `client\/` and `server\/` in place/);
  assert.match(decisions, /No file is deleted, moved, renamed or edited/);
  assert.match(decisions, /Treat `smoke\/` as active local evidence/);
  assert.match(decisions, /No repository file is deleted or moved/);
  assert.match(decisions, /263\/263 tests/);

  assert.match(roadmap, /ADR-128 quarantines the legacy/);
  assert.match(
    roadmap,
    /^- \[x\] Decide whether to retire or quarantine legacy prototype directories.*ADR-128 chooses quarantine in place; no file was deleted or moved\.$/m,
  );
  assert.match(testingStrategy, /^## Phase 31 legacy prototype quarantine decision \(ADR-128\)$/m);
  assert.match(featuresDoc, /ADR-128 records the prototype quarantine decision/);
  assert.match(developmentNotes, /quarantined in place by ADR-128/);
  assert.match(changelog, /quarantined `client\/` and `server\/` in place/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  const clientManifest = JSON.parse(
    readFileSync(join(repositoryRoot, 'client', 'package.json'), 'utf8'),
  ) as { name: string };
  const serverManifest = JSON.parse(
    readFileSync(join(repositoryRoot, 'server', 'package.json'), 'utf8'),
  ) as { name: string };
  const smokeReadme = readFileSync(join(repositoryRoot, 'smoke', 'README.md'), 'utf8');
  assert.equal(clientManifest.name, 'strudel-lsp-client');
  assert.equal(serverManifest.name, 'strudel-lsp-server');
  assert.match(smokeReadme, /prototype `client\/node_modules`/);

  const ciWorkflow = readFileSync(join(repositoryRoot, '.github', 'workflows', 'ci.yml'), 'utf8');
  assert.match(ciWorkflow, /npm audit --prefix client/);
  assert.match(workflow, /npm audit --prefix client/);

  const tsconfig = readFileSync(join(repositoryRoot, 'tsconfig.json'), 'utf8');
  const eslintConfig = readFileSync(join(repositoryRoot, 'eslint.config.mjs'), 'utf8');
  const prettierIgnore = readFileSync(join(repositoryRoot, '.prettierignore'), 'utf8');
  assert.match(tsconfig, /"include": \["src\/\*\*\/\*\.ts", "test\/\*\*\/\*\.ts"\]/);
  assert.match(eslintConfig, /'client\/\*\*',/);
  assert.match(eslintConfig, /'server\/\*\*',/);
  assert.match(eslintConfig, /'smoke\/\*\*',/);
  assert.match(prettierIgnore, /^client\/$/m);
  assert.match(prettierIgnore, /^server\/$/m);
  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);

  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-129 keeps runtime audit blocking and full audit advisory in both workflows', () => {
  assert.match(decisions, /^## ADR-129 — Phase 31 dependency audit policy verification$/m);
  assert.match(decisions, /Retain the ADR-086 split unchanged/);
  assert.match(
    decisions,
    /Treat any future change to this policy as a separately authorized workflow change/,
  );
  assert.match(decisions, /263\/263 tests/);

  assert.match(roadmap, /ADR-129 verifies that the runtime audit remains blocking/);
  assert.match(
    roadmap,
    /^- \[x\] Keep the runtime dependency audit blocking.*ADR-129 verifies both workflows unchanged; no policy revisit was approved\.$/m,
  );
  assert.match(testingStrategy, /^## Phase 31 dependency audit policy verification \(ADR-129\)$/m);
  assert.match(
    featuresDoc,
    /ADR-129 verifies the unchanged blocking runtime and advisory full audit split/,
  );
  assert.match(changelog, /Verified the Phase 31 dependency-audit policy/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  const ciWorkflow = readFileSync(join(repositoryRoot, '.github', 'workflows', 'ci.yml'), 'utf8');
  for (const [label, source] of [
    ['ci', ciWorkflow],
    ['release', workflow],
  ] as const) {
    assert.match(
      source,
      /- name: Audit runtime dependencies\n\s+run: npm audit --omit=dev\n/,
      `${label} runtime audit is not blocking`,
    );
    assert.doesNotMatch(
      source,
      /- name: Audit runtime dependencies\n\s+continue-on-error: true\n/,
      `${label} runtime audit became advisory`,
    );
    assert.match(
      source,
      /- name: Audit all dependencies\n\s+continue-on-error: true\n\s+run: npm audit\n/,
      `${label} full audit is not advisory`,
    );
    if (label === 'ci') {
      assert.match(
        source,
        /- name: Audit prototype client dependencies\n\s+run: npm audit --prefix client\n/,
        `${label} prototype client audit is not blocking`,
      );
    } else {
      // ADR-171: the only advisory client audit is scoped to the exact
      // dispatched v1.5.0 identity; all other release paths stay blocking.
      assert.match(
        source,
        /- name: Audit prototype client dependencies\n\s+continue-on-error: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.version == '1\.5\.0' && inputs\.ref == 'v1\.5\.0' \}\}\n\s+run: npm audit --prefix client\n/,
        'release prototype client audit is not scoped to the ADR-171 dispatch',
      );
      assert.doesNotMatch(
        source,
        /- name: Audit prototype client dependencies\n\s+continue-on-error: true\n/,
        'release prototype client audit became unconditionally advisory',
      );
    }
  }
  assert.match(workflow, /npm audit signatures --prefix/);
  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-130 records the second TypeDoc gate recheck as point-in-time evidence', () => {
  assert.match(decisions, /^## ADR-130 — Second TypeDoc backport removal gate recheck$/m);
  assert.match(decisions, /research-only Phase 31 toolchain recheck/);
  assert.match(decisions, /`state: open`, `merged: false` and `merged_at: null`/);
  assert.match(decisions, /`latest: 0\.28\.20`/);
  assert.match(decisions, /`beta: 0\.28\.0-beta\.2`/);
  assert.match(decisions, /`minimatch: \^10\.2\.5`/);
  assert.match(decisions, /`aut_22897c6eb001u2Lv08xLRlA6ya`/);
  assert.match(decisions, /Retain the ADR-089 backport, scoped override and TypeDoc pin/);
  assert.match(decisions, /Keep the roadmap task unchecked/);
  assert.match(decisions, /264\/264 tests/);
  assert.match(decisions, /ADR-131 supersedes this toolchain decision/);

  assert.match(roadmap, /ADR-130 repeats the TypeDoc removal-gate recheck/);
  assert.match(testingStrategy, /^## Phase 31 second TypeDoc removal-gate recheck \(ADR-130\)$/m);
  assert.match(featuresDoc, /ADR-130 reconfirms that the TypeDoc backport removal gate/);
  assert.match(changelog, /Reconfirmed the ADR-089 TypeDoc backport removal gate/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-131 replaces TypeDoc with typeref and removes the local backport', () => {
  assert.match(decisions, /^## ADR-131 — Replace TypeDoc with typeref$/m);
  assert.match(decisions, /ADR-131 supersedes this toolchain decision/);
  assert.match(decisions, /does not claim that TypeDoc PR #3151 was released/);
  assert.match(decisions, /typeref@0\.2\.0/);
  assert.match(decisions, /BSD-2-Clause/);
  assert.match(decisions, /zero npm audit findings/);
  assert.match(decisions, /265\/265 tests/);

  assert.match(roadmap, /ADR-131 replaces TypeDoc with typeref/);
  assert.match(
    roadmap,
    /^- \[x\] Remove the ADR-089 local minimatch backport.*ADR-131 supersedes the upstream-release gate.*$/m,
  );
  assert.match(
    testingStrategy,
    /^## Phase 31 TypeDoc backport removal by generator replacement \(ADR-131\)$/m,
  );
  assert.match(featuresDoc, /ADR-131 replaces TypeDoc with typeref/);
  assert.match(changelog, /Replaced the TypeDoc API generator with typeref/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);

  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageJson.devDependencies.typeref, '0.2.0');
  assert.equal(packageJson.devDependencies.typedoc, undefined);
  assert.equal(packageJson.scripts['docs:api'], 'npm run build && typeref');
  assert.equal(
    packageJson.scripts['docs:api:check'],
    'npm run build && node scripts/check-api-docs.mjs',
  );
  assert.equal(packageLock.packages['node_modules/typeref']?.version, '0.2.0');
  assert.equal(packageLock.packages['node_modules/typedoc'], undefined);
  assert.equal(existsSync(join(repositoryRoot, 'scripts', 'patch-typedoc.mjs')), false);
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-132 verifies Phase 31 exit criteria without accepting Phase 31 or a release', () => {
  assert.match(decisions, /^## ADR-132 — Phase 31 exit-criteria verification$/m);
  assert.match(decisions, /verifies all five Phase 31 exit criteria/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /does not select `v1\.1\.0` as a released version/);
  assert.match(decisions, /does not authorize a version bump, tag or publication/);

  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /ADR-132 verifies all five Phase 31 exit criteria/);
  assert.match(roadmap, /ADR-134 accepts Phase 31/);
  assert.match(
    roadmap,
    /^- \[x\] Support-matrix and compatibility claims match observed validation evidence \(ADR-132\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Parser or metadata changes are version-pinned, regenerated deliberately and revalidated against the corpus baseline \(ADR-132\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Any new configuration key has contract tests, documentation and an ADR before exposure \(ADR-132\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Release workflow changes remain separately authorized; no phase implementation automatically publishes or mutates a registry \(ADR-132\)\.$/m,
  );
  assert.match(
    roadmap,
    /^- \[x\] Licensing, provenance and dependency decisions remain documented before adoption or redistribution \(ADR-132\)\.$/m,
  );

  assert.match(
    featuresDoc,
    /ADR-132 verifies all five Phase 31 exit criteria without accepting Phase 31/,
  );
  assert.match(testingStrategy, /^## Phase 31 exit-criteria verification \(ADR-132\)$/m);
  assert.match(changelog, /Verified all five Phase 31 exit criteria under ADR-132/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-133 accepts Phase 30 without accepting Phase 31 or a release', () => {
  assert.match(decisions, /^## ADR-133 — Phase 30 acceptance$/m);
  assert.match(decisions, /Accept Phase 30 as complete under ADR-063/);
  assert.match(decisions, /additive MINOR candidates for richer verified information/);
  assert.match(decisions, /bounded PATCH candidate/);
  assert.match(decisions, /does not accept Phase 31/);
  assert.match(decisions, /does not select `v1\.1\.0` as a released version/);
  assert.match(decisions, /does not authorize a version bump, tag or publication/);

  assert.match(
    roadmap,
    /^### Phase 30 — v1\.x semantic depth and workspace navigation \(accepted, post-v1\)$/m,
  );
  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /ADR-133 accepts Phase 30/);
  assert.match(roadmap, /ADR-134 accepts Phase 31/);
  assert.doesNotMatch(roadmap, /Phase 30 remains unaccepted/);
  assert.doesNotMatch(roadmap, /Phase 31 remains unaccepted/);
  assert.match(testingStrategy, /^## Phase 30 acceptance evidence \(ADR-133\)$/m);
  assert.match(featuresDoc, /ADR-133 accepts Phase 30/);
  assert.match(changelog, /Accepted Phase 30 under ADR-133/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase30Section = roadmap.slice(
    roadmap.indexOf('### Phase 30 —'),
    roadmap.indexOf('### Phase 31 —'),
  );
  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase30Section.match(/^- \[x\]/gm)?.length ?? 0, 16);
  assert.equal(phase30Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-134 accepts Phase 31 without a release', () => {
  assert.match(decisions, /^## ADR-134 — Phase 31 acceptance$/m);
  assert.match(decisions, /Accept Phase 31 as complete under ADR-063/);
  assert.match(
    decisions,
    /research, advisory, preflight and development-toolchain outcomes with no release/,
  );
  assert.match(decisions, /does not expose a compatibility setting/);
  assert.match(decisions, /does not select `v1\.1\.0` as a released version/);
  assert.match(decisions, /authorize any release action/);

  assert.match(
    roadmap,
    /^### Phase 30 — v1\.x semantic depth and workspace navigation \(accepted, post-v1\)$/m,
  );
  assert.match(
    roadmap,
    /^### Phase 31 — v1\.x compatibility and release engineering \(accepted, post-v1\)$/m,
  );
  assert.match(roadmap, /ADR-134 accepts Phase 31/);
  assert.match(roadmap, /accepted under ADR-134/);
  assert.doesNotMatch(roadmap, /Phase 31 remains unaccepted/);
  assert.match(testingStrategy, /^## Phase 31 acceptance evidence \(ADR-134\)$/m);
  assert.match(featuresDoc, /ADR-134 accepts Phase 31/);
  assert.match(changelog, /Accepted Phase 31 under ADR-134/);
  assert.match(changelog, /^## \[1\.1\.0\]/m);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);

  const phase30Section = roadmap.slice(
    roadmap.indexOf('### Phase 30 —'),
    roadmap.indexOf('### Phase 31 —'),
  );
  const phase31Section = roadmap.slice(roadmap.indexOf('### Phase 31 —'));
  assert.equal(phase30Section.match(/^- \[x\]/gm)?.length ?? 0, 16);
  assert.equal(phase30Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
  assert.equal(phase31Section.match(/^- \[x\]/gm)?.length ?? 0, 14);
  assert.equal(phase31Section.match(/^- \[ \] /gm)?.length ?? 0, 0);
});

void test('ADR-135 adds documented sound candidates without new contracts', () => {
  assert.match(decisions, /^## ADR-135 — Documented sound example candidates$/m);
  assert.match(decisions, /Treat every extracted name as a presentation fact/);
  assert.match(decisions, /Do not change `grammar\.js`/);
  assert.match(roadmap, /ADR-135 records provenance-backed documented sound examples/);
  assert.match(featuresDoc, /ADR-135 appends non-authoritative names/);
  assert.match(testingStrategy, /^## Documented sound example candidates \(ADR-135\)$/m);
  assert.match(
    semanticEngineDoc,
    /ADR-135 extracts names from pinned official examples for completion and hover presentation only/,
  );
  assert.match(changelog, /Added provenance-backed documented sound examples/);
  assert.equal(packageJson.version, '1.9.4');
  assert.match(changelog, /^## \[1\.1\.0\]/m);
  assert.doesNotMatch(workflow, /1\.1\.0/);
});

void test('ADR-136 authorizes the exact v1.1.0 candidate release', () => {
  assert.match(decisions, /^## ADR-136 — v1\.1\.0 release authorization$/m);
  assert.match(decisions, /exactly `strudel-lsp-server@1\.1\.0`/);
  assert.match(decisions, /exactly tag `v1\.1\.0`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /accumulated additive MINOR and PATCH candidate work/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(decisions, /Each `git add`, `git commit`, `git tag` and `git push`/);
  assert.match(roadmap, /ADR-136 authorizes the exact `1\.1\.0` candidate release/);
  assert.match(featuresDoc, /ADR-136 authorizes the exact `1\.1\.0` candidate release/);
  assert.match(testingStrategy, /^## v1\.1\.0 candidate evidence \(ADR-136\)$/m);
  assert.match(changelog, /^## \[1\.1\.0\] - 2026-11-29$/m);
  assert.match(releaseNotesV1_1_0, /not published and the tag is not created/);
  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageLock.version, '1.9.4');
  assert.equal(packageLock.packages['']?.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);
});

void test('ADR-137 records the exact v1.1.0 candidate audit and tag policy', () => {
  assert.match(decisions, /^## ADR-137 — Exact `v1\.1\.0` candidate audit$/m);
  assert.match(decisions, /tag policy `v1\.1\.0` was then created with id `68777376`/);
  assert.match(decisions, /tag object `7a7ffcd8e19770a6ba9b10d119266fc33ad8feeb`/);
  assert.match(decisions, /commit `3194bdbb4be602222a1a820a5c10e2637a921bb8`/);
  assert.match(decisions, /273\/273 to 274\/274/);
  assert.match(testingStrategy, /^## v1\.1\.0 candidate evidence \(ADR-136\)$/m);
  assert.match(testingStrategy, /68777376/);
  assert.match(testingStrategy, /e612bbf8722923fbefca5c398cb7b40280705f09/);
  assert.match(testingStrategy, /current working-tree gate is 275\/275/);
  assert.match(featuresDoc, /336 tests in the current working tree/);
  assert.match(featuresDoc, /ADR-137 exact local-tag audit contract/);
  assert.match(
    changelog,
    /Recorded the exact local `v1\.1\.0` tag audit and exact `npm-release` tag policy/,
  );
  assert.match(releaseNotesV1_1_0, /ADR-137 recorded the exact local-tag audit/);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);
});

void test('ADR-138 records the exact v1.1.0 publication evidence', () => {
  const marker = '## ADR-138 — `v1.1.0` publication evidence';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  for (const required of [
    '3194bdbb4be602222a1a820a5c10e2637a921bb8',
    '7a7ffcd8e19770a6ba9b10d119266fc33ad8feeb',
    '46305978190',
    '141481268840',
    '141482070022',
    '8150882268',
    'e612bbf8722923fbefca5c398cb7b40280705f09',
    'sha512-rViK0dkmk9RuTPvQXigEcO5GAEl+Bbqr6f1qAmScFlxfezO6bkiIu3ozDXG7sL7S4dQVRRFJj8VrT0DXUNLCyg==',
    'ad588ad1d92693d46e4cfbd05e280470ee4600497e05baabe9fd6a02649c165c5f7b33ba6e4888bb7a330d71bbb0bed2e1d4154511498fc56b4f40d750d2c2ca',
    'refs/tags/v1.1.0',
    'SLSA v1',
    'releases/tag/v1.1.0',
  ]) {
    assert.ok(section.includes(required), `publication evidence omits: ${required}`);
  }
  assert.match(
    section,
    /No local publish, republish, deprecation, dist-tag change, unpublish, retag/,
  );
  assert.match(testingStrategy, /^## v1\.1\.0 publication evidence \(ADR-138\)$/m);
  assert.match(testingStrategy, /current working-tree gate is 275\/275/);
  assert.match(featuresDoc, /336 tests in the current working tree/);
  assert.match(featuresDoc, /ADR-138 publication-evidence contract/);
  assert.match(roadmap, /ADR-138 records the subsequent controlled publication/);
  assert.match(changelog, /Published the audited tag through unchanged workflow run `46305978190`/);
  assert.match(releaseNotesV1_1_0, /Published by operator `pedrozappa`/);
  assert.match(readme, /latest published version is `1\.8\.0`/);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(workflow, /1\.1\.0/);
});

void test('ADR-140 replaces the interim formatter dependency with the registry release', () => {
  assert.match(
    decisions,
    /^## ADR-140 — Replace the interim formatter dependency with the registry release$/m,
  );
  assert.match(
    decisions,
    /supersedes only the interim dependency and CI-staging decision in ADR-139/,
  );
  assert.match(decisions, /Pin `strudel-formatter@0\.1\.0` exactly/);
  assert.match(decisions, /does not accept a phase/);
  assert.match(roadmap, /ADR-140 completed the formatter adoption/);
  assert.match(featuresDoc, /ADR-139, ADR-140/);
  assert.match(changelog, /exact registry dependency for whole-document and range formatting/);
  assert.match(testingStrategy, /^## Registry formatter dependency \(ADR-140\)$/m);
  assert.doesNotMatch(workflow, /strudel-formatter-source/);

  assert.equal(packageJson.dependencies['strudel-formatter'], '0.3.1');
  assert.equal(packageLock.packages['node_modules/strudel-formatter']?.version, '0.3.1');
  assert.equal(packageJson.version, '1.9.4');
  assert.match(changelog, /^## \[1\.1\.0\]/m);
});

void test('ADR-141 pins 2.1.0 with a stable syntax projection and no release', () => {
  const parserIntegration = readFileSync(
    join(repositoryRoot, 'docs', 'PARSER_INTEGRATION.md'),
    'utf8',
  );
  assert.match(
    decisions,
    /^## ADR-141 — Upgrade the parser pin to 2\.1\.0 with a compatibility projection$/m,
  );
  assert.match(decisions, /Pin `tree-sitter-strudel@2\.1\.0` exactly/);
  assert.match(
    decisions,
    /\*\*Project the new mini CST out at the Tree-sitter adapter boundary\.\*\*/,
  );
  assert.match(decisions, /does not accept a roadmap phase/);
  assert.match(parserIntegration, /Upgrade from 2\.0\.3 to 2\.1\.0 \(2026-12-02, ADR-141\)/);
  assert.match(roadmap, /ADR-141 pinned the parser to exact `tree-sitter-strudel@2\.1\.0`/);
  assert.match(changelog, /Upgraded the parser pin to exact `tree-sitter-strudel@2\.1\.0`/);
  assert.match(
    testingStrategy,
    /^## Parser pin 2\.1\.0 with compatibility projection \(ADR-141\)$/m,
  );

  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');
  assert.equal(packageLock.packages['node_modules/tree-sitter-strudel']?.version, '3.0.2');
  assert.equal(packageJson.version, '1.9.4');
  assert.match(changelog, /^## \[1\.1\.0\]/m);
});

void test('ADR-142 authorizes the exact v1.2.0 candidate release', () => {
  const candidateNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.2.0.md'),
    'utf8',
  );
  assert.match(decisions, /^## ADR-142 — v1\.2\.0 release authorization$/m);
  assert.match(decisions, /exactly `strudel-lsp-server@1\.2\.0`/);
  assert.match(decisions, /exactly tag `v1\.2\.0`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /reconciled additive MINOR scope/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(decisions, /Each `git add`, `git commit`, `git tag` and `git push`/);
  assert.match(roadmap, /ADR-142 authorized the exact `1\.2\.0` controlled release/);
  assert.match(changelog, /^## \[1\.2\.0\] - 2026-12-02$/m);
  assert.match(candidateNotes, /Published by operator `pedrozappa`/);
  assert.match(candidateNotes, /strudel-formatter@0\.1\.0/);
  assert.match(candidateNotes, /tree-sitter-strudel@2\.1\.0/);
  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageLock.version, '1.9.4');
  assert.equal(packageLock.packages['']?.version, '1.9.4');
});

void test('ADR-143 records the exact v1.2.0 local tag audit without publishing', () => {
  assert.match(decisions, /^## ADR-143 — Exact `v1\.2\.0` candidate audit$/m);
  assert.match(decisions, /tag object `a8035648a6ba637afad6a759fcaf6ad2aba7fed2`/);
  assert.match(decisions, /commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d`/);
  assert.match(decisions, /shasum `32788d1165ef498dbc2a354c827c9c6d380253af`/);
  assert.match(
    decisions,
    /exact `v1\.2\.0` tag policy was created through `gh api` with id `69230260`/,
  );
  assert.match(decisions, /The tag was not pushed, no workflow ran/);
  assert.match(testingStrategy, /^## Exact `v1\.2\.0` candidate audit \(ADR-143\)$/m);
  assert.equal(packageJson.version, '1.9.4');
  assert.doesNotMatch(changelog, /Published the audited tag through.*v1\.2\.0/);
});

void test('ADR-144 records the completed v1.2.0 publication and visibility race', () => {
  const publishedNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.2.0.md'),
    'utf8',
  );
  assert.match(
    decisions,
    /^## ADR-144 — `v1\.2\.0` publication evidence and visibility-race correction$/m,
  );
  assert.match(decisions, /run `46933854728` at candidate commit/);
  assert.match(decisions, /17:41:29\.048Z/);
  assert.match(decisions, /No republish was attempted/);
  assert.match(decisions, /SLSA v1/);
  assert.match(decisions, /`1\.2\.0` is the latest published release/);
  assert.match(testingStrategy, /^## `v1\.2\.0` publication evidence \(ADR-144\)$/m);
  assert.match(changelog, /Published on 2026-12-02 from tag `v1\.2\.0`/);
  assert.match(readme, /`1\.8\.0` is the latest published release/);
  assert.match(publishedNotes, /Published by operator `pedrozappa`/);
  assert.match(publishedNotes, /visibility wait exhausted its 12 attempts/);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-145 pins the remediated cross-spawn lockfile entry without manifest changes', () => {
  assert.match(decisions, /^## ADR-145 — Remediate Dependabot alert 73 \(`cross-spawn`\)$/m);
  assert.match(decisions, /cross-spawn@7\.1\.2/);
  assert.match(decisions, /Do not add an `overrides` entry/);
  assert.match(testingStrategy, /^## Dependabot alert 73 remediation \(ADR-145\)$/m);
  assert.equal(packageLock.packages['node_modules/cross-spawn']?.version, '7.1.2');
  assert.equal(packageJson.dependencies['cross-spawn'], undefined);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-146 authorizes the exact v1.2.1 documentation candidate', () => {
  const candidateNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.2.1.md'),
    'utf8',
  );
  assert.match(decisions, /^## ADR-146 — v1\.2\.1 release authorization$/m);
  assert.match(decisions, /exact tag `v1\.2\.1`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /documentation-only PATCH/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(changelog, /^## \[1\.2\.1\] - 2026-12-02$/m);
  assert.match(candidateNotes, /Published from exact tag `v1\.2\.1`/);
  assert.match(candidateNotes, /documentation-only PATCH/);
  assert.match(
    decisions,
    /Bump `package\.json` and both root lockfile version fields to `1\.2\.1`/,
  );
});

void test('ADR-147 records the exact v1.2.1 local tag audit without publishing', () => {
  assert.match(decisions, /^## ADR-147 — Exact `v1\.2\.1` candidate audit$/m);
  assert.match(decisions, /tag object `2381e0d1295767d07141198be7de8d95d5a27c40`/);
  assert.match(decisions, /commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072`/);
  assert.match(decisions, /id `69248411`/);
  assert.match(decisions, /The tag was not pushed, no workflow ran/);
  assert.match(testingStrategy, /^## Exact `v1\.2\.1` candidate audit \(ADR-147\)$/m);
  assert.match(decisions, /It is not a second publication authorization/);
});

void test('ADR-148 records the completed v1.2.1 publication', () => {
  assert.match(decisions, /^## ADR-148 — `v1\.2\.1` publication evidence$/m);
  assert.match(decisions, /run `46961920472` at tag `v1\.2\.1`/);
  assert.match(decisions, /shasum `3fe95f335c57ecc58afbfc868c78b07a1dd6f342`/);
  assert.match(
    decisions,
    /no local publish, republish, deprecation, unpublish, retag or manual dist-tag change/,
  );
  assert.match(testingStrategy, /^## `v1\.2\.1` publication evidence \(ADR-148\)$/m);
  assert.match(changelog, /^## \[1\.2\.1\] - 2026-12-02$/m);
  assert.match(readme, /`1\.8\.0` is the latest published release/);
  assert.match(decisions, /`1\.2\.1` remains the latest published release/);
});

void test('ADR-149 records project-scoped rename research without implementation', () => {
  assert.match(decisions, /^## ADR-149 — Project-scoped rename research$/m);
  assert.match(decisions, /research-only outcome/);
  assert.match(decisions, /closed-world rule/);
  assert.match(decisions, /versioned `documentChanges`/);
  assert.match(decisions, /return no edit at all rather than a partial multi-file edit/);
  assert.match(
    currentRoadmap,
    /ADR-149 records the outcome without implementing or authorizing the capability/,
  );
  assert.match(decisions, /Recommend targeting a future `v1\.3\.0` MINOR candidate/);
});

void test('ADR-150 records the runtime Pattern-method metadata correctness fix', () => {
  assert.match(decisions, /^## ADR-150 — Runtime-registered Pattern method metadata$/m);
  assert.match(decisions, /266 documented globals on `Pattern\.prototype`/);
  assert.match(
    decisions,
    /no capability, trigger, configuration key, diagnostic code, severity, dependency, parser change/,
  );
  assert.match(decisions, /Published `1\.2\.0` and `1\.2\.1` artifacts remain immutable/);
  assert.match(testingStrategy, /^## ADR-150 metadata correctness validation/m);
  assert.match(changelog, /^## \[1\.3\.0\] - 2026-12-04$/m);
  assert.match(changelog, /Runtime-registered Strudel functions/);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-151 authorizes the exact v1.3.0 candidate release', () => {
  const candidateNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.3.0.md'),
    'utf8',
  );
  assert.match(decisions, /^## ADR-151 — v1\.3\.0 release authorization$/m);
  assert.match(decisions, /exact npm version `strudel-lsp-server@1\.3\.0`/);
  assert.match(decisions, /exact tag `v1\.3\.0`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /additive MINOR classification/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(decisions, /Each `git add`, `git commit`, `git tag` and `git push`/);
  assert.match(currentRoadmap, /ADR-151 selected the exact `1\.3\.0` candidate/);
  assert.match(changelog, /^## \[1\.3\.0\] - 2026-12-04$/m);
  assert.match(candidateNotes, /published on 2026-12-04 from exact tag `v1\.3\.0`/);
  assert.match(candidateNotes, /strudel-formatter@0\.1\.0/);
  assert.match(candidateNotes, /tree-sitter-strudel@2\.1\.1/);
  assert.match(candidateNotes, /ADR-150/);
  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageLock.version, '1.9.4');
  assert.equal(packageLock.packages['']?.version, '1.9.4');
});

void test('ADR-152 pins the candidate parser to 2.1.1', () => {
  const parserIntegration = readFileSync(
    join(repositoryRoot, 'docs', 'PARSER_INTEGRATION.md'),
    'utf8',
  );
  assert.match(decisions, /^## ADR-152 — Upgrade the parser pin to 2\.1\.1$/m);
  assert.match(
    decisions,
    /integrity `sha512-PLN6Y7qcLQGF2ROPW8BCiflJzzIYvXYghjHAVJSGTM7Cp0s\+Fdk7VOXgMBVeYRNLWm4XJdODkK387uNGB8\+41w==`/,
  );
  assert.match(parserIntegration, /ADR-152/);
  assert.match(testingStrategy, /^## Parser pin 2\.1\.1 \(ADR-152\)$/m);
  assert.match(currentRoadmap, /tree-sitter-strudel@2\.1\.1/);
  assert.equal(packageJson.dependencies['tree-sitter-strudel'], '3.0.2');
  assert.equal(packageLock.packages['node_modules/tree-sitter-strudel']?.version, '3.0.2');
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-153 authorizes the exact v1.3.0 controlled publication', () => {
  assert.match(decisions, /^## ADR-153 — v1\.3\.0 publication authorization$/m);
  assert.match(decisions, /exact npm version `strudel-lsp-server@1\.3\.0`/);
  assert.match(decisions, /exact tag `v1\.3\.0`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(decisions, /Each `git add`, `git commit`, `git tag` and `git push`/);
  assert.match(decisions, /only the `v\*` branch policy/);
  assert.match(decisions, /id `69485783`/);
  assert.match(changelog, /^## \[1\.3\.0\] - 2026-12-04$/m);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-154 records the exact v1.3.0 local tag audit without publishing', () => {
  assert.match(decisions, /^## ADR-154 — Exact `v1\.3\.0` candidate audit$/m);
  assert.match(decisions, /tag object `c045a677d422e47cf24802216387bfc3a184e109`/);
  assert.match(decisions, /candidate commit `395b997b9e1f0540704e13fb08e05a15a8658f48`/);
  assert.match(decisions, /id `69485783`/);
  assert.match(decisions, /ENOTCACHED/);
  assert.match(testingStrategy, /^## Exact `v1\.3\.0` candidate audit \(ADR-154\)$/m);
  assert.match(changelog, /^## \[1\.3\.0\] - 2026-12-04$/m);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-155 records the completed v1.3.0 publication', () => {
  assert.match(decisions, /^## ADR-155 — `v1\.3\.0` publication evidence$/m);
  assert.match(decisions, /workflow run `47318268357`/);
  assert.match(decisions, /shasum `3e61077c61433c5fb8a25edce3376995a66fecdc`/);
  assert.match(decisions, /12 verified signatures and 3 verified attestations/);
  assert.match(decisions, /dist-tags\.latest` is `1\.3\.0`/);
  assert.match(testingStrategy, /^## `v1\.3\.0` publication evidence \(ADR-155\)$/m);
  const publishedReport = readFileSync(
    join(repositoryRoot, 'validation', 'release-1.3.0.json'),
    'utf8',
  );
  assert.match(publishedReport, /"version": "1\.3\.0"/);
  assert.match(publishedReport, /"latest": "1\.3\.0"/);
  const publishedNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.3.0.md'),
    'utf8',
  );
  assert.match(publishedNotes, /^## Publication record$/m);
  assert.match(publishedNotes, /47318268357/);
  assert.match(changelog, /published on 2026-12-04 from tag `v1\.3\.0`/);
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-164 authorizes the exact v1.4.0 candidate and controlled release', () => {
  assert.match(decisions, /^## ADR-164 — `v1\.4\.0` release authorization$/m);
  assert.match(decisions, /exact annotated tag `v1\.4\.0`/);
  assert.match(decisions, /operator `pedrozappa`/);
  assert.match(decisions, /does not permit a local publish/);
  assert.match(decisions, /Each `git add`, `git commit`, `git tag` and `git push`/);
  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageLock.version, '1.9.4');
  assert.equal(packageLock.packages['']?.version, '1.9.4');
});

void test('ADR-165 records the exact v1.4.0 local tag audit without publishing', () => {
  assert.match(decisions, /^## ADR-165 — Exact `v1\.4\.0` candidate audit$/m);
  assert.match(decisions, /tag object `c77d15f624e32e18d6c1d198626391a571640e3e`/);
  assert.match(decisions, /candidate commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`/);
  assert.match(decisions, /id `69534609`/);
  assert.match(decisions, /candidate-only with no publication record/);
  assert.equal(packageJson.version, '1.9.4');
  assert.ok(existsSync(join(repositoryRoot, 'validation', 'release-1.4.0.json')));
});

void test('ADR-166 records the completed v1.4.0 publication', () => {
  assert.match(decisions, /^## ADR-166 — `v1\.4\.0` publication evidence$/m);
  assert.match(decisions, /workflow run `47386692538`/);
  assert.match(decisions, /dist-tags\.latest` is `1\.4\.0`/);
  assert.match(decisions, /12 verified signatures and 3 verified attestations/);
  assert.match(testingStrategy, /^## `v1\.4\.0` publication evidence \(ADR-166\)$/m);
  assert.match(releaseReportV1_4_0, /"version": "1\.4\.0"/);
  assert.match(releaseReportV1_4_0, /"latest": "1\.4\.0"/);
  assert.match(releaseNotesV1_4_0, /^## Publication record$/m);
  assert.match(releaseNotesV1_4_0, /47386692538/);
  assert.match(changelog, /published on 2026-12-04 from tag `v1\.4\.0`/);
});

void test('ADR-171 authorizes the dispatched v1.5.0 publication and scoped client-audit exception', () => {
  const dispatchWorkflow = workflow;
  assert.match(
    decisions,
    /^## ADR-171 — `v1\.5\.0` controlled publication and prototype-client audit exception$/m,
  );
  assert.match(decisions, /immutable tag `v1\.5\.0`/);
  assert.match(decisions, /GHSA-3924-r96c-gp9w/);
  assert.match(decisions, /exact `main` deployment policy/);
  assert.match(
    decisions,
    /supersedes the blocking client-audit step of ADR-129 only for this one publication/,
  );
  assert.match(dispatchWorkflow, /^ {2}publish-dispatch:$/m);
  assert.match(dispatchWorkflow, /inputs\.version == '1\.5\.0' && inputs\.ref == 'v1\.5\.0'/);
  assert.match(dispatchWorkflow, /ref: \$\{\{ inputs\.ref \}\}/);
  assert.match(dispatchWorkflow, /run: npm publish --access public/);
  assert.match(dispatchWorkflow, /id-token: write/);
  assert.match(dispatchWorkflow, /run: npm audit --omit=dev/);
  assert.match(
    dispatchWorkflow,
    /continue-on-error: \$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.version == '1\.5\.0' && inputs\.ref == 'v1\.5\.0' \}\}/,
  );
  assert.ok(!existsSync(join(repositoryRoot, '.github', 'workflows', 'release-dispatch.yml')));
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-172 records the exact v1.5.0 local tag audit without publishing', () => {
  assert.match(decisions, /^## ADR-172 — Exact `v1\.5\.0` candidate audit$/m);
  assert.match(decisions, /tag object `d35366d5978f873cde7ce91498d57942c78cfefe`/);
  assert.match(decisions, /candidate commit `5ed9a785b98fb17f706e9eb9f440722d274f2039`/);
  assert.match(decisions, /id `70787869`/);
  assert.match(decisions, /id `70788913`/);
  assert.match(decisions, /workflow run `49135500897`/);
  assert.match(decisions, /dispatch run `49136654455`/);
  assert.ok(existsSync(join(repositoryRoot, 'validation', 'release-1.5.0.json')));
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-173 records the completed v1.5.0 publication', () => {
  assert.match(decisions, /^## ADR-173 — `v1\.5\.0` publication evidence$/m);
  assert.match(decisions, /workflow run `49138012652`/);
  assert.match(decisions, /publish job `151156789090`/);
  assert.match(decisions, /dist-tags\.latest` is `1\.5\.0`/);
  assert.match(decisions, /12 verified signatures and 3 verified attestations/);
  assert.match(testingStrategy, /^## `v1\.5\.0` publication evidence \(ADR-173\)$/m);
  assert.match(releaseReportV1_5_0, /"version": "1\.5\.0"/);
  assert.match(releaseReportV1_5_0, /"latest": "1\.5\.0"/);
  assert.match(releaseNotesV1_5_0, /^## Publication record$/m);
  assert.match(releaseNotesV1_5_0, /49138012652/);
  assert.match(changelog, /published on 2026-12-13 from tag `v1\.5\.0`/);
});

void test('ADR-174 records the dev-only client lockfile remediation after publication', () => {
  assert.match(decisions, /^## ADR-174 — Prototype client lockfile remediation after `1\.5\.0`$/m);
  assert.match(decisions, /GHSA-3924-r96c-gp9w/);
  assert.match(decisions, /minimatch` to `11\.0\.13`/);
  assert.match(decisions, /not create a version, tag, release or registry mutation/);
  assert.match(decisions, /Keep the ADR-129 blocking client-audit policy/);
  assert.equal(packageJson.version, '1.9.4');
});

void test('user manual and development notes split user guidance from process detail', () => {
  const userManual = readFileSync(join(repositoryRoot, 'docs', 'USER_MANUAL.md'), 'utf8');
  const examples = readFileSync(join(repositoryRoot, 'docs', 'EXAMPLES.md'), 'utf8');
  const docsIndex = readFileSync(join(repositoryRoot, 'docs', 'README.md'), 'utf8');
  const neovimManual = readFileSync(join(repositoryRoot, 'docs', 'NEOVIM.md'), 'utf8');
  const releasesIndex = readFileSync(join(repositoryRoot, 'docs', 'RELEASES.md'), 'utf8');
  const formattingGuide = readFileSync(join(repositoryRoot, 'docs', 'FORMATTING.md'), 'utf8');
  const protocolDoc = readFileSync(join(repositoryRoot, 'docs', 'LSP_PROTOCOL.md'), 'utf8');
  const knownIssues = readFileSync(join(repositoryRoot, 'docs', 'KNOWN_ISSUES.md'), 'utf8');
  const contributing = readFileSync(join(repositoryRoot, 'docs', 'CONTRIBUTING.md'), 'utf8');
  const editorCookbook = readFileSync(join(repositoryRoot, 'docs', 'EDITOR_SETUP.md'), 'utf8');
  const currentRoadmap = readFileSync(join(repositoryRoot, 'docs', 'ROADMAP.md'), 'utf8');
  for (const heading of [
    '## 3. Installation',
    '## 4. Editor setup',
    '## 5. Features in everyday use',
    '## 7. Formatting',
    '## 8. Configuration',
    '## 11. Troubleshooting',
    '## 12. Reporting problems',
    '## 14. Diagnostic code reference',
    '## 16. Privacy and safety',
    '## 17. Compatibility matrix',
    '## 18. Frequently asked questions',
  ]) {
    assert.ok(userManual.includes(heading), `user manual omits: ${heading}`);
  }
  assert.match(userManual, /vim\.lsp\.start/);
  assert.match(userManual, /strudelLsp/);
  assert.match(userManual, /Strudel LSP Server User Manual/);
  assert.match(userManual, /`unknown-pattern-method`/);
  assert.match(userManual, /no telemetry and no production network access/);

  assert.match(examples, /^# Worked Examples$/m);
  assert.match(examples, /s\("\[\]"\)/);
  assert.match(examples, /\.\/drums\.strudel/);
  assert.match(docsIndex, /^# Documentation Index$/m);
  assert.match(docsIndex, /USER_MANUAL\.md/);
  assert.match(docsIndex, /DEVELOPMENT_NOTES\.md/);

  assert.match(neovimManual, /^# Neovim Manual$/m);
  assert.match(neovimManual, /strudelLsp\.diagnostics\.enabled/);
  assert.match(neovimManual, /strudelLsp\.inlayHints\.enabled/);
  assert.match(neovimManual, /\['empty-step'\] = 'warning'/);
  assert.match(neovimManual, /vim\.lsp\.buf_notify/);
  assert.match(neovimManual, /\[Generated API reference\]\(api\/index\.html\)/);

  assert.match(releasesIndex, /^# Release and Migration Index$/m);
  assert.match(releasesIndex, /To `1\.2\.0` from `1\.1\.x`/);
  assert.match(releasesIndex, /RELEASE_NOTES_v1\.2\.0\.md/);
  assert.match(userManual, /\[Generated API reference\]\(api\/index\.html\)/);
  assert.match(readme, /\[Neovim manual\]\(docs\/NEOVIM\.md\)/);
  assert.match(readme, /\[contributing guide\]\(docs\/CONTRIBUTING\.md\)/);
  assert.match(readme, /\[other editors cookbook\]\(docs\/EDITOR_SETUP\.md\)/);

  assert.match(formattingGuide, /^# Formatting Guide$/m);
  assert.match(formattingGuide, /strudel-formatter@0\.2\.0/);
  assert.match(protocolDoc, /^# LSP Protocol Reference$/m);
  assert.match(protocolDoc, /Content-Length: <byte length>/);
  assert.match(protocolDoc, /diagnosticProvider/);
  assert.match(knownIssues, /^# Known Issues and Boundaries$/m);
  assert.match(knownIssues, /GHSA-ghv9-86vm-4v8m/);
  assert.match(contributing, /^# Contributing Guide$/m);
  assert.match(contributing, /npm run validate:corpus/);
  assert.match(editorCookbook, /^# Other Editors Cookbook$/m);
  assert.match(editorCookbook, /Neovim is the primary recommended editor/);
  assert.match(editorCookbook, /eglot-server-programs/);
  assert.match(editorCookbook, /language-server\.strudel-lsp/);
  assert.match(editorCookbook, /selector.*source\.strudel/);
  assert.match(docsIndex, /EDITOR_SETUP\.md/);
  assert.match(userManual, /\[Other editors cookbook\]\(EDITOR_SETUP\.md\)/);
  assert.match(docsIndex, /FORMATTING\.md/);
  assert.match(docsIndex, /LSP_PROTOCOL\.md/);
  assert.match(docsIndex, /KNOWN_ISSUES\.md/);
  assert.match(docsIndex, /CONTRIBUTING\.md/);
  assert.match(userManual, /\[Formatting guide\]\(FORMATTING\.md\)/);
  assert.match(userManual, /\[Protocol reference\]\(LSP_PROTOCOL\.md\)/);
  assert.match(userManual, /\[Known issues\]\(KNOWN_ISSUES\.md\)/);

  assert.match(currentRoadmap, /^# Roadmap$/m);
  assert.match(currentRoadmap, /`1\.9\.4` is the latest published npm release/);
  assert.match(
    currentRoadmap,
    /published on 2026-12-28 from tag `v1\.9\.4` at commit `6431c4d97731ed4cf5ab541a61fe2b066baf231b`/,
  );
  assert.match(currentRoadmap, /ADR-205/);
  assert.match(currentRoadmap, /documentation-only PATCH recorded in ADR-148/);
  assert.match(currentRoadmap, /^## Dependency coverage check$/m);
  assert.match(currentRoadmap, /smallestSafeEnclosingRegion/);
  assert.match(currentRoadmap, /highlight-query captures/);
  assert.match(currentRoadmap, /^## Future MINOR candidates \(proposals, not committed\)$/m);
  assert.match(currentRoadmap, /Map the formatter's existing `smallestSafeEnclosingRegion`/);
  assert.doesNotMatch(currentRoadmap, /^### Phase 28 —/m);
  assert.match(currentRoadmap, /^## `v1\.2\.1` — documentation patch \(published\)$/m);
  assert.match(roadmap, /^## Archived live roadmap \(as of 2026-12-02/m);
  assert.match(roadmap, /^### Phase 28 — v1\.1 live-coding semantics/m);

  assert.match(developmentNotes, /^# Development and Release Notes$/m);
  assert.match(developmentNotes, /neovim-test\.lua/);
  assert.match(developmentNotes, /GHSA-ghv9-86vm-4v8m/);
  assert.match(readme, /\[user manual\]\(docs\/USER_MANUAL\.md\)/);
  assert.match(readme, /\[worked examples\]\(docs\/EXAMPLES\.md\)/);
  assert.match(readme, /\[documentation index\]\(docs\/README\.md\)/);
  assert.doesNotMatch(readme, /neovim-test\.lua|--tcp|ADR-128/);
});

void test('release workflow publishes only from a tagged commit after approval', () => {
  assert.match(workflow, /^[ ]{2}push:\n[ ]{4}tags:\n[ ]{6}- 'v\*'$/m);
  assert.doesNotMatch(workflow, /^[ ]{4}branches:/m);
  assert.match(workflow, /environment:\n[ ]{6}name: npm-release/);
  assert.match(workflow, /^[ ]{6}id-token: write$/m);
  assert.match(
    workflow,
    /if: github\.event_name == 'push' && startsWith\(github\.ref, 'refs\/tags\/v'\)/,
  );
  assert.match(workflow, /github\.ref_name != 'v0\.1\.0'/);
  // ADR-171 adds one input-restricted dispatch publish path; the push path
  // remains the only publication trigger for ordinary releases.
  assert.equal(workflow.match(/npm publish --access public/g)?.length, 2);
  assert.match(workflow, /^ {2}publish-dispatch:$/m);
  assert.match(workflow, /inputs\.version == '1\.5\.0' && inputs\.ref == 'v1\.5\.0'/);
  assert.doesNotMatch(workflow, /--provenance/);
  assert.match(workflow, /npm audit signatures --prefix/);
});

void test('post-publish verification waits for registry visibility', () => {
  const waitStep = 'name: Wait for published version to become visible';
  const install = 'npm install --prefix "$check_dir"';

  assert.ok(workflow.includes(waitStep), 'workflow omits registry visibility wait');
  assert.match(
    workflow,
    /npm view "\$\{package_name\}@\$\{version\}" version --prefer-online --cache "\$cache_dir"/,
  );
  assert.match(workflow, /for \(\(attempt = 1; attempt <= 40; attempt\+\+\)\)/);
  assert.match(workflow, /sleep 15/);
  assert.match(workflow, /::warning::\$\{package_name\}@\$\{version\} did not become visible/);
  assert.match(workflow, /if: steps\.visibility\.outputs\.visible == 'true'/);
  assert.ok(workflow.indexOf(waitStep) < workflow.indexOf(install));
  assert.match(workflow, /npm install [^\n]*--prefer-online/);
  assert.match(decisions, /^## ADR-070 — Bounded registry visibility wait after publish$/m);
  assert.match(
    decisions,
    /^## ADR-184 — Make post-publish registry visibility wait non-blocking on timeout$/m,
  );
  assert.match(testingStrategy, /^### Release workflow registry visibility wait/m);
});

void test('release workflow uses pinned actions and no npm token', () => {
  assert.doesNotMatch(workflow, /secrets\./);
  assert.doesNotMatch(workflow, /NPM_TOKEN|NODE_AUTH_TOKEN|_authToken/);

  const actions = [...workflow.matchAll(/uses:\s+(\S+)/g)].map((match) => match[1]);
  assert.ok(
    actions.length >= 4,
    'expected both jobs to use pinned checkout and setup-node actions',
  );
  for (const action of actions) {
    assert.match(action, /^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/);
  }
});

void test('release validation job mirrors the full CI gate', () => {
  const requiredCommands = [
    'npm run typecheck',
    'npm run lint',
    'npm run format:check',
    'npm test',
    'npm run test:parser',
    'npm run test:semantic',
    'npm run test:metadata',
    'npm run test:configuration',
    'npm run test:lsp',
    'npm run test:features',
    'npm run test:mini',
    'npm run test:protocol',
    'npm run test:soak',
    'npm run validate:corpus',
    'npm run build',
    'npm run verify:contents',
    'npm run verify:package',
    'npm run verify:consumer',
    'npm run benchmark:check',
    'npm run benchmark:e2e',
    'npm audit --omit=dev',
    'npm audit',
    'npm audit --prefix client',
  ];
  for (const command of requiredCommands) {
    assert.ok(workflow.includes(`run: ${command}\n`), `release workflow omits: ${command}`);
  }

  assert.match(
    workflow,
    /name: Run advisory benchmark regression check\n\s+continue-on-error: true\n\s+run: npm run benchmark:check/,
  );
  assert.match(
    workflow,
    /name: Run advisory installed-binary JSON-RPC benchmark\n\s+continue-on-error: true\n\s+run: npm run benchmark:e2e/,
  );
  assert.match(
    workflow,
    /name: Audit all dependencies\n\s+continue-on-error: true\n\s+run: npm audit\n/,
  );
  assert.match(workflow, /timeout-minutes: 45/);
  assert.match(roadmapArchive, /^Phase 26 release workflow evidence:/m);
  assert.match(testingStrategy, /^## Phase 26 release workflow gate alignment/m);
});

void test('release verifier is wired into npm and make, and checks package parity', () => {
  assert.equal(
    packageJson.scripts['verify:release'],
    'npm run build && node scripts/verify-release.mjs',
  );
  assert.match(makefile, /^verify-release:\t##/m);
  assert.match(verifier, /refs\/tags\//);
  assert.match(verifier, /status.*--porcelain/);
  assert.match(verifier, /npm.*pack.*--dry-run/);
  assert.match(verifier, /npm.*publish.*--dry-run/);
  assert.match(verifier, /RELEASE_OPERATOR/);
});

void test('release verifier switches from dry-run parity to published registry parity', () => {
  assert.match(verifier, /function readPublishedMetadata/);
  assert.match(verifier, /npm.*view.*--json/);
  assert.match(verifier, /details\?\.error\?\.code === 'E404'/);
  assert.match(verifier, /function assertPublishedIdentity/);
  assert.match(verifier, /const published = readPublishedMetadata\(expectedVersion\)/);
  assert.match(verifier, /if \(published\)/);
  assert.match(
    verifier,
    /assertPublishedIdentity\(pack, published, expectedVersion, gitState\.head\)/,
  );
  for (const field of ['gitHead', 'shasum', 'integrity', 'fileCount']) {
    assert.match(verifier, new RegExp(field));
  }
  assert.match(verifier, /published artifact identity verified; no package was published/);
  assert.match(
    workflow,
    /Version to validate \(X\.Y\.Z\); published versions require an immutable release ref/,
  );
  assert.match(
    workflow,
    /ref:\s+\$\{\{ github\.event_name == 'workflow_dispatch' && inputs\.ref \|\| github\.ref \}\}/,
  );
  assert.match(workflow, /Git ref to check out \(defaults to the dispatch ref\)/);
  assert.match(verifier, /npm rejects even a publish dry-run/);
  assert.match(decisions, /^## ADR-062 — Publication-state-aware release verification$/m);
  assert.match(testingStrategy, /^### Post-publication verification hardening/m);
});

void test('changelog and latest published release notes match the release manifest', () => {
  const version = packageJson.version.replaceAll('.', '\\.');
  assert.equal(packageJson.version, '1.9.4');
  assert.equal(packageLock.version, '1.9.4');
  assert.equal(packageLock.packages['']?.version, '1.9.4');
  assert.match(changelog, new RegExp(`^## \\[${version}\\] - \\d{4}-\\d{2}-\\d{2}$`, 'm'));
  assert.match(changelog, /^## \[Unreleased\]$/m);
  assert.match(changelog, /^### Known issues$/m);
  assert.ok(
    !existsSync(join(repositoryRoot, '.github', `RELEASE_NOTES_v${packageJson.version}.md`)),
  );
  assert.ok(!existsSync(join(repositoryRoot, 'validation', `release-${packageJson.version}.json`)));
  assert.ok(latestPublishedReleaseNotes.includes(`${packageJson.name}@${latestPublishedVersion}`));
  assert.match(latestPublishedReleaseNotes, /@strudel\/reference@1\.2\.2/);
  assert.match(latestPublishedReleaseNotes, /Node\.js 24 or 26 with npm 11/);
  assert.match(latestPublishedReleaseNotes, /^## Explicit limitations and known issues$/m);
  assert.match(latestPublishedReleaseNotes, /^## Verification$/m);
  assert.match(latestPublishedReleaseNotes, /^## Corrections and rollback$/m);
  assert.match(latestPublishedReleaseNotes, /^## Publication record$/m);
  assert.match(latestPublishedReleaseNotes, /^# strudel-lsp-server 1\.8\.0$/m);
  assert.match(latestPublishedReleaseNotes, /ADR-192/);
  assert.match(latestPublishedReleaseReport, /"version": "1\.8\.0"/);
  assert.match(latestPublishedReleaseReport, /"published": true/);
  assert.match(latestPublishedReleaseReport, /"tagPushed": true/);
  assert.match(latestPublishedReleaseReport, /"status": "published"/);
  assert.match(latestPublishedReleaseReport, /"workflowRun": "51780736997"/);
  assert.match(
    latestPublishedReleaseReport,
    /"shasum": "f967fd4c5ceb13fc200494726f90cab1ac82222b"/,
  );
  assert.match(latestPublishedReleaseReport, /"ref": "refs\/tags\/v1\.8\.0"/);

  // Published 1.7.0 evidence remains immutable.
  const publishedNotesV1_7_0 = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.7.0.md'),
    'utf8',
  );
  const publishedReportV1_7_0 = readFileSync(
    join(repositoryRoot, 'validation', 'release-1.7.0.json'),
    'utf8',
  );
  assert.match(publishedNotesV1_7_0, /^Published `strudel-lsp-server@1\.7\.0`/m);
  assert.match(publishedNotesV1_7_0, /ADR-182, ADR-183 and ADR-185/);
  assert.match(publishedReportV1_7_0, /"version": "1\.7\.0"/);
  assert.match(publishedReportV1_7_0, /"published": true/);
  assert.match(publishedReportV1_7_0, /"workflowRun": "51039891759"/);
  assert.match(publishedReportV1_7_0, /"shasum": "8913f69a83585c26a7b8ad39421fc52c8fd346c0"/);
  assert.match(publishedReportV1_7_0, /"ref": "refs\/tags\/v1\.7\.0"/);
});

void test('ADR-177 accepts Phase 35 and ADR-178 authorizes the exact v1.6.0 candidate', () => {
  assert.match(decisions, /^## ADR-177 — Phase 35 acceptance$/m);
  assert.match(
    decisions,
    /Accept Phase 35, "Upgrade pinned Strudel metadata to the 1\.3\.0\/1\.4\.0 family"/,
  );
  assert.match(decisions, /^## ADR-178 — `1\.6\.0` release candidate authorization$/m);
  assert.match(
    decisions,
    /exact `strudel-lsp-server@1\.6\.0`, exact tag `v1\.6\.0` and operator `pedrozappa`/,
  );
  assert.match(decisions, /Do not create a local tag, push a tag/);
  assert.match(
    currentRoadmap,
    /### Phase 35 — Upgrade pinned Strudel metadata.*\(accepted, published\)/m,
  );
  assert.match(changelog, /^## \[1\.6\.0\] - 2026-12-21$/m);
  assert.ok(existsSync(join(repositoryRoot, 'validation', 'release-1.6.0.json')));
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-179 and ADR-180 record the exact v1.6.0 publication', () => {
  assert.match(decisions, /^## ADR-179 — `v1\.6\.0` controlled publication from this machine$/m);
  assert.match(decisions, /^## ADR-180 — `v1\.6\.0` publication evidence$/m);
  assert.match(decisions, /tag policy was created with id `71959715`/);
  assert.match(decisions, /transparency-log index `4528052330`/);
  assert.match(decisions, /failed only the bounded visibility wait after 12 polls/);
  assert.match(releaseReportV1_6_0, /"workflowRun": "50811334902"/);
  assert.match(
    releaseReportV1_6_0,
    /"integrity": "sha512-xC\/FP2pzMYWrBwplp2u0uI40RWUwShDtiKSXWi2lyMyT2qqRsQKCiT1IuwdKUjgWbZjfZrzj\/cAd98oVM5ZImA=="/,
  );
  assert.match(releaseReportV1_6_0, /"signaturesVerified": 12/);
  assert.match(releaseReportV1_6_0, /"attestationsVerified": 3/);
  assert.match(releaseNotesV1_6_0, /^Published `strudel-lsp-server@1\.6\.0`/m);
});

void test('ADR-182 accepts Phase 36 and ADR-183 authorizes the exact v1.7.0 candidate', () => {
  assert.match(decisions, /^## ADR-182 — Phase 36 acceptance for the parser pin 2\.2\.1 upgrade$/m);
  assert.match(decisions, /^## ADR-183 — `1\.7\.0` release candidate authorization$/m);
  assert.match(
    decisions,
    /exact `strudel-lsp-server@1\.7\.0`, exact tag `v1\.7\.0` and operator `pedrozappa`/,
  );
  assert.match(decisions, /Do not create a local tag, push a tag/);
  assert.match(
    currentRoadmap,
    /### Phase 36 — Parser pin 2\.2\.1 upgrade \(accepted, published\)/m,
  );
  assert.match(changelog, /^## \[1\.7\.0\] - 2026-12-22$/m);
  assert.ok(existsSync(join(repositoryRoot, 'validation', 'release-1.7.0.json')));
  assert.equal(packageJson.version, '1.9.4');
});

void test('ADR-185 records the exact v1.7.0 publication and ADR-184 visibility fix', () => {
  assert.match(
    decisions,
    /^## ADR-185 — `v1\.7\.0` publication evidence and visibility-wait correction$/m,
  );
  assert.match(decisions, /tag object `74684e0fc554f45bdfa053ab0fe1392f4e5b595d`/);
  assert.match(decisions, /workflow run `51039891759`/);
  assert.match(decisions, /tag-type policy `72109611`/);
  assert.match(
    decisions,
    /subject digest is `12df365c3751520757b2ff780324ff55ea8a9580d41e4f6788ccd6fb31b9ff676ef24299bbfb7b685e0c7dd88d5da819241a8130f566e9c016bc43a66f89a5be`/,
  );
  assert.match(testingStrategy, /^## `v1\.7\.0` publication evidence \(ADR-185\)$/m);
  assert.match(releaseReportV1_7_0, /"signaturesVerified": 12/);
  assert.match(releaseReportV1_7_0, /"attestationsVerified": 3/);
  assert.match(
    readFileSync(join(repositoryRoot, '.github', 'RELEASE_NOTES_v1.7.0.md'), 'utf8'),
    /^Published `strudel-lsp-server@1\.7\.0`/m,
  );
});

void test('Phase 26 prepares candidate-only v1 changelog and release notes', () => {
  const marker = '## ADR-081 — Phase 26 candidate changelog and release notes preparation';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  assert.match(
    section,
    /Bump `package\.json` and the two root version fields in `package-lock\.json` to `1\.0\.0`/,
  );
  assert.match(
    section,
    /No tag, registry mutation, capability re-freeze or GitHub release is performed/,
  );
  assert.match(section, /ADR-082 supersedes only the unadvertised disposition/);
  assert.match(section, /exact authorization ADR naming/);

  assert.match(changelog, /^## \[1\.0\.0\] - 2026-11-28$/m);
  assert.match(section, /Both state that the version is not published and not tagged/);
  assert.match(
    section,
    /No signature, provenance, public-registry install or installed stdio evidence is claimed before that workflow runs/,
  );
  assert.match(section, /ADR-082 supersedes only the unadvertised disposition/);
  assert.match(releaseNotesV1_0_0, /^Release notes for `strudel-lsp-server@1\.0\.0`/m);
  assert.match(releaseNotesV1_0_0, /ADR-082/);
  assert.match(releaseNotesV1_0_0, /documentHighlight/);
  assert.doesNotMatch(releaseNotesV1_0_0, /codeLens|inlineValues/);
  assert.doesNotMatch(releaseNotesV1_0_0, /138-file|86\/86/);
  assert.match(
    roadmapArchive,
    /^- \[x\] Prepare versioned changelog and GitHub release notes from the exact candidate, without reusing/m,
  );
});

void test('Phase 26 re-freezes v1 with all ADR-077 additions advertised', () => {
  const marker = '## ADR-082 — Phase 26 final v1 capability re-freeze';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  assert.match(section, /advertise all four ADR-077 additions/);
  assert.match(section, /documentHighlightProvider: true/);
  assert.match(
    section,
    /Keep the deliberately unsupported surface exact: declaration, type definition, implementation, document link, color, code lens, on-type formatting, linked editing, inline value, moniker and pull diagnostics remain unadvertised/,
  );
  assert.match(section, /adds no diagnostic code and no generated metadata change/);
  assert.match(section, /does not authorize version `1\.0\.0`, tag `v1\.0\.0`, publication/);

  assert.match(serverSource, /documentHighlightProvider: true/);
  assert.match(capabilityContract, /documentHighlightProvider: true/);
  assert.doesNotMatch(capabilityContract, /'documentHighlightProvider',/);
  assert.match(capabilityContract, /re-frozen v1\.0\.0 capability matrix/);
  assert.match(
    serverTest,
    /assert\.equal\(initializeResult\.capabilities\.documentHighlightProvider, true\)/,
  );
  assert.match(featuresDoc, /ADR-077 step-context work \(advertised in v1 by ADR-082\)/);
  assert.match(architectureDoc, /ADR-082 re-freezes the v1 contract/);
  assert.match(changelog, /ADR-077 v1 capabilities are advertised under ADR-082/);
  assert.match(
    roadmapArchive,
    /^- \[x\] Every ADR-077 v1 addition is implemented, advertised and verified under ADR-082/m,
  );
});

void test('Phase 26 exact v1 candidate audit records the local tag identity and gates', () => {
  const marker = '## ADR-083 — Phase 26 exact `v1.0.0` candidate audit';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  assert.match(section, /447736d3d1664e34d17e9fe6b5394e64f4327518/);
  assert.match(section, /The tag was not pushed/);
  assert.match(section, /171 entries and 189,614 bytes/);
  assert.match(section, /exact-pinned, installed at the declared version/);
  assert.match(section, /zero npm\/GitHub token prefixes/);
  assert.match(section, /zero probe hits/);
  assert.match(section, /172\/172 tests/);
  assert.match(section, /No registry mutation, GitHub release, signature, provenance attestation/);
  assert.match(section, /not part of the tagged tree/);

  assert.match(
    roadmapArchive,
    /^- \[x\] The full candidate gate is green on the exact commit proposed for `v1\.0\.0`\. ADR-083 records 172\/172 at commit `447736d3`\.$/m,
  );
  assert.match(
    roadmapArchive,
    /^- \[x\] The v1 tag contains ADR-062 verification and the final capability contract tests\.$/m,
  );
  assert.match(
    roadmapArchive,
    /^- \[x\] Repeat dependency, licence, provenance and secret audits on the exact v1 candidate\. ADR-083/m,
  );
  assert.match(testingStrategy, /^## Phase 26 exact local `v1\.0\.0` candidate audit$/m);
  assert.match(testingStrategy, /post-audit working-tree gate is 272\/272/);
  assert.match(performanceDoc, /ADR-083 records the exact tagged gate/);
  assert.match(changelog, /ADR-083 records the exact local `v1\.0\.0` tag audit/);
  assert.match(releaseNotesV1_0_0, /ADR-083 records the exact local-tag audit/);
});

void test('Phase 27 records exact publication authorization and completed publication', () => {
  const marker = '## ADR-084 — Phase 27 controlled publication authorization';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  assert.match(section, /Status: accepted on 2026-11-28/);
  assert.match(section, /publication of exactly `strudel-lsp-server@1\.0\.0`/);
  assert.match(section, /exactly local tag `v1\.0\.0`/);
  assert.match(section, /commit `447736d3d1664e34d17e9fe6b5394e64f4327518`/);
  assert.match(section, /`pedrozappa` as the named release operator/);
  assert.match(section, /controlled OIDC workflow and `npm-release` approval/);
  assert.match(section, /does not permit a local publish/);
  assert.match(
    section,
    /does not itself push the tag, start the workflow, publish a package or create a GitHub release/,
  );

  assert.match(roadmapArchive, /^### Phase 27 — `v1\.0\.0` controlled release \(complete\)$/m);
  assert.match(
    roadmapArchive,
    /^- \[x\] Obtain explicit authorization for exactly `1\.0\.0`, exactly `v1\.0\.0` and the named operator\. ADR-084 records/m,
  );
  assert.match(
    roadmapArchive,
    /Phase 27 published that exact commit through the controlled OIDC workflow under ADR-084, with evidence in ADR-085/,
  );
  assert.match(
    section,
    /explicitly authorized publication of exactly `strudel-lsp-server@1\.0\.0`/,
  );
  assert.match(releaseNotesV1_0_0, /ADR-084 records the exact publication authorization/);
  assert.match(changelog, /ADR-084 authorizes the exact controlled publication/);
});

void test('Phase 27 records controlled publication evidence without unapproved mutations', () => {
  const marker = '## ADR-085 — Phase 27 `1.0.0` publication evidence';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  for (const required of [
    '46139316105',
    '140962208074',
    '140962206772',
    '68615060',
    'bdc983ab680d6a012f4eff397ae5ed4b9cf1ae25',
    '447736d3d1664e34d17e9fe6b5394e64f4327518',
    '8ac2d097670c0df351c0be0f13f4176a27b3867f',
    'sha512-iFie0YnRQA0MFSyu/9oMwEpz86Bg8Ts5fFJ4mVkQcUIF68vdEpcRMpxNVI37k2BKD8sHm+HzYg35tLSyMyFdhg==',
    'SLSA v1',
    'refs/tags/v1.0.0',
    'invalid: []',
    'missing: []',
    'Node `v26.8.2`',
    'npm `11.19.1`',
  ]) {
    assert.ok(section.includes(required), `publication evidence omits: ${required}`);
  }
  assert.match(section, /no local publish, republish or credential handling occurred/i);
  assert.match(
    section,
    /No deprecation, manual dist-tag change, unpublish, retag, second publish or other registry mutation occurred/,
  );
  assert.match(testingStrategy, /^## Phase 27 `v1\.0\.0` publication evidence$/m);
  assert.match(
    testingStrategy,
    /All ADR-046 smoke checks passed before release-record publication/,
  );
  assert.match(releaseNotesV1_0_0, /^## Publication record$/m);
  assert.match(
    releaseNotesV1_0_0,
    /No local publish, republish, deprecation, dist-tag change, unpublish or retag was performed/,
  );
  assert.match(readme, /The latest published version is `1\.8\.0`/);
});

void test('post-publication smoke plan covers registry, installed launch and release record', () => {
  assert.match(decisions, /^## ADR-046 — Post-publication smoke plan$/m);
  assert.match(testingStrategy, /^### Post-publication smoke plan/m);

  for (const heading of [
    'Git and GitHub release record',
    'Public registry metadata and licence',
    'Clean-machine install',
    'Installed stdio handshake',
    'Evidence and failure handling',
  ]) {
    assert.ok(testingStrategy.includes(heading), `smoke plan omits: ${heading}`);
  }
});

void test('Phase 13 authorization records the exact version and operator', () => {
  const marker = '## ADR-047 — Phase 13 release authorization';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);
  assert.match(section, /publish exactly `strudel-lsp-server@0\.1\.0`/);
  assert.match(section, /`pedrozappa` as the named release operator/);
});

void test('Phase 15 authorization and evidence record the exact published release', () => {
  const authorizationMarker = '## ADR-060 — Phase 15 controlled publication authorization';
  const authorizationStart = decisions.indexOf(authorizationMarker);
  assert.notEqual(authorizationStart, -1);
  const authorization = decisions.slice(authorizationStart);
  assert.match(authorization, /exactly `strudel-lsp-server@0\.2\.0`/);
  assert.match(authorization, /tagging exactly `v0\.2\.0`/);
  assert.match(authorization, /`pedrozappa` as the named release operator/);
  assert.match(authorization, /controlled OIDC workflow/);
  assert.match(authorization, /ADR-049 applies only to `0\.1\.0`/);

  const evidenceMarker = '## ADR-061 — Phase 15 publication and smoke evidence';
  const evidenceStart = decisions.indexOf(evidenceMarker);
  assert.notEqual(evidenceStart, -1);
  const evidence = decisions.slice(evidenceStart);
  assert.match(evidence, /46038153400/);
  assert.match(evidence, /SLSA v1/);
  assert.match(evidence, /7d611a8d61dae2ab2eea21a12ce2ebdec59e4488/);
  assert.match(evidence, /[Nn]o deprecation, dist-tag change, unpublish or retag/);
});

void test('Phase 19 authorization records the exact version tag and operator', () => {
  const marker = '## ADR-066 — Phase 19 controlled publication authorization';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const authorization = decisions.slice(start);
  assert.match(authorization, /exactly `strudel-lsp-server@0\.3\.0`/);
  assert.match(authorization, /tagging exactly `v0\.3\.0`/);
  assert.match(authorization, /`pedrozappa` as the named release operator/);
  assert.match(authorization, /controlled OIDC workflow/);
  assert.match(authorization, /ADR-049 applies only to `0\.1\.0`/);
  assert.match(authorization, /RELEASE_NOTES_v0\.3\.0\.md/);
  assert.match(authorization, /does not permit a local publish/);
});

void test('Phase 19 publication evidence records the exact release and completed phase', () => {
  const marker = '## ADR-067 — Phase 19 publication and smoke evidence';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const evidence = decisions.slice(start);
  assert.match(evidence, /b3451e283986b576b526534136026adba0bf5217/);
  assert.match(evidence, /787fccb333e5c03bd6615f17167c252db440d5d9/);
  assert.match(evidence, /46049593155/);
  assert.match(evidence, /140677309030/);
  assert.match(evidence, /140677717483/);
  assert.match(evidence, /ETARGET/);
  assert.match(evidence, /8ad0ac52f1443648c38b372532d0f2d5306e72d7/);
  assert.match(evidence, /SLSA v1/);
  assert.match(evidence, /No local publish, republish/);
  assert.match(roadmapArchive, /^### Phase 19 — `v0\.3\.0` controlled release \(complete\)$/m);
  assert.match(changelog, /Version `0\.3\.0` was published on 2026-11-27/);
  // The README is live documentation and must name the current registry release.
  assert.match(readme, /latest published version is `1\.8\.0`/);
  assert.match(readme, /release was published from tag `v1\.3\.0`/);
});

void test('Phase 22 authorization records the exact version tag and operator', () => {
  const marker = '## ADR-071 — Phase 22 controlled publication authorization';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const authorization = decisions.slice(start);
  assert.match(authorization, /exactly `strudel-lsp-server@0\.4\.0`/);
  assert.match(authorization, /tagging exactly `v0\.4\.0`/);
  assert.match(authorization, /`pedrozappa` as the named release operator/);
  assert.match(authorization, /controlled OIDC workflow/);
  assert.match(authorization, /RELEASE_NOTES_v0\.4\.0\.md/);
  assert.match(authorization, /does not permit a local publish/);
  assert.match(roadmapArchive, /^### Phase 22 — `v0\.4\.0` controlled release \(complete\)$/m);
});

void test('Phase 22 publication evidence records the exact release and completed phase', () => {
  const marker = '## ADR-072 — Phase 22 publication and smoke evidence';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const evidence = decisions.slice(start);
  assert.match(evidence, /1d39c14cba2152116ce1c2c5d5b827bf6af5c144/);
  assert.match(evidence, /46063508701/);
  assert.match(evidence, /140723175749/);
  assert.match(evidence, /140723461085/);
  assert.match(evidence, /visible \(attempt 8\)/);
  assert.match(evidence, /cf6a8eff2b4dc1c3cbbb110b1605d6c871229173/);
  assert.match(
    evidence,
    /sha512-vneHfd0M\/nl1QdEP3F6nra4\+BMODFiz0kAtUs6m78uNiYDzaY9xIwFCzmQlD6F3dXV0CWUhvvCyhkhABIWvtfA==/,
  );
  assert.match(evidence, /SLSA v1/);
  assert.match(evidence, /No local publish, republish/);
  assert.match(roadmapArchive, /^### Phase 22 — `v0\.4\.0` controlled release \(complete\)$/m);
  assert.match(changelog, /Version `0\.4\.0` was published on 2026-11-27/);
});

void test('first-publish bootstrap exception is version-limited and blocks workflow publishing', () => {
  const marker = '## ADR-049 — First-publish bootstrap exception';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);
  assert.match(section, /exactly `strudel-lsp-server@0\.1\.0`/);
  assert.match(section, /operator-managed publish/);
  assert.match(section, /no workflow publish for `v0\.1\.0`/);
  assert.match(section, /provenance attestation for `0\.1\.0` is not assumed/);
  assert.match(workflow, /github\.ref_name != 'v0\.1\.0'/);
  assert.equal(workflow.match(/npm publish --access public/g)?.length, 2);
  assert.match(workflow, /inputs\.version == '1\.5\.0' && inputs\.ref == 'v1\.5\.0'/);
});

void test('Phase 25 records exact authorization and completed publication evidence', () => {
  const releaseNotes = readFileSync(
    join(repositoryRoot, '.github', 'RELEASE_NOTES_v0.5.0.md'),
    'utf8',
  );
  assert.match(releaseNotes, /^Release notes for `strudel-lsp-server@0\.5\.0`/m);
  assert.match(releaseNotes, /^## Publication record$/m);
  assert.match(releaseNotes, /Published by operator `pedrozappa`/);
  assert.match(releaseNotes, /workflow run `46074959599`/);
  assert.match(releaseNotes, /No local publish, republish, deprecation, dist-tag change/);

  const authorizationMarker = '## ADR-075 — Phase 25 controlled publication authorization';
  const authorizationStart = decisions.indexOf(authorizationMarker);
  assert.notEqual(authorizationStart, -1);
  const authorization = decisions.slice(authorizationStart);
  assert.match(authorization, /Status: accepted/);
  assert.match(authorization, /publish(?:ing)? exactly `strudel-lsp-server@0\.5\.0`/);
  assert.match(authorization, /tag(?:ging)? exactly `v0\.5\.0`/);
  assert.match(authorization, /`pedrozappa` as the named release operator/);
  assert.match(authorization, /does not permit a local publish/);

  const evidenceMarker = '## ADR-076 — Phase 25 `0.5.0` publication evidence';
  const evidenceStart = decisions.indexOf(evidenceMarker);
  assert.notEqual(evidenceStart, -1);
  const evidence = decisions.slice(evidenceStart);
  assert.match(evidence, /Status: accepted/);
  assert.match(evidence, /commit `51f2aa511028a970a92c62e43efdabf141d0b0e9`/);
  assert.match(evidence, /[Vv]alidation job `140760948012`/);
  assert.match(evidence, /publish job `140760945648`/);
  assert.match(evidence, /`npm audit signatures --json --include-attestations`/);
  assert.match(evidence, /`refs\/tags\/v0\.5\.0`/);
  assert.match(evidence, /Phase 25 is complete/);

  assert.match(roadmapArchive, /^### Phase 25 — `v0\.5\.0` controlled release \(complete\)$/m);
});

void test('Phase 17 records the package, support and SBOM readiness decisions', () => {
  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);
  assert.equal(packageJson.bin['strudel-lsp-server'], './dist/src/server.js');
  assert.doesNotMatch(JSON.stringify(packageJson.scripts), /sbom|cyclonedx|spdx/i);

  const marker = '## ADR-064 — Release readiness: package contents, support guidance and SBOM';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);
  assert.match(section, /retain `package\.json` `files` as exactly `\['dist\/src', 'LICENSE'\]`/);
  assert.match(
    section,
    /do not generate an SBOM or add a new release attestation tool in Phase 17/,
  );
  assert.match(section, /Phase 26 reviews this decision/);

  assert.match(
    packageVerifier,
    /const allowedPrefixes = \['LICENSE', 'README\.md', 'package\.json', 'dist\/src\/'\]/,
  );
  assert.match(
    verifier,
    /JSON\.stringify\(packageJson\.files\) !== JSON\.stringify\(\['dist\/src', 'LICENSE'\]\)/,
  );
});

void test('Phase 26 confirms the package, support and performance policies', () => {
  const marker =
    '## ADR-080 — Phase 26 readiness confirmation: package, support and performance policy';
  const start = decisions.indexOf(marker);
  assert.notEqual(start, -1);
  const section = decisions.slice(start);

  assert.deepEqual(packageJson.files, ['dist/src', 'LICENSE']);
  assert.doesNotMatch(JSON.stringify(packageJson.scripts), /sbom|cyclonedx|spdx/i);
  assert.match(
    packageVerifier,
    /const allowedPrefixes = \['LICENSE', 'README\.md', 'package\.json', 'dist\/src\/'\]/,
  );
  assert.match(
    verifier,
    /JSON\.stringify\(packageJson\.files\) !== JSON\.stringify\(\['dist\/src', 'LICENSE'\]\)/,
  );

  assert.match(section, /retain `package\.json` `files` exactly as `\['dist\/src', 'LICENSE'\]`/);
  assert.match(section, /do not generate an SBOM or add a CycloneDX or SPDX dependency/);
  assert.match(
    section,
    /npm signatures and OIDC-generated SLSA provenance remain the release evidence/,
  );
  assert.match(
    section,
    /`README\.md` `Reporting problems` section remains the user-facing support contract/,
  );
  assert.match(section, /performance thresholds remain advisory/);
  assert.match(section, /no hardware-normalisation multiplier is invented/);
  assert.match(section, /no performance target is a blocking correctness gate/);
  assert.match(section, /exact tagged `v1\.0\.0` candidate must repeat the benchmark checks/);

  assert.match(readme, /^## Reporting problems$/m);
  assert.match(
    performanceDoc,
    /Phase 26 readiness confirmation under ADR-080 kept the policy unchanged/,
  );
  assert.match(performanceDoc, /performance thresholds remain advisory/);
  assert.match(performanceDoc, /No hardware-normalisation multiplier is invented/);
  assert.match(performanceDoc, /No performance target is a blocking correctness gate/);
  assert.match(
    workflow,
    /name: Run advisory benchmark regression check\n\s+continue-on-error: true\n\s+run: npm run benchmark:check/,
  );
  assert.match(
    workflow,
    /name: Run advisory installed-binary JSON-RPC benchmark\n\s+continue-on-error: true\n\s+run: npm run benchmark:e2e/,
  );
  assert.match(
    roadmapArchive,
    /^- \[x\] Confirm the package allowlist, SBOM decision, support guidance and performance policy are implemented and documented\. ADR-080 records/m,
  );
});

void test('README support guidance collects safe reproduction evidence', () => {
  const marker = '## Reporting problems';
  const start = readme.indexOf(marker);
  assert.notEqual(start, -1);
  const section = readme.slice(start, readme.indexOf('## Repository and support'));

  for (const required of [
    'npm ls strudel-lsp-server',
    'node --version',
    'npm --version',
    'Operating system and architecture',
    'editor or LSP client',
    'minimal `.strudel` snippet',
    'diagnostic code, message and source range',
    'client LSP trace or server stderr',
    'Do not paste raw server stdout',
    'Redact tokens, passwords, OTP or recovery codes, private keys',
  ]) {
    assert.ok(section.includes(required), `support guidance omits: ${required}`);
  }
});

void test('Phase 17 completion and the historical release body are contractually preserved', () => {
  assert.match(
    roadmapArchive,
    /^### Phase 17 — Documentation, packaging and support readiness \(complete, `v0\.3\.0`\)$/m,
  );
  const start = roadmapArchive.indexOf(
    '### Phase 17 — Documentation, packaging and support readiness',
  );
  assert.notEqual(start, -1);
  const phase = roadmapArchive.slice(start, roadmapArchive.indexOf('### Phase 18 —', start));
  assert.doesNotMatch(phase, /^- \[ \]/m);
  assert.match(phase, /ADR-064/);

  assert.match(releaseTemplate, /^Release notes for `strudel-lsp-server@0\.2\.0`/m);
  assert.match(releaseTemplate, /138-file tarball/);
  assert.match(releaseTemplate, /86\/86 tests/);
  assert.doesNotMatch(
    releaseTemplate,
    /Phase 1[6-9]|Phase 2[0-7]|`v0\.3\.0`|`v0\.4\.0`|`v0\.5\.0`|`v1\.0\.0`/,
  );
});

void test('ADR-191 pins scoped dev-dependency security overrides', () => {
  assert.match(decisions, /^## ADR-191 — Remediate development-only npm advisories/m);
  assert.deepEqual(packageJson.overrides, {
    ws: '8.23.4',
    '@typescript-eslint/typescript-estree': { minimatch: '11.0.23' },
  });
  assert.equal(packageLock.packages['node_modules/ws']?.version, '8.23.4');
  assert.equal(
    packageLock.packages['node_modules/@typescript-eslint/typescript-estree/node_modules/minimatch']
      ?.version,
    '11.0.23',
  );
  assert.equal(packageLock.packages['node_modules/minimatch']?.version, '3.1.5');
  assert.equal(packageLock.packages['node_modules/osc/node_modules/ws'], undefined);
  assert.equal(packageJson.devDependencies['@strudel/osc'], '1.4.0');
});
