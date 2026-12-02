# Roadmap archive — completed phases through v1.0.0

Status: historical record. The active plan is `docs/ROADMAP.md`, which covers only work ahead of `v1.0.0`. This file preserves the completed phase records and post-publication status notes without changing their evidence. Phase 27 published that exact commit through the controlled OIDC workflow under ADR-084, with evidence in ADR-085.

## Phase 0 — Preparation

**Status: complete; changes are not committed.**

Outcome:

- Ten source-of-truth documents created under `docs/`.
- Prototype left untouched during preparation.
- Blocker decisions gathered for user resolution.
- No dependencies were installed during the initial preparation step.

Exit criteria:

- [x] Documents created
- [x] Open decisions identified
- [x] No destructive or dependency-changing actions taken during initial preparation

## Phase 1 — Resolve blockers

**Status: complete.** All blocker decisions are resolved. The adopted parser is AGPL-3.0-only and ADR-032 aligns the project licence with it. Publication was a Phase 13 authorization gate; the `0.2.0` publication was later authorized and completed under ADR-060 and ADR-061.

Tasks:

- [x] Resolve the parser licence policy described in `docs/PARSER_INTEGRATION.md`: adopted AGPL-3.0-only by user decision in ADR-032, superseding the earlier MIT plan.
- [x] Obtain approval for a complete `AGENTS.md` section 9.
- [x] Resolve the repository `LICENSE` mismatch described in `docs/DECISIONS.md`.
- [x] Select and approve the test tooling; install the pinned scaffold dependencies.
- [x] Select the exact parser npm version, record provenance and validate compatibility.
- [x] Select and pin authoritative Strudel source versions for metadata generation.
- [x] Record the historical upstream parser licence contradiction; no MIT-corrected release is needed after the AGPL-3.0-only project decision.

Exit criteria:

- [x] Parser licence policy documented with evidence.
- [x] Testing policy authoritative.
- [x] Repository licence metadata consistent with ownership.
- [x] Test tooling approved and installed.
- [x] Parser source, version, provenance and compatibility documented.
- [x] Metadata source versions recorded.
- [x] Development-only npm audit advisories patched.

## Phase 2 — Toolchain scaffold

**Status: complete; changes are not committed.**

Dependencies: Phase 1 testing decision is resolved; dependency installation approval is complete.

Tasks:

- [x] Replace the multi-project VS Code extension scaffold with a single npm package for the server.
- [x] Configure strict TypeScript and ESM.
- [x] Configure ESLint with TypeScript-aware rules and Prettier.
- [x] Establish scripts for type checking, linting, formatting verification, tests and benchmarks.
- [x] Keep the existing ESLint config working during transition by retaining `@stylistic/eslint-plugin`.
- [x] Resolve the current prototype lint, type-check and test failures recorded in `docs/TESTING_STRATEGY.md`.
- [x] Choose editor/client examples outside the server core.
- [x] Add Makefile wrappers for developer and agent workflows.

The prototype's `client/`, `server/` and editor files remain untouched and are excluded from the new package build, lint and test scopes. The existing Neovim prototype file remains outside the server core; no new editor example was added. The Makefile delegates to the root npm scripts and is not a second source of build or validation logic.

Exit criteria:

- [x] Clean install from committed `package-lock.json`.
- [x] All validation commands run successfully.
- [x] Editor-specific code is not required by the server core.

## Phase 3 — Syntax layer

**Status: complete; changes are not committed.**

Dependencies: Phase 1 parser version/compatibility validation, Phase 2 scaffold.

Tasks:

- [x] Integrate the pinned parser dependency as an adapter.
- [x] Implement incremental parse/update and stable source ranges.
- [x] Build separate parser/grammar integration tests.
- [x] Validate recovery on incomplete and malformed input.

Parser integration tests live under `test/parser/` and can be run independently with `npm run test:parser` or `make test-parser`. The native tree is retained only inside the adapter; other layers receive the parser-independent `SyntaxDocument` contract. The adapter targets `tree-sitter-strudel@2.0.2`; its major grammar rewrite was absorbed entirely in `src/syntax/kinds.ts` and `src/syntax/types.ts`.

Exit criteria:

- [x] Parser-independent syntax representation available.
- [x] Parser tests pass independently of semantic tests.
- [x] No grammar, generated parser or bindings copied into this repository.

## Phase 4 — Semantic engine

**Status: complete; changes are not committed.**

Dependencies: Phase 3.

Tasks:

- [x] Implement scopes, symbols, references and the limited Strudel-specific type model.
- [x] Implement versioned semantic snapshots and incremental invalidation.
- [x] Keep all Tree-sitter types behind the syntax adapter boundary.

`src/semantic/` provides an injected `SemanticCatalog` boundary so authoritative Strudel metadata can arrive in Phase 5 without rewriting the engine. Semantic tests under `test/semantic/` hand-build `SyntaxDocument` fixtures and can be run independently with `npm run test:semantic` or `make test-semantic`. Incremental reuse is statement-level and survives type-preserving declaration initializer edits through declaration-identity symbol IDs; type-changing initializer, declaration name, order or catalog changes still trigger a conservative rebuild.

Exit criteria:

- [x] Semantic engine tests pass without parser API types in their contracts.
- [x] Incremental updates reuse unaffected state.
- [x] Cancellation behaviour is testable.

## Phase 5 — Language database

**Status: complete; changes are not committed.**

Dependencies: Phase 1 metadata versions, Phase 2 scaffold.

Tasks:

- [x] Define generated, manual and runtime-derived metadata inputs.
- [x] Pin and document source versions.
- [x] Generate reproducible offline-capable metadata.
- [x] Design for future multiple Strudel versions.

`src/languageDatabase/` combines a committed JSDoc-derived snapshot, manually curated semantics and an optional runtime-entry extension point. `scripts/generate-metadata.mjs` validates pinned versions, integrity, licences and repository provenance, then emits deterministic TypeScript. `createCatalogFromLanguageDatabase` adapts the database to the Phase 4 `SemanticCatalog` boundary. Tests run independently via `npm run test:metadata` or `make test-metadata`; regeneration runs via `npm run generate:metadata` or `make generate-metadata`.

Exit criteria:

- [x] Metadata generation is reproducible from pinned inputs.
- [x] Origin and version are documented.
- [x] Offline operation works after installation.

## Phase 6 — Core language intelligence

**Status: complete. The approved core increment and the deferred signature-help and mini-notation items are implemented and verified.**

Dependencies: Phases 4 and 5.

Candidate first capabilities, subject to explicit approval:

- [x] Resilient diagnostics.
- [x] Position-aware completion.
- [x] Hover documentation.
- [x] Signature help.
- [x] Definition and references.
- [x] Mini-notation-aware analysis.

Phase 6 adds an incremental text document store, deferred analysis with superseded-version suppression, and transport-independent providers for diagnostics, completion, hover, signature help, definition and references. Providers consume the Phase 4 semantic model plus the Phase 5 language database. Capabilities are advertised only for implemented features. Signature help uses authoritative generated JSDoc parameter metadata and tracks the innermost active call and parameter. Mini-notation receives a parser-independent token submodel validated against the pinned `@strudel/mini@1.2.6` grammar; only clearly structural faults become warnings, while incomplete live-coding states stay quiet.

Phase 6 exit criteria:

- [x] Capabilities are advertised only when implemented and verified.
- [x] Live-coding resilience requirements in `docs/LSP_FEATURES.md` are covered by tests.
- [x] Signature help derives labels, parameters and documentation from pinned metadata and tracks nested calls.
- [x] Mini-notation tokens, diagnostics and hover follow validated 1.2.6 rules and preserve ranges through incremental reuse.
- [x] Focused protocol, feature and mini-notation suites plus the full validation gate pass.

## Phase 7 — Extended capabilities

**Status: quick fixes, rename, document symbols, workspace symbols, semantic tokens, formatting and inline-constant refactoring implemented and verified; the remaining candidates remain under evaluation.**

Dependencies: Phase 6.

Candidate extended capabilities, evaluate and implement only where justified:

- [x] Quick fixes.
- [x] Rename.
- [x] Document symbols.
- [x] Workspace symbols (bounded on-demand workspace scan with open-document overrides).
- [x] Semantic tokens.
- [x] Formatting.
- [x] Code actions and refactoring (narrow inline-constant refactor; broader refactorings remain deferred).

Quick fixes are limited to validated mini-notation structural diagnostics and produce single-document text edits. Syntax errors, unknown names and incomplete live-coding states do not produce fixes. The LSP adapter advertises only the quick-fix kind and recomputes actions from the current semantic snapshot rather than trusting client-supplied stale diagnostics.

Quick fix exit criteria:

- [x] Fixes use only actionable diagnostics with safe, deterministic edits.
- [x] `textDocument/codeAction` advertises and returns only the quick-fix kind.
- [x] Feature and stdio tests cover edit contents, range filtering and non-actionable diagnostics.

Rename is document-scoped and only applies to resolved user variables, functions, parameters and import bindings. Builtins, pattern methods, unresolved names, invalid names and documents with syntax errors are rejected. `textDocument/prepareRename` advertises the exact token range and current name before any edit is generated.

Rename exit criteria:

- [x] Rename edits use resolved declarations and references with verified source text.
- [x] `renameProvider` advertises `prepareProvider` and both requests are implemented.
- [x] Feature and stdio tests cover declaration and reference edits, non-user symbols, invalid names and incomplete input.

Document symbols are derived from the current semantic snapshot: declared variables, functions, parameters and import bindings are returned with exact selection ranges, and a named function owns the declarations in its function scope as children. Catalog-only symbols and declarations whose recorded range no longer matches the source are omitted.

Document symbol exit criteria:

- [x] `documentSymbolProvider` is advertised and `textDocument/documentSymbol` is implemented.
- [x] Feature and stdio tests cover source ranges, inferred type details, function-scope children, catalog-only exclusion and incomplete input.

Workspace symbols use a bounded on-demand scan of workspace folders instead of a persistent index or an open-documents-only search. At request time the server discovers `.strudel` files with file-count, file-size and depth limits, skips hidden and generated directories, parses and analyzes unopened files, and replaces any scanned file with its current in-memory document when that file is open. Results are the verified declarations from each document outline, flattened with container names and matched using relaxed, case-insensitive LSP subsequence matching. No cross-file module graph is inferred and no symbol resolution capability is claimed.

Workspace symbol exit criteria:

- [x] `workspaceSymbolProvider` is advertised and `workspace/symbol` is implemented without resolve support.
- [x] File discovery is deterministic and bounded, and open documents override stale file contents.
- [x] Feature and stdio tests cover relaxed matching, container names, result limits, open-document overrides, unopened workspace files and non-Strudel file exclusion.
- [x] The strategy supersedes the earlier deferral and is recorded in `docs/DECISIONS.md` and `docs/LSP_FEATURES.md`.

Semantic tokens are emitted only for classifications backed by the semantic model or the pinned mini-notation lexer: resolved user and library symbols, inferred declarations, mini-notation numbers and operators. Unresolved identifiers, ordinary mini-notation steps, syntax errors and unknown characters receive no semantic token. The LSP legend contains only types and modifiers actually used by the provider, and range-based token requests are not advertised.

Semantic token exit criteria:

- [x] `semanticTokensProvider` advertises the exact legend, full-document requests and no range or delta support.
- [x] Feature and stdio tests cover declaration and default-library modifiers, unresolved names, mini-notation tokens and incomplete input.
- [x] Tokens use verified UTF-16 ranges and are never inferred from raw text alone.

Formatting is deliberately narrow: it rewrites only the leading indentation of syntax-verified statements, statement-position comments and block braces. `tabSize` and `insertSpaces` come from standard LSP formatting options, so editor settings provide user preferences without a custom configuration channel. Code text, line breaks, trailing whitespace, string and template contents, multi-line comment bodies and continuation lines are never changed. Documents with syntax errors are left untouched to avoid disrupting live coding; range formatting and whole-expression reflow are not advertised.

Formatting exit criteria:

- [x] `documentFormattingProvider` is advertised and `textDocument/formatting` returns deterministic UTF-16 edits.
- [x] Feature and stdio tests cover statement and nested-block indentation, tab and space preferences, protected string/template/comment content, clean documents, unchanged documents and syntax errors.
- [x] Formatting changes no code tokens and makes no edits when the existing indentation is already correct.

Code actions remain conservative. Quick fixes continue to cover only validated mini-notation diagnostics. The first refactoring is `refactor.inline`: a single-use `const` binding with a literal initializer is removed, and its one resolved value reference is replaced with the exact initializer source text. Calls, imported or parameter bindings, multiple or assignment references, exported or multi-declarator statements, template substitutions, malformed documents and stale ranges produce no action. The LSP adapter advertises only `quickfix` and `refactor.inline`, with no resolve support.

Code action and refactoring exit criteria:

- [x] `codeActionProvider` advertises only the two implemented kinds and `resolveProvider: false`.
- [x] Inline edits remove the declaration statement and replace exactly one verified literal use.
- [x] Feature and stdio tests cover successful inlining, range filtering, unsafe bindings and malformed input.
- [x] Broader refactorings remain deferred until a usefulness and safety case is recorded.

