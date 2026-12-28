# Architecture

Status: transport, syntax adapter, semantic engine, language database, document store, feature providers, signature help, mini-notation token analysis and recovery AST, quick fixes, conservative refactoring, document-scoped rename, document and workspace symbols, semantic tokens, conservative formatting, folding, selection ranges, opt-in inlay hints, resolve providers, call hierarchy, bounded cross-file navigation, the performance harness and opt-in local timing implemented on 2026-11-27; other extended capabilities remain under evaluation. Phases 23 and 24 are committed and pushed; Phase 25 published `0.5.0` through the controlled OIDC workflow with evidence recorded in ADR-076; Phase 27 published the re-frozen `1.0.0` contract through the same workflow with evidence recorded in ADR-085. Published `1.2.0` delegates formatting to exact registry `strudel-formatter@0.1.0` through a typed `createRequire` bridge and pins `tree-sitter-strudel@2.1.0` with its mini-notation CST projected out of the stable syntax layer (ADR-139, ADR-140, ADR-141, ADR-144). Existing feature and transport boundaries are preserved.

Authority: `AGENTS.md` sections 3–6.

## Architectural principles

1. Separate syntax parsing, semantic analysis, type inference, language intelligence and LSP transport.
2. Communicate between layers through explicit interfaces and stable internal abstractions.
3. Keep the semantic engine independent of Tree-sitter APIs so the parser or grammar can evolve.
4. Treat the parser as the syntax layer only, not as the semantic engine.
5. Do not build a general JavaScript/TypeScript compiler; implement Strudel semantics and only the JavaScript interoperability the language needs.
6. Keep the server editor-agnostic and responsive during active editing.

## Layer overview

```text
Editor (any LSP client)
        |  LSP over stdio
        v
+---------------------------+
| LSP transport / protocol  |  lifecycle, capabilities, requests, notifications,
| adapter and scheduling    |  cancellation, configuration, response mapping
+---------------------------+
        |  request context
        v
+---------------------------+
| Language intelligence     |  diagnostics, quick fixes, conservative refactoring, completion and resolution, hover, signature help,
| feature providers         |  navigation, call hierarchy, rename, document and workspace symbols with resolve, semantic tokens, formatting, folding, selection ranges, inlay hints, mini-notation rules and other evaluated capabilities
+---------------------------+
        |  semantic queries
        v
+---------------------------+
| Semantic engine           |  scopes, symbols, references, resolution,
| and type inference        |  Strudel-specific type model
+---------------------------+
        |  parser-independent syntax representation
        v
+---------------------------+
| Syntax layer adapter      |  incremental parse trees, node kinds, ranges,
| (Tree-sitter integration) |  recovery behaviour, source locations
+---------------------------+
        |  document text and edits
        v
+---------------------------+
| Text document store       |  versions, incremental edits, snapshots
+---------------------------+

Side inputs:
  - Reproducible language database (generated, manual and runtime-derived metadata)
  - User configuration (published `0.2.0` diagnostics settings, `0.5.0` opt-in inlay-hint setting, and standard LSP formatting options)
```

