# Strudel Language Specification

Status: host-language constructs are preliminary; mini-notation token and additive AST rules below were verified against the pinned Strudel source on 2026-11-27.

Published `1.5.0` uses the `strudel-1.2.6:49c5ecf8` catalog; published `1.6.0` uses `strudel-1.3.0:e760e616` under ADR-175/ADR-179/ADR-180. The following pins describe published `1.6.0`: supported Strudel snapshot `1.3.0`, through `@strudel/core@1.3.0`, `@strudel/pattern@1.3.0`, `@strudel/mini@1.3.0` and `@strudel/transpiler@1.3.0`; audio/web packages are pinned at `1.4.0`. `@strudel/reference@1.2.2` supplies pinned JSDoc metadata and is not a second language target; ADR-065 records the dependency-update policy.

## Scope

Strudel is a JavaScript-hosted live-coding language. Language intelligence must understand both the surrounding JavaScript-like DSL and the mini-notation embedded in pattern strings. It must not degrade into generic JavaScript completion plus string highlighting.

Sources:

- Strudel mini-notation documentation: <https://strudel.cc/learn/mini-notation/>
- Strudel FAQ and `$:` stack-member guidance: <https://strudel.cc/learn/faq/>
- `@strudel/core` package: <https://registry.npmjs.org/@strudel/core>
- Parser project README: <https://github.com/PedroZappa/tree-sitter-strdl>

## Host-language constructs

Verified examples from authoritative sources include:

```js
s('bd').fast(2);
note('c e g b');
$: s('bd*4');
```

Constructs to model:

- Dollar-labelled expression statements (`$: expr`) as static active-pattern declarations. Strudel 1.3.0 transpiles them to `expr.p('$')`; the label is a registration key, not a JavaScript binding, and editor hints must not infer playback or scheduler state. See ADR-087.
- Variable declarations and user-defined functions.
- Calls to pattern-producing functions such as `s`, `sound`, `n`, `note` and `stack`.
- Chainable pattern methods such as `.fast`.
- Object and array literals used as pattern arguments.
- String literals that are either mini-notation or ordinary strings depending on syntax and call context.
- Parameters, lexical scopes and references to user-defined bindings. Official coding-syntax documentation describes functions, chained calls, comments, strings and user-defined `register` chains without defining separate declaration/definition sites, navigable type declarations or interface implementations (ADR-098).

The parser project README states that its injected mini-notation functions include `s`, `sound`, `n`, `note`, `scale`, `chord`, `arp`, `gain`, `speed`, `pan`, `cutoff`, `lpf`, `hpf`, `hpq`, `delay`, `rev`, `stack` and `cat`. This list is parser metadata, not yet an authoritative semantic database.

## Mini-notation

Mini-notation is a compact rhythm/pattern language embedded in strings. Verified rules from the official documentation and pinned 1.3.0 sources:

- Double-quoted literals and template literals are converted to mini notation by the pinned transpiler; single-quoted literals remain ordinary strings. ADR-092 recommends analyzing only substitution-free backticks in a future bounded extension; `${...}` substitutions remain ordinary JavaScript and are not mini lexed. ADR-093 implements that bounded seam: untagged templates without substitutions receive the same lexical analysis between backticks, while substituted templates remain silent.
- Space-separated events form a sequence inside one cycle.
- `*` speeds a pattern up and `/` slows it down; numeric and patterned operands are allowed.
- `<...>` is slow alternation, playing one alternative per cycle.
- `{...}` is polymeter and optional `%n` sets explicit steps per cycle.
- `[...]` nests or subdivides events within one outer event.
- `~` or `-` represents a rest.
- `,` produces a parallel stack; `|` selects one alternative randomly.
- `@` and `_` assign temporal weight.
- `!` replicates a step without speeding it up; it is not velocity.
- `?` applies probabilistic deletion; the default probability is 0.5.
- `:` supplies list/sample parameters such as `bd:0:0.3`.
- `(beats, segments[, rotation])` expresses Euclidean rhythms.
- `^` marks the first step of a sequence; `a . b c` is feet syntax equivalent to `a [b c]`, while `a.b` is one atom.
- `note()` accepts a letter a–g/A–G, optional `b`/`#` accidentals and an optional possibly negative octave, or a MIDI number; `n()` accepts a zero-based number or sample index. `scale()` turns numbers into scale degrees or quantizes note strings to the nearest scale note, but it transforms values after the pattern is written rather than restricting the literal token vocabulary. The pinned `scale` metadata also documents the `C:major` root/type form and alternations such as `C:<major minor>/2` (ADR-090).

The authoritative grammar is `node_modules/@strudel/mini/krill.pegjs` from the pinned `@strudel/mini@1.3.0`. The generated `krill-parser.js` and `@strudel/mini/test/mini.test.mjs` confirm token boundaries and defaults; `@strudel/pattern@1.3.0` JSDoc documents `*` as `.fast()` (`pattern.mjs:2421`), `/` as `.slow()` (`pattern.mjs:2447`), `~` as silence (`pattern.mjs:1600`), `:` as sample parameters and Euclidean calls (`euclid.mjs:68`). `@strudel/reference@1.2.2` is the pinned JSDoc metadata source and is one generation behind the pinned 1.3.0/1.4.0 sources, so grammar evidence takes precedence when the two conflict.

Example from the official documentation:

```js
note('<[g3,b3,e4] [a3,c3,e4] [b3,d3,f#4]>*2');
```

