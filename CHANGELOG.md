# Changelog

All notable changes to the `strudel-lsp-server` npm package are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Version `0.3.0` was published on 2026-11-27 from tag `v0.3.0` at commit `b3451e283986b576b526534136026adba0bf5217` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-067 records the publication and smoke evidence, including the transient workflow-verification race. Version `0.4.0` was published on 2026-11-27 from tag `v0.4.0` at commit `1d39c14cba2152116ce1c2c5d5b827bf6af5c144` through the controlled OIDC workflow with `pedrozappa` as operator and remains available. ADR-072 records its exact publication and smoke evidence. Version `0.5.0` was published on 2026-11-27 from tag `v0.5.0` at commit `51f2aa511028a970a92c62e43efdabf141d0b0e9` through the controlled OIDC workflow with `pedrozappa` as operator and remains available; `0.4.0`, `0.3.0`, `0.2.0` and `0.1.0` remain available. ADR-075 authorized the release and ADR-076 records the exact registry, provenance and smoke evidence. Version `1.0.0` was published on 2026-11-28 from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518` through the controlled OIDC workflow with `pedrozappa` as operator and was the first stable v1 release; `1.9.4` is the latest published release (ADR-205). ADR-081 records the candidate changelog and release-note preparation, ADR-082 re-freezes the final v1 capability matrix with all four ADR-077 additions advertised, ADR-083 records the exact local `v1.0.0` tag audit, ADR-084 authorizes the exact controlled publication, and ADR-085 records its registry, provenance and smoke evidence. Full user-facing notes for `1.0.0` are in `.github/RELEASE_NOTES_v1.0.0.md`; the published `0.5.0` notes remain in `.github/RELEASE_NOTES_v0.5.0.md`, the published `0.4.0` notes remain in `.github/RELEASE_NOTES_v0.4.0.md`, and the immutable `0.2.0` body remains in `.github/RELEASE_TEMPLATE.md`. Version `1.1.0` was published on 2026-11-29 from tag `v1.1.0` at commit `3194bdbb4be602222a1a820a5c10e2637a921bb8` through the controlled OIDC workflow with `pedrozappa` as operator; ADR-136 authorized the release, ADR-137 records its exact pre-push audit and ADR-138 records its registry, provenance and smoke evidence. Version `1.2.0` was published on 2026-12-02 from tag `v1.2.0` at commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d` through the controlled OIDC workflow with `pedrozappa` as operator; ADR-142 authorized the release, ADR-143 records its exact tag audit and ADR-144 records the publication and visibility-race evidence. Version `1.2.1` was published on 2026-12-02 from tag `v1.2.1` at commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072` through the controlled OIDC workflow, driven by `scripts/publish-release.mjs`, with `pedrozappa` as operator; ADR-146 authorized the release, ADR-147 recorded the exact tag audit and ADR-148 records the publication evidence. Versions `1.2.0`, `1.1.0`, `1.0.0` and earlier releases remain available. Version `1.3.0` was published on 2026-12-04 from tag `v1.3.0` at commit `395b997b9e1f0540704e13fb08e05a15a8658f48` through the controlled OIDC workflow, driven by `scripts/publish-release.mjs`, with `pedrozappa` as operator; ADR-153 authorized the release, ADR-154 recorded the exact local tag audit and ADR-155 records the publication evidence. Version `1.4.0` was published on 2026-12-04 from tag `v1.4.0` at commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048` through the controlled OIDC workflow with `pedrozappa` as operator; ADR-164 authorized the release, ADR-165 recorded the exact local tag audit and ADR-166 records the publication evidence. `1.3.0` and earlier releases remain available. Version `1.5.0` was published on 2026-12-13 from tag `v1.5.0` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` through the controlled OIDC workflow with `pedrozappa` as operator; ADR-170 selected the candidate, ADR-171 authorized the controlled dispatch publication with a scoped prototype-client audit exception, ADR-172 recorded the exact tag audit and ADR-173 records the publication evidence. `1.4.0` and earlier releases remain available. Version `1.6.0` was published on 2026-12-21 from tag `v1.6.0` at commit `ed0e61f1a669b863ac3842e87422189833259b7d` through the controlled OIDC workflow with `pedrozappa` as operator; ADR-177 accepted Phase 35, ADR-178 selected the candidate, ADR-179 authorized publication and ADR-180 records the publication evidence. `1.5.0` and earlier releases remain available.

## [Unreleased]

No changes are recorded here yet.

## [1.9.4] - 2026-12-28

Published to npm on 2026-12-28 from tag `v1.9.4` at commit
`6431c4d97731ed4cf5ab541a61fe2b066baf231b` with integrity
`sha512-j8tIYLOohpsUesGM1rBeDXDZ/kO99zW+OW5DqKkplFzaqA0aSZBQaRhdm/WDkMbW++ak7uUczKmStsydoclU5A==` (ADR-205). ADR-204 records the dependency upgrade and corpus evidence; later publication evidence and the remaining prebuild coverage gap are recorded in ADR-205.

### Changed

- Upgraded the exact runtime pins to `tree-sitter-strudel@3.0.2` (`sha512-L+fNFMHy+1GiYFQhXPCYQnNpdwcZUFkpIr9QpPC0YqQkEedCMzasC8dGTvyKEAwIz8CjnCufeg6ET/W7ew5DBA==`) and `strudel-formatter@0.3.1` (`sha512-kfGYj32Or4n86RPmC9+ImXKA7kDn+/vMtehrOjtmF51flGzB7VwG6BMMv047we0kV4xADJIiHrigT4fipMoRqQ==`), both `AGPL-3.0-or-later`, resolving exactly one deduped parser in `package-lock.json`.
- Deliberately regenerated `validation/real-corpus.json` under `3.0.2`: catalog `strudel-1.3.0:983a9e82`, 484 examples, 484 clean parses, zero parser gaps, zero error or missing nodes, 1,805 symbols, 2,170 references, 291 unresolved references, 485 mini-notation arguments, 2,415 recovery AST nodes and zero range/incremental invariant failures. The former `filterHaps` (`%`) and `register` (`??`) gaps now parse cleanly.
- Replaced the former upstream-gap parser tests with clean-parse coverage for `%`, `??`, `&&`, `||`, `?.`, compound assignments, Unicode identifiers and the `assignment_expression.operator` anonymous child. No named node types were added; the ADR-141 stable syntax projection and formatting adapter are unchanged.

### Fixed

- Regenerated `validation/real-corpus.json` against the exact `tree-sitter-strudel@3.0.2` integrity after the intermediate `3.0.1` pin, resolving the CI corpus evidence drift check. No runtime dependency or behavior changed.

- Remediated an unavailable `json-buffer@3.0.2` dev-dependency tarball in `package-lock.json` by resolving to the healthy `3.0.1` release with identical integrity. No runtime dependency or behavior changed.

- Remediated two corrupted dev-dependency tarballs served by npm (`stream-parser@0.3.0` and `@eslint/config-helpers@0.3.0`) by advancing their lockfile resolutions to the healthy `0.3.1` releases with matching integrity, restoring clean `npm ci` in CI. No runtime dependency or behavior changed.

- Remediated `package-lock.json` dev-dependency resolution from the unavailable `trim-lines@3.0.2` tarball to `trim-lines@3.0.1` (same integrity, satisfies `^3.0.0`), restoring `npm ci` on clean checkouts and CI. No runtime dependency or behavior changed.

### Known issues

- Published `1.8.0` still pins `tree-sitter-strudel@2.2.1` and retains the accepted `%`, `??`, `&&`, `||`, `?.` and non-ASCII identifier gaps; those are closed only in this candidate.
- Conservative unresolved references (291 in the regenerated corpus), document-scoped rename, bounded on-demand workspace navigation and advisory performance measurements remain unchanged. No advertised capability, trigger character, configuration key, diagnostic code or supported platform changed.

## [1.8.0] - 2026-12-25

Published on 2026-12-25 from tag `v1.8.0` at commit `d48196197769f265a9e62fd25dc070c765de51e3` under ADR-192, ADR-193 and ADR-194 with `pedrozappa` as operator. Phases 37–41 are accepted as an additive MINOR on top of published `1.7.0`: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. Full user-facing notes are in `.github/RELEASE_NOTES_v1.8.0.md`. Published `1.7.0` and earlier releases remain immutable on `strudel-formatter@0.1.0`.

### Added

- Completed a sweep of upstream Strudel and the web REPL's language facts (ADR-187). The Hydra layer now covers all 52 `hydra-synth@1.4.0` GLSL functions — including `gradient()` and `.thresh()` — plus `o0`–`o3` and `s0`–`s3`. A separate curated offline layer adds missing generators, signals, REPL globals, shortcut methods and upstream-commit stepwise/dough names without new dependencies.
- Refined 22 shared signatures (arity extensions, options-object documentation and authoritative parameter names) and three upstream deprecations, plus single-argument Euclidean mini-notation documentation (ADR-188).
- Added 1,059 curated offline sample-name spellings for mini-notation completion and hover from pinned AGPL synth/soundfont sources and commit-pinned web-REPL JSON maps, with provenance and no new diagnostic code (ADR-189).
- Completed a full-repo audit remediation (ADR-190): fixed bare arrow-parameter body analysis, identifier initializers, skipped sub-expression inference, nested assignment planning, mid-word completion ranges, same-version `didChange` handling, a configuration-refresh crash path and unbounded stdin framing; removed measured quadratic offset-to-position hotspots; added workspace directory budgets, pinned sample-source digests with CI reproducibility check and advisory benchmark workloads.
- Remediated all four development-only npm advisories with scoped overrides (`ws@8.23.4`, `@typescript-eslint/typescript-estree` → `minimatch@11.0.23`) without changing direct dependency pins; `npm audit` now reports 0 vulnerabilities (ADR-191).

### Changed

- Upgraded exact runtime dependency `strudel-formatter` from `0.1.0` to `0.2.0`, aligning it with `tree-sitter-strudel@2.2.1` and `AGPL-3.0-or-later` and removing the nested parser `2.0.3` from the installed tree. Formatter exports, config defaults, diagnostic codes and well-formed output are unchanged; no adapter source change was needed.

## [1.7.0] - 2026-12-22

Published on 2026-12-22 from tag `v1.7.0` at commit `88bc8cabc4c11479818038b15ed9b31872977e36` under ADR-182, ADR-183 and ADR-185 with `pedrozappa` as operator. Phase 36 accepted the parser pin upgrade under ADR-182. This is an additive MINOR on top of published `1.6.0`: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. Full user-facing notes are in `.github/RELEASE_NOTES_v1.7.0.md`. Published `1.6.0` and earlier releases remain immutable on `tree-sitter-strudel@2.1.1`.

### Changed

- Upgraded the exact runtime parser pin from `tree-sitter-strudel@2.1.1` to `2.2.1` with `tree-sitter@0.25.1` unchanged. The `2.2.1` release declares `AGPL-3.0-or-later`, matching this project's licence, and keeps the `tree-sitter@^0.25.0` peer range.
- Deliberately regenerated `validation/real-corpus.json` under `2.2.1` to `strudel-1.3.0:e760e616` with 484 examples, 482 clean parses, the same two upstream gaps and two error nodes, 1,645 symbols and 329 unresolved references; parser facts, semantic facts and all range/incremental invariants are unchanged.

## [1.6.0] - 2026-12-21

Published on 2026-12-21 from tag `v1.6.0` at commit `ed0e61f1a669b863ac3842e87422189833259b7d` through the controlled OIDC workflow with `pedrozappa` as operator under ADR-177, ADR-178 and ADR-179. ADR-180 records the exact registry, provenance and smoke evidence. Phase 35 is accepted with the recorded evidence. This is an additive MINOR on top of published `1.5.0`: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. Full user-facing notes are in `.github/RELEASE_NOTES_v1.6.0.md`. Published `1.5.0` and earlier releases remain immutable.

### Added

- Pinned Strudel metadata moves to the 1.3.0/1.4.0 family: core, pattern, mini, transpiler, tonal, xen, draw, mqtt, serial and hydra at `1.3.0`; webaudio, midi, osc, soundfonts, csound, codemirror, web and repl at `1.4.0`. `@strudel/reference@1.2.2` remains the JSDoc source. All 19 sources have verified version, tarball integrity, AGPL-3.0-or-later licence and Codeberg provenance.
- The generated catalog is `strudel-1.3.0` and covers 62 new runtime Pattern methods, including `onSchedule`, `cycleStruct`, `flux`, `fTranspose`, `stackCut`, `superdirt`, `print` and `_print`. Methods removed from the runtime, such as `_density`, `_log2` and `delayspeed`, are no longer indexed.
- Hydra fact provenance moves to `@strudel/hydra@1.3.0` with no fact-surface change; Strudel runtime facts move to repl/web `1.4.0`, update the `s_polymeter` alias line and add the new `_print` widget.

### Changed

- The build-time extractor now rewrites both `@strudel/core` and `@strudel/pattern` source entry points for the 1.3.0 pattern split, applies the `@kabelsalat/web` rewrite only when installed, and recovers browser-only registrations from source lines. Extractor revision is 2.
- Corpus evidence was deliberately regenerated to `strudel-1.3.0:e760e616`: 1,645 symbols and 329 unresolved references, with unchanged parser facts and invariants.
- No advertised capability, trigger, configuration key, diagnostic code, severity, protocol field or supported platform changed. No Strudel package is imported by the published server.

## [1.5.0] - 2026-12-13

Published on 2026-12-13 from tag `v1.5.0` at commit `5ed9a785b98fb17f706e9eb9f440722d274f2039` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-169 accepted Phase 34, ADR-170 selected the exact candidate, ADR-171 authorized the controlled dispatch publication, ADR-172 recorded the exact local tag audit and ADR-173 records the registry, provenance and smoke evidence. This is an additive MINOR on top of published `1.4.0`: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. `1.4.0` and earlier releases remain available. Full user-facing notes are in `.github/RELEASE_NOTES_v1.5.0.md`.

### Added

- Language knowledge now covers the complete pinned Strudel 1.2.6 Pattern method inventory across all fifteen method-registering `@strudel` packages. The generated snapshot contains 1,242 symbols with 960 `patternMethod` facts and 666 tier-tagged runtime records; the method index serves 1,194 names including aliases (ADR-167).
- Inline visualizer variants `._spectrum()`, `._scope()`, `._pianoroll()`, `._punchcard()`, `._spiral()` and `._pitchwheel()` now have hover documentation derived from the authoritative base JSDoc and the official inline-visualizer convention.
- Documented methods from previously uninspected packages resolve as Pattern methods, including `.spectrum()`, `.scope()`, `.fscope()`, `.pianoroll()`, `.pick()`, `.scale()`, `.voicing()` and `.csoundm()`; instance-scoped methods such as `.struct()`, `.mask()`, `.hush()` and `.fmap()` are indexed too.
- Internal plain-value variants (`._add()`, `._mul()`, and similar generated forms) and other runtime methods such as `.fft()` receive explicit provenance-tagged hover facts. Names that do not exist on the pinned prototype, including `._fscope()`, `._sound()` and `._lpf()`, are deliberately not invented.

### Changed

- Twelve exact-pinned `@strudel@1.2.6` development dependencies were added as metadata inputs; all 16 sources have verified version, tarball integrity, AGPL-3.0-or-later licence and Codeberg provenance.
- Pattern method extraction now runs in an isolated child process using the ADR-124 resolution-hook path, with recorded source-module evidence for seven Node-incompatible registrations. The server itself performs no Strudel runtime import.
- Regenerated the catalog to `strudel-1.2.6:49c5ecf8`: corpus symbols rose from 1,563 to 1,646 and unresolved references fell from 416 to 328, with parser facts and invariants unchanged.
- Rebalanced completion to reuse the replacement range, cached immutable documentation and method records, and sorts only matching candidates. Measured `completion-medium` p50/p95/p99 is approximately 0.391/0.422/0.430 ms on Linux x64 with Node 26.14.0; only the `completion-medium` benchmark baseline was deliberately re-established with recorded evidence; the other 19 workloads are unchanged.
- No advertised capability, trigger, configuration key, diagnostic code, severity, protocol field or supported platform changed. Hydra facts remain in their own provenance-tagged layer published in 1.4.0.

## [1.4.0] - 2026-12-04

Published on 2026-12-04 from tag `v1.4.0` at commit `bd8b8784b3eff8d2fe2984ef0f28b142c44b5048` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-164 authorized the release, ADR-165 recorded the exact local tag audit and ADR-166 records the registry, provenance and smoke evidence. This is an additive MINOR: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. `1.3.0` and earlier releases remain available. Full user-facing notes are in `.github/RELEASE_NOTES_v1.4.0.md`.

### Added

- Hydra-aware language facts in `.strudel` buffers: completion, hover and signature help describe runtime-injected Hydra globals and chain methods, and recognised names no longer produce unknown-name findings (ADR-156–160).
- Offline Strudel runtime facts from pinned `@strudel/repl@1.3.0` and `@strudel/web@1.3.0` sources: `setCps`, `s_polymeter`, `rand`, widget methods and mini-notation string operations, with exact provenance and no runtime dependency (ADR-161–163).

### Changed

- Pattern return types and registered-global membership are derived from the pinned `@strudel/core@1.2.6` source during metadata generation, removing cascading `unknown-pattern-method` findings on valid chains (ADR-161). The generated snapshot remains `strudel-1.2.6`; `1.3.0` is published only for the runtime bundles used as facts.

### Known issues

- Runtime-injected Hydra and Strudel names still have no go-to-definition target. No client configuration is required for the new language facts.
## [1.3.0] - 2026-12-04

Published on 2026-12-04 from tag `v1.3.0` at commit `395b997b9e1f0540704e13fb08e05a15a8658f48` through the controlled OIDC workflow with `pedrozappa` as operator, driven by `scripts/publish-release.mjs`. ADR-153 authorized the release, ADR-154 recorded the exact local tag audit and ADR-155 records the registry, provenance and smoke evidence. `1.2.1` and earlier releases remain available. This is an additive MINOR: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. Full user-facing notes are in `.github/RELEASE_NOTES_v1.3.0.md`.

### Added

- Runtime-registered Strudel functions are indexed as Pattern methods from the integrity-checked pinned `@strudel/core@1.2.6` source. The generated snapshot carries 266 `patternMethod` facts covering controls and registered pattern functions such as `s`, `sound`, `gain`, `n`, `lpf`, `speed`, `stack` and `cat` (ADR-150).
- Selected `strudel-lsp-server@1.3.0`, tag `v1.3.0` and operator `pedrozappa` for a controlled OIDC release (ADR-151, ADR-153).
- Upgraded the candidate parser pin to exact `tree-sitter-strudel@2.1.1` to resolve CI corpus-evidence drift while keeping the ADR-141 compatibility projection and the stable `SyntaxKind` contract (ADR-152).

### Fixed

- Complete chained calls such as `note("c4 e4 g4").s("piano Trigger")` and `s("bd").gain(0.5).stack(s("hh")).slow(2)` no longer produce `unknown-pattern-method` or cascade unresolved types to downstream methods. Hover and signature help show the pinned documentation for those methods. Genuinely unknown methods still produce a finding; no capability, configuration key, diagnostic code or severity changed (ADR-150).

### Changed

- Regenerated `src/languageDatabase/generated.ts` and `validation/real-corpus.json`. Unresolved corpus references fell from 1,254 to 844 and mini-notation arguments rose from 369 to 437; parser facts and all range/incremental invariants are unchanged. Historical phase and release evidence remains point-in-time and is not rewritten (ADR-150).
- Upgraded the working-tree parser pin to exact `tree-sitter-strudel@2.1.1` to resolve CI corpus drift; the ADR-141 compatibility projection and published `1.2.x` pins are unchanged (ADR-152).
- The fix applies to published `1.2.0` and `1.2.1` behaviour, which remains immutable; the correction is released as a new `1.3.0` version through the controlled tag-gated workflow (ADR-150, ADR-151, ADR-153).
- Published `1.2.x` artifacts retain `tree-sitter-strudel@2.1.0`; only `1.3.0` uses `2.1.1` (ADR-152).

## [1.2.1] - 2026-12-02

Published on 2026-12-02 from tag `v1.2.1` at commit `28ee90d6e9ebf772dcbf0d08fc88ada655ec6072` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-146 authorized the release, ADR-147 records the exact tag audit and ADR-148 records the registry, provenance and smoke evidence. `1.2.0` and earlier releases remain available. This PATCH changes no advertised capability, trigger character, configuration key, diagnostic code, severity vocabulary, supported platform, Strudel snapshot or runtime dependency. Full user-facing notes are in `.github/RELEASE_NOTES_v1.2.1.md`.

### Added

- User-facing documentation published since `1.2.0`: `USER_MANUAL.md`, `NEOVIM.md`, `EDITOR_SETUP.md`, `EXAMPLES.md`, `FORMATTING.md`, `CONTRIBUTING.md`, `LSP_PROTOCOL.md`, `KNOWN_ISSUES.md`, `RELEASES.md` and the documentation index.
- Contract tests pin the new documentation and the roadmap archive boundary.

### Changed

- `README.md` now links to the user manual, Neovim guide, other-editors cookbook, contributing guide and documentation index without carrying release-process detail.
- The live roadmap was archived and replaced with a forward-looking plan; the dependency-coverage check prevents duplicating parser or formatter work.
- A lockfile-only development dependency remediation is recorded under ADR-145; no published runtime artifact is affected.

## [1.2.0] - 2026-12-02

Published on 2026-12-02 from tag `v1.2.0` at commit `9b04d49b406c14153ec4325be59086b6d5ea6e2d` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-142 authorized the release, ADR-143 records the exact tag audit and ADR-144 records the registry, provenance and smoke evidence, including the transient registry-visibility race after a successful publish. `1.1.0` and earlier releases remain available. This is an additive MINOR: the advertised capability matrix, configuration keys and defaults, diagnostic codes and supported platform floor are unchanged. Full user-facing notes are in `.github/RELEASE_NOTES_v1.2.0.md`.

### Added

- Selected `strudel-lsp-server@1.2.0`, tag `v1.2.0` and operator `pedrozappa` for a controlled OIDC release (ADR-142).
- Adopted `strudel-formatter@0.1.0` as an exact registry dependency for whole-document and range formatting, with capability advertisement gated on the formatter loading, formatter error handling through the LSP console and protocol tests for option propagation, Unicode/CRLF positions, stale versions, cancellation and concurrency (ADR-139, ADR-140).

### Changed

- Formatting output now matches `createFormatter` for the supplied source and options; range requests return whole-document edits from `formatter.formatRange` until a verified diff allows narrowing. Published `1.1.0` behaviour is unchanged.
- The interim CI checkout and local-path staging for the formatter were removed; installs now use the exact npm release (ADR-140). The `formatting-medium` benchmark baseline remains deliberately regenerated for the formatter workload under ADR-139.
- Upgraded the parser pin to exact `tree-sitter-strudel@2.1.0` and projected its new mini-notation CST nodes out of the stable syntax contract; regenerated corpus evidence and reran parser, compatibility, package and benchmark gates without vendoring the grammar (ADR-141).

## [1.1.0] - 2026-11-29

Prepared as the exact `1.1.0` release candidate for tag `v1.1.0` under ADR-136; not tagged or published at the time this section was written. The exact candidate was subsequently published through the controlled OIDC workflow and verified under ADR-138. Additive MINOR and PATCH entries below are selected for this release. Research-only ADRs listed under Changed are documentation outcomes and add no capability. Full user-facing notes are in `.github/RELEASE_NOTES_v1.1.0.md`.

### Added

- Selected `strudel-lsp-server@1.1.0`, tag `v1.1.0` and operator `pedrozappa` for a controlled OIDC release of the accumulated additive MINOR and PATCH work (ADR-136).
- Static `$:` active-pattern markers in document symbols and hover, inferred from the labelled pattern expression without claiming playback, scheduler, mute or solo state (ADR-087).
- Pinned scale-type completion and hover in explicit `scale("…")` mini notation, derived only from Strudel 1.2.6 metadata; documented note tokens are not filtered by an observed scale (ADR-090).
- Mini-notation analysis for untagged, substitution-free backtick templates, using exact ranges between delimiters; `${...}` substitutions remain ordinary JavaScript and no capability or diagnostic-code contract changes (ADR-093).
- Capability-negotiated document pull diagnostics using the existing provider and full reports; push diagnostics remain the fallback for clients that do not advertise `textDocument.diagnostic` (ADR-096).
- Capability-negotiated semantic-token range and delta requests backed by the existing token provider and a bounded, document-scoped result-id cache; unchanged full-document tokens remain the fallback (ADR-097).
- The provider-computed innermost call range in signature-help responses as an additive JSON-RPC property, with a nested-call stdio regression and no capability, trigger or setting change (ADR-102).
- Authoritative optional/rest markers and generated signatures in the pinned metadata snapshot, with structural overload grouping, curated precedence and all-curated-overload resolve documentation (ADR-109).
- Provenance-backed curated signatures for high-frequency globals and Pattern methods from pinned official Strudel source and documentation, with declared zero-argument signature support and deliberately uncurated implementation-inferred contracts (ADR-110).

### Changed

- Bumped `package.json` and the two root version fields in `package-lock.json` to `1.1.0` and added candidate-only release notes without changing dependencies, runtime requirements, the file allowlist or the parser and metadata pins (ADR-136).
- Recorded the exact local `v1.1.0` tag audit and exact `npm-release` tag policy for commit `3194bdb` without pushing the tag, starting the workflow or changing registry state (ADR-137).
- Published the audited tag through unchanged workflow run `46305978190` with OIDC provenance and recorded independent registry, signature, tarball, install and stdio evidence (ADR-138).
- Recorded that eval/hush code lenses fail the Phase 28 command-contract gate; no provider, command or runtime execution was added (ADR-095).
- Recorded the Phase 29 review of the remaining deferred providers; none met the usefulness-and-safety gate, so no capability, trigger character or protocol handler was added (ADR-098).
- Profiled parser-dominant incremental edits and replaced repeated per-node text scans with an ephemeral per-document line index, preserving UTF-16 ranges without changing the parser, capabilities or benchmarks (ADR-104).
- Added advisory layer workloads for relative import-path completion and document highlights, reporting p50/p95/p99 without changing the committed 20-workload baseline (ADR-105).
- Refreshed VS Code and Neovim smoke evidence against the installed public `1.0.0` package, exercising all four ADR-077 additions while keeping client configuration outside the published server (ADR-106).
- Reconciled current-state documentation and the `documentHighlight` source comment with the published v1 surface and current 239-test suite while preserving historical release evidence.
- Accepted Phase 29 under ADR-107, marking all nine tasks and five exit criteria complete without selecting a version, tag, release section or publication.
- Authorized Phases 30 and 31 for `v1.1.0` roadmap work under ADR-108 without accepting either phase or authorizing a release.
- Recorded a research-only gate for bounded numeric constant folding and evaluable mini-notation ASTs: folding is deferred, the recovery AST stays syntax-only, and no evaluator, capability, diagnostic or configuration was added (ADR-111).
- Recorded a research-only gate for unresolved-value diagnostics: bounded local declarations remain resolution facts, no closed-world contract exists, and no diagnostic, severity, quick fix or configuration was added (ADR-112).
- Recorded a research-only gate for dynamic sample keys: computed, numeric, spread and incomplete keys remain silent, and no catalog, inference rule, diagnostic or configuration was added (ADR-113).
- Recorded a research-only gate for bounded cross-file rename: navigation facts fail the multi-file safety contract, rename remains document-scoped, and no workspace edit, capability or configuration was added (ADR-114).
- Recorded a research-only gate for bounded cross-file call hierarchy: navigation locations are not call edges, per-document token and repeated-scan-cost evidence is missing, call hierarchy remains document-local, and no cross-file edge, capability or configuration was added (ADR-115).
- Recorded a research-only gate for workspace symbol relevance ranking: the existing matching, ordering and 500-result cap remain unchanged, no deterministic locale-independent editor-workload-backed ranking exists, and no capability or configuration was added (ADR-116).
- Recorded a research-only gate for verified mini-notation step semantic tokens: source-local keys and metadata-backed notes do not justify a legend change, unknown samples and runtime pitch remain uninferred, and no capability or configuration was added (ADR-117).
- Recorded a research-only gate for additional inlay-hint types and resolve-token enrichment: hints stay opt-in and type-only, resolve enrichment stays limited to validated current-snapshot tokens, stale tokens remain inert, and no capability or configuration was added (ADR-118).
- Recorded a research-only gate for causal diagnostic suppression and additional quick fixes: current suppression and the four structural mini fixes remain unchanged, no before/after fixtures prove cascade or stale-edit safety, and no diagnostic code, severity, quick fix or configuration was added (ADR-119).
- Verified all five Phase 30 exit criteria under ADR-120 without accepting Phase 30, selecting `v1.1.0` as a release, bumping the version, tagging or publishing.
- Recorded an unexposed multi-snapshot metadata design under ADR-121 covering snapshot identity, provenance, compatibility-setting shape, selection scope and fallbacks without changing metadata, configuration, capabilities or release state.
- Recorded the upstream parser-gap revisit under ADR-122: pinned `tree-sitter-strudel@2.0.3`, closed the `//`-inside-strings gap, regenerated corpus evidence with two remaining upstream gaps and rerun parser, compatibility, package and benchmark gates without vendoring the grammar or authorizing a release.
- Recorded advisory platform evidence under ADR-123: manual-dispatch clean-install, parser-prebuild and stdio checks passed on Linux arm64, macOS x64 and Windows arm64 with Node 24 and 26 without expanding the supported matrix or authorizing a release.
- Recorded Node-compatible runtime-extraction research under ADR-124: a narrow build-time ESM resolution path can read pinned Strudel runtime facts without the browser IIFE, but no extractor, runtime import, metadata change or capability is added (ADR-124).
- Recorded `npm-release` tag-policy preflight under ADR-125: no exact `v1.1.0` tag policy exists, so operator action is required before any future controlled publish; no workflow, environment, tag or registry change was made (ADR-125).
- Recorded the published-package evidence review under ADR-126: retained the minimal allowlist and npm provenance, recorded built-in SBOM and GitHub attestation options, and made no package, workflow, dependency or release change (ADR-126).
- Rechecked the ADR-089 TypeDoc backport removal gate: PR #3151 remains open, npm `latest` remains `0.28.20`, and the local patch and scoped override stay with no dependency or toolchain change. A read-only daily watch now reports when the upstream release gate is met (ADR-127).
- Recorded the Phase 31 legacy-prototype disposition: quarantined `client/` and `server/` in place to preserve smoke-harness dependency, audit evidence and historical reference, with no file deletion, move or workflow change (ADR-128).
- Verified the Phase 31 dependency-audit policy: runtime audit blocking, full audit advisory and prototype client audit blocking in both workflows, with zero findings and no policy change (ADR-129).
- Reconfirmed the ADR-089 TypeDoc backport removal gate: PR #3151 remains open, npm `latest` remains `0.28.20`, and the local patch, scoped override and daily watch stay unchanged (ADR-130).
- Replaced the TypeDoc API generator with typeref@0.2.0, removing the local minimatch backport, scoped override, patch script and obsolete watch without changing capabilities or published artifacts (ADR-131).
- Verified all five Phase 31 exit criteria under ADR-132 without accepting Phase 31, selecting `v1.1.0` as a release, bumping the version, tagging or publishing.
- Synced the lockfile with the already-declared Oxc parser `riscv64` GNU optional binding and added a regression test; no dependency version or manifest changed (ADR-132).
- Accepted Phase 30 under ADR-133 without accepting Phase 31, selecting `v1.1.0` as a release, bumping the version, tagging or publishing.
- Accepted Phase 31 under ADR-134 without selecting `v1.1.0` as a release, bumping the version, tagging, publishing, exposing a compatibility setting or expanding the support matrix.
- Added provenance-backed documented sound examples after local keys and injected catalog records for mini-notation completion and hover, with no diagnostics, capabilities, metadata, grammar or release change (ADR-135).

