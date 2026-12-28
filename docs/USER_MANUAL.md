# Strudel LSP Server User Manual

This manual explains how to install, configure and use the language server in an editor. The server implements the Language Server Protocol (LSP) over standard input/output and is editor-agnostic: it has no built-in VS Code or Neovim dependency.

For architecture, decision records and contributor workflows, see [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md) and the [repository README](../README.md).

## 1. What it does

`strudel-lsp-server` provides language intelligence for Strudel compositions: a JavaScript-like host language with mini-notation pattern strings. It reads `.strudel` documents from any LSP client and returns diagnostics, completion, hover, navigation, refactoring and formatting results. It does **not** evaluate patterns, play audio or connect to Strudel's runtime.

Analysis is conservative by design. During live coding, incomplete expressions and partial mini-notation are usually left alone rather than reported as errors.

## 2. Requirements

- Node.js 24 or 26.
- npm 11.x.
- Validated platforms: Linux x64 with glibc, macOS arm64 and Windows x64. Parser prebuilds also exist for Linux arm64, macOS x64 and Windows arm64; those targets are best-effort, not part of the supported matrix.
- Supported Strudel snapshot in published `1.6.0`: core/pattern/mini/transpiler at `1.3.0` and audio/web packages at `1.4.0`, with `@strudel/reference@1.2.2` supplying JSDoc metadata; it is not a second language version. Published `1.5.0` used `1.2.6` (ADR-175/ADR-179/ADR-180). Strudel version selection is not exposed as a setting.

## 3. Installation

### Install from npm

```bash
npm install --global strudel-lsp-server
```

The latest published version is `1.6.0`. Pin a version for reproducible setups:

```bash
npm install --global strudel-lsp-server@1.5.0
```

This release was published from tag `v1.5.0` through the controlled OIDC workflow and verified against the public registry under ADR-173. No `legacy-peer-deps=true` setting is needed.

### Install into a project

```bash
npm install --save-dev strudel-lsp-server@1.5.0
```

The executable is then available as `./node_modules/.bin/strudel-lsp-server`.

### Run from a source checkout

```bash
npm ci --ignore-scripts
npm run build
node dist/src/server.js
```

The server resolves `strudel-formatter@0.2.0` from npm as a normal runtime dependency; no sibling checkout is required.

## 4. Editor setup

The only requirement is an LSP client that launches a command over stdio and associates it with Strudel files. Use language id `strudel` and the file extension `.strudel`.

### Generic LSP client

```json
{
  "command": "strudel-lsp-server",
  "args": [],
  "languageId": "strudel",
  "fileExtensions": [".strudel"]
}
```

### VS Code

The server does not ship a VS Code extension. Install a general LSP client extension (for example one that accepts a server command) and configure it to run `strudel-lsp-server` for `.strudel` files with language id `strudel`. Editor-specific settings stay in your editor, not in the npm package.

The repository's `smoke/vscode/` directory contains a local validation harness, not a client you should install.

### Neovim

With Neovim's built-in LSP support:

```lua
vim.filetype.add({ extension = { strudel = 'strudel' } })

vim.api.nvim_create_autocmd('FileType', {
  pattern = 'strudel',
  callback = function(args)
    vim.lsp.start({
      name = 'strudel-lsp',
      cmd = { 'strudel-lsp-server' },
      root_dir = vim.fs.dirname(
        vim.fs.find({ '.git' }, { upward = true, path = args.file })[1]
      ) or vim.fn.getcwd(),
    })
  end,
})
```

Useful commands once attached: `vim.lsp.buf.hover()`, `vim.lsp.buf.definition()`, `vim.lsp.buf.references()`, `vim.lsp.buf.format()`, `vim.lsp.buf.code_action()` and `:LspInfo`. The `smoke/nvim/init.lua` file is a local test configuration, not a required client plugin. The [Neovim manual](NEOVIM.md) is the primary recommended setup and lists every server setting with a complete ready-to-paste configuration. For VS Code, Emacs, Helix and Sublime, see the [other editors cookbook](EDITOR_SETUP.md).

### Verifying the connection

