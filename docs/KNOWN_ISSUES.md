# Known Issues and Boundaries

A consolidated list of current limitations in published `1.2.0`. Some are upstream parser gaps, some are intentional live-coding policies and some are advisory operational notes. Detailed rationale lives in the linked documents and in [DECISIONS.md](DECISIONS.md).

## Behaviour by design

| Item                                                     | Impact                                                                                                                                                                                                                                                           | Workaround / detail                                                                                                                |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Range formatting returns a whole-document edit           | Selecting a range may produce an edit that covers the whole file, though it preserves everything outside the safe region                                                                                                                                         | Format the whole document or accept the edit; see [FORMATTING.md](FORMATTING.md#3-range-formatting)                                |
| Incomplete input is quiet                                | Syntax errors, unclosed mini-notation groups and trailing operators may not be reported while typing                                                                                                                                                             | Finish the expression; diagnostics reappear on a clean syntax tree                                                                 |
| Unknown globals and pattern methods are informational    | They are not errors because Strudel can inject names at runtime; the prepared `1.6.0` candidate pins the complete Strudel 1.3.0/1.4.0 Pattern-method inventory (published `1.5.0` still uses 1.2.6), but runtime-injected or future-version names remain unknown | Remap or suppress via `strudelLsp.diagnostics.severity`                                                                            |
| Rename is document-scoped                                | Cross-file rename is not available                                                                                                                                                                                                                               | Use definition and references for cross-file navigation; see [USER_MANUAL.md](USER_MANUAL.md#9-workspace-and-multi-file-behaviour) |
| No pattern evaluation                                    | No playback, scheduler state, pitch, velocity or runtime sample identity is inferred                                                                                                                                                                             | Use the Strudel runtime for evaluation; the server analyses source only                                                            |
| Mini-notation analysis is lexical plus a recovery tree   | It is not a full Strudel mini parser or evaluator                                                                                                                                                                                                                | Supported constructs are in [LANGUAGE_SPECIFICATION.md](LANGUAGE_SPECIFICATION.md)                                                 |
| Inlay hints are opt-in and type-only                     | No parameter-name, value or mini-step hints                                                                                                                                                                                                                      | Set `strudelLsp.inlayHints.enabled`                                                                                                |
| No on-type formatting or expression reflow               | These providers are unadvertised                                                                                                                                                                                                                                 | Use explicit format requests                                                                                                       |
| Hydra globals have no go-to-definition target            | `gd` cannot follow runtime-injected names such as `initHydra`, `osc` or `H`, and never enters vendored Hydra bundles                                                                                                                                             | Completion, hover and signature help describe Hydra facts; see [HYDRA_FACTS.md](HYDRA_FACTS.md)                                    |
| Runtime-injected Strudel names have no definition target | `gd` cannot follow `setCps`, `s_polymeter` or widget methods, and never enters vendored Strudel bundles                                                                                                                                                          | Completion, hover and signature help describe runtime facts; see [STRUDEL_RUNTIME_FACTS.md](STRUDEL_RUNTIME_FACTS.md)              |

## Upstream parser gaps

- `%` modulo in JavaScript expressions is rejected by the pinned `tree-sitter-strudel@2.1.1` grammar (working-tree candidate; published `1.2.x` uses `2.1.0`). Semantic analysis continues for the rest of the document.
- `??` nullish coalescing is likewise unsupported upstream.
- The grammar is an external npm dependency and is not vendored or patched. See [PARSER_INTEGRATION.md](PARSER_INTEGRATION.md).

## Platform and support boundaries

- Only stdio transport is available; there is no TCP mode in the published server.
- Validated platforms are Linux x64 (glibc), macOS arm64 and Windows x64. Linux arm64, macOS x64 and Windows arm64 have parser prebuilds and advisory evidence but remain best-effort.
- Node.js 24 or 26 and npm 11.x are required. Other versions are not validated.
- Strudel version selection is not exposed; the prepared `1.6.0` candidate pins one snapshot (`1.3.0`, with audio/web packages at `1.4.0`); published `1.5.0` uses `1.2.6`. See [USER_MANUAL.md](USER_MANUAL.md#17-compatibility-matrix).

## Capability boundaries

The server deliberately does not advertise declaration, type-definition, implementation, document-link, colour, code-lens, linked-editing, inline-value, moniker or on-type-formatting providers. Pull diagnostics and semantic-token range/delta are available only when the client advertises the corresponding capabilities. See [LSP_FEATURES.md](LSP_FEATURES.md) and [LSP_PROTOCOL.md](LSP_PROTOCOL.md#2-base-capabilities).

## Formatting availability

Formatting capabilities are advertised only when `strudel-formatter@0.1.0` loads successfully. A load failure is logged through the LSP console and the two formatting capabilities are omitted from `initialize`. Formatter config, parser and internal errors produce no edits rather than crashing the server. See [FORMATTING.md](FORMATTING.md#4-when-no-edit-is-returned).

## Performance

Benchmarks report p50, p95 and p99 as advisory measurements. There is no editor-perceived latency SLA, no hardware-normalisation multiplier and no blocking performance threshold. See [PERFORMANCE.md](PERFORMANCE.md).

## Tooling-only dependency advisory

Dependabot alert #73 (GHSA-ghv9-86vm-4v8m) flags `cross-spawn@7.0.6`, a development-only transitive dependency of ESLint. `npm audit fix --package-lock-only` upgraded the single lockfile entry to `7.1.2` after `1.2.0` was published, and local `npm audit` reports zero findings. The published artifact contains no `node_modules` and is unaffected. GitHub's alert may remain visible until its next scan; it was not dismissed. See [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md).

## Immutable releases

npm versions are immutable. If a defect is found after publication, the fix uses a new version through the same tag-gated workflow; the published version is not replaced. See [RELEASES.md](RELEASES.md) and ADR-045 in [DECISIONS.md](DECISIONS.md).
