# Parser Integration

Status: **version 2.1.0 published in `1.2.0`; version 2.1.1 pinned for `1.3.0`–`1.6.0` under ADR-152; version 2.2.1 published in `1.7.0` and `1.8.0` under ADR-181/186; version 3.0.2 pinned in the working tree under ADR-204. Compatibility, adapter projection, real-corpus revalidation and AGPL licensing policy resolved; the former upstream operator and Unicode-identifier gaps are closed in the working tree while remaining historical for published releases. Version 2.0.3 evidence remains historical under ADR-122.**

Authority: `AGENTS.md` section 3, "Tree-sitter integration".

## Requirement

`AGENTS.md` names <https://github.com/PedroZappa/tree-sitter-strdl> as the independent parser project. The re-implementation must consume a versioned npm dependency, pin it to an explicit version, avoid duplicating grammar/parser/bindings, preserve source locations, support incremental parsing, and keep parser integration tests separate from semantic engine tests. Licensing inconsistencies had to be resolved before adoption or redistribution.

## Verified facts (2026-11-25)

| Source                                         | Evidence                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| npm registry                                   | `tree-sitter-strdl` latest is `1.3.4`, published 2025-11-28. Its repository field points to `github.com/joshuadanpeterson/tree-sitter-strdl`, licence field is MIT, peer dependency is `tree-sitter ^0.22.4`. Version `1.1.8` is also published with the same repository owner and MIT metadata. |
| npm registry                                   | `tree-sitter-strudel` latest is `1.1.8`, published 2025-08-01. Its repository field points to `github.com/pedrozappa/tree-sitter-strdl` and its licence field is MIT.                                                                                                                            |
| `PedroZappa/tree-sitter-strdl` GitHub API      | Default branch `main`; detected licence `AGPL-3.0`; description "Tree-sitter parser for Strudel, a Tidal Cycles based live coding DSL."                                                                                                                                                          |
| `PedroZappa/tree-sitter-strdl` `LICENSE`       | Full GNU Affero General Public License v3 text. The file was changed to AGPL-3.0 in a signed 2025-07-29 commit by the repository owner.                                                                                                                                                          |
| `PedroZappa/tree-sitter-strdl` `package.json`  | Name `tree-sitter-strudel`, version `1.1.8`, `license: MIT`, repository `https://github.com/pedrozappa/tree-sitter-strdl`, author "Zedro".                                                                                                                                                       |
| `joshuadanpeterson/tree-sitter-strdl`          | A fork of `PedroZappa/tree-sitter-strdl`. Its `LICENSE` is AGPL-3.0 while its `package.json` declares MIT and identifies version `1.3.4` with author Josh Peterson.                                                                                                                              |
| npm README for `tree-sitter-strdl@1.3.4`       | Describes a maintained fork of Pedro Zappa's grammar, extends it beyond upstream `1.1.8`, and points to `joshuadanpeterson/tree-sitter-strdl`.                                                                                                                                                   |
| `tree-sitter-strudel@1.1.8` tarball inspection | Contains native prebuilds for `darwin-arm64`, `darwin-x64`, `linux-arm64`, `linux-x64`, `win32-arm64`, `win32-x64`, plus `tree-sitter-strudel.wasm`. Its `LICENSE` file is AGPL-3.0.                                                                                                             |
| `tree-sitter-strdl@1.3.4` tarball inspection   | Contains grammar/bindings/query files but no prebuild binaries and no WASM artifact. Its `LICENSE` file is AGPL-3.0.                                                                                                                                                                             |

Sources:

- <https://registry.npmjs.org/tree-sitter-strdl>
- <https://registry.npmjs.org/tree-sitter-strudel>
- <https://registry.npmjs.org/tree-sitter>
- <https://api.github.com/repos/PedroZappa/tree-sitter-strdl>
- <https://raw.githubusercontent.com/PedroZappa/tree-sitter-strdl/main/LICENSE>
- <https://raw.githubusercontent.com/PedroZappa/tree-sitter-strdl/main/package.json>
- <https://raw.githubusercontent.com/joshuadanpeterson/tree-sitter-strdl/main/LICENSE>
- <https://raw.githubusercontent.com/joshuadanpeterson/tree-sitter-strdl/main/package.json>
- <https://codeberg.org/uzu/strudel/raw/branch/main/LICENSE>
- <https://registry.npmjs.org/@strudel/core/1.3.0>