The current `src/server.ts` implements LSP lifecycle, incremental text sync, completion and completion resolution, code actions for quick fixes and conservative refactorings, hover, signature help, definition, references, call hierarchy, document and workspace symbols with client-gated resolve, semantic tokens, document and range formatting, folding ranges, selection ranges, opt-in inlay hints, prepare rename, rename, push diagnostics and capability-negotiated document pull diagnostics through the same provider. Signature-help responses include the provider's exact innermost call range as an additive JSON-RPC property under ADR-102 without changing advertised capabilities. Workspace roots are updated from `workspace/didChangeWorkspaceFolders` under ADR-103 and fed to the same bounded on-demand scan; no watcher, persistent index or static capability is added. The syntax layer converts node and edit offsets with an ephemeral per-document line-start index under ADR-104; this is a local data structure, not a workspace index, file cache or parser-specific position source. Cross-file definition and references use the existing bounded workspace contexts on demand. Completion inside an explicit relative import string receives workspace file URIs from that same bounded scan only for the active request; no watcher or persistent index is introduced. `src/syntax/` implements the pinned Tree-sitter adapter and the parser-independent `SyntaxDocument` contract, including UTF-16 position/offset conversion for structural providers. `src/semantic/` implements parser-independent snapshots, scopes, symbols, references, limited type inference, incremental reuse and cancellation checks. `src/miniNotation/` implements a lexical token and conservative issue submodel over mini-notation string content plus a Strudel-owned recovery AST built from those tokens. `src/languageDatabase/` implements a reproducible, offline-capable metadata snapshot with a `SemanticCatalog` adapter; Phase 20 adds unambiguous synonym aliases and curated additive signatures behind the same adapter boundary. `src/lsp/` owns the text document store, bounded workspace file discovery, per-version syntax/semantic snapshots and the transport-adjacent cross-file navigation policy. `src/features/` contains transport-independent diagnostics, refactoring, completion and resolve, hover, signature help, navigation, structural, inlay-hint, call-hierarchy, document-symbol, workspace-symbol, semantic-token, formatting and rename providers. Resolve and call-hierarchy tokens are created from current semantic or metadata snapshots and validated at the transport boundary; they never authorize file access. The `src/configuration/` layer parses focused diagnostics settings and the opt-in inlay-hint setting; it has no LSP or parser dependency. Document updates are analysed outside the request handlers on the next event-loop turn; request handlers await the latest scheduled analysis, and superseded document versions are discarded before publication. Published `0.1.0` had no custom configuration channel; published `0.2.0` adds focused diagnostics settings, and published `0.5.0` adds inlay-hint opt-in under ADR-073. ADR-034 records the first-release boundary, ADR-052 records the published diagnostics extension, ADR-063 defines its v1 stability boundary, and Strudel version selection remains deferred. `src/performance/` defines the opt-in local timing recorder used by tests and benchmarks; the server supplies no recorder in production, so there is no telemetry path by default.

The formatting provider in `src/features/formatting.ts` is an adapter over the pinned `strudel-formatter@0.3.1` dependency in the working tree (ADR-139, ADR-186, ADR-204; published `1.8.0` uses `0.2.0`). It loads the formatter's CommonJS entry points with `createRequire`, maps client options, converts ranges with the formatter's UTF-16 helpers and converts the resulting edit into a `SemanticRange`; it contains no parser or formatting rules. Capability advertisement, version/cancellation checks and configuration precedence stay in `src/server.ts`. Formatter failures are logged through the LSP console and yield no edits, and formatter diagnostics never replace server diagnostics. ADR-186 aligned the formatter with `tree-sitter-strudel@2.2.1` and `AGPL-3.0-or-later`; ADR-204 upgrades to `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1` with a single deduped parser resolution and no adapter change.

A resolved-symbol `documentHighlight` provider is implemented in the navigation layer and served by the stdio handler. It returns declaration and assignment ranges as writes and other resolved references as reads. ADR-082 re-freezes the v1 contract with the provider advertised in `initialize`; the transport still registers no index, watcher or additional diagnostic channel. ADR-106 keeps editor clients outside the package while driving the published stdio server; both local clients exercise the four ADR-077 capabilities through the same transport, and an environment override selects either the working-tree build or an installed package without introducing editor dependencies into the core.

ADR-096 adds document pull diagnostics as an additive capability published in `1.1.0`. `src/server.ts` advertises `diagnosticProvider` only after the client advertises `textDocument.diagnostic`, and the handler returns full reports from the same `provideDiagnostics` provider used by push mode. It awaits pending and superseded analysis for the requested URI, returns `ServerCancelled` on cancellation and emits no result id, cache or diagnostic tags. Clients without the capability keep the published push path unchanged.

ADR-097 adds capability-negotiated semantic-token range and delta requests as an additive capability published in `1.1.0`. `src/server.ts` filters the existing transport-independent token provider for `textDocument/semanticTokens/range`, and `src/lsp/semanticTokenResults.ts` owns the bounded document-scoped result-id store and single-edit diff used by `textDocument/semanticTokens/full/delta`. Range responses never become delta bases; stale or foreign result ids fall back to a full response. Full tokens keep their published payload for clients that do not negotiate delta support. The `src/features/semanticTokens.ts` provider and its legend remain unchanged.