### Fixed

- Replaced the accepted TypeDoc/minimatch development advisory with a scoped override and local backport of TypeDoc PR #3151 (ADR-089); runtime dependencies are unchanged.
- Refreshed the committed real-corpus evidence after ADR-087's `activePattern` symbols so `npm run validate:corpus` passes again; historical phase totals remain unchanged (ADR-094).
- Captured the expected TypeDoc unsupported-shape negative-test stderr instead of printing it during validation.
- Kept workspace symbols, relative import-path completion and cross-file navigation synchronized with `workspace/didChangeWorkspaceFolders` through the existing bounded scan, without a watcher, index or capability change (ADR-103).
- Made workspace-symbol result ordering locale-independent by replacing host-locale comparison with code-unit comparison, preserving subsequence matching and the result limit (ADR-116).

## [1.0.0] - 2026-11-28

Published on 2026-11-28 from tag `v1.0.0` at commit `447736d3d1664e34d17e9fe6b5394e64f4327518` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-083 records the exact local-tag audit, ADR-084 records the exact publication authorization, and ADR-085 records the registry identity, signatures, SLSA v1 provenance, tarball identity, clean installs and installed stdio handshake. See ADR-081, ADR-082 and `.github/RELEASE_NOTES_v1.0.0.md` for the candidate and release contract.

