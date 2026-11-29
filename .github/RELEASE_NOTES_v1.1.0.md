Release notes for `strudel-lsp-server@1.1.0` (candidate). This note is prepared for exact tag `v1.1.0` under ADR-136. The version is not published and the tag is not created at the time this note was written; `1.0.0` remains the latest published release. Publication, registry, provenance and smoke evidence will be recorded separately after the controlled workflow completes.

## Requirements and pinned versions

- Runtime: Node.js 24 or 26 with npm 11.x, declared in the package `engines` field.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild platforms remain best-effort until separately validated.
- Supported Strudel snapshot: `1.2.6`, represented by `@strudel/core@1.2.6`, `@strudel/mini@1.2.6` and `@strudel/transpiler@1.2.6`. `@strudel/reference@1.2.2` is the pinned JSDoc metadata source; it is not a second language version. Strudel version selection remains unexposed.
- Parser: `tree-sitter-strudel@2.0.3` with `tree-sitter@0.25.1`. No grammar, generated parser or binding source is copied into the package.
- Licence: AGPL-3.0-only, consistent with the pinned parser. See the bundled `LICENSE`.

## What changed since 1.0.0

- Signature help now returns the provider-computed innermost callable range as an additive JSON-RPC property while preserving the existing fields (ADR-102).
- Workspace folders are kept synchronized with `workspace/didChangeWorkspaceFolders` for symbols, relative import-path completion and cross-file navigation through the existing bounded scan (ADR-103).
- Incremental edits use a per-document line index, reducing repeated text scans without changing UTF-16 ranges, capabilities or protocol behaviour (ADR-104).
- Workspace symbols order results with explicit code-unit comparison rather than host-locale comparison, preserving the existing matching and 500-result cap (ADR-116).
- Generated metadata carries authoritative optional/rest markers and overload signatures, with curated precedence and resolve documentation for curated signatures (ADR-109).
- Curated signatures cover high-frequency globals and Pattern methods from pinned official sources and documentation, including declared zero-argument signatures (ADR-110).
- Mini-notation completion and hover append provenance-backed sound names from pinned official examples after local keys and injected catalog records, without diagnostics or a semantic sample claim (ADR-135).
- Static `$:` active-pattern markers, pinned scale-type completion, substitution-free backtick mini-notation analysis, pull diagnostics and semantic-token range/delta support were carried forward from the accepted post-v1 phases as additive candidates (ADR-087, ADR-090, ADR-093, ADR-096, ADR-097).
- The parser pin advanced to `tree-sitter-strudel@2.0.3`, closing the `//`-inside-strings gap and five corpus examples; `%` modulo and `??` nullish coalescing remain upstream gaps (ADR-122).
- API documentation generation moved from TypeDoc to pinned `typeref@0.2.0` with the local minimatch backport removed. This is a development-toolchain change and is not part of the published runtime (ADR-131).

## Additive capability behaviour

The published `1.0.0` capability and configuration contracts are not removed or made incompatible. This candidate adds the following negotiated behaviour:

- Clients that advertise `textDocument.diagnostic` receive pull diagnostics from the existing provider and full reports; push diagnostics remain the fallback (ADR-096).
- Clients that advertise semantic-token range and delta support can use bounded, document-scoped result IDs; full-document tokens remain the fallback (ADR-097).
- Signature-help results include an optional `range` for the active callable without changing advertised triggers or client fields (ADR-102).

No new diagnostic code, severity, configuration key, trigger character or support-matrix claim is introduced. Strudel version selection and internal engine settings remain unexposed.

## Install and launch

After publication:

```bash
npm install --global strudel-lsp-server@1.1.0
```

Configure the LSP client to launch `strudel-lsp-server` over stdio. For a source checkout, use `npm ci --ignore-scripts`, `npm run build` and `node dist/src/server.js`. Editor-specific configuration stays outside the package.

## Explicit limitations and known issues

- Diagnostics configuration remains limited to enablement and per-code severity. Internal engine settings, formatting preferences beyond standard LSP `tabSize` and `insertSpaces`, and Strudel version selection remain deferred.
- Diagnostics stay conservative on incomplete or malformed input. Unresolved runtime globals and sample names are not reported as errors.
- Formatting changes only statement and block indentation. On-type formatting and expression reflow remain unsupported.
- Workspace symbols use a bounded `.strudel` file scan, not a persistent index or a cross-file module graph. Cross-file definition and references require explicit relative imports and verified exported declarations from that scan. Rename remains document-scoped.
- Inlay hints default to off and only report resolved symbols with known Strudel types. Completion and workspace-symbol resolution enrich or reveal only data from validated tokens; stale or malformed resolve tokens provide no enrichment. Call hierarchy is document-local.
- The pinned corpus still exposes two accepted upstream `tree-sitter-strudel@2.0.3` grammar gaps: `%` modulo in JavaScript expressions and `??` nullish coalescing. The grammar is not vendored or patched.
- Documented sound examples are non-authoritative presentation candidates, not a complete sample catalog. Local maps and runtime registration are not inferred as diagnostics.
- The mini-notation AST is recovery-oriented rather than a full Strudel 1.2.6 compiler; note pitch, sample identity, velocity, shuffle and random outcomes remain unmodelled.
- Only stdio is provided and platforms outside the validated matrix are best-effort. Advisory benchmark and RSS observations are local evidence, not editor-latency thresholds or production telemetry.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, parser/semantic/metadata/configuration/LSP/feature/mini suites, protocol and soak suites, corpus validation, package and consumer checks, dependency audits and advisory benchmarks. At candidate preparation time ADR-137 recorded the exact local-tag audit and exact `npm-release` tag policy for commit `3194bdb`; the tag was unpushed then. The controlled workflow repeated the gate on that immutable commit before publication. Performance thresholds remain advisory; correctness gates block release. ADR-138 records the completed publication and post-publication smoke checks.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. A known-bad version may be deprecated with an npm warning naming the replacement version. Unpublishing is reserved for exceptional security, legal or policy cases because it is irreversible and does not free the version number; it requires explicit operator authorization. Users will be notified through the npm deprecation warning, an updated changelog, a GitHub release for the fix and a linked issue. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

Published by operator `pedrozappa` from tag `v1.1.0` at commit `3194bdbb4be602222a1a820a5c10e2637a921bb8` through controlled workflow run `46305978190`. Validation job `141481268840` and publish job `141482070022` completed successfully. The publish job used OIDC trusted publishing in the protected `npm-release` environment and made no local publish or credential handling. The registry reported `dist-tags.latest` `1.1.0`, `gitHead` equal to the release commit, 177 files, shasum `e612bbf8722923fbefca5c398cb7b40280705f09` and integrity `sha512-rViK0dkmk9RuTPvQXigEcO5GAEl+Bbqr6f1qAmScFlxfezO6bkiIu3ozDXG7sL7S4dQVRRFJj8VrT0DXUNLCyg==`. Registry signatures, SLSA v1 provenance for `refs/tags/v1.1.0`, clean local and global installs, native parser prebuild loading and the installed stdio handshake passed independent checks. ADR-136 authorized the release, ADR-137 records its exact pre-push audit, and ADR-138 records the immutable publication evidence. No deprecation, dist-tag change, unpublish, retag, second publish or other registry mutation was performed. The versioned release record is <https://github.com/PedroZappa/strudel-lsp-server/releases/tag/v1.1.0>.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#110---2026-11-29>
- Documentation and decisions: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