ADR-139 replaces the in-repository indentation provider with a thin delegation to `strudel-formatter`, and ADR-140 changes that dependency from an interim local checkout to exact registry `0.1.0`. `src/features/formatting.ts` loads the CommonJS formatter and its LSP adapter through a typed `createRequire` bridge, maps standard LSP `tabSize`/`insertSpaces` to `tabWidth`/`useTabs`, and converts the formatter's `LspTextEdit` into the existing `TextEditResult` contract with `positionToOffset`. `src/server.ts` retains version checks, cancellation, concurrency and error logging, and advertises the two formatting capabilities only when the formatter loads; formatter diagnostics stay informational and expected formatter failures return no edits. No capability, trigger, setting or other provider changes. ADR-141 adds the parser compatibility projection described in `docs/PARSER_INTEGRATION.md`, ADR-186 upgrades the exact formatter pin to `0.2.0` without changing the adapter or capability contract, and ADR-204 upgrades both pins to `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1` while retaining the same projection, adapter and capability contract.

ADR-098 is a research-only deferred-provider review. It adds no architecture layer, provider interface, transport handler, trigger character or client contract. The existing feature and transport boundaries remain authoritative, and the negative capability assertions continue to pin the frozen v1 surface for every candidate that was reviewed.

## Responsibilities

### LSP transport and scheduling

- Own the stdio JSON-RPC connection and LSP lifecycle.
- Advertise only capabilities that are actually implemented.
- Translate LSP requests into feature-provider calls and map results back to LSP types.
- Propagate cancellation and discard superseded work where appropriate.
- Serve `textDocument/diagnostic` only for clients that advertised the capability, wait for stable document analysis before reading a snapshot and keep push publication as the fallback.
- Keep expensive work off the communication-critical path.
- Perform bounded on-demand workspace file discovery for navigation, symbol and import-path completion requests, with symlink, path-containment and unreadable-file guards and deterministic ordering.
- Validate opaque resolve and call-hierarchy tokens at the protocol boundary before allowing provider enrichment or navigation.
- Contain all editor-specific behaviour outside the server core.

### Language intelligence

- Implement individually testable feature providers over the semantic model.
- Use accurate document ranges and return actionable diagnostics.
- Avoid cascading diagnostics when context is incomplete.
- Treat language database lookups as explicit dependencies rather than hidden globals.

### Configuration

- Parse only user-facing diagnostics and inlay-hint settings through a transport-independent boundary.
- Keep provider defaults authoritative for missing, invalid or unknown values; inlay hints remain disabled unless explicitly enabled.
- Apply valid diagnostics overrides to published diagnostics and derived quick fixes without exposing engine internals.
- Request configuration only from clients that advertise the LSP capability, while accepting standard settings notifications; refresh inlay hints only when the client advertises refresh support.

### Performance harness and local timing

- Keep fixture text, baseline data, benchmark results and real-corpus sample selection outside `src/`; only the opt-in recorder interface lives in `src/performance/`.
- Measure layer boundaries and representative provider operations through injected recorders. The default recorder is a no-op, the LSP server supplies no recorder and no user-facing setting, environment variable or network path is added.
- Supplement synthetic fixtures with a deterministic sample from pinned `@strudel/reference@1.2.2` JSDoc examples, verifying provenance and the committed corpus hash before use.
- Treat hosted CI latency results as advisory because the baseline is hardware-specific; local numeric thresholds aid investigation but are not correctness gates.

### Semantic engine and type inference

- Build a parser-independent representation of scopes, symbols, bindings and references.
- Resolve Strudel calls, chainable pattern methods, user definitions and mini-notation string contexts.
- Attach validated token-level and structured mini-notation facts without importing Tree-sitter or the pinned mini parser into this repository.
- Apply a limited, Strudel-specific type model.
- Support incremental invalidation and cancellation-aware analysis.
- Never require Tree-sitter node types at this layer.

### Syntax layer adapter

- Own the dependency on the chosen versioned Tree-sitter parser.
- Preserve source locations and support incremental parsing.
- Normalise parser-specific node kinds into a stable syntax representation.
- Isolate grammar/parser integration tests from semantic engine tests.

### Text document store

- Track document versions and incremental edits.
- Provide immutable snapshots to the syntax and semantic layers.
- Avoid unnecessary whole-document recomputation.

### Reproducible language database

- Combine generated metadata from pinned authoritative Strudel sources, manually maintained semantic information and runtime integration where genuinely necessary.
- Record metadata origin and source versions.
- Work offline after installation.
- Support future selection between Strudel versions.

