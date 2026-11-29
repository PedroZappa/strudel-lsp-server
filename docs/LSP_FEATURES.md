# LSP Features

Status: `1.1.0` is the latest published release under ADR-138; the re-frozen v1 capability and configuration contracts remain intact and the additive negotiated behaviours below are published. Future candidates are proposal-only in `docs/ROADMAP.md`. Phase 6 capabilities, signature help, conservative token-level mini-notation analysis, Phase 7 quick fixes, rename, document and workspace symbols, semantic tokens, formatting and inline-constant refactoring implemented and verified. The published `0.2.0` release adds focused diagnostics configuration (ADR-052), hardened workspace-symbol filesystem discovery (ADR-053), clean consumer-install verification with `.npmrc` removal and hermetic package verification (ADR-054/055), a bounded soak/lifecycle suite (ADR-056), a separate advisory installed-binary benchmark (ADR-057), and two independent editor-client smoke runs (ADR-058). `0.1.0` remains available. The published `0.2.0` release gate had 86 tests; the tree had 87 after ADR-062, 90 after the Phase 17 documentation-contract tests, 93 after the Phase 18 compatibility-contract tests and 94 after the Phase 19 exact-authorization test and 95 after the post-publication evidence-contract test. ADR-063 classifies the stable v1 baseline, known limitations, additive candidates and standing non-goals, ADR-064 records the package and support readiness decisions, ADR-065 records the compatibility closure, ADR-066 authorizes the exact `0.3.0` controlled publication, and ADR-067 records its publication and smoke evidence. Phase 20 adds unambiguous alias resolution, metadata-gated sample references, conservative parameter inference and overload-capable curated signatures under ADR-068, with the gate raised to 103/103. Phase 21 adds a Strudel-owned mini-notation recovery AST with structured hover and exact operator completion under ADR-069; capabilities and diagnostic codes remain unchanged and the gate is 110/110. Phase 22 published `0.4.0` with 113 verified tests and unchanged capabilities. Phase 23 adds folding ranges, selection ranges, opt-in type inlay hints, completion resolution, range formatting, call hierarchy, `workspaceSymbol/resolve`, conservative extract refactoring and bounded cross-file navigation under ADR-073 and is committed as `46b2cd7`. Phase 24 adds real-corpus benchmarks, incremental semantic reuse and opt-in local timing under ADR-074 and is committed as `0f30fe5`; its gate was 144/144. The Phase 25 contract test raises the current gate to 145/145. `0.5.0` was published through the controlled OIDC workflow from `51f2aa5` with ADR-075 authorization and ADR-076 evidence, including registry identity, SLSA v1 provenance, a clean public-registry install and the installed stdio handshake. Phase 23 capabilities are therefore published in `0.5.0`, while Phase 24 changes are internal. The Phase 26 mini-notation step-context, relative `.strudel` import-path, deprecation-metadata and `documentHighlight` implementations add feature, live-coding and protocol evidence without changing trigger characters, configuration or diagnostic codes; ADR-078 adds a compatibility-matrix scope contract, and ADR-082 re-freezes the final `v1.0.0` matrix with all four additions advertised. ADR-083 records the same full gate on the exact local `v1.0.0` tag at 172/172; subsequent post-tag and working-tree work raises the current gate to 275/275 after ADR-138 while release gates remain point-in-time evidence. ADR-124 records a research-only Node runtime-extraction path without an implemented extractor or advertised capability. ADR-125 records `npm-release` tag-policy preflight evidence without a workflow or release change. ADR-126 retains the minimal package allowlist and provenance-only evidence surface without adopting an SBOM or extra attestation. ADR-127 records a read-only recheck that keeps the ADR-089 TypeDoc backport because PR #3151 remains unreleased. ADR-128 records the prototype quarantine decision without deleting files or changing workflows. ADR-129 verifies the unchanged blocking runtime and advisory full audit split. ADR-130 reconfirms that the TypeDoc backport removal gate remains closed after the daily watch was configured. ADR-131 replaces TypeDoc with typeref, removes the ADR-089 backport and stops the obsolete watch without changing capabilities or published artifacts. ADR-132 verifies all five Phase 31 exit criteria without accepting Phase 31 or authorizing a `v1.1.0` release, version bump, tag or publication. ADR-133 accepts Phase 30 without accepting Phase 31 or authorizing a `v1.1.0` release, version bump, tag or publication. ADR-134 accepts Phase 31 without authorizing a `v1.1.0` release, version bump, tag, publication, compatibility setting or support-matrix change. ADR-135 adds provenance-backed documented sound examples as completion and hover candidates without changing diagnostics, capabilities, metadata, grammar or release state. ADR-136 authorizes the exact `1.1.0` candidate release with its additive negotiated capability behaviour; ADR-138 records its controlled publication and smoke evidence, so `1.1.0` is now the published release while `1.0.0` remains available as a historical baseline. Remaining candidates are tracked below.

Authority: `AGENTS.md` sections 4 and 5.

## Evaluation policy

Capabilities are evaluated for usefulness, correctness, dependencies and maintenance cost. A capability is advertised in `initialize` only when implemented and verified. Prototype handlers are not carried forward merely because they exist.

Historical prototype facts, for transition context only:

- `initialize` advertises only incremental text sync and completion.
- Diagnostics are naive whole-text bracket counting.
- Completion returns the full hardcoded function/sample list regardless of position.
- Hover matches the first word of a line rather than the token at the cursor.
- Definition returns `null` and references returns `[]`.
- Some handlers are registered but not advertised as capabilities.

None of this behaviour is treated as a specification.

## Capability matrix

