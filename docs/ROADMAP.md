# Roadmap

Status: `1.9.4` is the latest published npm release, published on 2026-12-28 from tag `v1.9.4` at commit `6431c4d97731ed4cf5ab541a61fe2b066baf231b` (ADR-205). It upgrades the exact pins to `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1` under ADR-204, closing all remaining upstream operator and identifier gaps with 484 clean corpus parses and zero parser gaps; `tree-sitter-strudel@3.0.2` ships Linux prebuilds only, so macOS/Windows `--ignore-scripts` prebuild coverage remains open. `v1.8.0` remains published under ADR-194 with the full web-REPL fact sweep, curated offline sample-name facts, formatter `0.2.0` and audit remediation (ADR-186–192) on the `tree-sitter-strudel@2.2.1` parser pin (ADR-181/182/184). `v1.6.0` was published under ADR-180; it carries the Strudel 1.3.0/1.4.0 metadata upgrade and 62 added Pattern methods (ADR-175/177/179). Phase 36 upgraded the parser pin to `tree-sitter-strudel@2.2.1` (ADR-181/182) and published `1.7.0` under ADR-183/185; ADR-184 fixed the post-publish visibility-wait timeout. `v1.4.0` published offline Hydra and Strudel runtime facts and authoritative Pattern return types (ADR-160/163) under ADR-164/165/166; `v1.3.0` corrected runtime-registered Pattern-method resolution (ADR-150) and pins `tree-sitter-strudel@2.1.1` (ADR-152); `v1.2.1` was a documentation-only PATCH recorded in ADR-148 and `v1.2.0` introduced formatter-backed formatting. All earlier phases and their evidence are archived in [ROADMAP_ARCHIVE.md](ROADMAP_ARCHIVE.md), including accepted Phases 28–31 and the full live roadmap as of 2026-12-02. This document carries forward planning from `v1.2.1` onward, including Phases 32–36. Phases 32–36 were accepted as additive MINOR increments and published in `v1.4.0`, `v1.5.0`, `v1.6.0` and `v1.7.0`. ADR-171 records the one-off dispatch publication exception for a newly surfaced prototype-client advisory; the ordinary release policy is unchanged. Phase 35 upgraded pinned metadata to the Strudel 1.3.0 core family and 1.4.0 audio/web family (ADR-175), was accepted by ADR-177, and published the `1.6.0` additive MINOR under ADR-179, with evidence in ADR-180.

Authority: `AGENTS.md` sections 2–18, the specifications under `docs/`, and the decisions in [DECISIONS.md](DECISIONS.md).

## Active work (opened 2026-12-28)

Proposed from a cross-project status review. A-1 through A-5 were authorized
and completed on 2026-12-28 under ADR-195–199; the issue #3 items below were
authorized and implemented on the same day under ADR-200–202. Any further
proposal still needs a phase-specific decision under the planning gates above.
The current-state evidence is the published `1.9.4` record (ADR-204/205) plus
ADR-195–203 and the published `v1.8.0` record (ADR-194).

- **A-1 (P1): narrow formatting edits at the server boundary (complete,
  accepted in ADR-196).** The server converted a safe formatter result into a
  whole-document `TextEdit`, which could disturb cursor position and undo
  during live editing. The formatter's `smallestSafeEnclosingRegion` is
  internal to `strudel-formatter@0.2.0`, so ADR-196 implements the narrow edit
  at the server boundary with a minimal UTF-16 diff instead of blocking on
  `strudel-formatter` F-2. Exit criteria verified: literal before/after diff
  proof, CRLF and emoji surrogate-pair fixtures, equivalence with the
  formatter's result, and unchanged capability advertisement and configuration
  keys.
- **A-2 (P1): triage the ADR-190 residual risks (complete, fixed in ADR-197).**
  All three risks — global quotas on open documents, pending tasks and
  semantic-token result IDs; iterative bounded traversal of `descendants` and
  refactoring walkers; symlink TOCTOU hardening for workspace reads — were
  fixed rather than accepted. Exit criteria: decisions, bounds, rationale and
  validation evidence are recorded in `docs/DECISIONS.md` (ADR-197), with
  regression tests that failed before the fix.
- **A-3 (P1): verify the formatter dependency chain (complete, ADR-195).**
  Local read-only check confirmed `package.json` and `package-lock.json` resolve
  exactly one `tree-sitter-strudel@2.2.1` and `strudel-formatter@0.2.0`, both
  `AGPL-3.0-or-later`, with no nested duplicates, and that ADR-181/186/192–194
  cover both in the published `1.8.0` artifact. No registry lookup was
  performed; evidence is recorded in ADR-195. ADR-204 subsequently upgraded
  those exact pins in the working tree to `tree-sitter-strudel@3.0.2` and
  `strudel-formatter@0.3.1` with the same single-resolution property.
- **A-4 (P2): downstream contract check (complete, ADR-198).** Read-only check
  confirmed that `strdl-nvim` (pinned to `1.8.0`) and `strudel-mcp` name only
  capabilities listed as implemented at `1.8.0` in
  [`LSP_FEATURES.md`](LSP_FEATURES.md). Conservative stale wording and metadata
  count discrepancies in the consumer docs are recorded as non-blocking notes
  for their owners in ADR-198; neither downstream repo was modified.