### Added

- ADR-077 v1 capabilities are advertised under ADR-082: mini-notation step completion and hover from source-local literal sample keys and pinned metadata, bounded relative `.strudel` import-path completion, pinned deprecation metadata in completion/resolve/hover, and resolved-symbol `documentHighlight`.
- Phase 26 and 27 release-readiness contract tests for the re-frozen capability matrix, deliberately unsupported providers, configuration schema, diagnostic-code identity, controlled release workflow, compatibility scope, candidate policies, exact local-tag audit and exact publication authorization under ADR-077 through ADR-084.

### Changed

- Controlled release validation now mirrors the full CI correctness, focused-suite, corpus, package, consumer-install, audit and benchmark gates.
- Dependency, licence, provenance and secret audits were repeated on the candidate tree with zero findings; see ADR-079. ADR-083 repeats the full set on the exact local tag with zero findings.
- Package allowlist, SBOM deferral, support guidance and advisory performance policy were confirmed without changes; see ADR-080. ADR-083 repeats package, consumer and advisory benchmark verification on the exact local tag.

### Known issues

- The initial publish job was blocked because the `npm-release` environment lacked an exact `v1.0.0` tag policy. The policy was added and the failed job was rerun; the immutable artifact and candidate commit were not changed.
- Accepted upstream parser gaps and the conservative unresolved-reference baseline remain unchanged from `0.5.0`.
- Post-v1 candidates such as pull diagnostics, `$:` active-pattern semantics, unknown-sample diagnostics and code lens are not part of the v1 matrix.

