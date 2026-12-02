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