## Licence resolution

Historical facts (2026-11-25): the repository named in `AGENTS.md` had an AGPL-3.0 `LICENSE` file but MIT metadata in `package.json`. The published npm package under the `tree-sitter-strdl` name declared MIT but pointed to a different fork/repository. No public issue or pull-request comment resolving the contradiction was found.

The user initially decided that **MIT was authoritative** for the 1.1.8-era plan and intended an owner-owned correction to the original `PedroZappa/tree-sitter-strdl` repository. No issue or pull request was opened, and no action was taken against the fork. That plan is retained for provenance in ADR-003 but is superseded.

Current resolution (2026-12-22): `tree-sitter-strudel@2.2.1` declares `AGPL-3.0-or-later` in `package.json` and bundles a matching AGPL `LICENSE`; the earlier 2.0.2, 2.0.3 and 2.1.1 releases declared `AGPL-3.0-only`. Strudel itself uses AGPL-3.0, while the Tree-sitter runtime is MIT. By explicit user decision in ADR-032, this project is now `AGPL-3.0-or-later`, so no MIT-corrected parser release is required. Publication of `0.2.0` was completed under ADR-060 and ADR-061; future releases still require separate explicit authorization.

## Adopted versions and provenance (updated 2026-12-04)

| Item                    | Value                                                                                                                                                                              |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Parser package          | `tree-sitter-strudel@3.0.2` (working tree; published `1.8.0` pins `2.2.1`, `1.6.0` pins `2.1.1`)                                                                                   |
| Parser repository       | `git+https://github.com/pedrozappa/tree-sitter-strdl.git`                                                                                                                          |
| Parser tarball          | `https://registry.npmjs.org/tree-sitter-strudel/-/tree-sitter-strudel-3.0.2.tgz`                                                                                                   |
| Parser integrity        | `sha512-L+fNFMHy+1GiYFQhXPCYQnNpdwcZUFkpIr9QpPC0YqQkEedCMzasC8dGTvyKEAwIz8CjnCufeg6ET/W7ew5DBA==`                                                                                  |
| Parser SHA-1            | `fe0976e05936746e1c0c08107510d92085686502`                                                                                                                                         |
| Formatter package       | `strudel-formatter@0.3.1` (`sha512-kfGYj32Or4n86RPmC9+ImXKA7kDn+/vMtehrOjtmF51flGzB7VwG6BMMv047we0kV4xADJIiHrigT4fipMoRqQ==`, `AGPL-3.0-or-later`; published `1.8.0` pins `0.2.0`) |
| Parser declared licence | `AGPL-3.0-or-later` in `package.json`; AGPL `LICENSE` file — consistent                                                                                                            |
| Tree-sitter runtime     | `tree-sitter@0.25.1`                                                                                                                                                               |
| Runtime integrity       | `sha512-mrcEdkYtHfrK1A6fs3O6FxkBo0Qig5XUXqHhxUOQu0bmPo00QF4XaSx4edpazdHwxnSCjlGKGgIqWdaN4dvTLA==`                                                                                  |
| Runtime peer range      | `tree-sitter@^0.25.0` — accurate for the 0.25 runtime family                                                                                                                       |

Both versions are pinned exactly in `package.json` and recorded in `package-lock.json`.

### Upgrade from 1.1.8 to 2.0.2

The user directed the upgrade to `tree-sitter-strudel@2.0.2` on 2026-11-26. This is a major grammar rewrite: node types changed substantially (see the next section). The adapter's stable `SyntaxKind` contract absorbed the changes in `kinds.ts` and `types.ts`; no semantic layer changes were needed.

The 2.0.2 package resolves two earlier concerns:

- **Licence metadata is now consistent**: both `package.json` (`AGPL-3.0-or-later`) and the bundled `LICENSE` file declare AGPL. The previous 1.1.8 contradiction between MIT metadata and an AGPL licence file no longer applies to the adopted version.
- **Peer range is now accurate**: 2.0.2 declares `tree-sitter ^0.25.0`, matching the pinned `tree-sitter@0.25.1`. The stale-peer workaround is no longer needed for this parser.

### Upgrade from 2.0.2 to 2.0.3 (2026-11-29, ADR-122)

With explicit user approval, the exact parser pin was upgraded to `tree-sitter-strudel@2.0.3`, published 2026-11-28. Upstream raised string and template character token precedence so `//` and `/*` inside literal content cannot be lexed as comments while template substitutions still parse. The grammar, generated parser and bindings remain an external npm dependency; no parser source was copied, patched or vendored. The node-kind set consumed by `kinds.ts` did not change, and the `tree-sitter@0.25.1` peer range and AGPL-3.0-or-later licence metadata remained compatible.

The parser suite, full corpus, compatibility contract and benchmark regression check were rerun for this pin. `%` modulo remains unsupported upstream; `??` nullish coalescing was isolated from the previously grouped 2.0.2 gap evidence. Both remain conservative parser limitations with no local workaround. See the evidence section below and ADR-122.

### Upgrade from 2.0.3 to 2.1.0 (2026-12-02, ADR-141)

Published `1.2.0` pins `tree-sitter-strudel@2.1.0`, published 2026-12-02. Upstream added a mini-notation CST inside string and template arguments: 19 `mini_*` named nodes, `template_chars`, and operator tokens including `%`, `..`, `@`, `^`, `_` and `|`. A direct upgrade changed `nodeAt` results, mini-notation diagnostics, quick fixes, import-path completion and template attachment, so the adapter now projects those nodes out at the Tree-sitter boundary:

- `src/syntax/kinds.ts` names the omitted parser node types.
- `src/syntax/treeSitterSyntaxAdapter.ts` drops mini nodes and raw template chunks, suppresses error/missing children inside string and template hosts, restores fragmented opaque string literals into one `string` node, and recomputes `hasError` from the projected tree.
- `templateSubstitution` children remain visible, preserving ADR-093's substitution rule. No new `SyntaxKind` reaches the semantic or feature layers.

The corpus was regenerated deliberately: 484 examples, 482 clean parses, two upstream gaps, error-node total reduced from 3 to 2. The parser suite, full test suite, corpus validation, compatibility checks, package verification and benchmark regression check were rerun. The committed benchmark baseline remains the historical linux-x64/2.0.2 measurement; a 2.1.0 check passed against it without repointing it. No grammar, generated parser, binding or query file was copied into this repository.

### Node type changes in 2.0.2

The grammar moved from Strudel-specific node names to a JavaScript-like structure. The adapter absorbs all of this in `src/syntax/kinds.ts`; no other layer sees parser node names.

| 1.1.8 node                  | 2.0.2 equivalent                               |
| --------------------------- | ---------------------------------------------- |
| `function_call`             | `call_expression`                              |
| `method_call`               | `member_expression` inside `call_expression`   |
| `chained_method`            | nested `call_expression` + `member_expression` |
| `expression`                | `expression_statement` / removed wrapper       |
| `lexical_declaration`       | `variable_declaration`                         |
| `assignment`                | `assignment_expression`                        |
| `additive_expression`       | `binary_expression`                            |
| `multiplicative_expression` | `binary_expression`                            |

New named node types in 2.0.2 include `arguments`, `assignment_pattern`, `await_expression`, `block`, `computed_property_name`, `conditional_expression`, `export_declaration`, `formal_parameters`, `function_declaration`, `import_declaration`, `import_specifier`, `labeled_statement`, `named_imports`, `new_expression`, `parenthesized_expression`, `return_statement`, `spread_element`, `subscript_expression`, `tagged_template_expression`, `template_string`, `template_substitution`, `try_statement`, and `unary_expression`. All are mapped in `kinds.ts`.

