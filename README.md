# Strudel LSP Server

An editor-agnostic Language Server Protocol implementation for [Strudel](https://strudel.cc/). The npm package is `strudel-lsp-server`; `1.9.4` is the latest published release (ADR-205; pins `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1`), and earlier releases remain available. The server speaks LSP over stdio and has no editor-client dependency.

## Features

- Diagnostics that stay quiet on incomplete live-coding input.
- Completion, hover documentation and signature help backed by pinned Strudel metadata.
- Definition, references, document symbols and bounded workspace symbols.
- Rename, quick fixes and conservative refactoring.
- Formatter-backed whole-document and range formatting.
- Mini-notation-aware diagnostics, hover, completion and tokens.
- Relative `.strudel` import-path completion, deprecation metadata and document highlights.
- Semantic tokens, folding, selection ranges, opt-in inlay hints and call hierarchy.

See the [user manual](docs/USER_MANUAL.md) for editor setup, everyday use and troubleshooting, [worked examples](docs/EXAMPLES.md) for concrete walks through common tasks, and the [documentation index](docs/README.md) for the full document map. The exact capability contract is in [LSP_FEATURES.md](docs/LSP_FEATURES.md).

Published `1.5.0` (ADR-169/ADR-170/ADR-173) covers the complete pinned Strudel 1.2.6 Pattern method inventory, so valid chains such as `._spectrum()` resolve with hover documentation instead of spurious unknown-method findings. Published `1.4.0` adds offline Hydra and Strudel runtime facts and derives Pattern return types from pinned source; `1.3.0` indexes runtime-registered methods such as `s`, `gain` and `stack`. Published `1.8.0` adds the full web-REPL Hydra/Strudel fact sweep, curated offline sample-name spellings and audit fixes (ADR-187/188/189/190/191) on `strudel-formatter@0.2.0` (ADR-186); published `1.7.0` upgraded the parser pin to `tree-sitter-strudel@2.2.1` with sequenced Euclidean mini-notation support (ADR-181/182/185); published `1.6.0` retained `2.1.1` (ADR-152).

## Requirements

- Node.js 24 or 26 with npm 11.x.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Other parser prebuild targets are best-effort.
- Supported Strudel snapshot in published `1.9.4`: core/pattern/mini/transpiler at `1.3.0` and audio/web packages at `1.4.0`; `@strudel/reference@1.2.2` is the pinned JSDoc metadata source, not a second language version. Published `1.5.0` used `1.2.6` (ADR-175/ADR-179/ADR-180). Strudel version selection is not exposed.

## Quick start

Published `1.9.4` upgrades the exact pins to `tree-sitter-strudel@3.0.2` and `strudel-formatter@0.3.1` under ADR-204; its publication evidence is recorded in ADR-205, while `1.8.0` remains immutable on `2.2.1` / `0.2.0`.

```bash
npm install --global strudel-lsp-server@1.9.4
```

Configure any LSP client to run `strudel-lsp-server` over stdio with language id `strudel` and `.strudel` files. The latest published version is `1.9.4`; pin `@1.9.4` for a reproducible install. The `1.3.0` release was published from tag `v1.3.0` through the controlled OIDC workflow driven by `scripts/publish-release.mjs` and verified against the public registry under ADR-155; `1.4.0` is recorded under ADR-166. The `1.5.0` release was published through the controlled OIDC workflow from the immutable `v1.5.0` tag and is recorded under ADR-173. The `1.6.0` release was published from the immutable `v1.6.0` tag and is recorded under ADR-180; `1.7.0` under ADR-185; the `1.8.0` release from the immutable `v1.8.0` tag is recorded under ADR-194, and the current `1.9.4` release from the immutable `v1.9.4` tag is recorded under ADR-205.

For a source checkout:

```bash
npm ci --ignore-scripts
npm run build
node dist/src/server.js
```

The [user manual](docs/USER_MANUAL.md#4-editor-setup) includes generic LSP client examples; the [Neovim manual](docs/NEOVIM.md) is the primary recommended setup with every server setting, and the [other editors cookbook](docs/EDITOR_SETUP.md) covers VS Code, Emacs, Helix and Sublime.

## Configuration

The server reads an optional `strudelLsp` section from standard LSP configuration:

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

Formatting follows the client's standard `tabSize` and `insertSpaces` options; there is no custom formatting setting. See the [configuration reference](docs/USER_MANUAL.md#8-configuration) for all keys, severities and delivery modes.

## Capabilities and limitations

The published capability matrix includes incremental sync, diagnostics, completion and resolution, hover, signature help, definition, references, document and workspace symbols, rename, code actions, whole-document and range formatting, semantic tokens, folding, selection ranges, inlay hints, call hierarchy and document highlight. Pull diagnostics and semantic-token range/delta are negotiated when the client supports them.

Diagnostics remain conservative on incomplete input; unresolved runtime globals and sample names are not errors. Rename is document-scoped, workspace navigation uses a bounded on-demand scan rather than a persistent index, and only stdio transport is provided. Published `1.9.4` uses `tree-sitter-strudel@3.0.2`, closing the former upstream parser gaps: `%` modulo, `??` nullish coalescing, `&&`, `||`, `?.`, compound assignments and non-ASCII JavaScript identifiers now parse cleanly, and all 484 pinned documentation examples parse without errors (ADR-204). Published `1.8.0` pins `tree-sitter-strudel@2.2.1` and retains those gaps. Full details are in [LSP_FEATURES.md](docs/LSP_FEATURES.md), [KNOWN_ISSUES.md](docs/KNOWN_ISSUES.md) and the [user manual](docs/USER_MANUAL.md#10-live-coding-guidance-and-limitations).

## Development

```bash
npm run check
npm run test:lsp
npm run test:protocol
npm run benchmark:check
npm run verify:package
npm run verify:consumer
```

The Makefile exposes the same workflows through `make check`, `make test-lsp`, `make test-protocol`, `make benchmark-check`, `make verify-package`, `make verify-consumer` and `make verify-all`. See the [contributing guide](docs/CONTRIBUTING.md) for onboarding and [DEVELOPMENT_NOTES.md](docs/DEVELOPMENT_NOTES.md) for release-process details.

## Repository layout

```text
src/          Server source and feature providers
test/         Parser, semantic, metadata, configuration, LSP, feature and protocol suites
docs/         User manual, specifications, decisions and generated typeref API reference under api/
scripts/      Metadata generation, benchmarks and package verification
benchmarks/   Fixtures, layer baseline and advisory installed-binary report
validation/   Corpus and client-smoke evidence reports
smoke/        Local editor-client validation harnesses
client/       Quarantined legacy prototype
server/       Quarantined legacy prototype
```

## Reporting problems

Include the smallest reproduction that shows the problem and the following details:

- Package version from `npm ls strudel-lsp-server`, plus Node and npm versions from `node --version` and `npm --version`.
- Operating system and architecture, the editor or LSP client, and the exact command used to launch the server.
- A minimal `.strudel` snippet, the steps taken, expected behaviour and observed behaviour.
- Any diagnostic code, message and source range shown by the client.
- The relevant client LSP trace or server stderr captured by the client. Do not paste raw server stdout: it is the LSP protocol stream and can contain complete document contents.

Redact tokens, passwords, OTP or recovery codes, private keys, internal URLs, private workspace paths and any composition text you do not want to disclose. Do not attach credential files or npm configuration containing authentication values.

## Repository and support

- Source: <https://github.com/PedroZappa/strudel-lsp-server>
- User manual: <https://github.com/PedroZappa/strudel-lsp-server/blob/main/docs/USER_MANUAL.md>
- Documentation: <https://github.com/PedroZappa/strudel-lsp-server/tree/main/docs>
- Issues: <https://github.com/PedroZappa/strudel-lsp-server/issues>

## License

AGPL-3.0-or-later. See `LICENSE`. The pinned parser and formatter are also AGPL-3.0-or-later, as are the Strudel packages; the Tree-sitter runtime is MIT. Dependency provenance is documented in [PARSER_INTEGRATION.md](docs/PARSER_INTEGRATION.md) and [DECISIONS.md](docs/DECISIONS.md).