## Phase 8 — Performance harness and targets

Dependencies: working syntax/semantic pipeline and completed Phase 7 providers.

**Status: implemented and verified with an advisory CI check; performance is not a blocking correctness gate.**

The harness imports compiled layer modules and measures 18 deterministic workloads over synthetic Strudel fixtures. It reports p50, p95 and p99 using nearest-rank percentiles within batches and the median across batches, stores a machine-readable baseline with environment metadata, and compares current runs with measured warning thresholds. Filesystem-backed workspace-symbol discovery is timed as part of that request; fixture preparation and result consumption are excluded from other samples. No production code path or published package contents were changed for instrumentation.

Phase 8 exit criteria:

- [x] Representative small, medium, large, incomplete and workspace fixtures are committed with provenance.
- [x] p50, p95 and p99 are measured for parsing, incremental updates, diagnostics, completion, hover, definition, signature help, document and workspace symbols, formatting, semantic tokens, quick fixes, inline refactoring and rename.
- [x] Numeric warning thresholds are derived from the baseline and documented in `docs/PERFORMANCE.md`.
- [x] `npm run benchmark`, `npm run benchmark:check` and Makefile wrappers are available without new dependencies.
- [x] CI reports benchmark regressions as advisory, preserving correctness checks as the blocking gate.

## Phase 9 — Packaging and release

Dependencies: validated core capabilities and performance baseline.

**Status: complete.** The packaging foundation and local distributable verification are complete; first-release gates and publication are tracked in Phases 10–13.

The package is already ESM with a stdio executable at `dist/src/server.js`, an `AGPL-3.0-only` project licence and a controlled `files` allowlist. Phase 9 replaces the stale prototype README with authoritative package documentation and adds `scripts/verify-package.mjs`, exposed as `npm run verify:package` and `make verify-package`. That check packs the built server, verifies the tarball contents, performs a clean runtime-only offline installation from a temporary project with the committed lockfile, checks the installed licence metadata and text, and exercises the installed executable with an LSP initialize/shutdown handshake. The same command now runs in CI after the package-contents preview.

Tasks:

- [x] Keep editor-specific examples separate.
- [x] Verify AGPL-compatible parser licensing before redistribution: the project and pinned parser are both `AGPL-3.0-only` under ADR-032.
- [x] Verify a clean offline installation with `npm run verify:package`.

Publication was removed from this phase and moved to Phase 13 so the remaining release gates can be implemented and verified as explicit phases.

The pinned `tree-sitter-strudel@2.0.2` declares `AGPL-3.0-only` and bundles a matching AGPL licence, so the earlier MIT-corrected release requirement is superseded. At the Phase 9 baseline, no `npm publish` had been performed or authorized; later publications are recorded in ADR-050 and ADR-061.

## Release baseline and open gaps

The following findings define the starting state for Phases 10–13. Each open gap is assigned to a phase below rather than left in a flat checklist.

- The package name `strudel-lsp-server` returned 404 from the npm registry on 2026-11-27; availability must be rechecked at release time.
- Runtime support is now declared as Node 24/26 with npm 11 in ADR-035; CI still tests only those Node majors on Ubuntu, so cross-platform validation remains for Phase 11.
- At that baseline, the manifest version was `0.1.0` under ADR-033 and the repository had no Git tags.
- Diagnostic enablement/severity and Strudel version selection were documented ambiguously; they are now explicitly deferred for `0.1.0` in ADR-034 and the feature documentation.
- Real-Strudel-corpus validation is complete against 484 pinned documentation examples with derived evidence in `validation/real-corpus.json`; committed benchmark fixtures remain synthetic and measure layer boundaries rather than an editor process.
- CI verifies correctness and package contents but has no controlled publish workflow or provenance/trusted-publishing configuration.

## Phase 10 — Release identity and compatibility metadata

Dependencies: Phase 9 packaging foundation.

**Status: complete. The release identity, configuration boundary, runtime matrix and final package review are recorded.**

Tasks:

- [x] Decide the release identity: the first public version is `0.1.0`, tags use `vX.Y.Z`, and pre-1.0 SemVer is recorded in ADR-033. `1.0.0` remains reserved for a documented stability commitment.
- [x] Reconcile configuration documentation with behaviour: no custom configuration channel exists in `0.1.0`; diagnostic overrides and Strudel version selection are explicitly deferred in ADR-034, while standard LSP formatting options remain the only user preference.
- [x] Define and declare supported runtimes: both Node 24 and 26 are release-supported with npm 11; `engines` is declared and the required Linux x64, macOS arm64 and Windows x64 matrix is recorded in ADR-035.
- [x] Final README and manifest review: installation command, supported versions, known limitations and legacy prototype separation are explicit; `repository`, `homepage` and `bugs` metadata are accurate and covered by a package metadata contract test.

Exit criteria:

- [x] Version, tag format and SemVer policy are recorded and approved in ADR-033.
- [x] Configuration documentation matches implemented behaviour and explicitly deferred items in ADR-034.
- [x] `engines.node`, `engines.npm` and the supported runtime/OS matrix are documented in ADR-035.
- [x] README and manifest metadata accurately describe the first-release scope.

## Phase 11 — Compatibility and robustness validation

Dependencies: Phase 10 runtime and OS matrix.

**Status: clean-install, installed-handshake, real-corpus and protocol robustness validation are complete.**

Tasks:

- [x] Perform clean-room installs on every required OS/Node/npm combination from ADR-035. The six-job matrix passed both install modes, native parser prebuild loading and a no-compilation check in run `45990023185`.
- [x] Exercise the installed `strudel-lsp-server` executable's stdio handshake on Linux, macOS and Windows, using the platform-specific bin shim where applicable. Each matrix job completed the installed handshake.
- [x] Validate the parser and semantic engine against a small corpus of real Strudel compositions from authoritative documentation or examples, without copying those compositions into the package. All 484 non-empty JSDoc examples in pinned `@strudel/reference@1.2.2` were parsed, analyzed and incrementally updated with zero invariant failures; derived evidence is in `validation/real-corpus.json` and findings are in `docs/PARSER_INTEGRATION.md` and ADR-037.
- [x] Complete a protocol robustness review for stdout purity, malformed JSON-RPC, unknown methods, invalid parameters, `$/cancelRequest`, rapid edits, no-workspace and multi-root initialization, document closure, shutdown and exit codes. Eight raw stdio tests in `test/protocolRobustness.test.ts` cover every listed path; findings and decisions are in `docs/TESTING_STRATEGY.md` and ADR-038.

Exit criteria:

- [x] Every required OS/Node/npm combination in ADR-035 passes clean-room installation with and without install scripts where applicable, recorded in run `45990023185`.
- [x] Native parser prebuilds work without requiring a local compiler; no parser `build` directory was created in any matrix job.
- [x] Installed executable handshakes pass on every required platform in ADR-035.
- [x] Real-corpus validation evidence is recorded in `validation/real-corpus.json` with no copied compositions in the package.
- [x] Protocol robustness evidence is recorded in `docs/TESTING_STRATEGY.md` and ADR-038, with the deterministic suite exposed as `npm run test:protocol` and `make test-protocol`.

## Phase 12 — Release governance and automation

Dependencies: Phases 10 and 11.

**Status: complete. Phase 12 preparation and its publication-dependent validation were completed during Phase 13; evidence and the provenance limitation are recorded in ADR-050.**

Tasks:

- [x] Recheck npm namespace/ownership immediately before publication, including account access, 2FA or trusted-publisher setup, and the exact unscoped package name. Verified on 2026-11-27: exact unscoped name `strudel-lsp-server` remains unregistered on `https://registry.npmjs.org/`, repository ownership is `PedroZappa`, `npm whoami` returns `pedrozappa`, and `npm profile get` reports `two-factor auth: auth-and-writes` after operator setup. Trusted publishing cannot be configured until the package exists, so 2FA satisfies this gate; name availability must be rechecked immediately before publication. Evidence: ADR-039.
- [x] Complete a licensing/provenance sign-off: AGPL notices in the distributed artifact, pinned dependency licences, generated metadata provenance, no copied grammar/parser/binding source, no secrets, and a public source URL in package metadata and README. This is a release review, not legal advice. Verified against the 132-file tarball, exact-pinned lockfile, regenerated metadata, tracked-file secret scan and installed-package check; evidence and repeat-before-publication requirement in ADR-040.
- [x] Re-run the final dependency and secret audit on the release commit: `npm audit --omit=dev` as a blocking gate, full `npm audit` reviewed, prototype client audit reviewed, and a runtime check confirming no telemetry or network use by the stdio server. Both root audits and both prototype audits reported zero findings; a tracked-file secret scan found zero hits; an instrumented stdio handshake produced zero network API calls. Evidence for commit `c6a9200` in ADR-041.
- [x] Add a controlled release workflow: tag or GitHub release trigger, manual approval environment, pinned actions, immutable release commit, npm trusted publishing/OIDC with automatic provenance, no automatic publish from ordinary commits, and no long-lived npm token when trusted publishing is available. `.github/workflows/release.yml` publishes only from `v*` tags after `npm-release` approval, with OIDC `id-token: write`, pinned actions and no token reference; `scripts/verify-release.mjs` enforces tag/commit integrity and dry-run parity. Source: <https://docs.npmjs.com/trusted-publishers>. Design, validation evidence and the unresolved first-publish bootstrap decision are in ADR-042.
- [x] Run `npm publish --dry-run` from the exact release commit and compare its file list, licence, manifest and executable entry point with `npm pack --dry-run` and `scripts/verify-package.mjs`. Verified on the current candidate (HEAD `c6a9200`, no tag yet): `npm run verify:release` compared both dry-runs in an isolated copy across 132 files, manifest, AGPL licence and node shebang entry point; `npm run verify:package` passed both offline install modes. Point-in-time evidence in ADR-043; repeat on the exact tagged commit before publication.
- [x] Prepare versioned `CHANGELOG.md` entries and GitHub release notes covering supported Strudel/Node versions, implemented capabilities, explicit limitations, installed-package verification and known issues. `CHANGELOG.md` now has a versioned `0.1.0` section and `.github/RELEASE_TEMPLATE.md` is the prepared GitHub release body; both must be confirmed on the exact tagged commit. Evidence and rationale in ADR-044.
- [x] Decide and document rollback policy before publishing: npm versions are immutable, so define whether a correction uses a patch release, deprecation or unpublish request, and how users will be notified. Corrections use a new patch tag through the controlled workflow; known-bad versions are deprecated; dist-tag changes and unpublishing are exceptional operator actions requiring explicit authorization. Notification uses npm deprecation warnings, changelog, GitHub release notes and a linked issue. Policy and official npm evidence in ADR-045; the user-facing summary is in `.github/RELEASE_TEMPLATE.md`.
- [x] Define the post-publication smoke plan: verify registry metadata and licence, install from the public registry on a clean machine, run the stdio handshake, confirm the documented launch command, and create the Git/GitHub release record. The executable checklist is in `docs/TESTING_STRATEGY.md`; the release may be drafted after tagging but is published only after the checks pass. Decision and failure handling in ADR-046.

Exit criteria:

- [x] Licensing, provenance and audit sign-offs are recorded with evidence in ADR-040 and ADR-041.
- [x] The release workflow is validated without publishing. Exact-tag run `46015208619` succeeded with the publish job skipped for `v0.1.0` under ADR-049. Provenance was not produced for the operator-managed first publish; its absence is recorded under ADR-042, ADR-049 and ADR-050, and later OIDC releases use the controlled workflow.
- [x] Publish dry-run matches the verified package contents and manifest. `npm run verify:release` passed on exact tag `v0.1.0`; the published tarball shasum and integrity match the verified artifact (ADR-043, ADR-050).
- [x] Changelog, release notes, rollback policy and the post-publication smoke plan are prepared on the exact release commit and the plan was executed after publication (ADR-044–ADR-046, ADR-050).

## Phase 13 — Controlled first publication

Dependencies: Phases 10–12 and explicit release authorization.

**Status: complete. `0.1.0` was published by operator `pedrozappa` from the exact `v0.1.0` commit, GitHub release `v0.1.0` is published, and smoke checks passed. ADR-047–ADR-050 record authorization, gate review, bootstrap exception and publication evidence.**

Tasks:

- [x] Obtain explicit authorization naming the exact version to publish and the operator who will run the release. Authorized on 2026-11-27 for exactly `strudel-lsp-server@0.1.0` with `pedrozappa` as operator; scope, limits and remaining gates in ADR-047.
- [x] Confirm every blocking gate is checked or has an explicit, approved exception recorded in `docs/DECISIONS.md`. ADR-048 records the review, ADR-049 the first-publish bootstrap exception, and ADR-050 the exact-tag, GitHub-setting and smoke evidence.
- [x] Confirm CI is green on the exact tagged release commit, including package verification and dependency audit. Run `46015208619` succeeded on commit `271da3738ce1e81161fd0087c17ebe06e7870b06`; the publish job was skipped for `v0.1.0`.
- [x] Tag the validated commit and create the GitHub release record. Local tag `v0.1.0` was pushed; release <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v0.1.0> was drafted first and published after smoke checks.
- [x] Publish `0.1.0` with the ADR-049 operator-managed bootstrap and no workflow publish or ordinary-commit publication path. Operator `pedrozappa` performed the publish and confirmed trusted publishing was configured afterward for later controlled OIDC releases; the agent handled no credential or 2FA value.
- [x] Execute the post-publication smoke plan defined in ADR-046 and `docs/TESTING_STRATEGY.md`: registry metadata/licence, signed tarball, clean installs, installed stdio handshake, documented launch command, tag and release notes all verified; provenance absence recorded (ADR-050).

Exit criteria:

- [x] Explicit authorization for the exact version is recorded in ADR-047: `strudel-lsp-server@0.1.0`, operator `pedrozappa`.
- [x] `0.1.0` publication uses the approved ADR-049 bootstrap with no workflow publish; no provenance attestation was produced, and its absence is recorded under ADR-042, ADR-049 and ADR-050.
- [x] Public registry metadata, licence, tarball identity, signatures and installed executable smoke checks pass (ADR-050).
- [x] Git tag `v0.1.0`, published GitHub release and versioned changelog section are present.

## Phase 14 — v0.2.0 hardening and configuration

Dependencies: Phase 13 and explicit approval of the v0.2.0 scope recorded in ADR-051. This phase prepares changes; it does not publish a release.

**Status: all Phase 14 tasks are implemented and verified, including the final documentation reconciliation and full validation gate. Phase 14 itself did not publish a release; the resulting `0.2.0` release was separately authorized and completed in Phase 15.**

Tasks:

- [x] Add a focused diagnostics configuration through standard `workspace/configuration`: a global enable flag, optional per-code severity overrides including suppression, and defaults unchanged from `0.1.0` when the client has no configuration capability. Cover `syntax-error`, `unknown-global`, `unknown-pattern-method` and the four mini-notation issue codes. Do not expose internal engine settings, and cover dynamic changes through `workspace/didChangeConfiguration`. Implemented with isolated parsing/application, provider and quick-fix integration, feature/configuration/protocol/stdio regression coverage and ADR-052; the other Phase 14 tasks are tracked below.
- [x] Harden bounded workspace-symbol discovery for symlinks, path traversal, unreadable files and file-size/depth limits. Preserve open-document overrides and deterministic results; do not introduce a persistent index, file watcher or cross-file module graph. Implemented with normalized roots, explicit symlink and unsafe-name rejection, locale-independent ordering, an injectable filesystem test seam, three `test/lsp/` regression tests and ADR-053.
- [x] Verify installation in a clean consumer environment that does not inherit this repository's `.npmrc`, especially `legacy-peer-deps=true`. Narrow or remove that setting only after compatibility is demonstrated, and record the decision with evidence. Implemented with `npm run verify:consumer`, `make verify-consumer`, CI coverage, removal of `.npmrc` and ADR-054.
- [x] Add a bounded soak/lifecycle test covering rapid edits, repeated initialize/shutdown cycles and memory-growth observation. `test/soakLifecycle.test.ts` runs three process cycles with 64 rapid edits each, asserts clean transport, final document state and exit codes, and reports RSS observations from `ps` as advisory diagnostics without production telemetry; see ADR-056.
- [x] Add one end-to-end JSON-RPC/installed-binary workload to the benchmark suite. `scripts/benchmark-e2e.mjs` packs and installs the built tarball offline, drives `textDocument/didChange` plus `textDocument/documentSymbol` through the installed bin, and writes p50/p95/p99 to the separate advisory `benchmarks/end-to-end.json`; see ADR-057.
- [x] Execute two independent LSP-client smoke tests with client configuration kept outside the server core. `scripts/smoke-clients.mjs` runs VS Code through `vscode-languageclient` and Neovim through its built-in LSP client against the built stdio server; `validation/client-smoke.json` records six behaviours and passing results for both. See ADR-058.
- [x] Update `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `docs/PERFORMANCE.md`, README and CHANGELOG as each behaviour lands. The final reconciliation corrected configuration delivery wording, current test counts, advisory benchmark descriptions, command/layout lists and historical point-in-time evidence; no planned behaviour is described as implemented. The final gate passed 85/85 tests plus focused suites, corpus validation, package verification, audits, benchmarks and both client smoke runs.

Exit criteria:

- [x] Diagnostics configuration is implemented, documented and covered by feature, protocol and stdio tests; default behaviour remains unchanged.
- [x] Workspace-symbol filesystem edge cases have deterministic regression coverage and bounded limits remain enforced.
- [x] Consumer installation without inherited npm configuration passes, and the `.npmrc` decision is recorded.
- [x] Bounded soak evidence is recorded without new core dependencies or production telemetry, and two-client editor smoke evidence records passing VS Code and Neovim runs outside the published server.
- [x] A separate advisory `benchmarks/end-to-end.json` records JSON-RPC p50/p95/p99 from the installed binary. This refines the earlier "baseline and advisory check" wording: per ADR-051 the result is reported separately and has no thresholds, while `benchmark:check` keeps its 18 layer-level workloads.
- [x] Full validation gate passes after the changes, and documentation matches implementation. `make verify-all`, focused suites, corpus validation, consumer install verification, advisory benchmarks, dependency audits and both client smoke runs passed; the final reconciliation is recorded in `docs/TESTING_STRATEGY.md`.

## Phase 15 — v0.2.0 controlled release

Dependencies: Phase 14, the release-preparation authorization in ADR-059 naming `0.2.0` and operator `pedrozappa`, and the exact publication authorization in ADR-060 for the controlled OIDC workflow.

**Status: completed. `0.2.0` was published on 2026-11-27 from `v0.2.0` at `7d611a8d61dae2ab2eea21a12ce2ebdec59e4488`. The exact-tag validation job passed and the controlled publish job ran with `npm-release` approval; the original run's final verification step failed only because npm had not yet made the version visible, and the checks were repeated successfully from a clean install. A validation-only dispatch after publication fails at dry-run parity because the immutable version now exists on the registry. Evidence and the workflow-verification limitation are recorded in ADR-061.**

Tasks:

- [x] Repeat type checking, linting, formatting, focused suites, full tests, package verification, dependency audit and benchmark check on the exact release commit. The candidate gate passed 85/85 tests, all focused suites, package and consumer-install verification, 18/18 benchmarks, corpus validation, audits and both client smoke runs; evidence is in `docs/TESTING_STRATEGY.md`.
- [x] Prepare a versioned `CHANGELOG.md` section and GitHub release notes from `.github/RELEASE_TEMPLATE.md`; state what changed and what remains deferred. The published notes supersede the candidate wording and link to the versioned changelog section.
- [x] Tag the validated commit as `v0.2.0` after explicit authorization and run the controlled workflow with `npm-release` approval; the ADR-049 bootstrap exception did not apply. Workflow run `46038153400` published the exact version; no local publish occurred.
- [x] Verify the OIDC provenance attestation exists and matches the package, repository, workflow and commit. The SLSA v1 attestation subject digest, `refs/tags/v0.2.0`, repository, workflow path and resolved commit all matched; absence or mismatch would have blocked completion.
- [x] Run the ADR-046 post-publication smoke plan against the public registry and publish the GitHub release only after it passes. Registry metadata, tarball identity, signatures, provenance, clean installs and installed stdio handshake passed.

Exit criteria:

- [x] Exact-tag validation CI was green before publication and the publish job ran through the controlled workflow with `npm-release` approval, not an operator-managed local publish. The original run's final verification step failed transiently after publication; see ADR-061.
- [x] Published `0.2.0` metadata, tarball identity, signatures and provenance attestation are verified and recorded in ADR-061 and `docs/TESTING_STRATEGY.md`.
- [x] Clean installs, installed stdio handshake, documented launch command, tag and release notes pass smoke checks. The GitHub release is `v0.2.0` with no binary assets.
- [x] The published release notes state the remaining deferred work, and no unapproved registry mutation occurs. No deprecation, dist-tag change, unpublish or retag was performed.

Post-release hardening: ADR-062 makes `npm run verify:release` publication-state aware. Future tags and workflow dispatches from the updated tree with `ref: v0.2.0` verify registry artifact identity instead of calling `npm publish --dry-run`, which npm rejects for immutable versions; a rerun of the historical tag itself still uses its old workflow. This does not change the published `0.2.0` artifact, tag or GitHub release.

## Proposed feature-expanded route to `v1.0.0`

**Status: Phases 16–27 are complete; Phases 28–29 are proposed only and are not authorized for implementation or release.** This route includes every optional capability identified after `0.2.0` and splits the work into independently verifiable increments. Each controlled release requires its own ADR naming the exact version, tag and operator; no release below is approved by the roadmap alone.

| Increment | Phases | Theme                                                  |
| --------- | ------ | ------------------------------------------------------ |
| `v0.3.0`  | 16–19  | Contract, compatibility and release-process foundation |
| `v0.4.0`  | 20–22  | Semantic depth and mini-notation structure             |
| `v0.5.0`  | 23–25  | Editor ergonomics, navigation and scale                |
| `v1.0.0`  | 26–27  | Stability freeze and controlled publication            |
| `v1.1+`   | 28–29  | Post-v1 live-coding semantics and protocol efficiency  |

Dependency chain:

```text
16 → 17 → 18 → 19
  ↘ 20 → 21 → 22
  ↘ 23 → 24 → 25
19, 22, 25 → 26 → 27 → 28 → 29
```

### Phase 16 — v1 stability charter (complete, `v0.3.0`)

Dependencies: Phase 15 and ADR-033, which reserves `1.0.0` for a separate stability decision.

**Status: complete. Phase 26 froze the published `0.5.0` baseline in ADR-063 and re-froze the final `v1.0.0` matrix in ADR-082 with all four ADR-077 additions advertised.**

Tasks:

- [x] Draft a new ADR defining the initial v1 public contract: package name and executable, Node/npm range, LSP capability surface, configuration schema, diagnostic-code naming and severity semantics, parser and language-metadata pins, supported platform matrix, supported Strudel snapshot, non-goals, and SemVer rules for `1.x`. ADR-063 records the baseline contract.
- [x] Revisit ADR-034 and decide whether `strudelLsp.diagnostics.enabled` and severity overrides are stable, additive-only or still provisional. ADR-063 makes the diagnostics surface stable-additive for v1 and leaves Strudel version selection deferred.
- [x] Record the amendment process: Phases 20–24 may extend the contract, and Phase 26 freezes it before `v1.0.0`. ADR-063 records the amendment and SemVer rules.

Exit criteria:

- [x] The stability ADR is accepted and referenced as authoritative for the v1 route.
- [x] Documentation distinguishes stable contract, known limitation, post-v1 candidate and standing non-goal.
- [x] A contract-test plan exists for capabilities, configuration, diagnostic codes and deliberately unsupported capabilities.

### Phase 17 — Documentation, packaging and support readiness (complete, `v0.3.0`)

Dependencies: Phase 16.

**Status: complete. ADR-064 records the retained npm allowlist, support guidance and SBOM decision. It does not authorize a version bump, tag or publication.**

Tasks:

- [x] Reconcile stale `0.1.0`, “unreleased”, “no publish authorized”, historical tag and point-in-time test-count wording in authoritative docs; preserve historical ADRs as explicitly historical rather than rewriting their meaning. The decision index labels pre-publication ADR statements as point-in-time records, and current-status documents now name `0.2.0` as published.
- [x] Decide the npm `files` allowlist: compiled code and licence only, or also changelog, TypeScript sources and source maps. Update package verification to match the decision. ADR-064 retains `['dist/src', 'LICENSE']`; the existing package, release and manifest verifiers are covered by new documentation-contract tests.
- [x] Add support guidance or issue templates describing which diagnostics, server logs and reproduction details users should supply without disclosing secrets. `README.md` now has a stable `Reporting problems` section.
- [x] Decide explicitly whether to generate an SBOM or additional release attestation; do not add a dependency without separate approval. ADR-064 defers SBOM generation to the Phase 26 review and adds no dependency.
- [x] Add machine-checkable documentation-contract tests where the expected wording is stable. `test/releaseWorkflow.test.ts` covers ADR-064, the manifest and verifiers, README support guidance, Phase 17 completion and the immutable release body.

Exit criteria:

- [x] No authoritative document contradicts the current release state or describes planned Phase 16–27 behaviour as already implemented.
- [x] The package allowlist, support policy and SBOM decision are recorded and reflected in validation.
- [x] The published `v0.2.0` release body in `.github/RELEASE_TEMPLATE.md` is not rewritten to describe later work.

### Phase 18 — Parser, metadata and platform compatibility closure (complete, `v0.3.0`)

Dependencies: Phase 17.

**Status: complete. ADR-065 accepts the two pinned upstream parser gaps, names Strudel `1.2.6` as the language snapshot, records the dependency-update policy and confirms the support matrix. It does not authorize a version bump, tag or publication.**

Tasks:

- [x] Resolve or formally accept the two known upstream grammar gaps: `%` modulo in JavaScript expressions and `//` inside string literals. ADR-065 formally accepts both for `tree-sitter-strudel@2.0.2`; the grammar remains a versioned dependency and is not vendored, patched or locally worked around.
- [x] Name the supported Strudel snapshot explicitly: Strudel `1.2.6` is the language snapshot for core/mini/transpiler, while `@strudel/reference@1.2.2` is only the pinned JSDoc metadata source.
- [x] Record a dependency-update policy covering Strudel, the parser, Tree-sitter and Node: triggers for metadata regeneration, corpus reruns, compatibility reruns and SemVer impact. ADR-065 defines the triggers and ADR-063/ADR-033 supply the SemVer rules.
- [x] Confirm the supported matrix as Linux x64, macOS arm64 and Windows x64 on Node 24/26, with other prebuild platforms explicitly best-effort or separately validated. `.github/workflows/compatibility.yml` covers the confirmed matrix.
- [x] Refresh `validation/real-corpus.json` and document any accepted unresolved-reference baseline. Regeneration from the final pins was byte-identical: 484 examples, 477 clean parses, seven accepted parser gaps and 1,308 unresolved references.