## Runtime override

`tree-sitter@0.22.4` was tested first against 1.1.8 and failed at `Parser.setLanguage` with `TypeError: Cannot read properties of undefined (reading 'length')` while initialising node-type metadata. The generated parser declares `LANGUAGE_VERSION 15`, which aligns with the 0.25 runtime family.

`tree-sitter@0.25.1` is pinned. With 2.0.2 and 2.0.3, the parser's peer range (`^0.25.0`) matches the runtime, so the earlier `legacy-peer-deps` rationale no longer applies. The repository `.npmrc` was removed on 2026-11-27 after clean consumer and development installs were verified with `legacy-peer-deps=false`; evidence is in `docs/TESTING_STRATEGY.md` and ADR-054.

## Compatibility validation

### Phase 1 smoke validation (2026-11-25, `tree-sitter-strudel@1.1.8`)

A temporary CommonJS smoke script loaded both packages through the project's `node_modules` and produced:

| Check                    | Result                                                                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Load and set language    | Pass with `tree-sitter-strudel@1.1.8` and `tree-sitter@0.25.1`.                                                                                                            |
| Initial parse            | `note("bd sd")` produced root `source_file`, `hasError: false`, indices `0..13`, child type `expression`.                                                                  |
| Incremental edit/reparse | Inserting `" cp"` and reparsing produced `note("bd sd cp")`, `hasError: false`, indices `0..16`.                                                                           |
| Malformed input          | `note("bd sd"` produced root `source_file` with `hasError: true` and did not throw.                                                                                        |
| Clean install            | `npm install --ignore-scripts` succeeded with the then-current `.npmrc`; `npm ls --depth=0` showed the exact pinned versions. The setting was later removed under ADR-054. |
| Runtime audit            | `npm audit --omit=dev` reported zero vulnerabilities.                                                                                                                      |

### Phase 3 upgrade validation (2026-11-26, `tree-sitter-strudel@2.0.2`)

After the upgrade, the dedicated parser integration suite under `test/parser/` was updated for the new node structure and passes with `tree-sitter-strudel@2.0.2` and `tree-sitter@0.25.1`:

| Check                    | Result                                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Load and set language    | Pass.                                                                                                                                 |
| Initial parse            | `note("bd sd").fast(2)` produces `source_file` → `expression_statement` → `call_expression` with `member_expression` and `arguments`. |
| Variable declarations    | `const pat = s("bd").fast(2)` produces `variable_declaration` / `variable_declarator` with nested chains.                             |
| Non-ASCII offsets        | UTF-16 positions verified with `// 🎵` prefix; parser indices match LSP character offsets.                                            |
| Incremental edit/reparse | Inserting `" cp"` into a string, reparsing, and `nodeAt` lookup all pass.                                                             |
| Malformed input          | `note("bd sd"` sets `hasError: true` without throwing; incremental repair to valid input passes.                                      |
| Full check gate          | `npm run check` passes: typecheck, lint, format, 6 tests.                                                                             |
| Dependency audit         | `npm audit --omit=dev` and `npm audit` report zero vulnerabilities.                                                                   |

The temporary Phase 1 smoke script has been replaced by the persistent `test/parser/` suite.

### Phase 14 dependency configuration validation (2026-11-27)

`npm run verify:consumer` packs the built server, installs it into an isolated consumer directory with empty user/global npm configuration, a fresh cache and `--legacy-peer-deps=false`, then verifies the installed manifest, AGPL licence, native parser prebuild, `.bin` shim and stdio initialize/shutdown. Both `--ignore-scripts` and default-script modes pass. A development `npm ci --dry-run` from the same isolated configuration also resolves all 137 pinned packages without legacy peer deps. The repository `.npmrc` was therefore removed; see ADR-054.

## Adapter integration (2026-11-26)

The syntax adapter lives in `src/syntax/` and implements the parser-independent `SyntaxAdapter` contract from `docs/ARCHITECTURE.md`:

- `types.ts` defines `SyntaxDocument`, `SyntaxNode`, `SyntaxRange`, `SyntaxEdit`, `SyntaxKind` and `TextDocumentSnapshot` without Tree-sitter types. The `SyntaxKind` union reflects the 2.0.2 node set, which 2.0.3 preserves and 2.1.x preserves through the ADR-141 compatibility projection.
- `kinds.ts` maps `tree-sitter-strudel@2.2.1` node names into stable `SyntaxKind` values and names the mini grammar node types omitted by the adapter. Parser node names appear only in this file.
- `textCoordinates.ts` converts parser indices into UTF-16 LSP positions, verified against non-ASCII source.
- `treeSitterSyntaxAdapter.ts` retains the native Tree-sitter tree in a `WeakMap` keyed by `SyntaxDocument`, supports `parse`, `update` with incremental edits, and `nodeAt` lookup, and projects 2.1.x mini nodes and fragmented literal errors out of the stable tree.
- `index.ts` is the public entry point for the syntax layer.

Parser integration tests run independently via `npm run test:parser` or `make test-parser`. They cover stable node kinds/ranges, chained method calls, variable declarations, non-ASCII offsets, incremental edit/reparse, and recovery from malformed input. No semantic engine internals are imported.

## Real documentation corpus validation (2026-11-27)

Phase 11 adds a deterministic offline validation run over authoritative Strudel source. `scripts/validate-corpus.mjs` feeds every non-empty JSDoc example from the pinned `@strudel/reference@1.2.2` development dependency through the syntax adapter and the database-backed semantic engine without modifying the examples. The source package, tarball, integrity, AGPL licence and Codeberg repository are rechecked first. No composition text is copied into this repository or the npm package; only the corpus hash, SHA-256 identifiers for parser-gap examples and aggregate counts are committed in `validation/real-corpus.json`.

Corpus: 577 documentation records, 484 non-empty examples, 34,842 UTF-16 code units, corpus hash `6b18d3a9967c018069ec927b8a65ffd22369e8225453244a7929665b3a5be252`.

| Check                                                            | Result                                                        |
| ---------------------------------------------------------------- | ------------------------------------------------------------- |
| Pinned source and pinned parser version                          | Pass; `@strudel/reference@1.2.2`, `tree-sitter-strudel@2.2.1` |
| Parse without throwing                                           | 484/484                                                       |
| Clean parses                                                     | 482/484                                                       |
| Syntax node ranges and exact source text                         | 0 violations                                                  |
| Semantic analysis without throwing                               | 484/484                                                       |
| Semantic symbol, reference, mini-notation and issue ranges       | 0 violations                                                  |
| Incremental newline append plus reuse without throwing           | 484/484                                                       |
| Incremental ranges, clean state and symbol/reference/mini counts | 0 violations                                                  |
| Mini-notation structural issues across 364 analyzed arguments    | 0                                                             |

Totals from the historical Phase 20 run: 726 symbols, 2,044 references (1,277 unresolved), 364 mini-notation arguments, 7 error nodes and 2 missing nodes. ADR-068 classifies those remaining unresolved references as 913 method-style uses of catalog globals that are not registered Pattern methods, 252 other method uses outside the Pattern catalog, 100 unknown values and 12 unknown calls. They are not reported as diagnostics under the live-coding policy; the historical Phase 18 baseline was 1,308 unresolved references.

The current Phase 28 report was deliberately refreshed in ADR-094 after ADR-087 changed `$:` labels into internal `activePattern` symbols. It records 747 symbols, 2,023 references (1,256 unresolved), the same 364 mini-notation arguments, 7 error nodes and 2 missing nodes. Parse totals, range invariants, incremental facts, the seven parser gaps and mini-notation totals are unchanged; the earlier figures above remain historical phase evidence.