| Capability                         | Status                 | Proposed phase | Notes                                                                                                                                                                                                      |
| ---------------------------------- | ---------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Diagnostics                        | Implemented            | Early          | Conservative syntax warnings and unknown-call/method information; focused settings are published in `0.2.0`.                                                                                               |
| Quick fixes                        | Implemented            | Extended       | Safe mini-notation edits only; no fixes for speculative or unknown-name issues.                                                                                                                            |
| Completion                         | Implemented            | Early          | Position-aware globals, locals and Pattern methods; `.` trigger; pinned mini-notation operators when the cursor is on an operator token.                                                                   |
| Completion resolution              | Implemented (0.5.0)    | Phase 23/30    | Lazily adds signature, parameter and source documentation from the pinned snapshot using a validated versioned token; ADR-109 documents every curated overload while keeping detail stable.                |
| Hover documentation                | Implemented            | Early          | Database descriptions, examples and inferred types.                                                                                                                                                        |
| Signature help                     | Implemented            | Early/Phase 30 | Database-backed globals and methods; curated and generated overload-capable signatures, optional/rest markers and inferred user signatures with `activeSignature`; `(`, `,` triggers and active parameter. |
| Go to definition                   | Implemented (extended) | Early/Phase 23 | Resolved user and local symbols; `0.5.0` also resolves explicit relative `.strudel` imports through the bounded workspace scan. Builtins have no source declaration.                                       |
| References                         | Implemented (extended) | Early/Phase 23 | Resolved references plus optional declarations; `0.5.0` cross-file references require explicit imports and verified exported declarations.                                                                 |
| Rename                             | Implemented            | Extended       | Document-scoped user symbols only; prepare and invalid-name checks are implemented.                                                                                                                        |
| Document symbols                   | Implemented            | Extended       | Declared user symbols from the current semantic snapshot with exact selection ranges.                                                                                                                      |
| Workspace symbols                  | Implemented (extended) | Extended/23    | Bounded on-demand folder scan with open-document overrides; `0.5.0` lazy `location.range` resolution is gated on client `workspace.symbol.resolveSupport`.                                                 |
| Semantic tokens                    | Implemented            | Extended       | Verified symbols and mini-notation tokens only; no unresolved-name guessing.                                                                                                                               |
| Formatting                         | Implemented (extended) | Extended/23    | Conservative indentation only; `0.5.0` adds range formatting by filtering the same full-document edits.                                                                                                    |
| Refactoring and other code actions | Implemented (extended) | Extended/23    | `refactor.inline` for single-use literal constants; `0.5.0` `refactor.extract` for a verified numeric literal with an unused generated name.                                                               |
| Folding ranges                     | Implemented (0.5.0)    | Phase 23       | Deterministic regions from verified multi-line syntax nodes; incomplete documents produce no ranges.                                                                                                       |
| Selection ranges                   | Implemented (0.5.0)    | Phase 23       | Leaf-to-root chains from syntax nodes containing each requested position, including recovery boundaries with extent.                                                                                       |
| Inlay hints                        | Implemented (0.5.0)    | Phase 23       | Opt-in `strudelLsp.inlayHints.enabled`; type hints only for resolved symbols with known Strudel types.                                                                                                     |
| Call hierarchy                     | Implemented (0.5.0)    | Phase 23       | Prepare and incoming/outgoing edges only for verified user function declarations and resolved calls; versioned item tokens reject stale or malformed inputs.                                               |
| Mini-notation-aware analysis       | Implemented            | Early          | Parser-independent tokens plus an additive recovery AST; conservative structural warnings, structured hover and exact-range operator completion.                                                           |
| Mini-notation step context         | Implemented (v1)       | Phase 26       | Source-local literal `samples({...})` keys first, pinned catalog samples second, documented sound examples third and pinned note names only where metadata supports them; no new trigger or diagnostic.    |
| Relative import-path completion    | Implemented (v1)       | Phase 26       | Bounded on-demand `./` and `../` `.strudel` candidates inside explicit relative import strings; no watcher, index or new trigger character.                                                                |
| Deprecation metadata               | Implemented (v1)       | Phase 26       | Pinned deprecation flags reach completion/resolve and hover through the standard `deprecated` field and Markdown notes; no generated metadata or diagnostic-code change.                                   |
| Document highlight                 | Implemented (v1)       | Phase 26       | Resolved declarations and writes are read/write highlights with exact UTF-16 ranges; advertised by ADR-082 without adding index, watcher or diagnostic code.                                               |

Status labels describe the published, re-frozen `v1.0.0` contract; features marked `0.5.0` were published there, and rows marked `v1` were added by ADR-082 and published in `1.0.0` under ADR-085. Priorities are proposed by phase in `docs/ROADMAP.md` and remain subject to approval; Phase 28 was authorized by ADR-099 and accepted as additive MINOR scope by ADR-100 without a release, Phase 29 was authorized by ADR-101 and accepted by ADR-107 without a release, Phase 30 is accepted by ADR-133 as an additive MINOR and PATCH candidate scope without a release; Phase 31 is accepted by ADR-134 as research, advisory, preflight and toolchain work without a release, ADR-102 adds a signature-help response range as an additive working-tree candidate without changing advertised capabilities, ADR-103 keeps workspace roots synchronized with dynamic folder notifications through the existing bounded scan without changing advertised capabilities, ADR-104 records a parser-independent syntax position index that improves edit latency without changing protocol behaviour, ADR-109 adds authoritatively generated optional/rest and overload signatures with curated precedence and all-curated-overload resolve documentation without changing advertised capabilities, ADR-110 expands provenance-backed curated signatures for high-frequency calls and presents declared zero-argument signatures without changing advertised capabilities, ADR-111 records a research-only decision to defer numeric constant folding and keep the mini-notation recovery AST non-evaluable, ADR-112 records that bounded local declarations do not establish a closed world for unresolved-value diagnostics, ADR-113 records that dynamic, computed and spread sample keys remain silent without a sound catalog and local value rule, ADR-114 records that cross-file rename fails the multi-file safety gate and remains document-scoped, ADR-115 records that bounded cross-file call hierarchy lacks per-document token, completeness and repeated-scan evidence and remains document-local, ADR-116 records that workspace symbol relevance ranking fails the deterministic, locale-independent and editor-workload gate while a bounded comparator correction satisfies the already-documented ordering contract, ADR-117 records that verified mini-notation step tokens fail the frozen-legend gate, ADR-118 records that additional inlay-hint types and resolve-token enrichment fail the soundness gate while opt-in type hints and validated current-snapshot resolve tokens remain unchanged, ADR-119 records that causal diagnostic suppression and additional quick fixes fail the before/after fixture gate while the seven-code diagnostic and existing quick-fix contracts remain unchanged, ADR-120 verifies all five Phase 30 exit criteria without accepting Phase 30 or authorizing a `v1.1.0` release, version bump, tag or publication, ADR-121 records an unexposed multi-snapshot metadata design without changing the frozen configuration or capability contracts, ADR-122 closes the `//`-inside-strings parser gap in the pinned grammar and records the remaining upstream parser gaps without changing protocol behaviour, ADR-135 appends provenance-backed documented sound examples after local keys and injected catalog records for completion and hover without changing diagnostics, capabilities, metadata or grammar, ADR-136 selects the exact `1.1.0` candidate and its additive negotiated capability surface without removing the published v1 matrix, ADR-138 records the resulting controlled publication and smoke evidence, and completed phase records and their evidence are preserved in `docs/ROADMAP_ARCHIVE.md`. The parser redistribution licence decision is recorded in ADR-032, and the pinned metadata snapshot is documented in `docs/PARSER_INTEGRATION.md`.

## v1 contract classification

ADR-063 establishes the initial v1 contract and Phase 26 first froze the published `0.5.0` baseline. ADR-082 now re-freezes the final `v1.0.0` matrix with all four ADR-077 additions advertised. The published `0.5.0` surface remains a historical baseline, not the final advertised matrix. These categories distinguish what users can rely on from what remains post-v1 work.