- **A-5 (P2): non-Linux test gate (complete, ADR-199).** `ci.yml` `verify` now
  runs the full gate on `macos-15` as well as `ubuntu-latest` across Node 24
  and 26. CI run `52289821107` on commit `7412c8e` recorded a passing
  `Verify (macos-15, Node 24)` full gate; the `macos-15` Node 26 job did not
  acquire a hosted runner and needs a rerun when capacity is available.

### GitHub issue #3 — false diagnostics (triaged and implemented on HEAD)

- **I-1 (P2): documentation PATCH (complete, ADR-200).** Clarified `README.md`
  so `%` and `??` are explicitly described as known upstream parser gaps
  rejected by the pinned grammar, enumerated `%`, `??`, `&&`, `||`, `?.` and
  non-ASCII identifiers in `docs/KNOWN_ISSUES.md`, and documented editor-owned
  markers such as `_animate`.
- **I-2 (P1): Kabelsalat `S` fact layer (complete, ADR-201).** Added a
  provenance-tagged offline fact for `S` from pinned `@strudel/core@1.3.0`
  `Pattern.K` JSDoc (`src/languageDatabase/kabelsalat.ts`,
  `docs/KABELSALAT_FACTS.md`), removing the false `unknown-global` on the
  issue's `K(...)` snippet. Corpus deliberately regenerated to
  `strudel-1.3.0:983a9e82`; 377/377 tests and benchmarks pass.
- **I-3 (P2): accepted upstream/editor boundaries (ADR-202).** Host-grammar
  `syntax-error` suppression is deferred pending upstream grammar support or a
  dedicated ADR-063/091/119 gate; `_animate` remains an editor-owned marker
  handled by client-side `strudelLsp.diagnostics.severity` remapping. A triage
  comment was posted on issue #3.

### Immediate follow-ups (needs operator decision)

- [x] Commit and push the issue #3 remediation (ADR-200–202, `kabelsalat.ts`,
      corpus refresh, documentation and tests) in `c79d8d2` and `47e61a3`;
      published in `1.9.4`. Deciding whether to close GitHub issue #3 remains
      an operator action.
- [ ] Rerun the `macos-15` Node 26 `verify` job when GitHub runner capacity
      allows, to complete the full non-Linux Node matrix evidence (ADR-199).
- [ ] Close the remaining `--ignore-scripts` prebuild gap on macOS/Windows by
      authorizing a future `tree-sitter-strudel` release with full platform
      prebuilds, then a dependent server release under ADR-063/065 and the
      ADR-125 tag-policy preflight. `1.9.4` is already published (ADR-205).

## Published baseline

| Version | Published  | Contract impact                                                                                                                                                               |
| ------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1.0.0` | 2026-11-28 | Frozen v1 capability and configuration contract (ADR-082, ADR-085).                                                                                                           |
| `1.1.0` | 2026-11-29 | Additive negotiated pull diagnostics, semantic-token range/delta and signature-help response range (ADR-138).                                                                 |
| `1.2.0` | 2026-12-02 | Formatter-backed whole-document and range formatting; parser pin `2.1.0`; no capability, configuration, diagnostic-code, platform or Strudel-snapshot change (ADR-144).       |
| `1.2.1` | 2026-12-02 | Documentation-only PATCH; no contract or runtime-dependency change (ADR-148).                                                                                                 |
| `1.3.0` | 2026-12-04 | Runtime-registered Pattern-method resolution and parser pin `2.1.1`; additive MINOR with no capability, configuration or diagnostic-code change (ADR-150/152/155).            |
| `1.4.0` | 2026-12-04 | Offline Hydra and Strudel runtime facts, authoritative Pattern return types and registered globals; additive MINOR with no contract change (ADR-163/164/166).                 |
| `1.5.0` | 2026-12-13 | Complete pinned Pattern method inventory across all fifteen registering packages and tier-tagged runtime facts; additive MINOR with no contract change (ADR-167/170/173).     |
| `1.6.0` | 2026-12-21 | Strudel 1.3.0/1.4.0 metadata upgrade with 62 added Pattern methods; additive MINOR with no contract change (ADR-177/179/180).                                                 |
| `1.7.0` | 2026-12-22 | Parser pin upgraded to `tree-sitter-strudel@2.2.1` with sequenced Euclidean support; additive MINOR with no contract change (ADR-182/183/185, visibility fix ADR-184).        |
| `1.8.0` | 2026-12-25 | Full web-REPL language facts, curated sample-name facts, formatter `0.2.0`, audit remediation and scoped dev overrides; additive MINOR with no contract change (ADR-186–194). |

Published versions remain immutable; corrections require a new version through the same tag-gated workflow.

## Published `1.5.0`

ADR-170 selected the exact `1.5.0` candidate from tag `v1.5.0` with operator `pedrozappa`, ADR-172 recorded the exact local tag audit and ADR-173 records the verified registry, provenance and smoke evidence from commit `5ed9a785b98fb17f706e9eb9f440722d274f2039`. ADR-171 authorized the controlled dispatch publication after a newly published low-severity advisory in the unchanged, unshipped prototype client lockfile blocked the ordinary push-triggered workflow; no correctness gate or runtime audit was bypassed. The release carries accepted Phase 34 without changing the frozen capability, configuration, diagnostic-code or diagnostic-severity contracts.

## Published `1.4.0`

ADR-164 selected the exact `1.4.0` candidate from tag `v1.4.0` with operator `pedrozappa`, ADR-165 recorded the exact local tag audit and ADR-166 records the verified registry, provenance and smoke evidence from commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048`. The release carries the accepted Phase 32 Hydra facts and Phase 33 chained-method and runtime-name fixes without changing the frozen capability, configuration or diagnostic-code contracts.