Exit criteria:

- [x] Corpus validation passes on the final pins with no invariant failures.
- [x] Parser integration tests remain separate from semantic-engine tests, and no grammar or generated parser is copied into this repository.
- [x] ADR-065 states whether parser or metadata upgrades are patch, minor or major events under the v1 contract.

### Phase 19 — `v0.3.0` controlled release (complete)

Dependencies: Phases 16–18 and an exact publication ADR naming `strudel-lsp-server@0.3.0`, tag `v0.3.0` and the operator.

Tasks:

- [x] Repeat the full gate on the exact candidate: typecheck, lint, formatting, all test suites, corpus validation, package and consumer verification, benchmarks, audits and client smoke runs. The candidate gate passed with 94/94 tests and the evidence recorded under ADR-066.
- [x] Ensure the release tag carries ADR-062 publication-state-aware verification. The tagged workflow and post-publication rerun compared registry identity rather than calling an immutable publish dry-run.
- [x] Publish only through the controlled OIDC workflow with `npm-release` approval. Run `46049593155` published the exact candidate; no local publish occurred.
- [x] Verify provenance, signatures, registry metadata, tarball identity, clean installs and installed stdio handshake, then publish release notes generated from the exact candidate. Evidence is in ADR-067 and the `v0.3.0` GitHub release.

Exit criteria:

- [x] Exact-tag CI is green before publication and the controlled publish job succeeds. Validation job `140677309030` passed and publish job `140677717483` succeeded; the final verification step failed transiently with `ETARGET` and was independently repeated, as recorded in ADR-067.
- [x] Post-publication evidence is recorded in ADR-067, `CHANGELOG.md`, `.github/RELEASE_NOTES_v0.3.0.md` and the published GitHub release.
- [x] No deprecation, manual dist-tag change, unpublish, retag or other unapproved registry mutation occurred.

### Phase 20 — Semantic depth and reference resolution (complete, unreleased)

Dependencies: Phase 19. ADR-068 records the evidence-backed alias, sample, inference and signature decisions.

Tasks:

- [x] Add deterministic sample-name resolution where metadata supports an unambiguous match, without guessing unresolved names.
- [x] Add usage-based inference for common pattern parameters and preserve conservative suppression when evidence is insufficient.
- [x] Extend signature models with richer labels, overloads, rest parameters and user-defined function signatures where the syntax tree provides reliable evidence.
- [x] Reduce the unresolved-reference baseline in `validation/real-corpus.json` and document every remaining category.
- [x] Add semantic-engine tests that do not depend on Tree-sitter APIs.

Exit criteria:

- [x] New semantic behaviour is covered by focused tests and corpus evidence.
- [x] No new false-positive diagnostics appear in live-coding fixtures with incomplete or malformed input.
- [x] Documentation distinguishes resolved, conservatively suppressed and unresolved cases.

Evidence: ADR-068 records the decisions and deliberate corpus drift. The Phase 20 gate passed with 103/103 tests, focused semantic/metadata/feature suites of 11/6/33 tests, all 18 advisory benchmarks within thresholds, clean package and consumer verification, and zero invariant failures over 484 corpus examples. No version bump, tag or publication occurred; Phase 22 remains the first release gate for these changes.

### Phase 21 — Mini-notation recovery and structured AST (complete, unreleased, `v0.4.0`)

Dependencies: Phase 20.

Tasks:

- [x] Introduce a Strudel-owned mini-notation AST layer over the pinned lexer, keeping the semantic engine independent of direct Tree-sitter node access.
- [x] Add recovery for invalid, partial and rapidly edited mini-notation, with precise ranges for actionable diagnostics and semantic tokens.
- [x] Extend hover, completion and signature help for mini-notation constructs only where authoritative language evidence exists; signature help is deliberately unchanged because the mini grammar has no call signatures.
- [x] Keep parser/lexer integration tests separate from semantic AST tests.

Exit criteria:

- [x] Invalid mini-notation fixtures recover without cascading diagnostics or server errors.
- [x] Corpus validation reports no new invariant failures and records the improved mini-notation coverage.
- [x] The mini-notation contract is documented as an additive improvement, not a claim of full language compilation.

Evidence: ADR-069 records the Strudel-owned recovery AST, absolute-range reuse, conservative feature extension and deliberate non-goals. The mini suite has nine parser-independent tests, including four AST tests; the feature suite has 35 tests with structured hover, exact operator completion, unchanged host signature help and repeated incremental-edit regressions. Corpus validation records 2,034 AST nodes across the unchanged 364 mini-notation arguments with zero invariant failures. No version bump, tag or publication occurred; Phase 22 remains the first release gate for Phases 20 and 21.

### Phase 22 — `v0.4.0` controlled release (complete)

Dependencies: Phase 21 and an exact publication ADR naming `strudel-lsp-server@0.4.0`, tag `v0.4.0` and the operator.

Tasks:

- [x] Repeat the full candidate gate, including the new semantic and mini-notation regression suites.
- [x] Update the changelog, compatibility evidence and release notes from the exact candidate.
- [x] Publish only through the controlled OIDC workflow with `npm-release` approval.
- [x] Verify provenance, signatures, tarball identity, clean installs and installed stdio handshake after publication.

Exit criteria:

- [x] Exact-tag CI is green and post-publication smoke evidence passes.
- [x] Semantic and mini-notation limitations remaining after this release are documented.
- [x] No unapproved registry mutation occurs.

Evidence: ADR-070 hardened `.github/workflows/release.yml` with a bounded registry-visibility wait, and the Phase 22 publish job observed `0.4.0` on attempt 8 before passing its install and signature checks. ADR-071 records the exact authorization; ADR-072 records the green exact-tag run, registry and tarball identity, signatures, SLSA v1 provenance, clean installs, installed stdio handshake and GitHub release. Remaining semantic and mini-notation limitations are documented in `CHANGELOG.md` and `.github/RELEASE_NOTES_v0.4.0.md`.

### Phase 23 — Editor ergonomics and navigation (complete and committed, unreleased `v0.5.0`)

Dependencies: Phase 22.

Tasks:

- [x] Add folding ranges and selection ranges with deterministic, syntax-aware boundaries.
- [x] Add inlay hints that are opt-in by default and derived only from resolved semantic information.
- [x] Add completion resolution for richer documentation and detail where metadata supports it.
- [x] Add range formatting while preserving the existing conservative full-document behaviour.
- [x] Add call hierarchy, `workspaceSymbol/resolve` and bounded cross-file navigation for files under an explicit workspace root.
- [x] Add conservative refactoring support, including local extract, without introducing a JavaScript or TypeScript compiler into the core.
- [x] Update the capability matrix and contract tests for both added and still-unsupported capabilities.

Exit criteria:

- [x] Every added capability has feature, protocol and live-coding regression coverage.
- [x] Negative capability assertions prevent accidental advertisement of unimplemented features.
- [x] No editor-specific dependency becomes an architectural requirement.
- [x] Workspace filesystem access remains bounded, deterministic and privacy-preserving.

Evidence: ADR-073 defines the transport-independent provider boundary, opt-in inlay-hint semantics, validated resolve tokens, bounded cross-file rules and negative capability policy. `docs/TESTING_STRATEGY.md` records the 140/140 gate, focused suites, protocol/live-coding coverage, corpus validation, package and consumer checks, audits and benchmark percentiles. The work was committed as `46b2cd7 feat(lsp): add editor ergonomics and navigation` and pushed; it was released in `0.5.0` under ADR-076.

### Phase 24 — Scale and responsiveness (complete and committed, unreleased `v0.5.0`)

Dependencies: Phase 23.

Tasks:

- [x] Replace or supplement synthetic benchmark fixtures with representative real-world workloads after confirming provenance and redistribution terms.
- [x] Implement incremental semantic reuse so large-document edits avoid full semantic snapshots where correctness permits.
- [x] Add local-only timing instrumentation for diagnosis behind an opt-in boundary; no production telemetry is introduced by default.
- [x] Decide whether performance thresholds become blocking CI checks or remain advisory with hardware-normalised evidence.
- [x] Record p50/p95/p99 for layer-level and end-to-end JSON-RPC benchmarks on the final candidate.

Exit criteria:

- [x] Benchmark evidence shows no unexplained latency regression against the Phase 18 baseline.
- [x] Soak and rapid-edit tests continue to pass with incremental reuse enabled.
- [x] The performance promise in `docs/PERFORMANCE.md` matches the measured evidence and the declared advisory/blocking policy.

Evidence: ADR-074 records the real-corpus provenance, incremental identity model, opt-in timing boundary and advisory threshold decision. The 20-workload layer baseline and separate JSON-RPC report are recorded in `docs/PERFORMANCE.md`; `docs/TESTING_STRATEGY.md` records the final validation gate. The large incremental workload improved from the Phase 18 7.018/7.237/7.590 ms to 6.532/6.668/6.918 ms p50/p95/p99. The work was committed as `0f30fe5 perf: add real corpus, reuse and timing` and pushed; it was released in `0.5.0` under ADR-076.

### Phase 25 — `v0.5.0` controlled release (complete)

Dependencies: Phase 24 and an exact publication ADR naming `strudel-lsp-server@0.5.0`, tag `v0.5.0` and the operator.

Tasks:

- [x] Repeat the full candidate gate, including folding, selection ranges, inlay hints, completion resolution, range formatting, navigation and incremental-semantics suites.
- [x] Update the changelog, capability matrix, performance report and release notes from the exact candidate.
- [x] Publish only through the controlled OIDC workflow with `npm-release` approval.
- [x] Verify provenance, signatures, registry metadata, tarball identity, clean installs and installed stdio handshake after publication.

Exit criteria:

- [x] Exact-tag CI is green and post-publication smoke evidence passes.
- [x] All capability additions are reflected in documentation and negative capability tests.
- [x] No unapproved registry mutation has occurred.

Evidence: the exact candidate gate passed 145/145 tests, `make ci`, focused suites, corpus validation, package and consumer verification, runtime and client audits, the advisory installed-binary rerun and the local Neovim smoke. ADR-075 authorized exactly `0.5.0`, `v0.5.0` and `pedrozappa`; controlled workflow run `46074959599` published the validated artifact from `51f2aa511028a970a92c62e43efdabf141d0b0e9`, with registry identity, shasum/integrity, signatures, SLSA v1 provenance, a clean public-registry install and installed stdio handshake verified afterwards. The GitHub release is published with no assets. VS Code was unavailable on the linux-x64 runner, so its historical evidence remains authoritative. ADR-076 records the exact evidence; no local publish, republish, deprecation, dist-tag change, unpublish or retag was performed.

### Phase 26 — v1 readiness freeze (complete for local `v1.0.0` candidate)

Dependencies: Phases 19, 22 and 25.

Tasks:

- [x] Update the Phase 16 stability ADR to include every capability added in Phases 20–24 and freeze the published `0.5.0` baseline. ADR-082 re-freezes the final `v1.0.0` matrix with all four ADR-077 additions advertised.
- [x] Implement context-aware mini-notation step completion and hover sourced first from literal `samples({...})` keys, with note-name candidates only where pinned metadata supports them and no new unknown-sample diagnostic.
- [x] Implement relative `.strudel` import-path completion using the bounded workspace scan and its existing symlink, traversal, size, depth and unreadable-file guards.
- [x] Surface pinned deprecation metadata in completion and hover without adding a diagnostic code.
- [x] Implement `documentHighlight` only if it passes the same gate as the other additions; otherwise record an explicit deferral to Phase 28 under ADR-077.
- [x] Add feature, protocol, live-coding and negative-capability tests for each implemented addition before advertising it.
- [x] Add contract tests for advertised providers, deliberately unsupported capabilities, configuration schema and diagnostic-code identity.
- [x] Align the release workflow with the full CI gate, including configuration, LSP filesystem, soak, corpus, consumer-install, package, audit and benchmark checks.
- [x] Decide whether the compatibility matrix must run `verify:consumer` on every supported OS/Node pair. ADR-078 keeps the matrix on `verify:package` and retains `verify:consumer` as a correctness, release and local-candidate gate.
- [x] Repeat dependency, licence, provenance and secret audits on the exact v1 candidate. ADR-083 records the full audit set on local tag `v1.0.0` at commit `447736d3`; the tag is not pushed.
- [x] Confirm the package allowlist, SBOM decision, support guidance and performance policy are implemented and documented. ADR-080 records the candidate-tree confirmation; ADR-083 repeats the package, consumer and benchmark checks on the exact local `v1.0.0` tag.
- [x] Prepare versioned changelog and GitHub release notes from the exact candidate, without reusing point-in-time `0.2.0` evidence as if it were v1 evidence. ADR-081 records the unpublished `1.0.0` candidate documentation; publication still requires exact authorization.