- **Frozen stable baseline:** the `strudel-lsp-server` npm package and executable, stdio LSP transport, Node `^24.0.0 || ^26.0.0` with npm `>=11 <12`, supported Linux x64/macOS arm64/Windows x64 matrix, and the pinned parser/metadata snapshot. The re-frozen v1 capability surface is the complete `0.5.0` matrix in the table above plus ADR-077 mini-notation step context, relative `.strudel` import-path completion, deprecation metadata and `documentHighlight`. The configuration surface is still `strudelLsp.diagnostics.enabled`, the existing severity map and `strudelLsp.inlayHints.enabled`, which defaults to `false`; the seven diagnostic codes are unchanged. ADR-064 retains the npm allowlist of compiled `dist/src` outputs and `LICENSE`; ADR-065 confirms the Strudel `1.2.6` language snapshot and supported platform matrix. Changes to these items follow the SemVer rules in ADR-063 and the update policy in ADR-065. Phase 20, 21 and 24 work added implementation depth and evidence without changing this public surface. ADR-123 records advisory installation evidence on Linux arm64, macOS x64 and Windows arm64 without adding those targets to this supported matrix. ADR-124 records build-time-only runtime-extraction research without adding runtime facts to this surface.
- **Known limitations:** unresolved value references are conservatively not reported because a bounded local-declaration mechanism does not establish a closed world (ADR-112), curated signatures now cover a provenance-backed high-frequency set while records without curated or generated signatures still fall back to flat JSDoc parameter lists and overload selection remains arity-based rather than type-based, sample references resolve only when explicit catalog metadata or source-local literal identifier/string keys are supplied and computed, numeric, spread and incomplete keys remain silent (ADR-113), mini-notation analysis combines a pinned lexer with a recovery-oriented syntax tree rather than compiling or evaluating Strudel patterns and no host numeric expression is constant-folded into a value claim (ADR-111), workspace navigation has no persistent index or file watcher, the two 2.0.2 upstream grammar gaps for `%` modulo in JavaScript expressions and `//` inside strings are formally accepted for the pinned parser under ADR-065, ADR-122 closes the `//`-inside-strings gap in 2.0.3 and records `%` modulo and `??` nullish coalescing as the remaining upstream parser gaps, and performance evidence is advisory without an editor-latency SLA. Phase 23 keeps further boundaries: inlay hints require explicit opt-in and never infer unknown types; completion and workspace-symbol resolution enrich or reveal only data from validated tokens; cross-file navigation requires explicit relative imports and scanned, exported declarations; rename remains document-scoped because bounded navigation facts do not form a multi-file edit safety contract (ADR-114); call hierarchy is document-local because bounded cross-file call hierarchy lacks per-document token and repeated-scan-cost evidence (ADR-115); workspace symbols keep subsequence matching and the 500-result cap because no deterministic, locale-independent, editor-workload-backed relevance ranking passes the gate (ADR-116); ordinary mini-notation steps remain untokenized and no unknown sample identity or runtime pitch is inferred (ADR-117); inlay hints remain opt-in and type-only and resolve enrichment is limited to validated current-snapshot tokens (ADR-118); causal diagnostic suppression and additional quick fixes fail the before/after fixture gate, so the seven diagnostic codes, five severities, configuration schema, four actionable mini codes, three advertised code-action kinds and existing suppression policy remain unchanged (ADR-119); and range formatting reuses indentation-only edits. ADR-082 adds no unknown-sample diagnostic, trigger character, persistent workspace index, generated metadata change or diagnostic code.
- **Released additions in the frozen baseline:** Phases 20, 21, 23 and 24 implemented semantic depth, structured mini-notation analysis, editor ergonomics/navigation, real-corpus workloads and incremental semantic reuse under ADR-068, ADR-069, ADR-073 and ADR-074. Phase 23 capabilities were released in `0.5.0` and remain in the v1 matrix; Phase 20, 21 and 24 changes are internal rather than new LSP capabilities or diagnostic codes. Rows marked `0.5.0` above describe the published release rather than `0.4.0`; the earlier blanket deferral of folding, selection ranges, inlay hints and call hierarchy is superseded by implemented Phase 23 work. Performance thresholds remain advisory under ADR-074.
- **ADR-077 step-context work (advertised in v1 by ADR-082):** completion and hover use source-local literal `samples({...})` keys first, append pinned runtime catalog samples when present, and offer note names only from the pinned `note` metadata. Feature, live-coding and stdio protocol evidence exists without a new capability, trigger character or diagnostic code.
- **ADR-077 import-path work (advertised in v1 by ADR-082):** completion inside an explicit relative import string offers `./` and `../` `.strudel` candidates from the bounded on-demand scan plus open documents. Exact source ranges are replaced, the existing symlink/traversal/size/depth/unreadable guards still apply, and no watcher, persistent index or trigger character is added.
- **ADR-077 deprecation work (advertised in v1 by ADR-082):** generated deprecation flags reach language records, completion and resolve set the standard deprecated flag, and completion/resolve/hover documentation carries a deprecation note. No generated metadata, schema hash, capability or diagnostic code is changed.
- **ADR-077 `documentHighlight` work (advertised in v1 by ADR-082):** resolved declarations, reads and assignment writes are highlighted with exact ranges and read/write kinds. The provider is advertised in `initialize`; no Phase 28 deferral is needed because the gate passed. Post-v1 candidates and standing non-goals are recorded in `docs/ROADMAP.md`; the completed Phase 16–27 record is preserved in `docs/ROADMAP_ARCHIVE.md`.
- **ADR-077 consolidated evidence (advertised in v1 by ADR-082):** one stdio contract test exercises all four additions inside a bounded workspace document with an incomplete live chain and asserts unchanged completion triggers and diagnostic-code identity while retaining negative assertions for code-lens, inline-value and pull-diagnostic providers. It proves the test gate for each advertised addition.
- **Re-frozen contract evidence (implemented under ADR-082):** a dedicated suite fixes the complete final v1 provider matrix, the eleven deliberately unsupported providers, the documented configuration keys and value vocabulary, and the seven diagnostic codes with five severities. It rejects unknown settings, invalid severities and an `unknown-sample` code.
- **Standing non-goals:** a complete JavaScript or TypeScript compiler/type checker, standalone binary distribution instead of the npm package, editor-specific dependencies in the server core, TCP transport, production telemetry, vendored grammar or generated parser source, and a persistent workspace index or file watcher as a prerequisite for navigation. Bounded on-demand cross-file navigation under Phase 23 is compatible with this non-goal.

## Diagnostics policy

- Prefer useful, resilient diagnostics over aggressive reporting.
- Recover from incomplete or malformed source wherever possible.
- Never crash because a document is temporarily syntactically invalid.
- Avoid cascading diagnostics from one upstream error or incomplete context.
- Delay or suppress diagnostics when a reliable conclusion is not possible.
- Distinguish errors, warnings and informational diagnostics.
- Provide accurate source ranges and actionable messages.
- Reanalyse documents as they change without unnecessary recomputation.

Current implementation: outermost non-empty syntax error nodes produce warnings; missing nodes and speculative semantic conclusions are suppressed. Unknown calls and pattern methods produce informational diagnostics only when the syntax tree is clean. Unresolved value references are intentionally not reported because runtime globals may be injected outside the document. Mini-notation reports empty groups, unmatched or mismatched closers and missing steps at the start of or between `,` or `|` separators; unclosed groups, trailing separators, other trailing operators and unsupported characters are not reported during live editing. The configuration implemented for the published `0.2.0` release in ADR-052 can globally disable these diagnostics or remap/suppress individual codes through `workspace/configuration` or a settings notification, but never changes which findings the providers consider reliable.

Phase 28 catalog gate (ADR-088): no complete, versioned and authoritative sample catalog exists for Strudel 1.2.6. No global unknown-sample diagnostic is added; unmatched sample names, dynamic keys, imports and locally registered sounds remain silent. Literal `samples({...})` keys and explicitly injected runtime records remain authoritative only for completion and hover. ADR-135 appends non-authoritative names from pinned official examples after those two sources; a documented example is not proof that a sound is currently loaded or valid.

