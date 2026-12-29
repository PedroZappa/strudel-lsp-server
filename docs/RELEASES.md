# Release and Migration Index

A short map of published versions, their notes and the upgrade points that matter to users. Full detail is in [CHANGELOG.md](../CHANGELOG.md) and the versioned release notes.

Published versions are immutable. Corrections use a new version through the same tag-gated workflow; no published artifact is replaced. `dist-tags.latest` follows the controlled publish itself, not a manual retag.

## Published `1.9.4` (2026-12-28)

Version `1.9.4` is the latest published npm release, published from tag `v1.9.4` at commit `6431c4d97731ed4cf5ab541a61fe2b066baf231b` (ADR-205). It carries the exact pins `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1` under ADR-204, closes the former upstream operator and Unicode-identifier gaps, and deliberately regenerates `validation/real-corpus.json` to 484 clean parses and zero parser gaps. `tree-sitter-strudel@3.0.2` ships `linux-x64` and `linux-arm64` prebuilds; macOS and Windows `--ignore-scripts` prebuild coverage remains open (see `KNOWN_ISSUES.md`).

## Published versions

| Version | Published  | Notes                                                                                          | Summary                                                                                                                                                      |
| ------- | ---------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `0.1.0` | 2026-11-27 | [Changelog](../CHANGELOG.md#010---2026-11-27)                                                  | First public release: core language server and stdio transport.                                                                                              |
| `0.2.0` | 2026-11-27 | [Release body](../.github/RELEASE_TEMPLATE.md) · [Changelog](../CHANGELOG.md#020---2026-11-27) | Focused `strudelLsp.diagnostics` configuration and hardened workspace-symbol discovery.                                                                      |
| `0.3.0` | 2026-11-27 | [Release notes](../.github/RELEASE_NOTES_v0.3.0.md)                                            | Semantic depth, signature metadata and aliasing.                                                                                                             |
| `0.4.0` | 2026-11-27 | [Release notes](../.github/RELEASE_NOTES_v0.4.0.md)                                            | Additional signatures and conservative completion/hover improvements.                                                                                        |
| `0.5.0` | 2026-11-27 | [Release notes](../.github/RELEASE_NOTES_v0.5.0.md)                                            | Folding, selection ranges, inlay hints, completion resolution, range formatting, call hierarchy, workspace-symbol resolve and bounded cross-file navigation. |
| `1.0.0` | 2026-11-28 | [Release notes](../.github/RELEASE_NOTES_v1.0.0.md)                                            | First stable v1 contract; source-local mini-notation steps, relative import-path completion, deprecation metadata and document highlights advertised.        |
| `1.1.0` | 2026-11-29 | [Release notes](../.github/RELEASE_NOTES_v1.1.0.md)                                            | Additive negotiated pull diagnostics, semantic-token range/delta and signature-help response range.                                                          |
| `1.2.0` | 2026-12-02 | [Release notes](../.github/RELEASE_NOTES_v1.2.0.md)                                            | Formatter-backed whole-document and range formatting; parser pin `2.1.0`.                                                                                    |
| `1.2.1` | 2026-12-02 | [Release notes](../.github/RELEASE_NOTES_v1.2.1.md)                                            | Documentation-only PATCH; no contract or runtime-dependency change.                                                                                          |
| `1.3.0` | 2026-12-04 | [Release notes](../.github/RELEASE_NOTES_v1.3.0.md)                                            | Runtime-registered Pattern-method resolution; parser pin `2.1.1`.                                                                                            |
| `1.4.0` | 2026-12-04 | [Release notes](../.github/RELEASE_NOTES_v1.4.0.md)                                            | Offline Hydra and Strudel runtime facts; authoritative Pattern return types and registered globals.                                                          |
| `1.5.0` | 2026-12-13 | [Release notes](../.github/RELEASE_NOTES_v1.5.0.md)                                            | Complete pinned Strudel 1.2.6 Pattern method inventory across all fifteen method-registering packages; no contract change.                                   |
| `1.6.0` | 2026-12-21 | [Release notes](../.github/RELEASE_NOTES_v1.6.0.md)                                            | Strudel 1.3.0/1.4.0 metadata upgrade with 62 added Pattern methods; no contract change.                                                                      |
| `1.7.0` | 2026-12-22 | [Release notes](../.github/RELEASE_NOTES_v1.7.0.md)                                            | Parser pin upgraded to `tree-sitter-strudel@2.2.1` with sequenced Euclidean support; no contract change.                                                     |
| `1.8.0` | 2026-12-25 | [Release notes](../.github/RELEASE_NOTES_v1.8.0.md)                                            | Full web-REPL Hydra/Strudel facts, curated sample names, formatter `0.2.0`, audit remediation; no contract change.                                           |
| `1.9.4` | 2026-12-28 | [Changelog](../CHANGELOG.md#194---2026-12-28)                                                  | Parser `3.0.2` and formatter `0.3.1` pins; closes `%`, `??`, `&&`, `                                                                                         |     | `, `?.` and Unicode identifier gaps; no contract change. |

The latest published release is `1.8.0`. Pin an exact version for reproducible installs.

`1.6.0` was published on 2026-12-21 from the immutable `v1.6.0` tag under ADR-177, ADR-178 and ADR-179, with notes in `.github/RELEASE_NOTES_v1.6.0.md`. It carries the Strudel 1.3.0/1.4.0 metadata upgrade from ADR-175 and the `strudel-1.3.0:e760e616` catalog; ADR-180 records the exact publication evidence. Published `1.5.0` continues to describe the `strudel-1.2.6:49c5ecf8` catalog. `1.7.0` was published on 2026-12-22 from the immutable `v1.7.0` tag under ADR-182, ADR-183 and ADR-185, carrying the `tree-sitter-strudel@2.2.1` parser pin from ADR-181. ADR-184 corrected the post-publish visibility-wait timeout in the release workflow. `1.8.0` was published on 2026-12-25 from the immutable `v1.8.0` tag under ADR-192, ADR-193 and ADR-194, with ADR-125 exact tag-policy preflight id `72589183`; it carries the full web-REPL fact sweep, curated sample-name layer, formatter `0.2.0`, audit fixes and scoped dev overrides.

`1.5.0` was published on 2026-12-13 from the immutable `v1.5.0` tag under ADR-170 and ADR-171; ADR-172 records the exact tag audit and ADR-173 records the publication evidence. The earlier candidate-only statements were reconciled after publication and do not affect the immutable tarball.

## Migration notes

### To `1.9.4` (working-tree candidate) from `1.8.x`

- The exact runtime pins move to `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1`, with `tree-sitter@0.25.1` unchanged and one deduped parser resolution.
- `%` modulo, `??` nullish coalescing, `&&`, `||`, `?.`, compound assignments and Unicode identifiers parse cleanly; `assignment_expression` exposes the required `operator` child. The 484 pinned documentation examples now parse with zero errors and zero parser gaps.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot changed. Published `1.8.0` remains immutable on `2.2.1` / `0.2.0`; no publication of `1.9.4` is recorded.

### To `1.8.0` from `1.7.x`

- The runtime formatter pin moves from `strudel-formatter@0.1.0` to `0.2.0`, aligning with `tree-sitter-strudel@2.2.1` and `AGPL-3.0-or-later`; well-formed formatting output, formatter options and diagnostic codes are unchanged.
- Offline language facts expand to the full `hydra-synth@1.4.0` surface (`gradient()`, `.thresh()`, `s0`–`s3`), missing web-REPL names and 1,059 name-only curated sample spellings for mini-notation completion and hover. No `unknown-sample` diagnostic is introduced; curated sample names are spelling suggestions, not runtime availability claims.
- Semantic analysis and completion latency improve through cached line indexes, global scope indexes and hoisted completion ranges; stdin framing, workspace directory budgets and configuration-refresh rejection handling are hardened.
- Scoped development-only `overrides` clear all npm advisories without changing runtime dependencies or direct pins. No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot changed. Published `1.7.x` artifacts remain immutable.

### To `1.7.0` from `1.6.x`

- The runtime parser pin moves from `tree-sitter-strudel@2.1.1` to `2.2.1`, accepting sequenced Euclidean mini-notation such as `s("bd(3 5,8 16)")`. Public node types, query captures and the stable syntax contract are unchanged; `%` and `??` remain accepted upstream gaps.
- The parser licence declaration now matches its bundled AGPL-3.0 text and this project's `AGPL-3.0-or-later` licence.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot changed. Published `1.6.x` artifacts remain immutable.

### To `1.6.0` from `1.5.x`

- Metadata pins move to the Strudel 1.3.0 core family and 1.4.0 audio/web family, adding 62 Pattern methods and removing methods no longer present in the runtime. `@strudel/reference@1.2.2` remains the JSDoc source, so some new methods have provenance-only hover text.
- Hydra facts move to `@strudel/hydra@1.3.0` with no fact-surface change; Strudel runtime facts move to repl/web `1.4.0` and add `_print`.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or parser pin changed. Published `1.5.x` artifacts remain immutable.

### To `1.5.0` from `1.4.x`

- Hover and diagnostics now recognise the complete pinned Strudel 1.2.6 Pattern method inventory registered by all fifteen packages, including inline visualizers such as `._spectrum()` and `._scope()`, documented methods from draw, tonal, xen, csound and codemirror, instance-scoped methods and internal plain-value variants. Genuinely unknown names still produce the existing informational finding.
- Twelve exact-pinned `@strudel@1.2.6` development packages are metadata inputs with verified version, integrity, licence and repository provenance. No Strudel runtime is imported by the published server and no upstream source is vendored.
- Completion reuses its replacement range and caches method records and documentation; the `completion-medium` advisory benchmark baseline was deliberately re-established. No latency SLA is claimed.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot changed. The parser pin remains `tree-sitter-strudel@2.1.1`, and published `1.4.x` artifacts remain immutable.

### To `1.4.0` from `1.3.x`

- Hydra-aware completion, hover and signature help now describe runtime-injected Hydra globals and chain methods in `.strudel` buffers. Recognised Hydra names no longer produce unknown-name findings.
- Valid chains built from controls and registered Pattern functions resolve instead of cascading into `unknown-pattern-method` findings; bare registered globals such as `rev()` also resolve. Mini-notation string operations such as `n("0 2 4".add("..."))` are understood.
- Offline facts cover `setCps`, `s_polymeter`, `rand` and widget methods from pinned `@strudel/repl@1.3.0` and `@strudel/web@1.3.0` sources. They add no runtime dependency and no go-to-definition target.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot changed. The parser pin remains `tree-sitter-strudel@2.1.1`, and published `1.3.x` artifacts remain immutable.

### To `1.3.0` from `1.2.x`

- Complete method chains on runtime-registered Strudel functions such as `s`, `gain` and `stack` now resolve with pinned hover and signature documentation instead of producing spurious `unknown-pattern-method` findings. No user action is required; genuinely unknown methods still produce a finding.
- The parser pin is now `tree-sitter-strudel@2.1.1`. The ADR-141 compatibility projection keeps the stable syntax contract unchanged, so diagnostics, hover, completion and navigation behaviour are preserved.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot was removed or renamed. Published `1.2.x` artifacts remain immutable on `2.1.0`.

### To `1.2.0` from `1.1.x`

- **Formatting output changes.** `textDocument/formatting` now delegates to `strudel-formatter@0.1.0` instead of applying indentation-only edits. If you use format-on-save, review the first diff before enabling it on existing patterns.
- Range formatting returns a whole-document edit that preserves everything outside the formatter's safe region; it does not yet narrow to the selected lines.
- `tabSize` and `insertSpaces` continue to control indentation. No new configuration key was added.
- The parser pin is now `tree-sitter-strudel@2.1.0`. Its mini-notation CST nodes are projected out of the stable syntax contract, so diagnostics, hover, completion and navigation behaviour are preserved.
- No capability, trigger character, diagnostic code, severity, configuration key, supported platform or Strudel snapshot was removed or renamed.

### To `1.1.0` from `1.0.0`

- Pull diagnostics and semantic-token range/delta are used only when your client advertises the corresponding capabilities. Push diagnostics and full-document tokens remain the fallback.
- Signature help may include an additive `range` property. Existing client fields are unchanged.
- No configuration or diagnostic-code change.

### To `1.0.0` from `0.5.0`

- The published v1 capability and configuration contracts are frozen. The four pre-v1 additions advertised in `1.0.0` are source-local mini-notation step completion and hover, relative `.strudel` import-path completion, pinned deprecation metadata and document highlights.
- Supported settings are `strudelLsp.diagnostics.enabled`, `strudelLsp.diagnostics.severity` and `strudelLsp.inlayHints.enabled`. There is no Strudel version selector and no editor-specific config file.
- No v1 contract element was removed or renamed by the stability release.

### Earlier `0.x` releases

- `0.2.0` introduced the focused diagnostics configuration; `0.1.0` had no custom settings.
- `0.5.0` added inlay hints, completion resolution, range formatting, call hierarchy, folding, selection ranges, `workspaceSymbol/resolve` and bounded cross-file navigation.
- Pre-`1.0.0` versions followed the pre-1.0 SemVer policy, so consult the linked notes for exact scope before jumping between them.

## Operational notes

- Install with `npm install --global strudel-lsp-server@<version>` or pin it as a project dependency. See [USER_MANUAL.md](USER_MANUAL.md#3-installation).
- The server requires Node 24 or 26 and npm 11.x; the supported platform matrix and pinned components are in [USER_MANUAL.md](USER_MANUAL.md#17-compatibility-matrix).
- A critical dependency advisory fixed in `cross-spawn@7.1.2` was remediated in the lockfile after `1.2.0`; the published artifact was not changed. See [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md).
- For the numbered decisions behind each release, see [DECISIONS.md](DECISIONS.md).