## [0.5.0] - 2026-11-27

Published on 2026-11-27 from tag `v0.5.0` at commit `51f2aa511028a970a92c62e43efdabf141d0b0e9` through the controlled OIDC workflow with `pedrozappa` as operator. ADR-076 records the exact registry identity, signatures, SLSA v1 provenance, clean-install and installed stdio evidence.

### Added

- Phase 23 editor ergonomics and navigation under ADR-073: folding ranges, selection ranges, opt-in type inlay hints, completion resolution, range formatting, call hierarchy, `workspaceSymbol/resolve`, conservative `refactor.extract` and bounded cross-file definition and references from explicit relative `.strudel` imports.
- Phase 24 real-corpus benchmark workloads under ADR-074, using a deterministic sample of pinned `@strudel/reference@1.2.2` JSDoc examples with verified tarball, integrity, repository, licence and corpus hash. No example text is copied into the package.
- Opt-in local timing under `src/performance/` for tests and benchmarks, with a no-op production default and no telemetry, user-facing setting, environment variable, network call or stored log.
- Focused semantic and rapid-edit regression coverage for declaration-identity reuse, type-preserving initializer edits, type-changing rebuilds and timing counts.

### Changed

- Global declaration symbol IDs now depend on declaration identity and order instead of statement text. Unchanged statements are reused only when a changed declaration's inferred type and signature remain the same; inferred-type or signature changes, multiple changed declarations, declaration identity/order changes and catalog-version changes force a conservative rebuild.
- The layer benchmark baseline now records 20 workloads, including two real-corpus workloads, with p50/p95/p99 targets derived from the recorded linux-x64 environment.
- Performance thresholds remain advisory in CI. The recorded hardware-specific baseline and installed-binary report are documented in `docs/PERFORMANCE.md`; correctness remains gated by the normal validation suite.