## Published `1.3.0`

ADR-151 selected the exact `1.3.0` candidate from tag `v1.3.0` with operator `pedrozappa`, ADR-153 authorized its controlled publication and ADR-155 records the verified registry, provenance and smoke evidence from commit `395b997b9e1f0540704e13fb08e05a15a8658f48`. The release corrects runtime-registered Pattern-method resolution after `1.2.0` and `1.2.1` were published (ADR-150) and pins `tree-sitter-strudel@2.1.1` (ADR-152) without changing the frozen capability, configuration or diagnostic-code contracts. ADR-149's project-scoped rename research remains unimplemented and is not part of this release.

## Planning gates

- A **proposed** item needs phase-specific authorization before implementation. A **candidate** needs a concrete usefulness and safety case. A **research** item produces evidence and an ADR recommendation, not a capability. A **watch item** has no phase until its trigger occurs. Phase 32 has that authorization under ADR-158; proposal-only items below remain uncommitted.
- New capabilities, diagnostic codes and configuration keys are additive MINOR candidates under ADR-063. Removal, renaming or incompatible contract change requires explicit approval and a new ADR.
- Semantic additions require pinned evidence from official Strudel documentation, source or bounded local declarations. Speculative runtime behaviour is never advertised.
- Cross-file edits require a closed-world safety contract over verified ranges, exports, imports, cancellation and stale edits.
- Performance changes are measured with p50/p95/p99 and recorded in `docs/PERFORMANCE.md`; advisory results do not become blocking gates without an ADR.
- Historical evidence in `ROADMAP_ARCHIVE.md`, released artifacts, release notes and ADRs is immutable. Current-state corrections must not rewrite it.
- Every release still requires a separate authorization naming the exact version, tag and operator, an exact tag policy, a candidate gate on the immutable commit, controlled publication and post-publication evidence.

## Dependency coverage check

Before treating any item below as new work, check what the pinned dependencies already provide:

- `tree-sitter-strudel@3.0.2` provides syntax parsing, `mini_*` CST nodes and `@mini.*` highlight-query captures in the working tree (ADR-204; published `1.8.0` uses `2.2.1`, `1.3.0`–`1.6.0` use `2.1.1`). It does not perform semantic analysis, evaluation, diagnostics, navigation or formatting. Host `%`, `??`, `&&`, `||`, `?.`, compound assignments and Unicode identifiers now parse cleanly.
- `strudel-formatter@0.3.1` in the working tree (ADR-204; published `1.8.0` uses `0.2.0`) already implements whole-document formatting, `formatRange` with `smallestSafeEnclosingRegion` selection, unsafe-region preservation and a wide configuration surface (`printWidth`, `quoteStyle`, `semi`, `trailingComma`, `bracketSpacing`, `bracketSameLine`, `arrowParens`, `endOfLine`, `chainStyle`, `multilineCalls`, `blankLines`, `errorPolicy`, `profile`). It preserves mini-notation content, strings and comments. It emits formatter diagnostics (`SYNTAX_ERROR`, `UNSAFE_REGION_PRESERVED`, `RANGE_NOT_SAFE`, and so on) but no language-server diagnostics, navigation or LSP transport.
- The server currently exposes only `tabWidth` and `useTabs`, and converts a safe formatter result into a narrow minimal-UTF-16-diff `TextEdit` (ADR-196). The useful future work is therefore at the server boundary, not reimplementing syntax, formatting rules or mini-notation recognition already present in these dependencies.

## `v1.2.1` — documentation patch (published)

Scope proposed for the next PATCH:

- [x] User-facing documentation published since `1.2.0`: `USER_MANUAL.md`, `NEOVIM.md`, `EDITOR_SETUP.md`, `EXAMPLES.md`, `FORMATTING.md`, `CONTRIBUTING.md`, `LSP_PROTOCOL.md`, `KNOWN_ISSUES.md`, `RELEASES.md` and the documentation index.
- [x] README cleanup that removes process detail from the entry point and links to the new guides.
- [x] Documentation contract tests that pin the new files and current-state wording.
- [x] ADR-145's lockfile-only development dependency remediation remains recorded as source-tree evidence, not a runtime change.
- [x] ADR-146 authorizes exact `1.2.1` / `v1.2.1` / `pedrozappa` and the candidate artifacts were prepared.

Classification under ADR-063: **PATCH** — documentation and development-tooling changes only. No advertised capability, trigger character, configuration key, diagnostic code, severity vocabulary, supported platform, Strudel snapshot or runtime dependency changes. The published `1.2.0` artifact is unchanged.

Publication gates completed:

- [x] Full candidate gate on the exact commit: `npm run check`, corpus validation, benchmark check and package verification where relevant.
- [x] Exact candidate commit, local annotated tag audit and exact `v1.2.1` deployment tag policy.
- [x] Separate explicit authorization for version, tag and operator; no local publish or registry mutation.
- [x] Controlled OIDC workflow, post-publication smoke checks and a publication-evidence ADR (ADR-148).

The immutable `1.2.1` tarball contains the documentation as of its candidate commit. Repository documentation may be corrected afterward without changing the published artifact.

## Authorized phases

### Phase 32 — Hydra-aware language facts for `.strudel` files (accepted)

