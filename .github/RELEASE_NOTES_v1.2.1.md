Release notes for `strudel-lsp-server@1.2.1` (candidate). This note is prepared for exact tag `v1.2.1` under ADR-146. The version is not published and the tag is not created at the time this note was written; `1.2.0` remains the latest published release. Publication, registry, provenance and smoke evidence will be recorded separately after the controlled workflow completes.

## Scope

This is a documentation-only PATCH. There are no runtime, capability, trigger, configuration, diagnostic-code, severity, platform, Strudel-snapshot or runtime-dependency changes. The `1.2.0` published artifact is unchanged.

Added and updated user-facing documentation:

- `USER_MANUAL.md` — installation, editor setup, features, configuration, workspace behaviour, limitations and troubleshooting.
- `NEOVIM.md` — primary recommended editor setup with every server setting exposed.
- `EDITOR_SETUP.md` — VS Code, Emacs, Helix and Sublime starting points.
- `EXAMPLES.md`, `FORMATTING.md`, `LSP_FEATURES.md` — worked examples, formatter behaviour and exact capability contracts.
- `CONTRIBUTING.md`, `DEVELOPMENT_NOTES.md`, `LSP_PROTOCOL.md`, `KNOWN_ISSUES.md`, `RELEASES.md` and the documentation index.
- `README.md` slimmed to a quick start that links to the detailed guides.

The source tree also records ADR-145's lockfile-only `cross-spawn` remediation. It is a development-tooling change and is not part of the published runtime artifact.

## Compatibility

The frozen v1 capability and configuration contracts are unchanged. Formatter-backed formatting, the `2.1.0` parser pin and all published diagnostic codes behave exactly as in `1.2.0`. The supported Strudel snapshot remains `1.2.6` with `@strudel/reference@1.2.2` as the pinned JSDoc metadata source. No migration action is required when upgrading from `1.2.0`; see [RELEASES.md](https://github.com/PedroZappa/strudel-lsp-server/blob/main/docs/RELEASES.md).

## Explicit limitations and known issues

No runtime limitation changes in this PATCH. The existing boundaries remain: upstream `%` and `??` parser gaps, whole-document edits for range formatting, best-effort platforms outside the validated matrix and advisory performance measurements. See [KNOWN_ISSUES.md](https://github.com/PedroZappa/strudel-lsp-server/blob/main/docs/KNOWN_ISSUES.md).

## Install and launch

After publication:

```bash
npm install --global strudel-lsp-server@1.2.1
```

Configure the LSP client to launch `strudel-lsp-server` over stdio with language id `strudel` and `.strudel` files. Node.js 24 or 26 with npm 11.x is required.

## Verification

The candidate gate is recorded in `docs/TESTING_STRATEGY.md`: strict TypeScript, ESLint, Prettier, API-documentation check, full tests, corpus validation, advisory benchmarks and package verification. ADR-146 records the authorization; the exact tag audit and controlled workflow results will be recorded after the immutable tag is created and pushed.

## Corrections and rollback

npm versions are immutable. If a defect is found after publication, the fix will use a new version through the same tag-gated workflow; the published version will not be replaced. See ADR-045 in `docs/DECISIONS.md`.

## Publication record

To be recorded after the controlled workflow completes and post-publication smoke checks pass, in a separate publication-evidence ADR.

## Links

- Package: <https://www.npmjs.com/package/strudel-lsp-server>
- README: <https://github.com/PedroZappa/strudel-lsp-server#readme>
- User manual: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/docs/USER_MANUAL.md>
- Changelog: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/CHANGELOG.md#121---2026-12-02>
- Documentation index: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/docs/README.md>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>