### Known issues

- The accepted upstream `tree-sitter-strudel@2.0.2` grammar gaps and conservative unresolved-reference baseline from `0.4.0` remain unchanged.
- Phase 24 timing and benchmark evidence are advisory local measurements, not editor-latency guarantees or production telemetry.
- The initial publish job was blocked because the `npm-release` environment lacked an exact `v0.5.0` tag policy; the policy was added and the job rerun successfully. The published artifact and immutable release were not modified afterwards.

## [0.4.0] - 2026-11-27

### Added

- Phase 20 semantic depth under ADR-068: unambiguous generated synonyms are resolved as aliases, sample names resolve only from explicit catalog metadata, and conservative receiver usage can infer `Pattern` parameters.
- Additive `SemanticSignature` data with user-facing curated signatures, an overload-capable model, optional/rest parameters and user-defined function signatures; signature help now returns multiple signatures with an `activeSignature`.
- Focused parser-independent semantic, metadata alias/signature and multi-signature provider tests, plus compatibility-contract and rename-range checks for the deliberate corpus baseline.
- Phase 21 adds a Strudel-owned mini-notation recovery AST under ADR-069: nested groups, operator targets and explicit empty/incomplete/error states with absolute ranges that survive incremental reuse. Hover reports structured nodes and exact delimiters; completion offers pinned mini operators on their exact ranges.