Phase 28 malformed-input gate (ADR-091): the pinned grammar definitively rejects forms such as `a%4`, `a**2`, `a::b`, `a,|b` and unsupported atoms, but no candidate satisfies pinned evidence, a stable user-visible range and live-edit suppression at once. The parser reports one broad failure position and locates incomplete input at its injected closing quote, while many visually similar adjacent operators are valid. Those forms therefore remain silent, the four structural codes keep their established meaning, and the seven-code diagnostic vocabulary, severities, configuration schema, quick fixes and capability matrix are unchanged. Re-evaluation requires cursor-aware or debounced use of raw parser locations and an additive MINOR contract update.

Phase 29 pull diagnostics (ADR-096): clients that advertise `textDocument.diagnostic` receive a `diagnosticProvider` with `interFileDependencies: false` and `workspaceDiagnostics: false`; all other clients keep the published push notifications. `textDocument/diagnostic` returns full reports from the same provider as push diagnostics, with no result id, unchanged report, related documents, partial result or workspace pull. Requests wait for pending and superseded analysis, return `ServerCancelled` when cancelled, and yield an empty full report for unknown documents. Diagnostic tags are not emitted because no current finding means unnecessary or obsolete code. This is a working-tree additive MINOR candidate, not a Phase 29 release.

Phase 30 causal gate (ADR-119): no broader diagnostic suppression or new code passes the before/after and no-cascade gate. Syntax errors still suppress semantic and mini findings, unresolved values and runtime-injected names stay silent, and only the four validated mini structural issues carry fixes. An `Unknown`-receiver `unknown-pattern-method` suppression is deferred because it changes clean-syntax reporting and lacks causal fixtures plus an ADR-063 contract decision.

## Mini-notation policy

- The pinned lexer remains the source of token ranges, descriptions and the four stable structural diagnostic codes.
- The additive AST supplies group nesting, operator targets and explicit `empty`, `incomplete`, `error` and `unknown` states without introducing a new capability or diagnostic.
- Hover uses the smallest AST node or token at the cursor; delimiter hovers report the exact delimiter text rather than the enclosing group.
- Operator completion is offered only on a pinned operator token and replaces that exact range. Step completion uses the exact step-token range and source-local literal `samples({...})` keys, pinned runtime catalog samples, provenance-backed documented sound examples, metadata-backed note names or pinned scale type names inside explicit `scale("…")` strings; it never turns a step into a JavaScript identifier completion.
- Signature help remains host-call scoped because the pinned mini grammar defines no call signatures; the existing `s(...)` signature is still available inside a mini argument.
- The recovery AST does not infer pitch, sample identity, velocity, random outcomes or the experimental haskellish layer from mini-notation strings. Step hover enriches only explicit source-local keys, pinned runtime catalog records, provenance-backed documented sound examples, pinned metadata-backed note names or pinned scale type names, and no unknown-sample diagnostic is emitted.
- Phase 28 scale-type candidates (ADR-090) come only from string literals in the pinned `scale` record's examples. They are offered inside a literal `scale("…")` step or `.scale("…")` method string without evaluating the receiver, adding a semantic mini-notation argument or filtering note tokens: `scale()` quantizes values at runtime and is not a closed set of valid source tokens. No capability, trigger, configuration or diagnostic-code change is involved.
- Phase 28 template-literal gate (ADR-092): research recommends a future bounded extension for untagged, substitution-free backticks using existing lexical ranges and the current four issue codes. `${...}` substitutions and later quasis stay ordinary JavaScript; no capability, trigger, configuration, diagnostic-code or AST change is made by the research outcome.
- Phase 28 template-literal implementation (ADR-093): untagged templates without `templateSubstitution` children now receive the same pinned lexical analysis and feature-layer diagnostics, hover, completion and semantic tokens as double-quoted mini arguments, with exact absolute ranges between backticks. Substituted templates remain silent in mini notation while `${...}` expressions keep ordinary JavaScript inference. Capabilities, triggers, configuration, severities, quick fixes, the seven diagnostic codes and the four mini issue codes are unchanged.

- Phase 30 step-token gate (ADR-117): source-local keys, injected sample records, documented sound examples and metadata-backed note names remain completion/hover facts only; ordinary step text receives no semantic token, unknown sample identity and runtime pitch are not inferred, and any new legend entry requires a frozen-contract ADR.

## Quick fix policy

- Actions are computed from the current semantic snapshot; client-supplied diagnostic arrays cannot authorize stale edits.
- Only the four validated mini-notation structural diagnostics are actionable.
- An empty group is removed, an unmatched closer is removed, a mismatched closer is replaced with the expected closer, and a redundant separator is removed.
- Syntax errors, unknown names and incomplete live-coding states have no fixes.
- Edits are deterministic single-document text replacements and are never applied automatically by the server.
- ADR-119 keeps fixes derived only from fresh current diagnostics; no client-supplied diagnostic array, stale range or unverified range authorizes an edit, and no new code-action kind or fix is added.

## Refactoring policy

- `refactor.inline` applies only to a `const` variable with one declaration and exactly one resolved value reference.
- Initializers are limited to strings, numbers, substitution-free templates and the literal identifiers `true`, `false`, `null` and `undefined`.
- Calls, assignments, imports, parameters, functions, exported declarations, multiple declarators and multiple uses are skipped.
- The declaration statement and the verified reference must still match their recorded source text; malformed documents produce no action.
- Edits remove the declaration statement and replace the single reference with the exact initializer text, without reflowing other code.
- `0.5.0` `refactor.extract` applies only to an exact numeric literal node inside an expression, variable-declaration or return statement. Literals inside imports, exports, assignments, strings and templates are skipped.
- The generated constant name starts at `extracted` and uses a bounded numeric suffix if needed; a name is used only when no symbol, reference or source-text occurrence exists.
- Extracted edits insert a `const` declaration before the containing statement and replace only the verified literal, preserving indentation and all other text.
- Other refactorings remain deferred until they have a concrete usefulness and safety case.

## Rename policy

- Rename is document-scoped: there is no workspace index or cross-file symbol database yet.
- Only resolved variables, functions, parameters and import bindings with declarations are renamable.
- Builtins, pattern methods, unresolved names, no-op renames and documents with syntax errors are rejected.
- New names must be valid ECMAScript identifiers and must not be reserved or strict-mode reserved words.
- Every replacement range must still contain the original symbol text before an edit is returned; this prevents stale incremental ranges from being applied.
- `textDocument/prepareRename` returns the exact token range and placeholder before rename is offered.

## Document symbols policy

- Only symbols declared in the current document and still matching their recorded source range appear in the outline.
- A `$:` active-pattern marker appears as a `variable` outline entry with the exact `$` token as its selection range; `detail` is the type inferred from the labelled body expression. Hover labels it an active pattern marker and states only the static `.p('$')` rewrite, never playback or scheduler state (ADR-087).
- Catalog-only builtins, methods and samples have no declaration and are omitted.
- A named function owns the declarations in its function scope as children; scopes without a declared owner are flattened into the enclosing level.
- `detail` reports the limited Strudel type inferred by the semantic engine, not a JavaScript type.

## Workspace symbols policy