Baseline freeze evidence: ADR-063's Phase 26 amendment records the complete Phases 20–24 mapping and freezes the published `0.5.0` surface. ADR-082 later re-freezes the final v1 matrix with all four ADR-077 additions; the earlier amendment remains point-in-time evidence.

Step-context evidence: `test/features/miniNotationContext.test.ts` and the stdio completion/hover assertions cover source-local literal sample keys, pinned catalog provenance and precedence, metadata-gated note names, non-context owners, stripped metadata, dynamic and unresolved keys, an incomplete live-coding chain and unchanged structural diagnostics. This completes only the step-context task.

Import-path evidence: `test/features/importPathCompletion.test.ts`, the guarded-scan composition test in `test/lsp/workspaceFiles.test.ts` and the stdio assertion in `test/server.test.ts` cover relative and parent-relative insertion, exact replacement ranges, incomplete strings, absolute/bare/URI-scheme and traversal prefixes, symlinks, oversized and unreadable files, depth limits, cancellation, no persistent index and unchanged capability advertisement.

Deprecation evidence: `test/metadata/languageDatabase.test.ts`, `test/features/deprecationMetadata.test.ts` and the stdio completion/resolve/hover assertions cover the pinned `cpm` flag, absence of a flag on non-deprecated records, completion and resolve marking, hover documentation, incomplete live-coding input and unchanged diagnostic codes and capabilities.

Document-highlight evidence: `test/features/documentHighlight.test.ts` and the stdio assertions in `test/server.test.ts` cover resolved declarations, reads and writes, repeated builtin references, unresolved names, malformed live input, exact UTF-16 ranges and read/write kinds. ADR-082 advertises the provider in `initialize`; negative assertions remain authoritative for the eleven providers still outside the v1 surface.

Consolidated ADR-077 evidence: `test/server.test.ts` now exercises all four additions in one stdio session with an incomplete live chain. It verifies bounded import-path completion, mini-notation step completion and hover, completion/resolve/hover deprecation metadata and exact document-highlight ranges while asserting unchanged completion triggers, unchanged diagnostic-code identity and no `documentHighlight`, code-lens, inline-value or pull-diagnostic provider.

Re-frozen capability contract evidence: `test/lsp/frozenBaselineContract.test.ts` compares the entire `initialize` result with the ADR-082 final v1 capability matrix, explicitly rejects declaration, type-definition, implementation, document-link, color, code-lens, on-type-formatting, linked-editing, inline-value, moniker and pull-diagnostic providers, fixes the documented configuration keys and value vocabulary, and freezes the seven diagnostic codes and five severities. Unknown settings, invalid severities and the unapproved `unknown-sample` code cannot enter the contract. The exact tagged gate was 172/172; the post-publication working-tree gate is 175/175 after ADR-085's evidence contract. The four ADR-077 additions are advertised and their consolidated stdio gate remains authoritative.

Phase 26 release workflow evidence: `.github/workflows/release.yml` now mirrors `.github/workflows/ci.yml` in the `validate` job: correctness checks; full, parser, semantic, metadata, configuration, LSP, feature, mini-notation, protocol and soak suites; corpus validation; build, package-content, offline-installation and clean-consumer checks; runtime, full and prototype-client audits; and both advisory benchmark harnesses. Benchmark and full-dependency audits remain advisory as in CI, while correctness and blocking audits remain release gates. The validation timeout is 45 minutes. No publish trigger, environment, tag condition, OIDC permission or registry action was changed. The full working-tree gate is 168/168.

Compatibility-matrix decision evidence: ADR-078 resolves ADR-065's combined-validation wording by keeping `.github/workflows/compatibility.yml` unchanged: six OS/Node pairs run `npm run verify:package`, not `verify:consumer`. `npm run verify:consumer` stays required in the CI correctness matrix, the controlled release validation job and local final-candidate verification. `test/compatibilityPolicy.test.ts` pins both scopes and the ADR. No workflow, dependency, version, tag or registry state changed.

Candidate audit evidence: ADR-079 records the earlier dependency, licence, provenance and secret audit set on the clean `0.5.0` candidate tree at `5889ca9`. ADR-083 repeats that full set on local tag `v1.0.0` at commit `447736d3`: four audits zero findings, a 171-file 189,614-byte tarball matching the allowlist, 15 exact-pinned dependencies with integrity metadata, byte-identical metadata regeneration, zero secret or runtime-network hits, and passing package, consumer and full 172/172 gates. The tag remains unpushed.

Readiness policy confirmation evidence: ADR-080 confirms the unchanged package allowlist, SBOM deferral, README support guidance and advisory performance policy on the reviewed candidate tree. `test/releaseWorkflow.test.ts` pins the ADR together with the manifest, verifiers, support marker, performance wording and both advisory benchmark workflow steps. ADR-083 repeats package, consumer and benchmark verification on the exact local tag; no dependency, workflow, registry or publication state changed.

Candidate documentation evidence: ADR-081 records the local manifest and lockfile bump to `1.0.0`, the versioned `CHANGELOG.md` section and `.github/RELEASE_NOTES_v1.0.0.md`. The notes remain candidate-only and do not reuse the `0.2.0` release body or its point-in-time evidence as v1 evidence. ADR-082 supersedes the initial unadvertised disposition so the candidate now describes the re-frozen v1 matrix with all four ADR-077 additions advertised. No workflow, registry or publication state changed.

Final re-freeze evidence: ADR-082 records the user's explicit disposition to advertise all four ADR-077 additions. `src/server.ts` now sets `documentHighlightProvider: true`; `test/lsp/frozenBaselineContract.test.ts` freezes the exact v1 provider object and eleven remaining negative providers; `test/server.test.ts` asserts the advertised provider and exercises step completion/hover, bounded import-path completion, pinned deprecation metadata and exact document-highlight ranges in one incomplete live-coding document. No diagnostic code, configuration key, trigger character, generated metadata change or workspace index is added. Documentation and release notes describe the re-frozen surface. The exact tagged gate was 172/172; ADR-083's, ADR-084's and ADR-085's post-tag contracts raise the current working-tree gate to 175/175.

Exit criteria:

- [x] The full candidate gate is green on the exact commit proposed for `v1.0.0`. ADR-083 records 172/172 at commit `447736d3`.
- [x] The v1 contract is accepted and all deviations from earlier planned scope, including the ADR-077 additions and any conditional deferral, are recorded in ADR-082 and `docs/DECISIONS.md`.
- [x] The v1 tag contains ADR-062 verification and the final capability contract tests.
- [x] Every ADR-077 v1 addition is implemented, advertised and verified under ADR-082; no planned v1 capability is advertised without implementation evidence.

### Phase 27 — `v1.0.0` controlled release (complete)

Dependencies: Phase 26 and the exact publication authorization in ADR-084 naming `strudel-lsp-server@1.0.0`, tag `v1.0.0` commit `447736d3d1664e34d17e9fe6b5394e64f4327518` and operator `pedrozappa`.

**Status: complete. ADR-084 authorized the exact publication, the local tag was pushed, the controlled OIDC workflow published `1.0.0`, and ADR-085 records the verified registry and smoke evidence.**

Tasks:

- [x] Obtain explicit authorization for exactly `1.0.0`, exactly `v1.0.0` and the named operator. ADR-084 records `strudel-lsp-server@1.0.0`, tag `v1.0.0`, commit `447736d3d1664e34d17e9fe6b5394e64f4327518` and operator `pedrozappa`.
- [x] Run the controlled OIDC workflow with `npm-release` approval; no local publish is permitted. Workflow run `46139316105` published the exact version after the exact `v1.0.0` tag policy was added and the blocked job was rerun.
- [x] Verify provenance, signatures, registry metadata, tarball identity, clean installs, documented launch command and installed stdio handshake. ADR-085 records the passing evidence.
- [x] Publish the GitHub release only after post-publication verification passes. The release record uses the exact candidate notes and has no binary assets.

Authorization evidence: ADR-084 records the user's direct authorization for exactly `strudel-lsp-server@1.0.0`, tag `v1.0.0`, commit `447736d3d1664e34d17e9fe6b5394e64f4327518` and operator `pedrozappa` through the controlled OIDC workflow with `npm-release` approval. It permitted the later tag push and controlled publication but did not perform either. The exact tag, workflow, registry and smoke evidence are recorded in ADR-085. Any changed tag target, manifest, lockfile, generated metadata, tarball content or server source would have invalidated the authorization and the ADR-083 audit.

Exit criteria:

- [x] `1.0.0` is published through the controlled workflow with verified SLSA provenance matching the package, repository, workflow and resolved commit.
- [x] The GitHub release is published with no binary assets and notes matching the versioned changelog section.
- [x] No deprecation, dist-tag change, unpublish, retag or other unapproved registry mutation occurs.
- [x] The v1 stability contract takes effect, including the ADR-077 additions that passed the Phase 26 gate, and subsequent changes follow the SemVer rules accepted in Phase 16 and frozen in Phase 26.

Evidence: ADR-084 records the exact authorization and ADR-085 records the controlled run `46139316105`, registry identity, 171-file tarball digests, two registry signatures, SLSA v1 provenance for `refs/tags/v1.0.0`, fresh local and global installs, the documented PATH launch and installed stdio handshake. The initial publish job was blocked only by the missing exact `v1.0.0` environment tag policy; adding that policy and rerunning the failed job did not alter the candidate or the published artifact. `1.0.0` is the latest release and all earlier versions remain available.

## Phase 13 release-quality backlog (post-publication status)

These were the recommended, non-blocking items carried out of first publication. Items assigned to v0.2.0 are complete and recorded in Phase 14. Phase 17 items are complete under ADR-064 and Phase 18 items under ADR-065; the remaining item is mapped to Phase 26 below and stays unscheduled until that phase is authorized.

- [x] **Assigned to Phase 14 and completed.** VS Code and Neovim smoke clients exercise initialization, diagnostics, completion, document symbols, incremental change and shutdown through stdio; client configuration stays in `smoke/` and evidence is in `validation/client-smoke.json`; see ADR-058.
- [x] Add deterministic stdio error-path tests for malformed input and cancellation; `test/protocolRobustness.test.ts` now covers both at the JSON-RPC transport layer in addition to the semantic-engine suite.
- [x] **Assigned to Phase 14 and completed.** A bounded soak test exercises rapid edits and repeated initialize/shutdown cycles, reports advisory RSS observations, and adds no production telemetry; see ADR-056 and `npm run test:soak`.
- [x] **Assigned to Phase 14 and completed.** Workspace-symbol discovery now rejects symlinks, unsafe entry names and paths outside the normalized root, ignores unreadable or oversized files, enforces depth and file-count limits, and uses deterministic ordering; see ADR-053 and `test/lsp/workspaceFiles.test.ts`.
- [x] **Assigned to Phase 14 and completed.** `npm run benchmark:e2e` measures a rapid edit and document-symbol request through stdio JSON-RPC and the installed bin; `benchmarks/end-to-end.json` reports advisory p50/p95/p99 separately from the layer-level baseline; see ADR-057.
- [x] **Assigned to Phase 17 and completed.** The npm `files` allowlist remains intentionally minimal: compiled `dist/src` outputs and `LICENSE`, with mandatory `package.json` and `README.md`. Generated declarations and source maps are existing compiled outputs; see ADR-064 and ADR-080.
- [x] **Assigned to Phase 18 and completed.** ADR-065 records dependency-update triggers for Strudel, the parser, Tree-sitter and Node, including metadata regeneration, corpus/compatibility reruns and SemVer impact; no dependency was changed.
- [x] **Assigned to Phase 17 and completed, revisited in Phase 26.** No SBOM or additional attestation tool is added; npm signatures and OIDC SLSA provenance remain the release evidence, and any future tool requires separate dependency approval; see ADR-064 and ADR-080.
- [x] **Assigned to Phase 17 and completed.** `README.md` documents the diagnostic, log and reproduction details to include, with explicit credential and privacy redaction; see ADR-064 and ADR-080.
- [x] **Assigned to Phase 14 and completed.** Clean consumer installs pass with isolated npm configuration and `legacy-peer-deps=false`; the repository `.npmrc` was removed; see ADR-054 and `npm run verify:consumer`.