**Status: accepted (ADR-160).** ADR-158 recorded the user's phase-specific authorization for implementation, validation and release-preparation work. ADR-156 records the research, ADR-157 the implementation contract and ADR-159 the approved amendment that adds the `@strudel/hydra@1.2.6` globals `initHydra`/`clearHydra` and suppresses the pre-existing unknown-name information diagnostics for recognised Hydra facts. ADR-160 records the validation evidence and additive MINOR classification; every task and exit criterion below is complete. No version, tag, changelog release section or publication is authorized.

Problem: Hydra code is written inside ordinary `.strudel` buffers (`await initHydra()`, `osc(...).color(...).diff(...).out()`, `shape(H("3 4 5 [6 7]*2")).out(o0)`), but its globals are injected at runtime by the editor/helper page and are absent from the committed language database. The database knows `Pattern.osc` (OSC output), not the Hydra global `osc(...)`, `shape`, `src`, `solid`, `noise`, `voronoi`, `H`, output sources `o0`–`o3` or Hydra chain methods such as `.color()`, `.modulate()`, `.modulateScale()`, `.diff()` and `.out()`. Name collisions, especially bare `osc(...)` versus member `.osc()`, make a name-only lookup unsafe, and Hydra availability cannot be inferred statically because it depends on `initHydra()`.

Proposed outcome: extend this server's language database with a provenance-tagged Hydra fact layer and serve it through the already advertised completion, hover and signature-help providers. Initial surface is limited to Hydra globals, `H(pattern)`, `o0`–`o3` and common chain methods described by the pinned Hydra sources and official Strudel documentation. No diagnostics, no definition/references into vendored bundles, no settings keys, no capability matrix entries, no new dependency, no new filetype and no second server.

Dependencies: ADR-156 (research and evidence), ADR-157 (implementation contract), ADR-158 (phase authorization) and ADR-159 (fact-surface and diagnostics amendment); the pinned `@strudel/hydra@1.2.6` and `hydra-synth@1.4.0` provenance and licence record (generic `AGPL` manifest versus bundled AGPL-3.0 licence text must be stated explicitly); no change to the parser pin, Strudel snapshot, frozen capability matrix or configuration contract. Adding those packages as build-time dependencies would require separate approval under `AGENTS.md`.

Authorization: ADR-158 recorded the user's phase-specific authorization for Phase 32 implementation, validation and release-preparation work; it did not accept the phase, select a version or authorize a publication. ADR-160 accepts the phase, records the validation evidence and classifies the increment as additive MINOR for user-visible completion/hover/signature enrichment and diagnostic suppression under ADR-063. It does not select a version, authorize a tag or publication, or authorize any other phase.

Tasks:

- [x] Add a distinct, provenance-tagged Hydra fact layer derived from the pinned sources, including `@strudel/hydra@1.2.6`'s `initHydra` and `clearHydra`, without changing the generated Strudel snapshot or adding a runtime dependency (ADR-159).
- [x] Resolve Hydra facts by call form in the feature layer, with a negative collision test for global `osc(...)` versus member `.osc()` and no reuse of Strudel Pattern docs for Hydra chain methods, and suppress the pre-existing unknown-name information diagnostics for recognised Hydra facts (ADR-159).
- [x] Serve Hydra completion, hover and signature help through the existing providers, triggers and capability advertisement.
- [x] Record provenance and licensing for the exact Hydra metadata sources and produce the strdl.nvim-compatible user note.

Exit criteria:

- [x] Contract tests prove advertised capabilities, configuration keys and defaults, diagnostic codes and protocol version are unchanged; no new capability matrix entry, setting, diagnostic code or runtime dependency is introduced.
- [x] Focused provider tests cover completion, hover and signature help for Hydra sample code from the official documentation and pinned sources, including a negative/collision test distinguishing global `osc(...)` from member `.osc()` and asserting that Hydra chain methods do not reuse Strudel Pattern documentation.
- [x] A provenance/licence record identifies the exact metadata source versions, tarballs and integrity values for `hydra-synth@1.4.0` and `@strudel/hydra@1.2.6`, states the licence discrepancy for `hydra-synth`, and confirms no Hydra source is vendored into the repository or published package.
- [x] A documentation note in strdl.nvim-compatible terms describes what editor users gain from the implemented increment without changing existing `gd` behaviour for runtime-injected globals.
- [x] Recognised Hydra names publish no unknown-global or unknown-pattern-method information diagnostic, no Hydra-specific diagnostic code, severity or quick fix is introduced, and definition/references requests do not enter vendored bundles by default (ADR-159).

### Phase 33 — Chained method resolution and runtime-injected names (accepted)

**Status: accepted (ADR-163).** ADR-162 recorded the user's phase-specific authorization for implementation, validation and release-preparation work, and ADR-161 records the evidence and design contract. ADR-163 accepts the phase as an additive MINOR and records release-preparation documentation; every task and exit criterion below is complete. No version, tag, changelog release section or publication is authorized.

Problem: `../tree-sitter-strdl/test/fixtures/test.strdl` still produced 69 informational findings after Phase 32, including valid control chains and runtime-injected names. Registered Pattern methods whose JSDoc lacks a return annotation carry `Unknown`, so `SemanticCatalog.getMethod` refuses every method after the first such control. `setCps`, `s_polymeter` and widget methods are injected or aliased by Strudel's REPL bundles and are absent from the committed database. Bare calls such as `rev()` are absent because registered globals with static JSDoc scope are not indexed as globals. The three `.color()` findings in the original report are already suppressed by Phase 32 and are out of scope.

