# Known Issues and Boundaries

A consolidated list of current limitations in published `1.9.4`, with published `1.8.0` boundaries noted where they differ. Some are intentional live-coding policies and some are advisory operational notes. Detailed rationale lives in the linked documents and in [DECISIONS.md](DECISIONS.md).

## Behaviour by design

| Item                                                     | Impact                                                                                                                                                                                                                                        | Workaround / detail                                                                                                                |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Formatting edits are narrowed to the changed span        | Both whole-document and range formatting emit a minimal `TextEdit` rather than rewriting untouched source (ADR-196)                                                                                                                           | See [FORMATTING.md](FORMATTING.md#3-range-formatting)                                                                              |
| Incomplete input is quiet                                | Syntax errors, unclosed mini-notation groups and trailing operators may not be reported while typing                                                                                                                                          | Finish the expression; diagnostics reappear on a clean syntax tree                                                                 |
| Unknown globals and pattern methods are informational    | They are not errors because Strudel can inject names at runtime; published `1.6.0` pins the complete Strudel 1.3.0/1.4.0 Pattern-method inventory (published `1.5.0` uses 1.2.6), but runtime-injected or future-version names remain unknown | Remap or suppress via `strudelLsp.diagnostics.severity`                                                                            |
| Rename is document-scoped                                | Cross-file rename is not available                                                                                                                                                                                                            | Use definition and references for cross-file navigation; see [USER_MANUAL.md](USER_MANUAL.md#9-workspace-and-multi-file-behaviour) |
| No pattern evaluation                                    | No playback, scheduler state, pitch, velocity or runtime sample identity is inferred                                                                                                                                                          | Use the Strudel runtime for evaluation; the server analyses source only                                                            |
| Mini-notation analysis is lexical plus a recovery tree   | It is not a full Strudel mini parser or evaluator                                                                                                                                                                                             | Supported constructs are in [LANGUAGE_SPECIFICATION.md](LANGUAGE_SPECIFICATION.md)                                                 |
| Inlay hints are opt-in and type-only                     | No parameter-name, value or mini-step hints                                                                                                                                                                                                   | Set `strudelLsp.inlayHints.enabled`                                                                                                |
| No on-type formatting or expression reflow               | These providers are unadvertised                                                                                                                                                                                                              | Use explicit format requests                                                                                                       |
| Hydra globals have no go-to-definition target            | `gd` cannot follow runtime-injected names such as `initHydra`, `osc` or `H`, and never enters vendored Hydra bundles                                                                                                                          | Completion, hover and signature help describe Hydra facts; see [HYDRA_FACTS.md](HYDRA_FACTS.md)                                    |
| Runtime-injected Strudel names have no definition target | `gd` cannot follow `setCps`, `s_polymeter` or widget methods, and never enters vendored Strudel bundles                                                                                                                                       | Completion, hover and signature help describe runtime facts; see [STRUDEL_RUNTIME_FACTS.md](STRUDEL_RUNTIME_FACTS.md)              |
| Editor-owned method markers are informational            | Plugin-only methods such as `strdl.nvim`'s `_animate` are absent from the pinned Strudel catalog and produce an informational `unknown-pattern-method` finding for plain LSP clients                                                          | Remap or suppress `unknown-pattern-method` via `strudelLsp.diagnostics.severity`; `strdl.nvim` already downgrades it to `hint`     |

## Upstream parser status

The working tree pins `tree-sitter-strudel@3.0.2` (ADR-204), which closes the previously accepted upstream gaps from ADR-065/122/141/200/202:

- `%` modulo and `??`, `&&`, `||` binary operators, plus `?.` optional chaining, parse cleanly in host JavaScript expressions.
- Compound assignments (`=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&&=`, `||=`, `??=`) carry a required `operator` field in `assignment_expression`.
- Unicode identifiers such as `const café = ...` and `${café}` template substitutions parse cleanly.
- Deliberate corpus regeneration under `3.0.2` records 484 examples, 484 clean parses, zero parser gaps, zero error or missing nodes and zero invariant failures; the two former gap examples (`filterHaps` with `%` and `register` with `??`) now parse cleanly.

Published `1.8.0` still pins `tree-sitter-strudel@2.2.1` and retains those operator and identifier gaps, with two accepted corpus gaps (`filterHaps` and `register`). The grammar remains an external npm dependency and is not vendored or patched; no frozen diagnostic code, capability or configuration key changed under ADR-204. See [PARSER_INTEGRATION.md](PARSER_INTEGRATION.md).

**Upstream packaging gap:** unlike `2.2.1`, the `tree-sitter-strudel@3.0.2` tarball ships prebuilds only for `linux-x64` and `linux-arm64`. `--ignore-scripts` installs pass `npm run verify:package` and `npm run verify:consumer` on those Linux hosts; installs with scripts enabled compile the native binding via `node-gyp-build`. On macOS and Windows, the prebuild gate cannot find `prebuilds/<platform>-<arch>/tree-sitter-strudel.node`, so the required CI `verify` matrix on `macos-15` and the platform-advisory matrix do not have full `--ignore-scripts` evidence for `1.9.4`. The gate is deliberately not weakened; a new upstream parser release with macOS/Windows prebuilds is needed to close this gap. Publication of `1.9.4` itself is recorded in [DECISIONS.md](DECISIONS.md) (ADR-205).

## Platform and support boundaries

- Only stdio transport is available; there is no TCP mode in the published server.
- Validated platforms are Linux x64 (glibc), macOS arm64 and Windows x64. Linux arm64, macOS x64 and Windows arm64 have parser prebuilds and advisory evidence but remain best-effort.
- Node.js 24 or 26 and npm 11.x are required. Other versions are not validated.
- Strudel version selection is not exposed; published `1.6.0` pins one snapshot (`1.3.0`, with audio/web packages at `1.4.0`); published `1.5.0` uses `1.2.6`. See [USER_MANUAL.md](USER_MANUAL.md#17-compatibility-matrix).

## Capability boundaries

The server deliberately does not advertise declaration, type-definition, implementation, document-link, colour, code-lens, linked-editing, inline-value, moniker or on-type-formatting providers. Pull diagnostics and semantic-token range/delta are available only when the client advertises the corresponding capabilities. See [LSP_FEATURES.md](LSP_FEATURES.md) and [LSP_PROTOCOL.md](LSP_PROTOCOL.md#2-base-capabilities).

## Formatting availability

Formatting capabilities are advertised only when `strudel-formatter@0.3.1` loads successfully in the working-tree `1.9.4` candidate (published `1.8.0` uses `0.2.0`). A load failure is logged through the LSP console and the two formatting capabilities are omitted from `initialize`. Formatter config, parser and internal errors produce no edits rather than crashing the server. See [FORMATTING.md](FORMATTING.md#4-when-no-edit-is-returned).

## Performance

Benchmarks report p50, p95 and p99 as advisory measurements. There is no editor-perceived latency SLA, no hardware-normalisation multiplier and no blocking performance threshold. See [PERFORMANCE.md](PERFORMANCE.md).

## Tooling-only dependency advisory

Dependabot alert #73 (GHSA-ghv9-86vm-4v8m) flags `cross-spawn@7.0.6`, a development-only transitive dependency of ESLint. `npm audit fix --package-lock-only` upgraded the single lockfile entry to `7.1.2` after `1.2.0` was published, and local `npm audit` reports zero findings. The published artifact contains no `node_modules` and is unaffected. GitHub's alert may remain visible until its next scan; it was not dismissed. See [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md).

## Immutable releases

npm versions are immutable. If a defect is found after publication, the fix uses a new version through the same tag-gated workflow; the published version is not replaced. See [RELEASES.md](RELEASES.md) and ADR-045 in [DECISIONS.md](DECISIONS.md).