### Changed

- `validation/real-corpus.json` was regenerated deliberately with catalog hash `strudel-1.2.6:0243e023`, 726 symbols, 1,277 unresolved references and 364 mini-notation arguments; parser, invariant and parser-gap totals are unchanged. The remaining unresolved categories are documented in ADR-068.
- Callable signatures compare structurally during return-type combination, so equivalent user signatures do not collapse inferred return types to `Unknown`.
- `validation/real-corpus.json` was regenerated again to record 2,034 additive mini-notation AST nodes across the unchanged 364 arguments; all other corpus totals, invariant checks and parser gaps are unchanged. Diagnostics codes and LSP capabilities remain unchanged.

### Fixed

- Corrected curated `s` and `Pattern.euclid` signatures to their user-facing arity: `n`/`gain` are control names and the registered `pat` parameter is the injected method receiver.
- Signature help now uses alias names in labels, suppresses catalog fallback for shadowed builtins, clamps the active parameter for rest signatures, preserves generated documentation in curated signatures, falls back on empty curated signature arrays and reads user rest parameters from the pinned grammar's `error`-node shape.
- Definition and rename ranges for default and rest parameters cover only the identifier; ambiguous or conflicting receiver methods no longer infer `Pattern` parameters.
- Hardened the controlled release workflow with a bounded registry-visibility wait before post-publication install and signature checks, preventing npm propagation lag from marking a successful publish as failed. See ADR-070.

