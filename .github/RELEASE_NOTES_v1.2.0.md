Release notes for `strudel-lsp-server@1.2.0` (candidate). This note is prepared for exact tag `v1.2.0` under ADR-142. The version is not published and the tag is not created at the time this note was written; `1.1.0` remains the latest published release. Publication, registry, provenance and smoke evidence will be recorded separately after the controlled workflow completes.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.2.6`, represented by `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6`. `@strudel/reference@1.2.2` is the pinned JSDoc metadata source; it is not a second language version. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.1.0` with `tree-sitter@0.25.1`. The new mini-notation CST nodes are projected out of the server's stable syntax contract; no grammar, generated parser or binding source is copied into the package.
- Formatting: exact `strudel-formatter@0.1.0` from npm, AGPL-3.0-only, installed as a normal runtime dependency.
- Licence: AGPL-3.0-only, consistent with the pinned parser and formatter. See the bundled `LICENSE`.

## What changed since 1.1.0

- `textDocument/formatting` now delegates to `strudel-formatter` instead of applying indentation-only edits. Whole-document requests return the formatter's complete edit; strings, templates, comments and mini-notation content are preserved by the formatter (ADR-139, ADR-140).
- `textDocument/rangeFormatting` maps the requested range with `strudel-formatter/lsp` and calls `formatRange`. It returns a valid whole-document edit until a verified narrowing diff is available; ranges the formatter cannot safely handle produce no edits (ADR-139).
- Formatting capabilities are advertised only when the formatter module loads. Formatter config, parser and internal failures are logged through the LSP console and yield no edits; formatter diagnostics never replace language-server diagnostics (ADR-139).
- Only standard LSP `tabSize` and `insertSpaces` options are mapped to formatter `tabWidth` and `useTabs`. No new setting or configuration key is introduced (ADR-139).
- The parser pin advanced from `2.0.3` to `2.1.0`. A compatibility projection keeps the stable `SyntaxKind` contract unchanged, so diagnostics, hover, completion and navigation behaviour are preserved (ADR-141).
- The interim CI checkout and local-path staging for the formatter were removed; clean installs use the exact npm release (ADR-140).
- The `formatting-medium` benchmark baseline was deliberately regenerated for the new workload. All targets remain advisory (ADR-139, ADR-141).

## Contract stability

Published `1.1.0` capabilities are not removed or made incompatible. The advertised capability matrix, configuration keys and defaults, diagnostic codes and severities, supported runtime and platform floor, and Strudel language interpretation are unchanged. Formatting output is more extensive than the previous indentation-only result; users who depend on byte-for-byte formatting output should review the diff before enabling format-on-save.

## Install and launch

After publication:

```bash
npm install --global strudel-lsp-server@1.2.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- Range formatting returns a whole-document edit; narrower edits require a verified diff and are not claimed here.
- On-type formatting and expression reflow remain unsupported and unadvertised.
- Diagnostics stay conservative on incomplete or malformed input. Unresolved runtime globals and sample names are not reported as errors.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Rename remains document-scoped and call hierarchy document-local.
- Inlay hints default to off and only report resolved symbols with known Strudel types.
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.1.0` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, protocol and soak suites, corpus validation, package and consumer checks, dependency audits and advisory benchmarks. At candidate preparation time ADR-142 records the authorization; a separate exact-tag audit and the controlled workflow's results will be recorded after the immutable tag is created and pushed. Performance thresholds remain advisory; correctness gates block release.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. Users will be notified through the npm deprecation warning, an updated changelog, a GitHub release for the fix and a linked issue. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

To be recorded after the controlled workflow completes and post-publication smoke checks pass, in a separate publication-evidence ADR.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#120---2026-12-02>
- Documentation and decisions: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