Send an LSP `initialize` request with an empty capabilities object. The response should advertise completion, hover, signature help, definition, references, document and workspace symbols, formatting and range formatting, semantic tokens, rename, code actions, folding, selection ranges, inlay hints, call hierarchy and document highlight. Pull diagnostics and semantic-token range/delta are offered only when the client advertises support for them.

## 5. Features in everyday use

| Feature                        | How you use it                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Diagnostics                    | Problems appear as you type. Incomplete live-coding input is intentionally quiet.                                                                                                                                                                                                                                                                         |
| Completion                     | Type `.` after a pattern or value for method and member candidates. Globals, locals, import paths, mini-notation operators, documented sound names and note names are offered in their proper contexts. Completion resolution adds signatures and documentation on request.                                                                               |
| Hover                          | Hover a name to see descriptions, examples and inferred Strudel types. Mini-notation steps and operators have structured hover.                                                                                                                                                                                                                           |
| Signature help                 | Triggered by `(` and `,`. Shows active parameter and, where available, overloads from pinned metadata or your own functions.                                                                                                                                                                                                                              |
| Go to definition / references  | Resolves user and local symbols. Cross-file targets work only for explicit relative `.strudel` imports of exported declarations found by the bounded workspace scan.                                                                                                                                                                                      |
| Document and workspace symbols | Outline the current file or search workspace files. Workspace symbol ranges are revealed only when the client supports partial-result resolution.                                                                                                                                                                                                         |
| Rename                         | Document-scoped rename for user symbols. It does not rename across files.                                                                                                                                                                                                                                                                                 |
| Code actions                   | Quick fixes for supported mini-notation issues, plus conservative inline-constant and extract refactorings.                                                                                                                                                                                                                                               |
| Formatting                     | Whole-document and range formatting are delegated to `strudel-formatter@0.2.0`.                                                                                                                                                                                                                                                                           |
| Semantic tokens                | Syntax and resolved-symbol highlighting for functions, methods, variables, parameters, numbers and operators.                                                                                                                                                                                                                                             |
| Folding and selection ranges   | Derived from the syntax tree; malformed documents receive conservative results.                                                                                                                                                                                                                                                                           |
| Inlay hints                    | Opt-in type hints for resolved symbols with known Strudel types.                                                                                                                                                                                                                                                                                          |
| Call hierarchy                 | Prepare and incoming/outgoing calls for verified user functions.                                                                                                                                                                                                                                                                                          |
| Document highlight             | Highlights declarations, assignments and reads of the symbol under the cursor.                                                                                                                                                                                                                                                                            |
| Pull diagnostics               | Available when the client advertises `textDocument/diagnostic`; push diagnostics remain the default fallback.                                                                                                                                                                                                                                             |
| Hydra facts                    | In `.strudel` buffers, completion, hover and signature help describe runtime-injected Hydra globals and chain methods. Recognised Hydra names are not reported as unknown. This is the accepted Phase 32 increment and is not yet published; see [HYDRA_FACTS.md](HYDRA_FACTS.md).                                                                        |
| Strudel runtime facts          | Valid chains of registered Pattern methods resolve instead of cascading into unknown-method findings. `setCps`, `s_polymeter`, widget methods and mini-notation string operations get completion, hover and signature help. This is the authorized Phase 33 increment and is not yet published; see [STRUDEL_RUNTIME_FACTS.md](STRUDEL_RUNTIME_FACTS.md). |

A complete capability contract, including what is deliberately unsupported, is in [LSP_FEATURES.md](LSP_FEATURES.md). For Hydra code, the supported surface, provenance and the unchanged `gd` behaviour are in [HYDRA_FACTS.md](HYDRA_FACTS.md).

## 6. Mini notation quick reference

Mini notation lives inside double-quoted strings and substitution-free backticks. Single-quoted strings remain ordinary strings. Verified constructs from the pinned Strudel sources:

| Syntax       | Meaning                                                 |
| ------------ | ------------------------------------------------------- |
| `a b c`      | Space-separated steps in one cycle                      |
| `~` or `-`   | Rest                                                    |
| `[a b]`      | Subdivision or nested group                             |
| `<a b>`      | Slow alternation, one choice per cycle                  |
| `{a b}%n`    | Polymeter with optional explicit step count             |
| `a, b`       | Parallel stack                                          |
| `a \| b`     | Random choice between alternatives                      |
| `a*2`, `a/2` | Speed up or slow down                                   |
| `a!3`        | Replicate a step without speeding it up                 |
| `a?`         | Probabilistic deletion (default 0.5)                    |
| `a:0:0.3`    | Sample or list parameters                               |
| `(3,8,1)`    | Euclidean rhythm                                        |
| `@`, `_`     | Temporal weight                                         |
| `^`          | Mark the first step of a sequence                       |
| `a . b c`    | Feet syntax, equivalent to `a [b c]`; `a.b` is one atom |

`note()` accepts note letters with optional accidentals and octave, or MIDI numbers. `n()` accepts zero-based numbers or sample indices. `scale()` transforms values after the pattern is written; it does not restrict the literal vocabulary.

The server's mini-notation model is lexical plus a recovery tree. It reports a small set of structural faults (empty groups, unmatched or mismatched closers and missing steps between separators) with exact ranges, and stays silent on speculative cases during live editing. It does not evaluate patterns or infer runtime pitch, velocity, shuffle or sample identity. See [LANGUAGE_SPECIFICATION.md](LANGUAGE_SPECIFICATION.md) for the full evidence-backed specification.

## 7. Formatting

- `textDocument/formatting` returns a whole-document edit produced by `strudel-formatter`.
- `textDocument/rangeFormatting` maps the requested UTF-16 range through the formatter's LSP adapter and returns a valid whole-document edit. Narrower edits require a verified diff and are not claimed yet.
- `tabSize` and `insertSpaces` from standard LSP formatting options are mapped to the formatter's `tabWidth` and `useTabs`. Invalid or missing `tabSize` falls back to two spaces.
- Empty, incomplete or unchanged documents produce no edits. Formatter diagnostics are informational and never replace language-server diagnostics.
- Formatting capabilities are advertised only when the formatter module loads successfully.

## 8. Configuration

The server reads a narrow `strudelLsp` section from standard LSP configuration:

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

- `diagnostics.enabled` defaults to `true`.
- `diagnostics.severity` may map `syntax-error`, `unknown-global`, `unknown-pattern-method`, `empty-group`, `unmatched-close`, `mismatched-close` and `empty-step` to `error`, `warning`, `information`, `hint` or `off`.
- Invalid or omitted values retain provider defaults. `off` suppresses a diagnostic; quick fixes derived from a suppressed diagnostic disappear with it.
- `inlayHints.enabled` defaults to `false` and only produces type hints for resolved symbols.

When the client advertises `workspace.configuration`, the server requests `strudelLsp` through `workspace/configuration` and re-queries it on configuration changes. Without that capability, send `workspace/didChangeConfiguration` with the same object under `settings.strudelLsp`. There is no custom configuration file, no Strudel version selector and no internal engine setting. Editor-specific preferences stay in the editor.

## 9. Workspace and multi-file behaviour

Open a workspace root so the server can scan `.strudel` files on demand. Workspace symbols and relative import-path completion use a bounded folder scan with guards for symlinks, path traversal and unreadable files. There is no persistent index and no file watcher.

Cross-file definition and references require an explicit relative import ending in `.strudel` and an exported declaration whose name still matches the import. Rename stays document-scoped.

## 10. Live coding guidance and limitations

- Incomplete expressions, partial chains and unfinished mini notation are generally ignored rather than reported. This protects a live performance from misleading cascades.
- Unresolved runtime globals and sample names are not treated as errors because they may be injected outside the document.
- Pattern evaluation is out of scope. No provider claims playback, scheduler, mute or runtime state.
- The working-tree `1.9.4` candidate pins `tree-sitter-strudel@3.0.2`, so `%` modulo, `??` nullish coalescing, `&&`, `||`, `?.`, compound assignments and non-ASCII JavaScript identifiers parse cleanly (ADR-204). Published `1.8.0` still pins `2.2.1`, where `%` and `??` remain accepted upstream gaps while semantic analysis continues for affected documents.
- Only stdio transport is provided; there is no TCP mode in the published server.
- Performance reports are advisory measurements, not editor-latency guarantees. See [PERFORMANCE.md](PERFORMANCE.md).