The Phase 33/35 working tree adds `src/languageDatabase/strudelRuntime.ts`, a distinct offline fact layer for runtime-injected Strudel names from pinned `@strudel/repl@1.4.0` and `@strudel/web@1.4.0` bundles (ADR-161). It is metadata only: no Strudel package is imported or executed, no source is vendored and no declaration or navigation target is created. Metadata generation now derives Pattern return types and registered-global membership from pinned `@strudel/pattern@1.3.0` and `@strudel/core@1.3.0` sources, excluding `drawLine`; `RuntimeSymbolMetadata.receiverKinds` lets runtime methods declare additional receiver types such as mini-notation strings. The generated snapshot is `strudel-1.3.0`; the audio/web packages are pinned at `1.4.0` and reference JSDoc remains at `1.2.2` (ADR-175). See [STRUDEL_RUNTIME_FACTS.md](STRUDEL_RUNTIME_FACTS.md).

Phase 32 added `src/languageDatabase/hydra.ts`, a distinct provenance-tagged fact layer for Hydra globals, `H`, output sources and chain methods from pinned `@strudel/hydra@1.3.0` and `hydra-synth@1.4.0` sources (ADR-156, ADR-157, ADR-159). It is metadata only: the facts are not merged into the Strudel snapshot, not indexed as Pattern methods and not imported from Hydra at runtime. `src/features/hydra.ts` resolves names by call form for the existing completion, hover, signature-help and diagnostics providers; bare names use Hydra global facts, member names stay with the Strudel Pattern-method catalog and fall back to Hydra chain facts only when no Strudel method resolves. No capability, configuration, transport or diagnostic-code contract changes. See [HYDRA_FACTS.md](HYDRA_FACTS.md).

`src/languageDatabase/generated.ts` is committed output of `scripts/generate-metadata.mjs`. It contains 1,301 named records: authoritative JSDoc from `@strudel/reference@1.2.2` plus tier-tagged runtime Pattern method facts, source provenance for all 17 pinned Strudel packages, and no machine-specific paths. The generator validates versions, tarball integrity, licences and repository URLs before writing output. `manual.ts` supplies curated semantics for common pattern constructors and controls, while `LanguageDatabaseOptions` permits explicit runtime-derived entries and additional Strudel versions. Pinned `deprecated` flags are copied into language records and rendered by completion, completion resolve and hover as a flag plus Markdown documentation; no diagnostic code is added for deprecation. ADR-121 designs future snapshot identity, per-snapshot provenance, workspace-first selection and refusal fallbacks. It is a design record only: the server still constructs one default `1.3.0` catalog and no compatibility setting is exposed. ADR-124 records a research-only, build-time Node path for runtime corroboration using a narrow ESM resolution hook. ADR-167 implements that path in `scripts/extract-pattern-methods.mjs`, a short-lived child process that corroborates method registration across all pinned packages; no Strudel runtime import occurs in the published server. The distinct Hydra and Strudel runtime fact layers introduced in `1.4.0` remain separate from this Pattern-method inventory.

## Data flow

### Document change

1. LSP transport applies the incremental edit to the document store.
2. Syntax adapter incrementally updates the syntax representation.
3. Semantic engine invalidates affected scopes/symbols, recomputes the minimum necessary model and shifts reusable mini-notation token and AST ranges.
4. Diagnostics are published from the resulting semantic model, with suppression rules for incomplete context.

### Feature request

1. LSP transport creates a request context with document version, position and cancellation token.
2. For resolve and call-hierarchy requests, the transport first validates the opaque token against the current item and snapshot.
3. Feature provider queries the semantic model, syntax structure and language database; cross-file navigation and import-path completion consume only file data already supplied by the bounded workspace scan.
4. Results are mapped to LSP response types; workspace-symbol ranges are withheld only for clients that advertise partial-range support.
5. Obsolete requests are cancelled or discarded when a newer document version supersedes them.

## Stable contracts

Implemented syntax contracts (exported from `src/syntax/index.ts`):

- `TextDocumentSnapshot` — immutable text and version input to the syntax layer.
- `SyntaxDocument` — parser-independent syntax representation with source ranges.
- `SyntaxAdapter` — operations for incremental parse, update and node inspection.
- `SyntaxNode`, `SyntaxRange`, `SyntaxKind` — normalized syntax tree values with no Tree-sitter types.

Implemented semantic contracts (exported from `src/semantic/index.ts`):

- `SemanticDocument` — immutable scopes, symbols, references, mini-notation argument contexts and resolved types for a document version.
- `SemanticEngine` — versioned analysis with optional previous snapshot and cancellation token.
- `SemanticCatalog` — metadata lookup boundary consumed by the semantic engine.
- `StrudelType`, `SemanticScope`, `SemanticSymbol`, `SemanticReference` — parser-independent semantic values.