Historically, seven documentation examples produced parser error or missing nodes. Direct minimal-case checks against `tree-sitter-strudel@2.0.2` isolated two upstream grammar gaps: the `%` modulo operator in a JavaScript expression, and `//` inside a string literal (URL strings in the `samples` documentation). The affected documentation names were `filterHaps`, `register`, `chop`, `loopAt`, `loopAtCps`, `fit` and `samples`; their SHA-256 identifiers were recorded in the previous committed report, which Git history preserves as point-in-time evidence. Phase 18 and ADR-065 formally accept both gaps for this pinned snapshot: the grammar remains an external versioned dependency and is not vendored, patched or locally worked around. Semantic analysis completed for all seven examples with in-bounds ranges.

ADR-122 deliberately regenerated the report with `tree-sitter-strudel@2.0.3` after upstream fixed comment markers inside quoted strings and template text. Five of the seven 2.0.2 corpus gaps are now clean parses: `chop`, `loopAt`, `loopAtCps`, `fit` and `samples`. The 2.0.3 report records 482 clean parses, two parser errors, `filterHaps` and `register` as the only gaps, and no missing nodes. Minimal cases confirm `%` modulo is still rejected; the `register` example isolates `??` nullish coalescing, which the earlier grouped classification did not distinguish. Both remain upstream gaps with no local workaround. Semantic analysis still completes for both examples with in-bounds ranges, and no grammar, generated parser or binding source was copied into this repository.

ADR-141 regenerated the report again under `tree-sitter-strudel@2.1.0`. The 484 examples still yield 482 clean parses, the same two gaps, 757 symbols, 2,031 references (1,254 unresolved), 369 mini-notation arguments and zero invariant failures. The only aggregate change is the error-node total dropping from 3 to 2 as the 2.1.0 grammar accepts one additional literal region; the adapter projection described above keeps those node kinds out of the stable syntax contract.

ADR-152 upgraded the working-tree pin to `tree-sitter-strudel@2.1.1` after CI detected `errorNodes` drift caused by a stale local `2.0.3` install. The ADR-141 projection remains in force, so the stable syntax contract is unchanged. Deliberate regeneration restored two error nodes with 484 examples, 482 clean parses, two upstream gaps and zero invariant failures.

ADR-150 deliberately regenerated the report after adding runtime-registered Pattern-method metadata. Parser facts are unchanged: 484 examples, 482 clean parses, the same two gaps, two error nodes and zero invariant failures. Semantic facts changed because 266 registered globals now resolve as methods: 1,159 symbols, 2,031 references (844 unresolved) and 437 mini-notation arguments. Phase 33 regenerated the report again after adding authoritative Pattern return types, registered globals and offline runtime facts: 1,563 symbols, 2,031 references (416 unresolved), 472 mini-notation arguments and 2,384 mini-notation AST nodes, with the parser layer still unchanged. The earlier figures above remain historical phase evidence.

ADR-167 extended method resolution to all pinned `@strudel@1.2.6` packages, and ADR-175 deliberately regenerated the report after upgrading the pins. Parser facts and invariants remain unchanged: 484 examples, 482 clean parses, the same two gaps and two error nodes. The catalog is `strudel-1.3.0:e760e616` with 1,645 symbols, 2,031 references (329 unresolved) and 473 mini-notation arguments. The `1.2.6`:`49c5ecf8` figures remain published in `1.5.0` under ADR-173; `1.6.0` publishes the `1.3.0`:`e760e616` catalog under ADR-180 on parser `2.1.1`.

ADR-181 upgraded the working-tree parser pin to `tree-sitter-strudel@2.2.1`. The 112 public node types, query captures and `%`/`??` gaps are unchanged; the grammar adds sequenced Euclidean mini-notation forms inside `mini_euclidean`, keeps `LANGUAGE_VERSION` 15 for `tree-sitter@0.25.1`, and declares `AGPL-3.0-or-later` matching its bundled licence. Deliberate regeneration under `2.2.1` produced identical corpus facts and invariants to `2.1.1` with catalog `strudel-1.3.0:e760e616`.

The check runs as `npm run validate:corpus` or `make validate-corpus`, with deliberate regeneration through `npm run validate:corpus:write` or `make validate-corpus-write`. CI runs the check on Node 24 and 26; `validation/README.md` describes the evidence format.