### Known issues

- Seven pinned documentation examples still expose two upstream `tree-sitter-strudel@2.0.2` grammar gaps: `%` modulo in JavaScript expressions and `//` inside string literals. The grammar is not vendored or patched.
- Strudel version selection remains deferred, and the narrow configuration surface does not expose internal engine settings.
- Incremental semantic reuse is statement-level. The mini-notation AST is recovery-oriented and structural, not a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity and random outcomes remain unmodelled.
- The 1,277 unresolved corpus references remain a conservative baseline because runtime globals and sample names are outside the pinned metadata; they are not speculative diagnostics.

## [0.3.0] - 2026-11-27

### Added

- ADR-063 records the initial v1 stability contract: package, transport, runtime and platform support, capability baseline, diagnostics settings and codes, parser/metadata pins, known limitations, additive candidates, standing non-goals and SemVer rules. The roadmap's Phase 16 charter is complete; later phases may extend the contract before Phase 26 freezes it.
- ADR-064 records the Phase 17 package-content, support-guidance and SBOM decisions: the npm allowlist stays minimal, README documents privacy-preserving problem reports, and SBOM generation is deferred to the Phase 26 review. Documentation-contract tests cover the recorded decisions.
- ADR-065 closes Phase 18 compatibility: Strudel `1.2.6` is named as the supported language snapshot, the two upstream `tree-sitter-strudel@2.0.2` grammar gaps and the 1,308 unresolved corpus references are accepted baselines, and explicit Strudel/parser/Node update triggers, corpus/compatibility reruns and SemVer rules are recorded. The refreshed corpus report is byte-identical and compatibility-contract tests cover the pins and matrix.
- ADR-066 records the exact Phase 19 publication authorization for `strudel-lsp-server@0.3.0`, tag `v0.3.0` and operator `pedrozappa`, including the requirement to preserve the published `0.2.0` release body as historical evidence.
- ADR-067 records the controlled workflow run, registry identity, signatures, SLSA provenance, tarball identity, fresh local and global installs, installed stdio handshake and GitHub release evidence for the published `0.3.0`.

### Changed