- `workspace/symbol` scans workspace folders on demand; no persistent index or file watcher is maintained.
- Discovery is limited to `.strudel` files and bounded by file count, file size and directory depth. Hidden and generated directories are skipped.
- Roots are normalized, symlink entries are never followed, and unsafe entry names or paths outside the root are skipped. Unreadable and oversized files are ignored without failing the request.
- Results use locale-independent ordering. Open documents override scanned file contents so unsaved edits are reflected in results.
- Symbols are the verified declarations from document outlines, flattened with container names and revealed using their exact name ranges.
- Queries use relaxed, case-insensitive subsequence matching. Empty queries return all symbols up to the result limit.
- Every result carries an opaque token containing the metadata version, name, kind and exact reveal range. No file is reopened during resolution.
- When the client advertises `workspace.symbol.resolveSupport.properties` containing `location.range`, initial results omit that range and `workspaceSymbol/resolve` restores it only from a valid current token. Other clients keep complete ranges.
- Stale, malformed or mismatched tokens return the original item unchanged. No cross-file module graph or symbol resolution is claimed.

## Semantic tokens policy

- Tokens are emitted only when a symbol resolves through the semantic model or a mini-notation token is produced by the pinned 1.2.6 lexer.
- Declared user symbols carry the `declaration` modifier; catalog globals and pattern methods carry `defaultLibrary`.
- The advertised legend contains only `function`, `method`, `variable`, `parameter`, `number` and `operator`, with `declaration` and `defaultLibrary` modifiers.
- Unresolved identifiers, syntax errors, ordinary mini-notation steps, unknown characters and stale ranges produce no semantic token. ADR-117 keeps source-local keys and metadata-backed note names in that ordinary-step category unless a later frozen legend contract is accepted; no unknown sample identity or runtime pitch is inferred.
- Full-document requests remain the universal fallback. The published v1 matrix advertises `range: false` and `full: true`; the ADR-097 working tree additionally negotiates `range` and `full: { delta: true }` only for clients that request them. Range responses filter the same provider tokens to the requested source range and carry no result id; delta responses use a bounded document-scoped result-id cache and fall back to a full result for stale or foreign ids.

## Formatting policy

- `textDocument/formatting` rewrites only leading indentation of statements, statement-position comments and block braces identified by the syntax tree.
- `tabSize` and `insertSpaces` are read from standard LSP formatting options, with two spaces as the fallback and `tabSize` constrained to 1–8.
- No code token, line break, trailing whitespace, string or template content, multi-line comment body or expression continuation is changed.
- Documents with syntax errors receive no edits, so incomplete live-coding input is never reshaped mid-edit.
- `0.5.0` range formatting runs the same analysis and returns only edits whose target line lies inside the requested range; an end position at character zero excludes that boundary line.
- On-type formatting and expression reflow remain unadvertised.

## Structural editor navigation policy

- Folding ranges come from verified multi-line syntax nodes such as blocks, arrays, objects, arguments, comments, imports and declarations; duplicate start/end pairs are removed and results are sorted by line.
- Folding documents with syntax errors return no ranges, so partial live-coding input is not given misleading boundaries.
- Selection ranges form one leaf-to-root chain per position using parsed nodes that contain the requested offset; whitespace-only tokens and zero-width nodes are skipped.
- Parser recovery nodes are retained when they have extent, because partially typed input can still provide useful selection boundaries.
- LSP positions are converted back to clamped UTF-16 offsets so non-ASCII text and CRLF line endings preserve correct boundaries.

## Inlay hint policy

- Hints are disabled by default and require `strudelLsp.inlayHints.enabled: true`.
- Only resolved variable, parameter, function and import references with a non-`Unknown` Strudel type produce `: <type>` hints; unresolved names, assignments and stale token text are skipped.
- Hints are placed at the reference end, labelled as `Type`, padded on the right, sorted by position, and deduplicated by end coordinate.
- A server-side refresh is requested when the setting changes and the client advertises `workspace.inlayHint.refreshSupport`.
- ADR-118 keeps hints opt-in and type-only; parameter-name, value, mini-step and runtime-state hints are not added.

## Completion and workspace-symbol resolution policy

- Catalog completion candidates carry a frozen token with the pinned catalog version, record kind and name.
- `completionItem/resolve` enriches a candidate only when the token matches the item name and current snapshot; it adds a signature, documented parameters, JSDoc text and alias provenance when present.
- A mismatched, stale or malformed token returns the original completion item without enrichment. Local variables, mini-notation operators and other non-catalog candidates carry no token.
- `workspaceSymbol/resolve` is limited to the withheld exact `location.range`; it does not add documentation, perform file access or accept a client-supplied path.
- ADR-118 keeps stale, mismatched and malformed tokens inert; no inlay `data`, `inlayHint/resolve` capability or richer resolution field is added.

## Call hierarchy policy

- Preparation is offered only at a verified user function declaration in a syntax-clean document; catalog symbols, variables and unresolved names produce no item.
- Each item carries a frozen token containing semantic version, URI, symbol id and name. Incoming and outgoing calls reject stale or malformed tokens before analysis.
- Incoming edges use resolved call references whose enclosing verified function is the caller. Outgoing edges use resolved calls in the target function's scope tree.
- Catalog-only calls and unresolved references never invent edges; malformed documents return no hierarchy data.

## Cross-file navigation policy

- Definition and references consult cross-file data only when the current document contains an explicit `import ` token, then use only the existing bounded workspace-scan contexts.
- Import specifiers must be relative, end in `.strudel`, contain no NUL and have no URL scheme or absolute path; the resolved target must be among the supplied contexts.
- A cross-file target must be an exported variable or function whose declaration text still matches the recorded name.
- References merge only verified imports of that same exported symbol and resolved references in scanned contexts; similarly named but unresolved symbols are never merged.
- The provider performs no filesystem access of its own, maintains no persistent index, and remains cancellable through the existing request token.

## Configuration

The published `0.1.0` package has no custom settings. The published `0.2.0` release adds a narrow diagnostics configuration; defaults remain identical to `0.1.0`.

When a client advertises `workspace.configuration`, the server requests the `strudelLsp` section through `workspace/configuration`. The supported value is:

```json
{
  "diagnostics": {
    "enabled": true,
    "severity": {
      "unknown-global": "warning",
      "empty-group": "off"
    }
  },
  "inlayHints": {
    "enabled": true
  }
}
```

`inlayHints` is a `0.5.0` addition; published `0.4.0` ignores it.

When the client advertises `workspace.configuration`, the server also re-queries the `strudelLsp` section on a configuration notification. When the client does not advertise that capability, `workspace/didChangeConfiguration` may instead deliver the same object under `settings.strudelLsp`. Settings semantics:

- `diagnostics.enabled` is a boolean and defaults to `true`.
- `diagnostics.severity` optionally maps `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step` to `error`, `warning`, `information`, `hint` or `off`.
- Omitted or invalid values retain provider-defined severities. `off` suppresses the diagnostic, and enabled quick fixes are derived from the resulting diagnostics so they disappear with suppression.
- `inlayHints.enabled` is a boolean and defaults to `false`; missing or invalid values retain the disabled default.
- Changes are applied to all open documents and diagnostics are republished. A change to the inlay-hint setting also requests a hint refresh when the client supports it. Without a configuration-capable client, defaults apply unless the client sends a settings notification.

Formatting preferences are still supplied by the client's standard LSP `tabSize` and `insertSpaces` options; two spaces are the fallback when omitted. No custom formatting setting exists. Language metadata remains pinned to the committed Strudel snapshot; compatibility/version selection is deferred until multiple metadata snapshots are supported.

Editor-specific settings remain outside the server package. Internal engine settings are not exposed. ADR-034 records the original first-release deferral, and ADR-052 records the narrow diagnostics extension.

## Implementation status