## Integration requirements

- [x] Build a syntax adapter that translates parser-specific nodes into the stable syntax representation described in `docs/ARCHITECTURE.md`.
- [x] Keep grammar/parser corpus and binding tests in a separate test suite from semantic engine tests.
- [x] Expand validation beyond the smoke script to the real Strudel language corpus (Phase 11): 484 pinned documentation examples parsed and analyzed with no invariant failures; results and parser gaps recorded in `validation/real-corpus.json`.
- [x] Do not copy grammar, generated parser or bindings into this repository.
- [x] Re-run compatibility validation deliberately on every parser upgrade.
- [x] Revisit the accepted parser gaps only after an upstream release fixes them. ADR-122 records the 2.0.3 string-comment fix, the regenerated corpus evidence and the remaining `%` and `??` gaps without vendoring the grammar.
- [x] Resolve AGPL-3.0 licensing implications of `tree-sitter-strudel@2.0.2` before redistributing the parser package. The 2.0.2 package declares AGPL-3.0-only consistently in both metadata and LICENSE, and ADR-032 aligns the published project with that identifier. The 2.0.3 metadata and bundled licence remain consistent.

## Upgrade to 3.0.2 and 0.3.1 (2026-12-28, ADR-204)

ADR-204 upgrades the working-tree pins to `tree-sitter-strudel@3.0.2` (integrity `sha512-L+fNFMHy+1GiYFQhXPCYQnNpdwcZUFkpIr9QpPC0YqQkEedCMzasC8dGTvyKEAwIz8CjnCufeg6ET/W7ew5DBA==`, `AGPL-3.0-or-later`) and `strudel-formatter@0.3.1` (integrity `sha512-kfGYj32Or4n86RPmC9+ImXKA7kDn+/vMtehrOjtmF51flGzB7VwG6BMMv047we0kV4xADJIiHrigT4fipMoRqQ==`, `AGPL-3.0-or-later`), keeping `tree-sitter@0.25.1` and resolving exactly one deduped parser in `package-lock.json`. No named node types were added; the ADR-141 stable `SyntaxKind` projection and `src/features/formatting.ts` adapter are unchanged.

The grammar now requires `assignment_expression.operator` (supporting `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `&&=`, `||=`, `??=`), widens `binary_expression.operator` with `%`, `&&`, `||` and `??`, supports `?.` optional chaining, and uses Unicode-aware identifier patterns. This closes the gaps formally accepted historically in ADR-065, ADR-122 and ADR-200/202 for the working tree; those ADRs and published `1.8.0` (`tree-sitter-strudel@2.2.1`) remain historical evidence.

`scripts/validate-corpus.mjs` now expects `EXPECTED_PARSER_VERSION = '3.0.2'`, and `validation/real-corpus.json` was deliberately regenerated with `npm run validate:corpus:write`: catalog `strudel-1.3.0:983a9e82`, 484 examples, 484 clean parses, zero parser gaps, zero error and missing nodes, 1,805 symbols, 2,170 references, 291 unresolved references, 485 mini-notation arguments, 2,415 recovery AST nodes, 484 incremental clean parses and zero range/incremental invariant failures. The two former gap examples (`filterHaps` with `%` and `register` with `??`) now parse cleanly. `test/parser/syntaxAdapter.test.ts` replaces the former upstream-gap assertions with clean-parse coverage for `%`, `??`, `&&`, `||`, `?.`, compound assignments, Unicode identifiers and the anonymous `assignment_expression.operator` child. Known blocker: the `3.0.2` tarball contains 20 files and no `prebuilds/`, so `npm run verify:package` and `npm run verify:consumer` fail in `--ignore-scripts` mode at `checkParserBinding` (`ENOENT` for `prebuilds/linux-x64/tree-sitter-strudel.node`), while installs with scripts enabled compile via `node-gyp-build`. The prebuild verification contract was not weakened; a new upstream parser release with prebuilds is required before publication. No version tag, publication or registry mutation was performed.