- Bumped the package version to `0.3.0` without changing dependencies, runtime requirements, the published file allowlist or the parser and metadata pins.
- Added version-specific release notes for `0.3.0` so `.github/RELEASE_TEMPLATE.md` remains the immutable published `0.2.0` release body.

### Fixed

- Made `npm run verify:release` idempotent after publication: unpublished candidates keep pack/publish dry-run parity, while published versions compare the local tarball with registry identity instead of calling `npm publish --dry-run` again. See ADR-062.

### Known issues

- Seven pinned documentation examples expose two upstream `tree-sitter-strudel@2.0.2` grammar gaps: `%` modulo in JavaScript expressions and `//` inside string literals. The grammar is not vendored or patched.
- Strudel version selection remains deferred; the narrow configuration surface does not expose internal engine settings.
- Incremental semantic reuse is statement-level, mini-notation tokenization is lexical rather than a full recovery parser, and platforms outside the validated matrix are best-effort.
- The immutable `0.3.0` tarball contains the candidate README that names `0.2.0` as the latest published version; the repository README was corrected after publication. The workflow's final verification step failed transiently with `ETARGET` during registry propagation; independent post-publication checks passed and no republish was attempted.

## [0.2.0] - 2026-11-27

### Added

- Focused diagnostics configuration through standard `workspace/configuration` and `workspace/didChangeConfiguration`: a global enable flag, per-code severity overrides including `off`, and unchanged defaults when no settings are supplied. Quick fixes follow the resulting diagnostics.
- A bounded soak/lifecycle suite covering rapid edits, stale-version suppression, repeated initialize/shutdown cycles and advisory RSS observation, with no production telemetry.
- A separate advisory installed-binary benchmark that packs and installs the server offline, measures one JSON-RPC document-symbol workload through the installed bin and records p50/p95/p99 in `benchmarks/end-to-end.json` without changing the layer-level baseline.
- Local VS Code and Neovim LSP smoke clients with all client configuration outside the server core; passing behaviours are recorded in `validation/client-smoke.json` and no editor dependency was added to the published package.
- The `0.2.0` release gate passed 86 tests, including configuration, LSP filesystem, protocol, soak, two-client evidence and Phase 15 publication-evidence contract checks.

### Changed

- Hardened workspace-symbol discovery to reject symlinks, unsafe entry names and paths outside the normalized root, skip unreadable or oversized files, enforce depth and file-count limits, and return locale-independent deterministic results. Open-document overrides remain unchanged.
- Removed the repository `.npmrc` after verifying clean consumer and development installs with `legacy-peer-deps=false`; added `npm run verify:consumer` for isolated install and stdio verification.
- Isolated npm cache writes during package packing so `make verify-all` no longer depends on a writable global cache; added `npm run verify:contents` with the existing tarball allowlist assertion and preserved offline install verification.
- Bumped the package version to `0.2.0` without changing dependencies, runtime requirements, the published file allowlist or the parser and metadata pins.

### Known issues

- Seven pinned documentation examples expose two upstream `tree-sitter-strudel@2.0.2` grammar gaps: `%` modulo in JavaScript expressions and `//` inside string literals. The grammar is not vendored or patched here.
- Strudel version selection remains deferred; the narrow configuration surface does not expose internal engine settings.
- Incremental semantic reuse is statement-level, mini-notation tokenization is lexical rather than a full recovery parser, and platforms outside the validated matrix are best-effort.

## [0.1.0] - 2026-11-27

### Added

- Editor-agnostic stdio LSP server with conservative diagnostics, position-aware completion, hover documentation and signature help backed by pinned Strudel metadata.
- Definition, references, document symbols and bounded on-demand workspace symbols with open-document overrides.
- Rename, mini-notation quick fixes and a conservative `refactor.inline` code action for single-use literal constants.
- Semantic tokens and indentation-only formatting driven by standard LSP formatting options.
- Mini-notation tokens, structural diagnostics and hover derived from the pinned `@strudel/mini@1.2.6` lexical model.
- Deterministic performance harness with 18 workloads and advisory p50/p95/p99 regression checks.
- Offline tarball and installed-executable verification via `npm run verify:package`, plus a clean-install compatibility workflow across the required platforms.
- Deterministic corpus validation over 484 pinned documentation examples and raw stdio protocol robustness tests.
- Controlled tag-gated release workflow with approval environment, OIDC trusted publishing and `npm run verify:release` dry-run parity checks.

### Changed

- Set the first public version to `0.1.0` with `vX.Y.Z` tags and a pre-1.0 SemVer policy.
- Declared Node.js 24/26 with npm 11 support and documented the required Linux x64, macOS arm64 and Windows x64 validation matrix.
- Pinned the language database to `@strudel/core`, `@strudel/mini` and `@strudel/transpiler` `1.2.6`, with `@strudel/reference` `1.2.2` for JSDoc metadata; no custom Strudel version selection is exposed.
- Changed the project licence to AGPL-3.0-only to align with the pinned AGPL-only parser and extended package verification to check the installed licence.
- Replaced the stale prototype README with authoritative npm package documentation and accurate repository/homepage/bugs metadata, covered by a package metadata contract test.
- Added GitHub Actions CI for verification, packaging, benchmark execution and dependency auditing.
- Upgraded prototype client `glob` to `14.0.6` and refreshed its lockfile to clear dependency advisories.

### Fixed

- Fixed Windows package verification to invoke `npm.cmd` through the platform shell.
- Rejected stale document versions at the scheduling boundary so an older edit cannot overwrite a newer analysis.
- Fixed Node 24 test discovery by passing quoted compiled test globs instead of bare directories.

### Known issues

- Seven pinned documentation examples expose two upstream `tree-sitter-strudel@2.0.2` grammar gaps: `%` modulo in JavaScript expressions and `//` inside string literals. The grammar is not vendored or patched here.
- In `0.1.0`, there is no custom configuration channel; diagnostic overrides and Strudel version selection remain deferred.
- Incremental semantic reuse is statement-level, and mini-notation tokenization is lexical rather than a full recovery parser. Platforms outside the validated matrix are best-effort.