## Deferred beyond v0.2.0 (mapped into the proposed v1 route)

These items were deferred after the first release and are not selected for `0.2.0` in ADR-051. The earlier blanket deferral is superseded by the proposed route above for planning purposes only; implementation still requires phase authorization.

- [x] **Assigned to Phase 24 and committed as `0f30fe5`.** Real benchmark workloads derive from pinned `@strudel/reference@1.2.2` documentation examples with verified AGPL provenance and no copied example text.
- [x] **Assigned to Phase 24 and committed as `0f30fe5`.** Incremental semantic reuse preserves global declaration identity across type-preserving initializer edits and avoids full semantic snapshots where correctness permits; see `docs/PERFORMANCE.md`.
- [x] **Assigned to Phase 24 and committed as `0f30fe5`.** Opt-in local timing is available to tests and benchmarks with a no-op production default; see ADR-074.
- [x] **Assigned to Phase 23 and committed as `46b2cd7`.** Folding, selection ranges, opt-in inlay hints, call hierarchy, completion resolution, range formatting, conservative extract refactoring and bounded cross-file navigation have feature, protocol and live-coding coverage with negative capability assertions; publication is deferred to Phase 25.

## Standing non-goals (not proposed for v1 or post-v1 unless explicitly reopened)

- Complete JavaScript or TypeScript compiler/type checker.
- Standalone binary distribution instead of the npm package.
- Editor-specific dependencies in the server core.
- Runtime execution, eval/hush commands or production telemetry in the server core.
- Persistent workspace index or file watcher as a prerequisite for navigation.
- Vendored grammar or generated parser source, and TCP transport.

The earlier deferral of folding, selection ranges, inlay hints and call hierarchy was superseded and implemented in Phase 23; those capabilities are included in `0.5.0` and in the Phase 26 frozen baseline. ADR-077 adds four further v1 goals; step completion/hover, relative `.strudel` import-path completion, deprecation metadata and `documentHighlight` have implementation, consolidated test and re-frozen contract evidence, and ADR-082 advertises all four in the final v1 matrix.

## Transition constraint

The six tracked files modified before preparation remain user work and must be preserved. Later changes made with approval include `LICENSE`, `package.json`, `package-lock.json`, the completed `AGENTS.md` section 9 and documents under `docs/`. Prototype source files are not removed or overwritten until an explicit retirement decision is made and the user changes are preserved.

---

## Archived live roadmap (as of 2026-12-02, before the v1.2.1 documentation patch)

The complete contents of `docs/ROADMAP.md` at archival time are preserved verbatim below. It records accepted Phases 28–31 and the `v1.2.0` baseline. Current and future planning lives in `docs/ROADMAP.md`; this section is historical evidence and is not rewritten.

# Roadmap

Status: `v1.0.0` is published as the historical v1 baseline; `v1.1.0` is published with its additive behaviour recorded in ADR-138, and `v1.2.0` is the latest published release with formatter-backed formatting and the `2.1.0` parser pin recorded in ADR-144. The v1 stability contract remains in effect. This roadmap contains post-`1.2.0` planning and the accepted post-v1 phase records. Completed Phases 0–27 and their evidence are preserved in the [roadmap archive](ROADMAP_ARCHIVE.md); accepted Phases 28–31 remain here as historical active-phase records.

Current baseline:

- `strudel-lsp-server@1.0.0` was published on 2026-11-28 from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-084 records the authorization and ADR-085 records the registry, provenance, tarball, clean-install and stdio evidence.
- `strudel-lsp-server@1.1.0` was prepared as the next exact candidate under ADR-136 for tag `v1.1.0` and operator `pedrozappa`. It was not published or tagged at candidate preparation time, and ADR-125's exact `v1.1.0` tag-policy preflight had to be satisfied before the immutable tag could be pushed. ADR-137 records the exact local-tag audit and exact environment policy at that point; ADR-138 records the subsequent controlled publication and smoke evidence. `1.1.0` is now the published release and `1.0.0` remains available as a historical baseline.
- The published v1 capability matrix is the ADR-063 `0.5.0` surface plus the four ADR-077 additions re-frozen by ADR-082. The published `1.1.0` release adds negotiated pull diagnostics, semantic-token range/delta and signature-help response ranges under ADR-096, ADR-097 and ADR-102 without removing that surface, changing triggers, adding configuration keys or adding diagnostic codes. No capability is advertised without implementation, tests, documentation and an ADR.
- ADR-063 defines SemVer impact and additive changes. Performance targets remain advisory under ADR-080 unless a blocking threshold is accepted in a new ADR.
- Dependency-update triggers and metadata-regeneration policy are recorded in ADR-065. Strudel compatibility/version selection stays unexposed until multiple metadata snapshots are supported.
- ADR-086 adds local API-reference generation as a development-only toolchain change; ADR-131 replaces TypeDoc with exact-pinned typeref and removes the ADR-089 backport. Neither alters the published package, runtime behaviour or capability surface.
- ADR-140 completed the formatter adoption by replacing ADR-139's interim local dependency with exact `strudel-formatter@0.1.0` and removing the CI/local-path staging steps; the advertised capability surface and configuration contract are unchanged.
- ADR-141 pinned the parser to exact `tree-sitter-strudel@2.1.0` and projected its new mini-notation CST nodes out of the stable syntax contract; corpus evidence was deliberately regenerated with no capability, diagnostic-code or configuration change.
- ADR-142 authorized the exact `1.2.0` controlled release; ADR-143 audited the exact tag and policy; ADR-144 records the completed publication, provenance and visibility-race evidence. `1.2.0` is published and is the latest release.

Authority: `AGENTS.md` sections 2–18 and the other documents in `docs/`.

Expansion inputs: open questions in `docs/LANGUAGE_SPECIFICATION.md` and `docs/SEMANTIC_ENGINE.md`; deferred providers and conservative policies in `docs/LSP_FEATURES.md`; advisory performance notes in `docs/PERFORMANCE.md`; compatibility, packaging and tooling notes in `docs/PROJECT_SPEC.md`, `README.md` and `docs/DECISIONS.md`; and the current gap audit across the server, tests and validation harness.

Labels: a **proposed** phase needs phase-specific authorization before implementation; a **research** task produces evidence and an ADR recommendation, not a capability; a **candidate** needs a concrete usefulness and safety case before it enters a phase; a **watch item** has no phase until its trigger occurs. Phase 28 is authorized by ADR-099 and accepted by ADR-100; Phase 29 is authorized by ADR-101 and accepted by ADR-107; Phase 30 is authorized by ADR-108 and accepted by ADR-133; Phase 31 is authorized by ADR-108 and accepted by ADR-134; ADR-120 verifies all five Phase 30 exit criteria without accepting the phase, ADR-121 records the first Phase 31 task as a design-only outcome, ADR-122 records the upstream parser-gap revisit under `tree-sitter-strudel@2.0.3`, ADR-123 records advisory platform evidence for the three remaining parser prebuild targets, ADR-132 verifies all five Phase 31 exit criteria without accepting the phase, ADR-135 records provenance-backed documented sound examples as completion and hover facts without a grammar, diagnostic, capability or release change, and ADR-136 authorizes the exact `1.1.0` candidate release; ADR-138 records its completed publication. The post-release plan below uses the labels above and introduces no new phase.

## Planning gates

- Each proposed phase requires phase-specific authorization before implementation or release work begins. Version numbers and release sequencing are provisional until scope is approved.
- Semantic additions require authoritative evidence from official Strudel documentation, source, or bounded local declarations. Speculative runtime behaviour is not advertised.
- New providers, diagnostic codes and configuration keys are additive MINOR candidates under ADR-063. Removal, renaming or incompatible semantic change requires explicit approval.
- Cross-file edits, new diagnostic certainty claims and changes to the frozen provider surface require an explicit ADR and safety contract before implementation.
- Performance changes are measured with p50/p95/p99 and recorded in `docs/PERFORMANCE.md`; advisory results do not become blocking gates without an ADR.
- Negative capability tests remain part of the gate and are changed only when a provider is actually advertised.
- Historical evidence in `docs/ROADMAP_ARCHIVE.md`, released artifacts, release notes and ADRs is immutable. Current-state corrections must not rewrite it.

## v1.x.x phase sequence

The sequence below is provisional. Research tasks may run independently after authorization, but implementation and release tasks wait for their phase gate. A phase may be split or reordered when evidence shows a better boundary; significant changes are recorded here or in `docs/DECISIONS.md`.

### Phase 28 — v1.1 live-coding semantics (accepted, post-v1)

Dependencies: the published `v1.0.0` baseline and a phase-specific ADR recording authoritative evidence for `$:` active-pattern semantics and any new diagnostic behaviour.

Provisional release intent: candidate `v1.1.0` if the accepted changes remain additive under ADR-063. Research-only outcomes produce no release.

Authorization: ADR-099 records the user's phase-specific authorization for Phase 28 implementation, validation and release-preparation work. It does not accept the phase, authorize a version, tag or publication, alter the evidence gates below or authorize Phases 29–31.

Acceptance: ADR-100 accepts Phase 28 as complete under the ADR-063 SemVer framework. The accepted changes are an additive MINOR scope for a future `v1.1.0` candidate; no version, tag, changelog release section, publication or registry mutation is authorized by this acceptance.

Tasks:

- [x] Model `$:` labelled active-pattern declarations and evaluate document-symbol or context hints that do not claim runtime playback state.
- [x] Define unknown-sample diagnostics only with a complete, versioned and authoritative sample catalog whose source, version and coverage gate are recorded; suppress all speculative cases during incomplete edits.
- [x] Extend note/scale-aware mini-notation completion beyond the v1 baseline only with pinned language evidence.
- [x] Investigate additional malformed mini-notation diagnostics beyond the four verified structural faults; require pinned lexer evidence, exact ranges and live-edit suppression before any diagnostic code is added.
- [x] Research template-literal and nested-substitution mini-notation attachment as a bounded lexical extension; do not infer pattern evaluation or alter the structured recovery AST without evidence.
- [x] Research editor-agnostic eval/hush code lens commands without implementing or advertising a command; runtime execution remains a standing non-goal unless a command contract and explicit ADR are accepted.

Exit criteria:

- [x] Each added behaviour is backed by official Strudel documentation or source evidence, or by bounded local declarations, with tests for incomplete input, cancellation and recovery.
- [x] No capability claims runtime execution, editor-specific behaviour or telemetry.
- [x] Any new diagnostic code is additive under the ADR-063 SemVer framework and has documented suppression semantics.
- [x] Unknown-sample diagnostics have a recorded catalog completeness gate before any diagnostic code is added; incomplete input and dynamic samples remain silent.
- [x] New mini-notation findings preserve the pinned lexer as the source of ranges and do not turn recovery nodes into false errors.

Working-tree Phase 28 decisions: ADR-087 models `$:` markers, ADR-088 rejects unknown-sample diagnostics because the catalog gate fails, ADR-090 adds pinned scale-type completion without filtering note tokens, ADR-091 rejects additional malformed mini-notation diagnostics because no candidate passes the evidence, range and live-edit gates, and ADR-092 recommends a bounded extension for substitution-free backticks without implementing it or lexing `${...}` substitutions. ADR-093 implements that bounded extension for substitution-free backticks without lexing `${...}` substitutions, ADR-094 refreshes the corpus evidence after ADR-087's `activePattern` symbols so the blocking validation gate matches the current engine, and ADR-095 records that eval/hush code lenses fail the command-contract gate; no code lens, command or runtime execution is added. These are evidence-backed outcomes; ADR-100 accepts the phase under the SemVer rules in ADR-063, so the checkboxes above are complete without a version, tag or publication.

### Phase 29 — v1.x protocol efficiency and workspace correctness (accepted, post-v1)

Dependencies: the published `v1.0.0` baseline; Phase 28 only where its semantic additions are accepted before this phase.

Provisional release intent: additive MINOR for new providers or user-visible protocol behaviour; PATCH for correctness fixes and documentation-only changes.

Authorization: ADR-101 records the user's phase-specific authorization for Phase 29 implementation, validation and release-preparation work. It does not accept the phase, authorize a version, tag or publication, alter the evidence gates below or authorize Phases 30–31.

Acceptance: ADR-107 accepts Phase 29 as complete under ADR-063. Its protocol additions are additive MINOR candidates and its workspace, performance and documentation corrections are backward-compatible PATCH or documentation-only work for a future `v1.x` candidate; no version, tag, changelog release section, publication or registry mutation is authorized by this acceptance.

Tasks:

- [x] Evaluate and implement pull diagnostics (`textDocument/diagnostic`) and diagnostic tags where a concrete client benefit is evidenced, preserving push diagnostics as the default fallback.
- [x] Evaluate semantic-token range and delta requests against real editor workloads while preserving full-document tokens as the fallback.
- [x] Review declaration/type-definition/implementation navigation, document links, color providers, linked editing, inline values, monikers, on-type formatting, expression reflow and new completion triggers; implement only with a concrete usefulness and safety case.
- [x] Propagate the provider-computed signature-help `range` through the stdio response and add a protocol regression test for nested calls.
- [x] Handle dynamic workspace-folder changes through `workspace/didChangeWorkspaceFolders` so workspace symbols, relative import-path completion and cross-file navigation observe added and removed roots without restart; keep the bounded on-demand scan and no watcher or persistent index.
- [x] Investigate parser-dominant incremental edits using the existing p50/p95/p99 evidence; implement optimization only where profiling shows a safe gain without vendoring, patching or replacing the grammar.
- [x] Add dedicated layer benchmarks for the shipped relative import-path completion and `documentHighlight` paths and report p50/p95/p99 alongside the existing suites; ADR-105 added the advisory workloads, and ADR-107 accepts the recorded evidence.
- [x] Refresh editor-client smoke evidence against the published v1 surface, including the four ADR-077 additions, while keeping client configuration outside the server package; ADR-106 completed the refresh, and ADR-107 accepts the recorded evidence.
- [x] Reconcile current-state documentation and stale code comments, including outdated test-count claims and the `documentHighlight` comment in `src/server.ts`, without changing historical release evidence.

Exit criteria:

- [x] Implemented changes are additive MINOR candidates under ADR-063, and negative capability tests are updated only when a provider is actually advertised.
- [x] Workspace-root changes are tested for initial-root, no-root, add and remove cases with unreadable-path and cancellation coverage preserved.
- [x] Protocol payload tests cover signature-help ranges and the actual advertised capability matrix.
- [x] No standing non-goal is reversed without an explicit ADR.
- [x] Performance evidence is recorded in `docs/PERFORMANCE.md` with p50/p95/p99 and no unmeasured editor-latency claim.

Working-tree Phase 29 decisions: ADR-096 implements capability-negotiated document pull diagnostics with full reports, stable-version waits and `ServerCancelled` handling, while push diagnostics remain the unchanged fallback for clients that do not advertise `textDocument.diagnostic`. Diagnostic tags are evaluated but rejected for the current seven codes because none means unnecessary or deprecated code. ADR-097 evaluates VS Code and Neovim range/delta workloads and adds capability-negotiated semantic-token range and delta requests with a bounded result-id cache; full-document tokens and the exact `range: false, full: true` payload remain the fallback for clients that do not request the new modes. ADR-098 reviews the remaining deferred providers and records that none meets the usefulness-and-safety gate; the capability matrix, triggers, handlers and negative assertions are unchanged. ADR-102 propagates the provider-computed signature-help call range through the stdio response with a nested-call protocol regression and no capability or trigger change, as an additive MINOR candidate. ADR-103 updates workspace roots from `workspace/didChangeWorkspaceFolders` with initial-root, no-root, add, remove and unsupported-client coverage while preserving the bounded on-demand scan, with no watcher, index or static capability change, as a backward-compatible PATCH candidate. ADR-104 profiles incremental edits, identifies repeated offset-to-position scans rather than native reparsing as the bottleneck, and adds an ephemeral per-document line index with parser tests and advisory p50/p95/p99 evidence, as an internal PATCH candidate. ADR-105 adds advisory `completion-import-path` and `document-highlight-large` layer workloads with p50/p95/p99 evidence while leaving the committed 20-workload baseline unchanged. ADR-106 refreshes VS Code and Neovim smoke evidence against the installed public `1.0.0` package, exercises all four ADR-077 additions through real editor clients and keeps client configuration outside the published server. Current-state documentation and source comments were reconciled with the published v1 surface and the 229-test tree before ADR-107 without changing historical release records. ADR-101 authorized the phase and ADR-107 accepts it under the SemVer rules in ADR-063 without selecting a release.

### Phase 30 — v1.x semantic depth and workspace navigation (accepted, post-v1)

Dependencies: the Phase 29 correctness baseline. Work that depends on Phase 28 semantics waits for the Phase 28 gate; research into metadata and cross-file safety may begin independently after authorization.

Authorization: ADR-108 records the user's authorization for Phase 30 implementation, validation and `v1.1.0` roadmap-preparation work. It does not accept the phase, select a release, authorize a version bump, tag or publication, alter the evidence gates below or authorize Phase 31 release actions.

Exit-criteria verification: ADR-120 verifies all five Phase 30 exit criteria and records them complete. It does not accept Phase 30, select `v1.1.0` as a released version, bump the version, create a tag, publish, mutate the registry or authorize Phase 31 release actions.

Acceptance: ADR-133 accepts Phase 30 as complete under ADR-063. ADR-109 and ADR-110 are additive MINOR candidates for richer verified information, ADR-116 is a bounded PATCH candidate, and ADR-111 through ADR-119 remain research-only decisions with no advertised capability. It does not accept Phase 31, select a release, authorize a version bump, tag or publication, alter the evidence gates below or authorize a release action.

Current state: ADR-109 completes the first task by ingesting authoritative optional/rest flags, adding generated signatures with structural overload grouping and deduplication, preserving curated precedence, and pinning `activeSignature`, `activeParameter` and completion/resolve detail with tests. ADR-110 completes the second task by expanding curated signatures from pinned official Strudel source and documentation, prioritising high-frequency calls and recording provenance on every curated signature. ADR-111 completes the third task as a research-only gate: bounded numeric constant folding is deferred without a pinned folding contract, and the recovery AST is not turned into a pattern evaluator. ADR-112 completes the fourth task as a research-only gate: bounded local declarations remain resolution facts, but no closed-world contract supports an unresolved-value diagnostic. ADR-113 completes the fifth task as a research-only gate: dynamic, computed, numeric and spread sample keys remain silent because no sound versioned catalog or local value rule exists. ADR-114 completes the sixth task as a research-only gate: cross-file rename fails the multi-file safety contract and rename remains document-scoped. ADR-115 completes the seventh task as a research-only gate: bounded cross-file call hierarchy lacks per-document token, completeness and repeated-scan evidence and remains document-local. ADR-116 completes the eighth task as a research-only gate: workspace symbol relevance ranking fails the deterministic, locale-independent and editor-workload gate, the existing matching and 500-result cap remain unchanged, and a bounded code-unit comparator correction satisfies the already-documented ordering contract. ADR-117 completes the ninth task as a research-only gate: verified source-local sample keys and metadata-backed note names do not justify a step semantic token or legend change, and no unknown sample or runtime pitch is inferred. ADR-118 completes the tenth task as a research-only gate: additional inlay-hint types and resolve-token enrichment fail the soundness gate, hints remain opt-in and type-only, and stale, mismatched and malformed tokens remain inert. ADR-119 completes the eleventh task as a research-only gate: causal diagnostic suppression and additional quick fixes fail the before/after fixture gate, while current suppression and the four structural mini fixes remain unchanged. All eleven Phase 30 tasks and all five Phase 30 exit criteria are verified complete under ADR-120 and accepted under ADR-133; all nine Phase 31 tasks and all five Phase 31 exit criteria are verified under ADR-132 and accepted under ADR-134.

Provisional release intent: `v1.1.0` roadmap target for additive MINOR capabilities or richer verified information; research and documentation-only outcomes produce no release.

Tasks:

- [x] Define a semantic representation for optional, rest and overloaded parameters if authoritative metadata gains them, with tests for `activeSignature`, `activeParameter`, completion/resolve detail and generated-versus-curated precedence (ADR-109).
- [x] Expand curated signatures only from pinned official Strudel source or documentation, prioritising high-frequency methods and recording each signature's provenance (ADR-110).
- [x] Research bounded numeric constant folding and an evaluable mini-notation AST from the language-specification open questions; neither may become a JavaScript or TypeScript type checker (ADR-111).
- [x] Research a bounded local declaration mechanism that could make unresolved-value diagnostics sound; no new diagnostic is added without a closed-world contract and false-positive regression evidence (ADR-112).
- [x] Research dynamic and spread sample-key inference; unresolved, computed and incomplete keys remain silent unless a sound versioned catalog and local inference rule exist (ADR-113).
- [x] Research bounded cross-file rename over explicit relative `.strudel` imports, then implement only with a multi-file safety contract covering exactly verified ranges, exported declarations, cancellation and stale edits (ADR-114).
- [x] Research bounded cross-file call hierarchy using the same explicit-import edges as definition and references, with stale multi-document token and repeated-scan-cost tests (ADR-115).
- [x] Evaluate relevance ranking for workspace symbols; any change must be deterministic, locale-independent and justified by editor-workload evidence before `docs/LSP_FEATURES.md` is revised (ADR-116).
- [x] Evaluate verified mini-notation step semantic tokens for source-local keys and metadata-backed notes; any legend change requires a frozen-contract update and must not infer unknown samples or runtime pitch (ADR-117).
- [x] Evaluate additional inlay-hint types and resolve-token enrichment only where sound inference or authoritative metadata exists, keeping hints opt-in and stale tokens inert (ADR-118).
- [x] Evaluate causal diagnostic suppression and additional quick fixes only with before/after fixtures proving no cascades and no stale-client edits (ADR-119).

Exit criteria:

- [x] Every new semantic claim has pinned evidence and a documented conservative fallback on malformed or incomplete input (ADR-120).
- [x] Cross-file behaviour uses only the existing bounded workspace-scan contexts; no persistent index, file watcher or arbitrary filesystem access is introduced (ADR-120).
- [x] Multi-file edits are deterministic, cancellable and validated against current source text before any edit is returned; no multi-file edit mechanism was introduced (ADR-120).
- [x] Frozen capability, configuration and diagnostic-code contracts change only through an accepted ADR and corresponding tests (ADR-120).
- [x] Research tasks end with a written recommendation; they do not advertise capabilities by default (ADR-120).

### Phase 31 — v1.x compatibility and release engineering (accepted, post-v1)

Dependencies: Phase 29 evidence and any Phase 30 additions that affect metadata, capabilities or packaging. No phase assumes an upstream release that has not occurred.

Authorization: ADR-108 records the user's authorization for Phase 31 investigation, validation and `v1.1.0` roadmap-preparation work. It does not accept the phase, select a release, authorize a version bump, tag or publication, alter the evidence gates below or approve a workflow, dependency or registry change.

Exit-criteria verification: ADR-132 verifies all five Phase 31 exit criteria and records them complete. It does not accept Phase 31, select `v1.1.0` as a released version, bump the version, create a tag, publish, mutate the registry or authorize a release action.

Acceptance: ADR-134 accepts Phase 31 as complete under ADR-063. The accumulated scope is research, advisory, preflight and development-toolchain work with no release; any future compatibility or version selection setting remains an additive MINOR candidate requiring its own ADR, tests and documentation. It does not select a release, authorize a version bump, tag or publication, expand the supported matrix, expose a setting or authorize a registry action.

Provisional release intent: `v1.1.0` roadmap target for user-facing compatibility or version configuration changes as additive MINOR candidates under ADR-063; research, preflight and documentation-only outcomes produce no registry action.

Design status: ADR-121 records the first task as an unexposed multi-snapshot metadata design covering snapshot identity, provenance, setting shape, selection scope and fallbacks. ADR-122 records the upstream parser revisit: `tree-sitter-strudel@2.0.3` closes the `//`-inside-strings gap and five corpus examples, while `%` modulo and `??` nullish coalescing remain upstream gaps. ADR-123 records passing advisory clean-install evidence on Linux arm64, macOS x64 and Windows arm64 with Node 24 and 26 without changing the supported matrix. ADR-124 records a build-time-only Node resolution path for authoritative runtime facts without an implemented extractor or exposed capability. ADR-125 records the `npm-release` tag-policy preflight: no exact `v1.1.0` tag policy exists, and operator action is required before any future controlled publish. ADR-126 retains the minimal package allowlist and provenance-only evidence surface while recording built-in `npm sbom` and GitHub attestation options for a separately authorized future change. ADR-127 records that the ADR-089 TypeDoc backport removal gate remains closed: PR #3151 is still open and npm `latest` remains `0.28.20`, so the local patch and scoped override stay in place. ADR-128 quarantines the legacy `client/` and `server/` prototype trees in place, preserving smoke-harness dependency and audit evidence without deletion, moves or workflow changes. ADR-129 verifies that the runtime audit remains blocking and the full audit advisory in both workflows, with no policy change. ADR-130 repeats the TypeDoc removal-gate recheck after the daily watch was configured and confirms PR #3151 remains unreleased. ADR-131 replaces TypeDoc with typeref, removes the ADR-089 local backport, stops the obsolete watch and completes the remaining Phase 31 task without claiming that PR #3151 was released. ADR-132 verifies all five exit criteria against the recorded support, parser, configuration, release and licensing evidence. No compatibility setting is present; all nine Phase 31 tasks and all five Phase 31 exit criteria are verified under ADR-132 and accepted under ADR-134.

Tasks:

- [x] Complete the multi-snapshot metadata design spike: snapshot identity, provenance, compatibility-setting shape, per-document or per-workspace selection and explicit fallback rules. Expose a setting only after the design, tests and ADR are accepted (ADR-121).
- [x] Revisit upstream parser gaps for `%` in JavaScript expressions and `//` inside strings only after an upstream `tree-sitter-strudel` release fixes them; revalidate parser, corpus and compatibility gates without vendoring the grammar (ADR-122).
- [x] Gather best-effort platform evidence for Linux arm64, macOS x64 and Windows arm64 before expanding the supported matrix; advisory evidence does not itself expand support claims (ADR-123).
- [x] Research a Node-compatible runtime extraction path that reads authoritative Strudel facts without duplicating definitions or relying on browser-IIFE packaging (ADR-124).
- [x] Verify the exact `vN.N.N` tag policy in the `npm-release` environment before a controlled publish, avoiding a predictable blocked job and rerun; treat this as release preflight evidence, not a workflow change until authorized (ADR-125).
- [x] Reevaluate the published-package evidence surface, including changelog allowlist, SBOM and attestation options; adding a tool requires explicit dependency approval and an ADR (ADR-126).
- [x] Remove the ADR-089 local minimatch backport. ADR-127 and ADR-130 record why the original upstream-release gate stayed closed; ADR-131 supersedes the upstream-release gate by replacing TypeDoc with typeref, removing the patch and override, and completing this task without asserting that a TypeDoc release included PR #3151.
- [x] Decide whether to retire or quarantine legacy prototype directories that remain outside lint, format and build scopes, preserving repository history and any still-useful evidence. ADR-128 chooses quarantine in place; no file was deleted or moved.
- [x] Keep the runtime dependency audit blocking and the full audit advisory under ADR-086; revisit that split only with explicit evidence and approval. ADR-129 verifies both workflows unchanged; no policy revisit was approved.

Exit criteria:

- [x] Support-matrix and compatibility claims match observed validation evidence (ADR-132).
- [x] Parser or metadata changes are version-pinned, regenerated deliberately and revalidated against the corpus baseline (ADR-132).
- [x] Any new configuration key has contract tests, documentation and an ADR before exposure (ADR-132).
- [x] Release workflow changes remain separately authorized; no phase implementation automatically publishes or mutates a registry (ADR-132).
- [x] Licensing, provenance and dependency decisions remain documented before adoption or redistribution (ADR-132).

## Post-1.1.0 candidate plan (proposal only)

Status: proposal only. Nothing below authorizes implementation, dependency adoption, workflow changes, a version bump, a tag, publication or a registry mutation. Exact release identity and operator require separate authorization under ADR-084 and ADR-085, followed by the immutable-tag and controlled-publication gates in ADR-136–138. Version numbers are deliberately not assigned; SemVer labels are provisional under ADR-063.

Recommended order:

1. Refresh evidence for the published `1.1.0` artifact before drawing conclusions from older client or support reports. This produces no new capability and no release.
2. Adopt upstream parser fixes only when an upstream release makes them available; never vendor or patch the grammar locally.
3. Add multi-snapshot metadata and version selection only when a second Strudel version must actually be supported.
4. Reopen bounded cross-file editing or hierarchy work only after a safety contract covers aliases, stale ranges, cancellation and scan completeness.
5. Keep all deferred diagnostics, evaluator and presentation gates closed until their specific evidence requirements are met.

### Foundation and correctness work

| Candidate                           | Trigger and dependencies                                                                                                                           | Minimum exit criteria                                                                                                                                                                                                        | Provisional class                  |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Published-client smoke refresh      | ADR-106's VS Code and Neovim report used installed `1.0.0`; the published artifact is now `1.1.0`.                                                 | Install `1.1.0` from the public registry, retain the eleven established behaviours per client, assert the negotiated pull-diagnostic and token modes or their documented fallback, and preserve ADR-106's historical report. | Evidence only; no contract change  |
| Upstream parser-gap closure         | An upstream `tree-sitter-strudel` release fixes `%` in JavaScript expressions or `??` nullish coalescing.                                          | Review licence and provenance, pin the exact release, regenerate corpus evidence deliberately, rerun parser, corpus and compatibility gates, and keep grammar, generated parser and bindings out of this repository.         | PATCH or MINOR by ADR-063          |
| Support-matrix expansion            | ADR-123 records advisory evidence for Linux arm64, macOS x64 and Windows arm64, but the supported matrix is unchanged.                             | Add the target to compatibility CI, README and the frozen baseline together, then repeat the exact candidate gate. Advisory installs alone do not expand support.                                                            | Support-contract MINOR             |
| Release-evidence and toolchain work | A concrete user, compliance or toolchain need appears for SBOMs, extra attestations, tag-policy automation or a generator/TypeScript/lint upgrade. | Require an ADR, explicit dependency or workflow approval, deterministic and offline-reproducible evidence, and validation of both supported Node majors. ADR-126 and ADR-131 remain the current decisions.                   | Separate ADR; no release by itself |
| Performance-invalidation work       | Profiling shows a measured p95 or p99 regression after ADR-104's line-index change or a new provider.                                              | Profile before changing the analysis pipeline, report p50/p95/p99, keep local timing opt-in and add no telemetry or editor-latency SLA. Advisory thresholds stay advisory under ADR-080.                                     | Internal PATCH                     |

### Conditional MINOR candidates

| Candidate                                     | Existing decision                                        | Trigger and dependencies                                                                                            | Minimum exit criteria                                                                                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Multi-snapshot metadata and version selection | ADR-121 design spike; ADR-124 build-time extraction path | Users need a second pinned Strudel version or authoritative runtime facts that the reference package cannot supply. | Define snapshot identity and provenance, per-document or workspace selection, token invalidation and offline fallback; expose a setting only with its own ADR, contract tests and documentation.                               |
| Bounded cross-file rename                     | ADR-114 safety-gate rejection                            | A real alias or multi-importer workflow is demonstrated.                                                            | Build a verified module graph with exported-declaration, imported-name and alias ranges; add closed-world or explicit refusal rules, per-URI text and version checks, deterministic cancellable edits and no watcher or index. |
| Bounded cross-file call hierarchy             | ADR-115 evidence-gate rejection                          | Client demand for incoming or outgoing edges that cross explicit relative imports is demonstrated.                  | Add per-document item tokens, verified edges, cancellation, stale and unopened-context cases, deterministic ordering and deduplication, plus repeated-scan p50/p95/p99 evidence.                                               |
| Sound additional diagnostics                  | ADR-088, ADR-091, ADR-112, ADR-113                       | A complete versioned catalog, closed-world inventory or cursor-aware parser mapping becomes available.              | Prove exact ranges, live-edit suppression and no false positives over the pinned corpus and rapid-edit fixtures before adding any diagnostic code. Otherwise the current findings remain silent.                               |
| Bounded mini-notation value facts             | ADR-092, ADR-111, ADR-135                                | Authoritative pinned evidence defines `${...}` substitution or arithmetic semantics.                                | Use an explicit operand grammar, bounds and bailouts with incremental range tests; do not build a Strudel pattern evaluator or JavaScript/TypeScript type checker, and infer no pitch or playback state.                       |
| Richer signatures and presentation            | ADR-109, ADR-116, ADR-117, ADR-118                       | New authoritative overload data or editor-workload evidence shows a concrete gap.                                   | Preserve generated/curated precedence, pin provenance, use deterministic ranking or a frozen legend/hint contract, add live-edit and negative fixtures, and measure p50/p95/p99 where request cost changes.                    |

### Watch and closed gates

- ADR-098's deferred providers — declaration, type-definition and implementation navigation, document links, colours, linked editing, inline values, on-type formatting, expression reflow, new completion triggers and monikers — remain deferred. Each still needs its own usefulness, safety and evidence case.
- ADR-095 keeps eval/hush code lenses and runtime execution outside the server. A future command requires an explicit editor-agnostic command contract; editor shortcuts remain client configuration.
- Test-framework alternatives, a watch-mode runner and unadopted documentation or import-graph tools remain the watch items in the cross-cutting backlog below.
- Persistent workspace indexing, file watching, TCP transport, standalone binaries, editor-specific core dependencies, production telemetry, vendored grammar source and a complete JavaScript/TypeScript compiler remain standing non-goals unless explicitly reopened.

### Common gate for every candidate

- Use the authority hierarchy in `AGENTS.md`: official Strudel documentation and source first, then official examples and established JavaScript grammar references.
- Preserve conservative fallbacks on incomplete, malformed, stale or cancelled input, with live-coding and recovery regressions.
- Keep frozen capability, configuration, diagnostic-code, support-matrix and negative-capability contracts authoritative until an accepted ADR changes them.
- Record relevant decisions and documentation, and report p50/p95/p99 when a change can affect latency.
- Select no version, tag or operator in a planning decision; publication always requires its own exact authorization and full candidate gate.

## Cross-cutting candidate backlog

This section records unassigned suggestions. Items formerly assigned to Phases 30–31 were authorized only within those accepted phases under ADR-108; all other items below are planning only and are not authorized for implementation.

- Compatibility/version selection — ADR-121's design spike is complete; implementation remains blocked on multiple metadata snapshots, provenance and a settings contract.
- Changelog packaging, SBOM and release attestations — ADR-126 retains the current surface; no new dependency or workflow change without explicit approval.
- Legacy prototype quarantine — ADR-128 retains `client/` and `server/` in place as non-authoritative historical reference; repository history and published evidence remain immutable, and retirement needs separate approval.
- Test framework alternatives such as Vitest — watch item under ADR-013 unless current tooling proves inadequate.
- Watch-mode execution helper such as `tsx` — watch item under `docs/TESTING_STRATEGY.md`; no adoption without an ergonomics case.
- `typedoc-plugin-markdown`, API Extractor and dependency-cruiser — evaluated alternatives under ADR-086 and ADR-131; typeref was adopted for declaration-based HTML output, and the others remain unadopted unless a concrete Markdown API, declaration-bundle or import-graph requirement appears.
- TypeScript-aware lint toolchain pin — revisit when TypeScript 7 support is available under ADR-006; no upgrade without compatibility validation.
- Persistent workspace index, file watcher, TCP transport, standalone binary distribution, editor-specific core dependencies, runtime execution, production telemetry, complete JavaScript/TypeScript compiler and vendored grammar or generated parser source — standing non-goals, not roadmap candidates unless explicitly reopened.

## Engineering improvement backlog

This section records evidence-backed project improvements that are not capability commitments. Items formerly assigned to Phases 30–31 were bounded by ADR-108; other items need phase authorization and an ADR where they change compatibility, support or release policy.

- Multi-snapshot metadata implementation — ADR-121 defines snapshot identity, provenance and setting shape; implementation stays proposal-only until multiple snapshots and a settings contract exist; see `docs/PROJECT_SPEC.md` and ADR-065.
- Upstream parser-gap closure — ADR-122 closed the `//`-inside-strings gap through the `2.0.3` pin; revisit `%` in JavaScript expressions and `??` nullish coalescing only when upstream fixes them, then validate through parser, corpus and compatibility gates without vendoring the grammar.
- Workspace-folder and protocol correctness — ADR-103 and ADR-102 implemented the Phase 29 fixes for dynamic roots and signature-help ranges under ADR-107; future work is regression coverage, not a new provider.
- Edit-latency profiling — ADR-104 identified offset-to-position conversion rather than native reparsing as the previous bottleneck; a later pipeline change needs fresh profiling and p50/p95/p99 evidence under ADR-074.
- Current-state documentation hygiene — keep `docs/LSP_FEATURES.md`, `docs/TESTING_STRATEGY.md`, `README.md` and source comments aligned with the published surface while preserving historical records.
- Editor-client smoke refresh — ADR-106 refreshed both local clients against the installed public `1.0.0` surface with eleven behaviours each; an installed `1.1.0` refresh is proposal-only in the post-release plan and the committed report remains historical.
- Release preflight for environment policy — ADR-125 records the pre-release gap; ADR-137 records the operator-approved exact `v1.1.0` policy and ADR-138 the completed controlled publish; see ADR-085 for the earlier release.
- Best-effort platform validation — ADR-123 records observed advisory evidence for Linux arm64, macOS x64 and Windows arm64 without expanding the supported matrix; see ADR-078.
- Node-compatible runtime extraction research — ADR-124 records a narrow build-time Node resolution path and its semantic limits; no extractor, runtime import or capability is added; see `docs/PROJECT_SPEC.md` and ADR-014.
- Toolchain advisory follow-up — ADR-127 and ADR-130 record that the ADR-089 upstream gate stayed closed. ADR-131 resolves it with approved typeref adoption: the patch, scoped override and watch (`aut_22897c6eb001u2Lv08xLRlA6ya`) are removed while the audit split stays unchanged. Keep typeref exact-pinned and review future generator upgrades under ADR-086, ADR-131 and ADR-006; monitor TypeScript-aware lint compatibility separately.

## Standing non-goals (not proposed for v1 or post-v1 unless explicitly reopened)

- Complete JavaScript or TypeScript compiler/type checker.
- Standalone binary distribution instead of the npm package.
- Editor-specific dependencies in the server core.
- Runtime execution, eval/hush commands or production telemetry in the server core.
- Persistent workspace index or file watcher as a prerequisite for navigation.
- Vendored grammar or generated parser source, and TCP transport.