Implemented and advertised in `initialize` in the current tree:

- `textDocumentSync: Incremental` with an incremental text document store.
- `completionProvider` with the `.` trigger character and `resolveProvider: true`.
- `codeActionProvider` with `quickfix`, `refactor.inline` and `0.5.0` `refactor.extract` kinds and `resolveProvider: false`.
- `hoverProvider`, `definitionProvider` and `referencesProvider`, including bounded cross-file import resolution in `0.5.0`.
- `documentHighlightProvider` for resolved declarations, reads and writes under ADR-082; no workspace index is introduced.
- `callHierarchyProvider` for prepare, incoming calls and outgoing calls in `0.5.0`.
- `documentSymbolProvider` and `workspaceSymbolProvider` with `resolveProvider: true`; lazy range withholding is enabled only for clients that advertise partial-range support.
- `documentFormattingProvider` and `0.5.0` `documentRangeFormattingProvider`; no on-type formatting is claimed.
- `foldingRangeProvider` and `selectionRangeProvider` in `0.5.0`.
- `inlayHintProvider` in `0.5.0`; requests return no hints unless `strudelLsp.inlayHints.enabled` is true.
- `semanticTokensProvider` with the exact legend and `full: true` in the published v1 matrix; the ADR-097 working tree claims `range` and `full: { delta: true }` only after the client requests them, with full tokens unchanged otherwise.
- `renameProvider` with `prepareProvider: true` for `textDocument/prepareRename` and `textDocument/rename`.
- `signatureHelpProvider` with `(` and `,` trigger characters.
- Push diagnostics through `textDocument/publishDiagnostics` in the published v1 matrix; the ADR-096 working tree adds capability-negotiated document pull diagnostics without changing diagnostic semantics.

Verification evidence:

- `npm run test:features`: 76 provider tests cover the established diagnostics, quick-fix, completion, hover, signature, navigation, symbol, formatting, rename, semantic-token and mini-notation behaviour plus folding boundaries, leaf-to-root selection chains, opt-in type hints, conservative extract refactoring, validated completion/workspace-symbol resolution, call hierarchy, bounded cross-file navigation and ADR-077 step-context candidates.
- `npm run test:configuration`: six isolated tests cover diagnostics defaults and delivery shapes plus inlay-hint opt-in, invalid-value fallback and both settings shapes.
- `npm run test:lsp`: 26 isolated tests cover the frozen v1 capability contract, deterministic workspace-filesystem discovery with symlinks, traversal, size/depth limits, unreadable paths and cancellation, incremental analysis, signature-help ranges, dynamic workspace folders and cross-file navigation; three stdio tests cover ADR-096 pull-diagnostic negotiation, reports, configuration, live edits, cancellation and transport purity; three raw stdio tests and three unit tests cover ADR-097 semantic-token range/delta negotiation, exact token ranges, delta reconstruction, stale ids, bounded caching and the unchanged full fallback.
- `npm run test:parser`: ten parser-integration tests cover syntax translation, UTF-16 source positions and clamping, incremental edits, malformed-input recovery and ADR-104's indexed conversion regressions used by structural providers.
- `npm run test:mini`: ten isolated tests cover documented operators, token descriptions, structural faults, recovery AST behaviour and live-coding suppression.
- `npm run test:protocol`: eleven raw stdio tests cover framed stdout purity, malformed input, unknown methods, stale completion/workspace-symbol tokens, negative capability assertions, incomplete live-coding requests, workspace-boundary checks, cancellation, configuration changes and shutdown/exit codes.
- `npm run test:soak`: one bounded lifecycle test runs three cycles of 64 rapid edits, checks transport purity, final document state and clean shutdown, and reports RSS growth as advisory evidence with no production telemetry.
- `npm run smoke:clients`: `validation/client-smoke.json` records VS Code and Neovim runs with configuration outside the server core. ADR-058 established the harness, and ADR-106 refreshes the report against the installed public `1.0.0` package with eleven behaviours per client, including all four advertised ADR-077 additions.
- `npm test`: 275 tests in the current working tree, including stdio integration assertions for every advertised capability, negative assertions for the eleven providers outside the re-frozen v1 matrix, resolve-token lifecycle regressions, live-coding requests, workspace bounds, exact local-tag audit evidence, ADR-084 publication-authorization evidence, provenance-backed curated signature regressions, the ADR-111, ADR-112, ADR-113, ADR-114, ADR-115, ADR-116, ADR-117, ADR-118 and ADR-119 research-gate contracts, the ADR-120 Phase 30 exit-criteria verification contract, the ADR-121 multi-snapshot design contract, the ADR-122 parser-gap revisit contract, the ADR-123 advisory platform-evidence contract, the ADR-124 runtime-extraction research contract, the ADR-125 release-preflight contract, the ADR-126 package-evidence review contract, the ADR-127 TypeDoc removal-gate recheck contract, the ADR-128 prototype quarantine contract, the ADR-129 audit-policy verification contract, the ADR-130 second TypeDoc removal-gate recheck contract, the ADR-131 typeref replacement contract, the ADR-132 Phase 31 exit-criteria verification contract, the ADR-133 Phase 30 acceptance contract, the ADR-134 Phase 31 acceptance contract, the ADR-135 documented sound example contract, the ADR-136 exact `1.1.0` candidate release contract, the ADR-137 exact local-tag audit contract, the ADR-138 publication-evidence contract and the focused suites above. The exact tagged candidate gate was 172/172 before ADR-083's and ADR-084's post-tag contracts were added.

## Protocol lifecycle behaviour

- Stdout is reserved for framed JSON-RPC messages; diagnostic text and unexpected input are reported through `window/logMessage` notifications or ignored, never as raw stdout output.
- Malformed JSON bodies are ignored and malformed envelopes receive a framed log notification. Unknown methods return `-32601`, and handler failures return an empty typed fallback without stopping the server.
- Optional `initialize` fields are validated. `workspace/workspaceFolders` is queried at most once when the client advertised that capability but supplied no initial roots; otherwise workspace symbol discovery uses the initialized roots or returns no results. With dynamic folder support, `workspace/didChangeWorkspaceFolders` updates the same root set for workspace symbols, relative import-path completion and cross-file navigation without a watcher or persistent index (ADR-103).
- A lower document version that arrives after a newer version is not scheduled for analysis. Closing a document cancels pending analysis and clears published diagnostics.
- `shutdown` followed by `exit` exits with code 0; `exit` without `shutdown` exits with code 1, matching the LSP lifecycle.
- The bounded soak suite published in `0.2.0` repeats the clean lifecycle after rapid edits and stale versions, reporting RSS growth as advisory evidence without adding production telemetry (ADR-056).

Deferred in the current tree: on-type formatting, declaration/type-definition/implementation navigation, document links, color providers, code lens, linked editing, inline values, monikers, persistent workspace indexing, Strudel compatibility/version selection and refactorings broader than the two conservative actions above. ADR-098 reviews these candidates and records explicit reopening gates for all of them; no capability, trigger character or protocol handler was added. `documentHighlight` is advertised under ADR-082 with the other three ADR-077 additions; `$:` active-pattern semantics and unknown-sample diagnostics remain post-v1 candidates. ADR-111 defers bounded numeric constant folding and rejects an evaluable mini-notation AST under the current contract, so neither is a candidate implementation until a separate ADR supplies an evidence-backed value contract. Document pull diagnostics under ADR-096, negotiated semantic-token range/delta requests under ADR-097 and the signature-help response range under ADR-102 are published in `1.1.0` under ADR-138; none is part of the earlier published v1 matrix. Negative capability assertions remain authoritative for the eleven providers still outside the re-frozen v1 surface. The published `0.1.0` has no custom configuration; `0.2.0` diagnostics settings are documented in ADR-052, `0.5.0` adds opt-in inlay hints under ADR-073, and internal engine settings remain unexposed under ADR-034.