Proposed outcome: derive Pattern return types and registered-global membership from the pinned `@strudel/core@1.2.6` source during metadata generation, and add a distinct provenance-tagged offline fact layer for runtime-injected names from pinned `@strudel/repl@1.3.0` and `@strudel/web@1.3.0`. Serve those facts through the existing completion, hover, signature-help and diagnostics providers without changing the frozen capability, configuration or diagnostic-code contracts.

Dependencies: ADR-161 (evidence and design), ADR-162 (authorization), ADR-150 (runtime registration precedent), ADR-157/159 (call-form collision rule), the integrity-checked pinned core source already used by the generator, and verified registry provenance for the `1.3.0` REPL bundles. No new dependency, parser pin change, snapshot version bump, runtime import or editor-specific requirement is authorized.

Tasks:

- [x] Extend `scripts/generate-metadata.mjs` with authoritative Pattern-returning and registered-global name sets derived from pinned `@strudel/core@1.2.6`; regenerate `generated.ts` and verify the exact diff against the recorded counts.
- [x] Add a distinct provenance-tagged offline fact layer for `setCps`, `s_polymeter` and the reported widget methods, with exact versions, tarballs, integrity values and licence evidence, and no vendored source, runtime dependency, declaration or navigation target.
- [x] Serve both corrected metadata and runtime facts through completion, hover, signature help and the existing diagnostic codes, preserving Strudel catalog precedence on collisions and suppressing the pre-existing unknown-name finding only for recognised names.
- [x] Add deterministic regression tests from the reported `.strdl` composition, including long control chains, bare registered globals, runtime-injected names and a negative case that still reports genuinely unknown names.
- [x] Document the fact surface, provenance and the actual `1.2.6`/`1.2.2` metadata versus `1.3.0` runtime version relationship, and update the architecture, feature, testing and user documentation.

Exit criteria:

- [x] Contract tests prove advertised capabilities, configuration keys and defaults, diagnostic codes and protocol version are unchanged; no new capability, setting, diagnostic code, runtime dependency or filetype is introduced.
- [x] Focused tests show the reported `.strdl` composition produces no unknown-name findings for valid chains or recognised runtime names, while genuinely unknown names still produce the existing informational codes.
- [x] Metadata tests prove the recorded return-type and global-membership changes come only from the pinned core source, including the `drawLine` exclusion and the correct `legato`/`clip` and `lp`/`lpf` aliases.
- [x] Provenance tests record exact `@strudel/repl@1.3.0` and `@strudel/web@1.3.0` versions, tarballs, integrity values and licences, and confirm no runtime source or dependency is vendored.
- [x] Full correctness gate, corpus validation, benchmark check and package-contents preview pass; evidence is recorded in `docs/TESTING_STRATEGY.md`, with no release action.

### Phase 34 — Complete pinned Pattern method inventory (accepted, not released)

**Status: accepted and published in `v1.5.0` under ADR-173.** ADR-169 records phase acceptance, ADR-168 the original authorization and ADR-167 the implementation decision. ADR-170 selected the exact `1.5.0` / `v1.5.0` / `pedrozappa` candidate, ADR-171 authorized the controlled dispatch publication and ADR-172 recorded the exact tag audit.

Problem: method chains that are valid in Strudel 1.2.6, including `._spectrum()`, produced no hover information or `unknown-pattern-method` findings. The generator inspected only `@strudel/core/pattern.mjs` and `controls.mjs`, while fifteen packages register Pattern methods at runtime and reference JSDoc records neither all registrations nor the generated underscore variants.

Dependencies: ADR-014 pinning, ADR-124's build-time extraction path, ADR-150's runtime-registration seam, ADR-156/157's separate Hydra boundary and ADR-063's additive-MINOR classification.

Tasks (implemented in the working tree):

- [x] Add 12 exact-pinned `@strudel@1.2.6` dev dependencies and verify version, integrity, licence and repository provenance for all 16 metadata sources.
- [x] Add an isolated build-time extractor that rewrites only the two required specifiers, imports the pinned source modules, records per-module registrations and recovers seven Node-incompatible names from explicit source assignments. Do not import REPL packages or patch upstream files.
- [x] Flag every documented method registered by the pinned packages, index instance-scoped `Pattern` doclets and use the same membership rule for completion enumeration.
- [x] Add tier-tagged method records for runtime names without their own JSDoc, reusing authoritative base JSDoc for inline widgets and plain-value variants and excluding names that do not exist on the pinned prototype.
- [x] Regenerate `generated.ts` and `validation/real-corpus.json` deliberately and add failing-then-passing metadata and feature regressions.
- [x] Preserve the frozen capability, configuration and diagnostic-code contracts and ADR-093's double-quoted scale fallback.
- [x] Measure completion latency, apply targeted caching and range reuse, and re-establish the benchmark baseline with documented evidence.
- [x] Record the decision, authorization, validation evidence and user-facing documentation.

Exit criteria (verified):

- [x] All 313 tests, `npm run check`, `npm run docs:api:check`, `npm run validate:corpus` and `npm run benchmark:check` pass after deliberate regeneration.
- [x] Generated catalog `strudel-1.2.6:49c5ecf8` records 1,242 symbols with 960 `patternMethod` facts; the regenerated corpus reports 1,646 symbols and 328 unresolved references, down from 1,563 and 416, with unchanged parser facts and invariants.
- [x] `_spectrum`, `_scope`, `_pianoroll`, `_punchcard`, `_spiral`, `_pitchwheel`, `spectrum`, `struct`, `fft` and other pinned methods resolve; `_fscope`, `_tscope`, `_sound`, `_lpf` and `_gain` are not invented.
- [x] Frozen capability, configuration, diagnostic-code and protocol contracts remain unchanged; no Hydra fact enters the Strudel snapshot.