Implemented language database contracts (exported from `src/languageDatabase/index.ts`):

- `LanguageDatabase` — versioned lookup of global, pattern-method and sample metadata.
- `GeneratedMetadataSnapshot` — deterministic JSDoc-derived records with source provenance.
- `ManualSemanticEntry` — curated return types, mini-notation argument positions, curated signatures and per-signature provenance from pinned official sources.
- `RuntimeSymbolMetadata` — optional runtime-derived extension point; no runtime import is used by default. Phase 33 adds optional `signatures` and `receiverKinds` for offline facts and a `constant` kind for Pattern-valued signals.
- `STRUDEL_RUNTIME_FACTS` and `STRUDEL_RUNTIME_PROVENANCE` — offline runtime-injected Strudel facts with exact `1.3.0` bundle provenance (Phase 33 working tree; not part of the generated Strudel snapshot).
- `createCatalogFromLanguageDatabase` — adapter from the database to `SemanticCatalog`.
- `HydraFact`, `HydraFactForm`, `HydraParameter`, `HydraPackageProvenance`, `HYDRA_GLOBAL_FACTS`, `HYDRA_CHAIN_FACTS` and `HYDRA_PROVENANCE` — offline, provenance-tagged Hydra facts resolved by call form in the feature layer (Phase 32 working tree; not part of the Strudel snapshot).

Implemented document and feature contracts (exported from `src/lsp/index.ts` and `src/features/index.ts`):

- `AnalyzedDocument` — one immutable text, syntax and semantic snapshot pair per document version.
- `DocumentAnalysisService` — incremental document updates with cached syntax/semantic results.
- `FeatureContext` — provider input combining the document snapshot, syntax node at the request offset and language database.
- `LanguageDiagnostic`, `DiagnosticFix`, `QuickFixResult`, `RefactoringResult`, `TextEditResult`, `CompletionCandidate`, `CompletionRequestOptions`, `CompletionResolveData`/`Input`/`Result`, `HoverResult`, `SignatureHelpResult`, `DefinitionResult`, `ReferenceResult`, `WorkspaceLocationResult`, `DocumentSymbolKind`, `DocumentSymbolResult`, `WorkspaceSymbolResult`, `WorkspaceSymbolResolveData`/`Input`/`Result`, `FoldingRangeResult`, `SelectionRangeResult`, `InlayHintResult`, `CallHierarchyItemResult`, `CallHierarchyData`, `CallHierarchyCallResult`, `SemanticTokenModifier`, `SemanticTokenResult`, `SemanticTokenType`, `FormattingOptions`, `FormattingResult`, `PrepareRenameResult` and `RenameResult` — transport-independent provider results mapped by `src/server.ts`.

Implemented mini-notation contracts (exported from `src/miniNotation/index.ts`):

- `MiniNotationToken`, `MiniNotationTokenKind`, `MiniNotationIssue` and `MiniNotationAnalysis` — parser-independent lexical facts, including expected closers for safe fixes, attached to semantic mini-notation arguments.
- `MiniNotationAst`, `MiniNotationAstNode`, `MiniNotationAstNodeKind`, `buildMiniNotationAst` and `miniNotationAstNodes` — a recovery-oriented structure over the pinned lexer with absolute ranges, nested groups, operator targets and explicit incomplete/error states. It is additive and is not a full mini-notation compiler.
- `analyzeMiniNotation` and `TOKEN_DESCRIPTIONS` — document-offset scanner and descriptions derived from pinned Strudel sources.

Proposed contracts for later phases:

- `FeatureProvider` — common request contract if provider count makes the current explicit functions unwieldy.
- `RequestContext` — document version, position, configuration, cancellation and progress plumbing.

## Explicit constraints

- The parser dependency must be pinned to an explicit version and must not be vendored into this repository.
- No Tree-sitter types cross into the semantic engine or feature-provider interfaces.
- No blocking full-document analysis in the LSP message loop.
- No editor-specific requirements in the core package.
- Capabilities are advertised only when implemented and verified.

## Evolution strategy

- Parser upgrades are deliberate and validated with separate parser integration tests.
- Language metadata records source versions so multiple Strudel versions can be supported without rewriting the semantic engine.
- New LSP capabilities are added behind explicit provider interfaces and tracked in `docs/LSP_FEATURES.md`.