## 11. Troubleshooting

| Symptom                      | What to check                                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No completion or hover       | Confirm the file uses language id `strudel` and the client launched `strudel-lsp-server` over stdio. Check the client's LSP log for initialize errors.                |
| Formatting does nothing      | The formatter reports no edits for empty, incomplete or already formatted input. Range requests return a whole-document edit, which some clients display differently. |
| Diagnostics are missing      | Incomplete input is intentionally quiet. Check `diagnostics.enabled` and per-code severity overrides.                                                                 |
| Cross-file navigation fails  | Ensure a workspace root is open and the import is an explicit relative `.strudel` path to an exported declaration.                                                    |
| Inlay hints absent           | Set `strudelLsp.inlayHints.enabled` to `true` and ensure the symbol has a known Strudel type.                                                                         |
| Parser errors on `%` or `??` | Fixed in the working-tree `3.0.2` parser pin; on published `1.8.0` these are accepted upstream grammar gaps and the server still analyses the rest of the document.   |
| Server exits immediately     | Verify Node 24 or 26 and npm 11.x, and run the executable directly to see stderr output.                                                                              |

## 12. Reporting problems

Include the smallest reproduction that shows the problem and the following details:

- Package version from `npm ls strudel-lsp-server`, plus Node and npm versions from `node --version` and `npm --version`.
- Operating system and architecture, the editor or LSP client, and the exact command used to launch the server.
- A minimal `.strudel` snippet, the steps taken, expected behaviour and observed behaviour.
- Any diagnostic code, message and source range shown by the client.
- The relevant client LSP trace or server stderr captured by the client. Do not paste raw server stdout: it is the LSP protocol stream and can contain complete document contents.

Redact tokens, passwords, OTP or recovery codes, private keys, internal URLs, private workspace paths and any composition text you do not want to disclose. Do not attach credential files or npm configuration containing authentication values.

## 13. Where to go next