Acceptance is recorded in ADR-169. The additive MINOR was published from the exact `v1.5.0` tag under ADR-170/171, with tag evidence in ADR-172 and publication evidence in ADR-173. The prototype-client audit exception was scoped to that single publication.

### Phase 35 — Upgrade pinned Strudel metadata to the 1.3.0/1.4.0 family (accepted, published)

**Status: accepted with recorded evidence; `1.6.0` published on 2026-12-21.** ADR-177 records phase acceptance, ADR-176 the original authorization and ADR-175 the implementation decision. ADR-178 selected exact `1.6.0` / `v1.6.0` / `pedrozappa`; ADR-179 authorized the controlled publication after a dev-only client lockfile remediation and ADR-180 records the publication evidence.

Problem: registry releases after the \`1.2.6\` pins split \`Pattern\` into \`@strudel/pattern@1.3.0\` and produced a mixed core \`1.3.0\` / audio-web \`1.4.0\` family; \`@strudel/reference\` remains \`1.2.2\`.

Tasks (implemented in the working tree):

- [x] Pin the coherent 1.3.0/1.4.0 family and verify all 19 metadata sources against lockfile integrity, licences and provenance.
- [x] Extend the build-time extractor for the \`@strudel/pattern\` source split, optional \`@kabelsalat/web\` rewriting and source-line fallback for browser-only modules.
- [x] Regenerate \`generated.ts\` as \`strudel-1.3.0\` with the new method inventory and re-derive the Hydra and Strudel runtime fact provenance.
- [x] Regenerate the corpus report deliberately and update tests, current-state documentation and ADRs.

Exit criteria (verified):

- [x] Full local gate passes: typecheck, lint, formatting, API documentation check and all 337 tests.
- [x] Corpus \`strudel-1.3.0:e760e616\`: 1,645 symbols, 2,031 references (329 unresolved), 473 mini-notation arguments, unchanged parser facts and invariants.
- [x] Frozen capability, configuration, diagnostic-code and protocol contracts unchanged; no Strudel runtime import in the published server.

Acceptance is recorded in ADR-177. The additive MINOR was selected in ADR-178, authorized by ADR-179 after a dev-only client lockfile remediation, and published from the immutable `v1.6.0` tag with evidence in ADR-180.

### Phase 36 — Parser pin 2.2.1 upgrade (accepted, published)

**Status: accepted and published on 2026-12-22.** ADR-182 records phase acceptance, ADR-181 the parser decision and evidence, ADR-183 selected exact `1.7.0` / `v1.7.0` / `pedrozappa`, and ADR-185 records the publication evidence. ADR-184 fixed the visibility-wait timeout observed during publication.

Problem: `tree-sitter-strudel@2.2.1` added sequenced Euclidean mini-notation support and corrected its licence declaration to `AGPL-3.0-or-later`; the repository pinned `2.1.1`.

Tasks and exit criteria (verified):

- [x] Upgrade exact runtime pin to `tree-sitter-strudel@2.2.1`, keep `tree-sitter@0.25.1` and the ADR-141 stable `SyntaxKind` projection unchanged (ADR-181).
- [x] Add parser regression for sequenced Euclidean forms while retaining the `%`/`??` upstream-gap assertions.
- [x] Deliberately regenerate `validation/real-corpus.json` under `2.2.1`: catalog `strudel-1.3.0:e760e616`, 484 examples, 482 clean parses, same two gaps, two error nodes and zero invariant failures.
- [x] Pass `NO_COLOR=1 make check` (339 tests), `npm run benchmark:check`, `npm run docs:api:check`, `npm run verify:contents` and `npm run verify:package`.

Acceptance is recorded in ADR-182 and publication in ADR-185.

### Phase 37 — Formatter pin 0.2.0 upgrade (complete, accepted, unreleased)

**Status: accepted (ADR-192) and published in `1.8.0` under ADR-194.** ADR-186 records the decision and evidence. ADR-193 authorized the exact candidate commit and branch push; ADR-194 records the controlled publication from tag `v1.8.0`.

Problem: `strudel-formatter@0.1.0` declared `AGPL-3.0-only` and pulled an older nested `tree-sitter-strudel@2.0.3`; `0.2.0` aligns the licence and parser with the server's `2.2.1` pin.

Tasks and exit criteria (verified):

- [x] Upgrade exact runtime pin to `strudel-formatter@0.2.0` with verified integrity, SLSA attestation, `AGPL-3.0-or-later` licence and single `tree-sitter-strudel@2.2.1` resolution.
- [x] Update formatter pin assertions and current-state documentation without rewriting historical ADR-139/140/144 evidence.
- [x] Pass `NO_COLOR=1 make check` (341 tests), `npm run benchmark:check` and differential formatting probes showing no change on well-formed code.

Accepted by ADR-192 as an additive MINOR; publication requires separate authorization.

### Phase 38 — Web-REPL language-fact sweep (complete, accepted, unreleased)

**Status: accepted (ADR-192) and published in `1.8.0` under ADR-194.** ADR-187 and ADR-188 record the decisions and evidence. ADR-193 authorized the exact candidate commit and branch push; ADR-194 records the controlled publication from tag `v1.8.0`.

Problem: `gradient()` and `.thresh()` did not resolve in the LSP although they work in the web REPL. They belong to the `hydra-synth@1.4.0` surface omitted by ADR-159's bounded subset; a sweep of upstream `main` and the web REPL docs also uncovered missing pinned-package names and four upstream-only stepwise methods.

Tasks and exit criteria (verified):

- [x] Expand `src/languageDatabase/hydra.ts` to all 52 `hydra-synth@1.4.0` GLSL functions (8 global generators, 44 chain methods), `out`, `o0`–`o3`, `s0`–`s3`, `initHydra`, `clearHydra` and `H`; verify authoritative parameters, defaults and source lines against the pinned file.
- [x] Add `src/languageDatabase/strudelUpstream.ts` with provenance-tagged offline facts for pinned-package and upstream-commit (`23e2663873b3`) web-REPL names; keep `generated.ts` and all 17 pinned sources unchanged, with no new dependencies.
- [x] Add regression tests for `gradient()`, `.thresh()`, the full Hydra surface and curated upstream facts; update the two tests that asserted the earlier bounded surface.
- [x] Add upstream-commit signature and deprecation precision overrides for 24 shared names plus the single-argument Euclidean mini-notation documentation (ADR-188).
- [x] Pass `npm run check` (349 tests), `npm run validate:corpus` (catalog `strudel-1.3.0:4eb150ae`, zero invariant failures) and `npm run benchmark:check` (20/20 advisory workloads within thresholds).

Accepted by ADR-192 as an additive MINOR; publication requires separate authorization.

### Phase 39 — Offline curated sample-name facts (complete, accepted, unreleased)

**Status: accepted (ADR-192) and published in `1.8.0` under ADR-194.** ADR-189 records the decision and evidence. ADR-193 authorized the exact candidate commit and branch push; ADR-194 records the controlled publication from tag `v1.8.0`.

Problem: web-REPL `s("...")` completions include code-defined synth/soundfont names and remote JSON sample maps that the LSP did not know.

Tasks and exit criteria (verified):

- [x] Add `scripts/generate-sample-names.mjs` (`npm run generate:samples`, `make generate-samples`) verifying pinned AGPL packages and fetching commit-pinned remote JSON maps with SHA-256 digests; emit 1,059 deduplicated, sorted names in `src/languageDatabase/sampleNames.ts`.
- [x] Add `STRUDEL_SAMPLE_FACTS` / `STRUDEL_SAMPLE_PROVENANCE` as offline `kind: 'sample'` runtime facts with explicit name-only, non-availability wording; keep mini-notation hover authoritative for literal keys and documented examples, and filter/sort sample candidates by prefix for responsiveness.
- [x] Add provenance and provider regressions in `test/metadata/strudelSamples.test.ts`; update mini-notation candidate assertions to include the catalog-sample tier.
- [x] Pass `npm run check` (352 tests), `npm run validate:corpus` (catalog `strudel-1.3.0:ab7c1e9e`, zero invariant failures) and `npm run benchmark:check` (20/20 advisory workloads within thresholds).

Accepted by ADR-192 as an additive MINOR; publication requires separate authorization.

## Future MINOR candidates (proposals, not committed)

All items below require a new ADR, phase-specific authorization, tests and documentation. Version numbers are provisional.

### Formatting refinement

- [x] Map the formatter's existing `smallestSafeEnclosingRegion` result to a narrow `TextEdit` instead of `fullDocumentEdit`, with a before/after diff proof and Unicode/CRLF fixtures. Implemented at the server boundary via a minimal UTF-16 diff (ADR-196) because `strudel-formatter@0.2.0` does not export the region; the formatter's F-2 narrow-edit contract is now documented and pinned upstream.
- [ ] Evaluate exposing a subset of the formatter's existing options rather than inventing new ones, without changing the narrow server configuration contract.

### Cross-file and semantic depth

- [x] Research project-scoped rename gates and publish a safety contract; ADR-149 records the outcome without implementing or authorizing the capability.
- [ ] Implement project-scoped rename only after a separate ADR satisfies ADR-149 and ADR-114, with versioned `documentChanges`, closed-world refusal, verified alias ranges, stale validation, cancellation and deterministic tests.
- [ ] Revisit bounded cross-file call hierarchy only with an equivalent multi-file safety contract and cancellation evidence (ADR-115).
- [ ] Revisit unresolved-value diagnostics only with a complete, versioned catalog and closed-world declaration rules (ADR-112, ADR-113).
- [ ] Revisit bounded numeric constant folding only with a pinned folding contract that does not become a JavaScript type checker (ADR-111).

### Mini-notation and diagnostics

- [ ] Evaluate step semantic tokens only with pinned evidence, a frozen legend contract and no inferred sample identity or runtime pitch (ADR-117). `tree-sitter-strudel@3.0.2` already provides `mini_*` nodes and `@mini.*` query captures; the server currently projects them out under ADR-141, so future work must decide whether to consume upstream captures under a new contract rather than duplicate them.
- [ ] Evaluate new mini-notation diagnostics only with exact ranges, pinned lexer evidence and live-edit suppression fixtures (ADR-091). The upstream grammar recognises more mini constructs but emits no diagnostics; do not repurpose formatter diagnostics as language diagnostics.
- [ ] Evaluate causal diagnostic suppression and additional quick fixes only with before/after no-cascade fixtures (ADR-119).

### Configuration and editor ergonomics

- [ ] Evaluate multi-snapshot Strudel version selection from the ADR-121 design, with setting shape, snapshot identity, token invalidation and offline evidence before exposure.
- [ ] Reopen deferred providers only with a concrete usefulness-and-safety case: declaration, type definition, implementation, document links, color, code lens, linked editing, inline values, monikers, on-type formatting, expression reflow and new completion triggers (ADR-098).

### Audit hardening and language depth (post-1.8.0 proposals)

- [x] Enforce global quotas on open documents, pending document-update tasks and cached semantic-token result IDs (ADR-197; soak RSS evidence recorded in the test output).
- [x] Convert recursive `descendants` traversal in `src/features/importPathCompletion.ts`, `src/lsp/workspaceNavigation.ts` and `src/features/refactorings.ts` to an iterative bounded walk, collecting import declarations in a single pass (ADR-197).
- [x] Harden workspace reads against the symlink TOCTOU window with `lstat` plus `O_NOFOLLOW` / `realpath` containment and an injected race test (ADR-197).
- [ ] Evaluate alias-variable mini-notation parameter-position propagation (for example `const p = s; p("bd")`), with a closed-world safety contract and incremental invalidation evidence; current alias symbols propagate type but not mini-notation argument positions (ADR-190).
- [x] Run the full test gate on at least one non-Linux supported OS in CI: `macos-15` Node 24 passed in run `52289821107` (ADR-199); Node 26 rerun pending runner capacity.

## Future PATCH candidates

- [ ] Dependency and tooling upgrades that stay inside declared ranges and pass licence, audit and compatibility review (ADR-065).
- [ ] Refresh `validation/client-smoke.json` with `npm run smoke:clients` when local VS Code and Neovim clients are available (historical evidence dates from `0.2.0`).
- [ ] CI checkout hardening (`persist-credentials: false` in `ci.yml`, `compatibility.yml` and `platform-advisory.yml`) and an explicit `inputs.operator` versus `github.actor` check on dispatch paths without broadening release authority.
- [ ] Declare `hydra-synth@1.4.0` as an explicit devDependency so `test/metadata/hydraFacts.test.ts` does not depend on a transitive install.
- [ ] Workflow reliability improvements, including a more tolerant registry-visibility wait after the `1.2.0` race, without broadening deployment authority.
- [ ] Advisory platform evidence and documentation corrections that do not change the frozen contract.
- [ ] Benchmark methodology or advisory workload updates measured with p50/p95/p99.

## Watch items

- Resolved by ADR-204: `tree-sitter-strudel@3.0.2` fixed `%`, `??`, `&&`, `||`, `?.` and Unicode identifiers, closing the former upstream gap watch item; published `1.8.0` remains on `2.2.1` with those gaps accepted.
- Future `strudel-formatter` releases: review licence, parser pins, API compatibility and formatting behaviour before any upgrade.
- New authoritative Strudel source versions: deliberate metadata regeneration, corpus rerun and SemVer assessment before changing the supported snapshot.
- npm trusted-publishing, protected-environment and dist-tag policy changes; no workflow or registry mutation without explicit authorization.
- Dependabot alert #73: local `npm audit` is clean after the ADR-145 lockfile fix; GitHub may close the cached alert on its next scan.
- Future `@strudel/reference` / `@strudel/*` releases: regenerate the generated snapshot from authoritative versioned packages and replace the ADR-187 curated upstream-commit facts once those names are published; do not change the pinned snapshot without a deliberate corpus rerun and SemVer assessment.

## Standing non-goals

- Complete JavaScript or TypeScript compiler or type checker.
- Standalone binary distribution instead of the npm package.
- Editor-specific dependencies in the server core.
- Runtime execution, eval/hush commands or production telemetry in the server core.
- Persistent workspace index or file watcher as a prerequisite for navigation.
- Vendored grammar, generated parser source or TCP transport.

### Phase 40 — Full-repo audit remediation (complete, accepted, unreleased)

**Status: accepted (ADR-192) and published in `1.8.0` under ADR-194.** ADR-190 records the findings, decisions and evidence; ADR-191 records the scoped dev-dependency advisory remediation. ADR-193 authorized the exact candidate commit and branch push; ADR-194 records the controlled publication from tag `v1.8.0`.

Tasks and exit criteria (verified):

- [x] Fix bare arrow-parameter body analysis, identifier initializers, skipped expression sub-positions, nested assignment planning, duplicate global scope child IDs and same-version `didChange` handling with regression tests.
- [x] Fix mid-identifier completion and import-path `textEdit` ranges; cache `TextLineIndex` for all offset→position callers, hoist completion replacement ranges, cache global records, index global scope symbols and gate parse literal-fragment scans; add four advisory benchmark workloads.
- [x] Guard `refreshConfiguration` rejections, bound stdin `Content-Length` framing, cap workspace directory/root budgets, and pin exact sample-source digests with `--check` in CI.
- [x] Tighten mini-notation candidate and metadata provenance assertions; add bounded-stdin, configuration-error and directory-budget tests.
- [x] Pass `npm run check` (362 tests), `npm run validate:corpus` (catalog `strudel-1.3.0:ab7c1e9e`, zero invariant failures), `npm run benchmark:check` (20/20 baseline workloads and 6 advisory workloads), `npm run generate:samples -- --check` and `npm run verify:contents`.

Acceptance and release remain separate decisions. Provisional classification is a correctness/performance/security MINOR under ADR-063.