The language server's submodel is lexical plus a Strudel-owned recovery AST. The AST nests `[...]`, `<...>`, `{...}` and `(...)` groups, classifies steps, rests and numbers, and records operator nodes with the preceding node's range. It marks empty groups, unclosed groups, trailing operators and separators, and closer errors with precise absolute ranges, but it is not a full mini parser or pattern evaluator. Speculative issues for unclosed delimiters, trailing operators and unsupported characters remain suppressed during live coding; the four existing structural diagnostic codes are unchanged. ADR-091 records why additional grammar-rejected forms remain silent. ADR-093 extends the same lexical seam to untagged templates without substitutions; recovery AST kinds are unchanged.

## Semantic information to model

- Which calls produce patterns and which arguments accept mini-notation.
- Which string syntax triggers mini-notation interpretation in each call context.
- Pattern method names, signatures and return kinds.
- Sample/sound identifiers and their source package/version.
- User-defined bindings, parameters and lexical scope.
- Numeric, string, array and object argument shapes.
- Interpretation of incomplete input during live editing.

## Versioning

- Metadata generation must record the exact Strudel source version used.
- Constructs must be revalidated when the pinned Strudel version changes.
- The semantic engine must be designed so future Strudel versions can be described by additional metadata rather than hardcoded rewrites.

## Open questions

- Optional, rest and overloaded parameters are represented by `SemanticSignature` and authoritative generated signatures under ADR-109; no current authoritative source supplies distinct overloads for one longname, so generated signatures are grouped only when such evidence exists and identical records are deduplicated. ADR-110 records pinned source provenance on curated signatures and expands them only where official source or documentation supplies the full user-facing contract.
- Whether the additive recovery AST should later become an evaluable mini-notation syntax tree with new, evidence-backed language facts. ADR-111 rejects that change under the current contract: the AST remains syntax-shape and recovery only, numeric tokens carry no value, and a future static evaluation view requires its own operand-grammar and incremental-range ADR rather than becoming a pattern evaluator.
- Exact diagnostic rules for malformed mini-notation beyond verified structural faults; ADR-091 found no additional form that passes the pinned-evidence, exact-range and live-edit-suppression gate, so misplaced `%` and adjacent operators stay silent until cursor-aware parser location mapping exists. Global unknown-sample diagnostics are blocked by ADR-088 unless a complete, versioned and authoritative catalog becomes available.
- Exact semantics for `${...}` substitutions inside mini-notation templates; ADR-092 found no authoritative pinned contract and recommends leaving substitutions and later quasis outside the lexical seam. ADR-093 implements only the evidenced substitution-free subset and leaves this question open.
- How much JavaScript expression evaluation is needed for useful constant folding without building a JS type checker. ADR-111 finds no pinned static folding contract and defers the feature; any later proposal must be an internal, bounded syntax-node fact with explicit bailouts and no capability, diagnostic, type-inference or source-rewrite change.
- Whether bounded local declarations can close unresolved-value diagnostics. ADR-112 finds no closed-world contract: document-local declarations and the pinned catalog can resolve names, but Strudel runtime injection, registration, aliases and imports keep the valid-name set open. Unresolved values stay uncertainty facts with no diagnostic; any later proposal needs a complete versioned inventory, declaration-coverage rules and false-positive regression evidence.
- Whether dynamic, computed or spread sample-map keys can produce sample-name facts. ADR-113 finds no sound catalog or local value rule: the pinned grammar accepts those object forms, but authoritative examples use only literal keys and Strudel aliases, banks and runtime maps keep names open. Computed, numeric, spread and incomplete keys remain silent; any later proposal needs a complete versioned catalog, a bounded value model and false-positive regression evidence.
- Whether explicit relative `.strudel` imports can support sound cross-file rename. ADR-114 finds no multi-file safety contract: the pinned grammar permits aliases while the current navigation model exposes only local identifier ranges, and the bounded scan cannot prove complete importer coverage. Rename stays document-scoped; any later proposal needs verified exported-declaration, imported-name and alias ranges, closed-world or refusal rules, stale-text and cancellation checks, and deterministic edit evidence.
- Whether explicit relative `.strudel` imports can support bounded cross-file call hierarchy. ADR-115 finds no sufficient graph contract: navigation returns locations rather than call edges or owner scopes, the call-hierarchy transport resolves only open documents, and no stale multi-document token or repeated-scan-cost evidence exists. Call hierarchy stays document-local; any later proposal needs per-document item tokens, verified module-graph edges, cancellation, deterministic ordering and p50/p95/p99 evidence.
- Whether verified mini-notation steps should receive semantic tokens. ADR-117 finds no independent semantic-token or pitch claim in source-local sample keys or metadata note names: source-local keys are exact document facts and metadata note names are a pinned candidate vocabulary, while unmatched samples and runtime pitch remain silent. Any later proposal needs editor evidence, exact ranges and an additive frozen-legend contract ADR.
- Whether additional inlay-hint types or richer resolve-token enrichment should become language facts. ADR-118 finds no sound inference beyond resolved Strudel types and authoritative metadata: parameter-name and value hints need argument-mapping or value facts not defined by the pinned language, and resolve enrichment must not claim data absent from the current snapshot. Hints remain opt-in and stale tokens inert; any later proposal needs pinned evidence, exact ranges, live-edit fixtures and an additive ADR.
- Whether broader causal diagnostic suppression or additional quick fixes should become language policy. ADR-119 finds no before/after fixture evidence that broader suppression or new fixes avoid cascades or stale-client edits; current suppression follows syntax-error and incomplete-mini recovery states, and only the four validated mini structural faults have fixes. Any later proposal needs causal fixtures, source-text range validation and an additive contract ADR.