## Phase 28 eval/hush code lens research (ADR-095)

ADR-095 rejects an editor-agnostic eval/hush code lens under the current contract. Official Strudel documentation and pinned 1.2.6 source define whole-document browser REPL shortcuts and scheduler callbacks, but no versioned LSP command, per-range evaluation rule or direct external `hush` API. `codeLensProvider` and `executeCommandProvider` therefore remain absent, no command identifier or setting is introduced, and no static marker claims playback, mute or solo state. Editor-specific eval/stop shortcuts remain client configuration outside the server package; reopening this gate requires an explicit command contract ADR under ADR-063.

## Phase 29 deferred-provider review (ADR-098)

ADR-098 reviews the remaining candidates against official Strudel evidence, real editor workflows and live-coding safety. None passes the implementation gate, so the advertised matrix and negative capability assertions are unchanged.

| Candidate                                    | Decision | Evidence-based reason                                                                                                                                                                    | Reopening gate                                                                                                                                                             |
| -------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Declaration, type definition, implementation | Deferred | Official coding syntax defines no distinct declaration/definition, type-declaration or interface/implementation site; current `definition` already resolves the declarations that exist. | An authoritative Strudel construct with distinct targets, exact ranges and tests proving it is not a duplicate or invented location.                                       |
| Document links                               | Deferred | `samples()` carries URL-bearing runtime string arguments with several schemes, not dedicated link syntax; static `import` is not authoritative pinned REPL syntax.                       | Literal-only extraction, explicit scheme allowlist, exact ranges, no network/filesystem side effects and tests for dynamic, templated and incomplete strings.              |
| Color providers                              | Deferred | Strudel colour values are often patterned or multi-valued, while LSP document colour expects one representable RGB value and safe presentation edits.                                    | A proven static single-colour subset in named arguments, complete hex/CSS-name mapping, no pattern splitting or rewriting and negative tests for patterned/dynamic inputs. |
| Linked editing                               | Deferred | Mini-notation delimiters are structural, not semantically paired rename targets; incomplete delimiters are normal during live coding.                                                    | An authoritative Strudel coupling rule, false-positive evidence on malformed input and client behaviour evidence in VS Code and Neovim.                                    |
| Inline values                                | Deferred | LSP inline values are debugger-adjacent; Strudel pattern state is temporal and this server does not execute patterns.                                                                    | A deterministic, local, non-DAP value model with real editor demand and no code execution or telemetry.                                                                    |
| On-type formatting, expression reflow        | Deferred | No authoritative style contract exists; current formatting is indentation-only and suppresses edits on syntax errors to protect live input.                                              | Narrow evidenced rules, live-edit false-positive tests, undo/latency measurements with p50/p95/p99 and an explicit additive-MINOR ADR.                                     |
| New completion triggers                      | Deferred | Request-time context already covers globals, members, operators, sample/note/scale contexts and import strings; new triggers add popup noise and request volume.                         | Per-trigger demand and noise evidence showing request-time context cannot serve the case, with an additive-MINOR ADR if the capability payload changes.                    |
| Monikers                                     | Deferred | No Strudel identity or LSIF scheme exists; only bounded explicit relative `.strudel` import edges are modelled.                                                                          | A concrete cross-index workflow, stable authoritative identity/versioning rules and client-demand evidence beyond mere specification support.                              |

Nothing in this review changes the published v1 surface: `codeLensProvider` remains rejected by ADR-095, and the eleven providers still outside the re-frozen matrix keep their negative assertions.

## Phase 30 numeric folding and mini-evaluator research (ADR-111)

ADR-111 is research-only. The pinned host grammar permits a small arithmetic subset and official JSDoc examples use expressions such as `140/4` and `1/6`, but no authoritative source defines that an editor may replace those expressions with decimal values. Mini numeric operators are documented, yet operands can be patterned and outcomes depend on runtime pattern composition, seeds or query state. The current recovery AST stores number text and operator targets rather than operand trees, precedence or values.

ADR-111 defers bounded numeric constant folding and rejects an evaluable mini-notation AST under the current contract. Existing `Number` type inference, mini tokens, the four issue codes, the frozen capability and configuration surface, hover, completion, diagnostics and semantic tokens remain unchanged. A later value-hint or static mini-evaluation proposal requires a separate ADR with exact syntax allowlists, bounds, ambiguous-input fallback, stale-range handling, live-edit fixtures and p50/p95/p99 evidence; it must not become a JavaScript/TypeScript type checker or a Strudel pattern evaluator.

## Phase 30 local declaration soundness research (ADR-112)

ADR-112 is research-only. The semantic engine already resolves lexical variables, functions, parameters, named imports and catalog globals with exact ranges and conservative recovery. A one-off classification of the current 1,256 unresolved corpus references found 913 method-style catalog-global uses, 252 other unresolved methods, 79 unresolved values and 12 unresolved calls; none establishes that an unresolved name is invalid.

ADR-112 finds no closed-world contract and adds no unresolved-value diagnostic or strict-locals mode. Pinned Strudel runtime seams inject globals through `evalScope`, mutate pattern and control aliases through `register`, load or alias samples, and register transpiler extensions, while static imports are not authoritative REPL syntax. Unresolved `value` and `assignment` references therefore remain silent; existing `unknown-global` and `unknown-pattern-method` findings, the seven diagnostic codes, capabilities, configuration keys, quick fixes and all source behavior are unchanged. A later proposal needs an immutable versioned global inventory, complete declaration and module rules, exact stale-validated ranges, false-positive evidence over the corpus and live edits, and an additive MINOR ADR under ADR-063.

## Phase 30 dynamic sample key research (ADR-113)

ADR-113 is research-only. The pinned grammar accepts computed property names and spread elements in object literals, but the current mini-notation feature layer deliberately accepts only identifier and string keys from source-local `samples({...})` calls. A one-off parse of the 484 pinned reference examples found two sample-map object literals, three literal keys and zero computed, numeric or spread keys.

ADR-113 fails the dynamic/spread gate and adds no sample-name inference. Pinned Strudel documentation makes sound names available through mutable sample maps, aliases, banks, remote maps and runtime registration, and no complete versioned catalog or local value model exists. Computed, numeric, spread and incomplete keys therefore produce no completion candidates, sample references, hover claims or diagnostics. Existing literal-key completion and hover, explicit catalog records, the seven diagnostic codes, capabilities, configuration keys and all source behavior remain unchanged. A later proposal needs authoritative dynamic-key examples, a complete catalog, a bounded value model with exact stale-validated ranges, false-positive evidence over the corpus and live edits, and an additive MINOR ADR under ADR-063.

## Phase 30 bounded cross-file rename research (ADR-114)