- [Repository README](../README.md) — quick start and repository overview.
- [Documentation index](README.md) — map of all documents.
- [Neovim manual](NEOVIM.md) — primary recommended editor with complete LSP configuration and keymaps.
- [Other editors cookbook](EDITOR_SETUP.md) — VS Code, Emacs, Helix and Sublime starting points.
- [Release and migration index](RELEASES.md) — version history and upgrade notes.
- [Generated API reference](api/index.html) — typeref HTML generated from the built declarations; run `npm run docs:api` to create it and `npm run docs:api:check` to validate it without writing. The directory is gitignored, so the hand-authored documents remain the source of truth.
- [EXAMPLES.md](EXAMPLES.md) — worked examples of diagnostics, formatting and multi-file navigation.
- [Formatting guide](FORMATTING.md) — exactly what the formatter changes and preserves.
- [Protocol reference](LSP_PROTOCOL.md) — stdio framing, capabilities and request behaviour for client authors.
- [Known issues](KNOWN_ISSUES.md) — consolidated current limitations and workarounds.
- [CONTRIBUTING.md](CONTRIBUTING.md) — contributor onboarding and pull-request checklist.
- [LSP_FEATURES.md](LSP_FEATURES.md) — exact capabilities, contract boundaries and known limitations.
- [LANGUAGE_SPECIFICATION.md](LANGUAGE_SPECIFICATION.md) — Strudel constructs and evidence.
- [PROJECT_SPEC.md](PROJECT_SPEC.md) — goals, scope and non-functional requirements.
- [DEVELOPMENT_NOTES.md](DEVELOPMENT_NOTES.md) — contributor and release-process notes.
- [Issues](https://github.com/PedroZappa/strudel-lsp-server/issues).

## 14. Diagnostic code reference

| Code                     | Default severity | Meaning                                                                                                                      | Quick fix                             |
| ------------------------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `syntax-error`           | warning          | Unexpected syntax near the reported text. Semantic and mini-notation findings are suppressed until the syntax tree is clean. | No                                    |
| `unknown-global`         | information      | An unresolved call name. Strudel may inject globals at runtime, so this is not an error.                                     | No                                    |
| `unknown-pattern-method` | information      | An unresolved method on a value the server recognises as a Pattern.                                                          | No                                    |
| `empty-group`            | warning          | An empty `[]`, `<>` or `{}` mini-notation group.                                                                             | Remove empty mini-notation group      |
| `unmatched-close`        | warning          | A mini-notation closer without a matching opener.                                                                            | Remove unmatched mini-notation closer |
| `mismatched-close`       | warning          | A mini-notation closer of the wrong kind.                                                                                    | Replace with the expected closer      |
| `empty-step`             | warning          | A redundant `,` or `                                                                                                         | ` separator with no step around it.   | Remove redundant mini-notation separator |

Unclosed groups, trailing operators and unsupported characters are intentionally silent while you type. Only these four structural mini-notation issues carry fixes. All severities can be remapped or suppressed with `strudelLsp.diagnostics.severity`.

## 15. Code actions

- **Quick fixes** are derived from the four actionable mini-notation diagnostics listed above. They are recomputed from current diagnostics, so suppressing a diagnostic also removes its fix.
- **`refactor.inline`** replaces a single-use literal constant with its value.
- **`refactor.extract`** extracts a verified numeric literal into a `const` declaration with an unused generated name.
- Rename is available as a separate LSP request, not as a code action, and is document-scoped.

## 16. Privacy and safety

- The server analyses source text. It does **not** evaluate Strudel patterns, execute code, play audio, connect to a REPL or start a browser.
- There is no telemetry and no production network access. Metadata and language facts are pinned in the installed package.
- Workspace scanning is bounded and on demand: no persistent index, no file watcher, and no filesystem access outside the explicit scan rules.
- The server never writes to your composition files; only the LSP client applies edits you accept.
- Server stdout is the LSP protocol stream. Capture stderr or the client's LSP trace for diagnostics; never paste raw stdout into an issue.

## 17. Compatibility matrix

| Component                    | Version or target                                                                            |
| ---------------------------- | -------------------------------------------------------------------------------------------- |
| Package                      | `strudel-lsp-server@1.9.4` (working-tree candidate; `1.8.0` is the latest published release) |
| Node.js                      | `^24.0.0 \|\| ^26.0.0`                                                                       |
| npm                          | `>=11 <12`                                                                                   |
| Validated platforms          | Linux x64 (glibc), macOS arm64, Windows x64                                                  |
| Best-effort parser prebuilds | Linux arm64, macOS x64, Windows arm64                                                        |
| Strudel snapshot             | `1.3.0`                                                                                      |
| JSDoc metadata source        | `@strudel/reference@1.2.2`                                                                   |
| Parser                       | `tree-sitter-strudel@3.0.2` with `tree-sitter@0.25.1` (published `1.8.0` uses `2.2.1`)       |
| Formatter                    | `strudel-formatter@0.3.1` (published `1.8.0` uses `0.2.0`)                                   |
| Licence                      | AGPL-3.0-or-later                                                                            |

## 18. Frequently asked questions

**Why are unknown names only informational?** Strudel globals, samples and methods can be registered at runtime. Reporting them as errors would be false in many live-coding setups.

**Why does rename only work in one file?** Cross-file rename needs a closed-world contract over exports, imports and aliases. The server does not claim that guarantee; definition and references are the supported cross-file navigation features.

**Why does range formatting return a whole-document edit?** The formatter preserves everything outside its safe region, and a whole-document `TextEdit` is valid LSP. Narrowing it requires a verified diff and is not claimed yet.

**Can I choose a different Strudel version?** No. The server uses one pinned snapshot. Version selection is deferred until multiple metadata snapshots are supported.

**Is a TCP mode available?** No. The published server only speaks LSP over stdio; TCP was a legacy prototype debugging feature.

**Does performance have an SLA?** No. Benchmarks report p50/p95/p99 as advisory measurements, not editor-latency guarantees.

See [EXAMPLES.md](EXAMPLES.md) for concrete walks through these behaviours, and the [documentation index](README.md) for the full document map.