ADR-114 is research-only. Workspace definition and references can resolve a simple explicit relative `.strudel` import to an exported declaration, but the pinned grammar also permits named import aliases. The current import model records only the local identifier range, the bounded scan silently omits unreadable, oversized and limit-exceeded files, and the rename result, transport conversion and handlers carry no multi-document URI, version or cancellation state. A one-off scan of the 484 pinned reference examples found no import or export occurrences, so no pinned corpus evidence establishes an alias or multi-importer workflow.

ADR-114 fails the multi-file rename gate and adds no cross-file edit. Prepare and rename remain document-scoped with exact current-document range validation, and cross-file definition and references remain read-only. Aliased, default, namespace and dynamic imports, re-exports, duplicate or conflicting bindings, truncated scans, stale ranges, cancellation and syntax errors produce no multi-file edit. A later proposal needs a module-graph contract with verified declaration, imported-name and alias ranges, a closed-world or explicit refusal rule, per-URI snapshot validation, deterministic edit assembly, cancellation checks, client-capability gating for `WorkspaceEdit` shapes, alias and multi-importer fixtures, p50/p95/p99 evidence and an additive MINOR ADR under ADR-063.

## Phase 30 bounded cross-file call hierarchy research (ADR-115)

ADR-115 is research-only. The current call hierarchy provider validates a single document version, URI, symbol ID and name, derives callers from resolved call references and derives callees from nested function scopes. Workspace navigation can resolve explicit relative `.strudel` imports to exported declarations and merge references, but it returns locations rather than call edges, owner scopes or per-document item tokens. The call-hierarchy transport resolves only open documents, passes no cancellation token, and has no repeated-scan benchmark or stale multi-document token test.

ADR-115 fails the bounded cross-file call hierarchy gate and adds no cross-file edges. Prepare, incoming calls and outgoing calls remain document-local; stale and malformed item tokens continue to be rejected; and no item or range from another URI is returned. Aliases, unresolved or catalog-only calls, incomplete scans, unopened or unscanned contexts, cancellation and mixed document versions produce no cross-file edge. A later proposal needs a verified module-graph contract, per-document item tokens, bounded context resolution with cancellation, deterministic ordering and deduplication, stale multi-document token and alias fixtures, repeated-scan p50/p95/p99 evidence and an additive MINOR ADR under ADR-063 for any public contract change.

## Phase 30 workspace symbol relevance ranking research (ADR-116)

ADR-116 is research-only for relevance ranking. `workspace/symbol` uses boolean case-insensitive subsequence matching and orders matches by name, URI, offset and container. The comparator originally used host-locale `localeCompare`, contradicting the documented locale-independent ordering guarantee and the code-unit ordering already used by file discovery, while no editor-workload evidence measured query usefulness or demonstrated a bad result order. The editor smoke harness exercises document symbols only, and the advisory workspace benchmark measures empty-query scan latency rather than relevance.

ADR-116 fails the relevance-ranking gate and adds no score, prefix bonus, recency signal or result-selection change. The existing workspace-symbol policy, opaque tokens and 500-result cap remain unchanged. A bounded PATCH-level correctness fix replaces the locale-dependent comparator with code-unit comparison and pins mixed-case and duplicate-name ordering with a regression test; lowercase fixtures and result selection are unchanged. A later proposal needs an exact scoring formula and total deterministic order, explicit truncation semantics, VS Code and Neovim before/after workload evidence, fixtures for exact/prefix/subsequence, case, Unicode, duplicate-name, container and limit cases, repeated-query p50/p95/p99 evidence and an additive MINOR ADR under ADR-063 for any public contract change.

## Phase 30 mini-notation step semantic token research (ADR-117)

ADR-117 is research-only for mini-notation step semantic tokens. Source-local literal `samples({...})` keys, injected catalog sample records and metadata-backed note names are exact completion/hover lookups, not semantic symbols or a new language category. The pinned lexer defines steps, numbers and operators but no note, sample-key or parameter category, and the semantic-token provider already classifies only numbers and validated operators. No editor-workload evidence demonstrates a need for step colours, and the model has no authority to infer unknown samples or runtime pitch from step text.

ADR-117 fails the verified step-token gate and adds no token, legend entry or modifier. Ordinary steps, including source-local keys and metadata-backed notes, produce no semantic token; unknown and dynamic keys, unmatched names, scale-transformed pitch and stale ranges remain unclassified; numeric and operator tokens keep their existing classifications. A later proposal needs pinned category evidence, editor-workload evidence, exact stale-validated ranges, live-edit and incremental fixtures, explicit unknown-sample and pitch negative cases, repeated-request p50/p95/p99 evidence where relevant, and a frozen-contract update plus additive MINOR ADR under ADR-063 and ADR-082 for any legend or encoded-payload change.

## Phase 30 inlay hint and resolve token enrichment research (ADR-118)

ADR-118 is research-only for additional inlay-hint types and resolve-token enrichment. Pinned metadata supplies parameter names, optional/rest markers and return types, but the semantic model has no argument-to-parameter mapping, several calls are deliberately uncurated, and no editor-workload evidence supports denser hints. Completion resolve remains limited to validated catalog-record facts, and workspace-symbol resolve remains range-only without file access.

ADR-118 fails the additional-hint and enrichment gate. Hints remain disabled by default, type-only and derived from resolved references with known Strudel types; no parameter, value, mini-step or runtime-state hint, `data` token, `inlayHint/resolve` capability, tooltip or richer resolve field is added. Stale, mismatched and malformed tokens remain inert. A later proposal needs exact argument or annotation ranges, source-text and version validation, cancellation and incremental live-edit fixtures, explicit negative cases, VS Code and Neovim before/after workload evidence, repeated-request p50/p95/p99 evidence where relevant, and a frozen-contract or additive MINOR update under ADR-063 and ADR-082 for any observable provider, configuration, token or capability change.

## Phase 30 causal diagnostic suppression and additional quick fixes research (ADR-119)

ADR-119 is research-only for causal diagnostic suppression and additional quick fixes. Current suppression avoids speculative findings on syntax-error and incomplete input, and quick fixes are recomputed from fresh diagnostics for exactly four mini structural issues. No test fixture records diagnostics before an edit, applies the edit, reanalyses and proves that no cascade or stale-client edit results. The plausible `Unknown`-receiver method suppression would change clean-syntax reporting and needs both causal fixtures and an ADR-063 contract decision.

ADR-119 fails the gate and adds no diagnostic code, severity, suppression rule, quick fix or code-action kind. The seven diagnostic codes, five severities, configuration schema, four actionable mini codes, three advertised code-action kinds and existing suppression policy remain unchanged. A later proposal needs before/after diagnostics fixtures for every changed case, stale-client-diagnostic and rapid-version-supersession fixtures, source-text range revalidation, syntax-error and incomplete-input negative cases, cancellation coverage, no-cascade assertions, and a frozen-contract or additive-MINOR update under ADR-063 and ADR-082.

## Post-1.1.0 candidate guidance

`docs/ROADMAP.md` groups post-`1.1.0` possibilities into foundation and correctness work, conditional MINOR candidates and closed watch gates. The capability matrix and provider policies above remain authoritative for the published artifact; no candidate is advertised merely because it appears in the plan. The research gates in ADR-098 and ADR-111 through ADR-119 stay closed until their stated evidence is produced and accepted in a new ADR. A future release must preserve the re-frozen v1 contract, add only accepted backward-compatible behaviour and pass its own exact-candidate gate under ADR-138.
