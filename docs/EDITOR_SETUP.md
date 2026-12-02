# Other Editors Cookbook

`strudel-lsp-server` is editor-agnostic: any LSP client that launches a command over stdio can use it. **Neovim is the primary recommended editor** and has the most complete setup guide in [NEOVIM.md](NEOVIM.md). The examples below are starting points for other editors; adjust key names and syntax scopes to your client's conventions.

For editor-independent concepts, see [USER_MANUAL.md](USER_MANUAL.md#4-editor-setup). For the exact protocol surface, see [LSP_PROTOCOL.md](LSP_PROTOCOL.md).

## Common requirements for every editor

| Setting                  | Value                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------ |
| Server command           | `strudel-lsp-server` (or an absolute path to `node_modules/.bin/strudel-lsp-server`) |
| Transport                | stdio; do not add `--tcp` or other arguments                                         |
| Language id              | `strudel`                                                                            |
| File extension / pattern | `.strudel`                                                                           |
| Workspace root           | A directory containing your `.strudel` files, ideally a Git root                     |

If your client can pass initialization options, none are required. All user settings are delivered through standard `workspace/configuration` or `workspace/didChangeConfiguration` under `strudelLsp`.

## Neovim — primary recommendation

Use [NEOVIM.md](NEOVIM.md). It documents every server setting, ready-to-paste configuration, keymaps, formatting, runtime setting updates and troubleshooting. It is the most complete and most exercised editor path in this repository.

## VS Code

The npm package does not include a VS Code extension. Use a general LSP client extension that accepts an arbitrary server command, then configure:

- command: `strudel-lsp-server`
- language id: `strudel`
- file pattern: `**/*.strudel`
- settings section: `strudelLsp`

Exact setting keys are defined by your chosen client extension; the repository's `smoke/vscode/` harness shows one programmatic client setup, but it is local validation code, not a client you should install.

Useful VS Code behaviours when the client supports them: `editor.action.triggerSuggest` after `.`, hover, signature help, go to definition, find references, format document and code actions on the four mini-notation diagnostics.

## Emacs

### Eglot

```elisp
(define-derived-mode strudel-mode prog-mode "Strudel")
(add-to-list 'auto-mode-alist '("\\.strudel\\'" . strudel-mode))

(require 'eglot)
(add-to-list 'eglot-server-programs '(strudel-mode . ("strudel-lsp-server")))
(add-hook 'strudel-mode-hook #'eglot-ensure)
```

With Eglot, `strudelLsp` settings can be supplied through `eglot-workspace-configuration`:

```elisp
(setq eglot-workspace-configuration
      '((:strudelLsp
         (:diagnostics (:enabled t
                        :severity (:empty-group "off"))
          :inlayHints (:enabled t)))))
```

### lsp-mode

```elisp
(require 'lsp-mode)

(define-derived-mode strudel-mode prog-mode "Strudel")
(add-to-list 'auto-mode-alist '("\\.strudel\\'" . strudel-mode))
(add-to-list 'lsp-language-id-configuration '("*.strudel" . "strudel"))

(lsp-register-client
 (make-lsp-client
  :new-connection (lsp-stdio-connection "strudel-lsp-server")
  :major-modes '(strudel-mode)
  :server-id 'strudel-lsp))
(add-hook 'strudel-mode-hook #'lsp)
```

Use `lsp-format-buffer`, `lsp-ui-doc` or corfu/company for completion, and `lsp-code-actions` for mini-notation quick fixes, depending on your lsp-mode setup.

## Helix

Add to `languages.toml`:

```toml
[[language]]
name = "strudel"
scope = "source.strudel"
file-types = ["strudel"]
roots = [".git"]
language-servers = ["strudel-lsp"]

[language-server.strudel-lsp]
command = "strudel-lsp-server"
```

Helix uses `space-k` for hover, `gd` for definition, `gr` for references, `space-f` for formatting and `space-a` for code actions by default. Range formatting uses visual mode followed by `space-f`.

## Sublime Text

With the LSP plugin, add a client configuration such as:

```json
{
  "clients": {
    "strudel": {
      "enabled": true,
      "command": ["strudel-lsp-server"],
      "selector": "source.strudel",
      "languageId": "strudel"
    }
  }
}
```

Define a syntax for `.strudel` files whose scope is `source.strudel` if your installation does not already provide one. Sublime's LSP plugin supplies the usual hover, completion, definition and formatting commands.

## Capabilities that depend on the client

The base capability set is always available. These additions are negotiated:

| Feature                           | Client requirement                                                                                 |
| --------------------------------- | -------------------------------------------------------------------------------------------------- |
| Pull diagnostics                  | Client advertises `textDocument.diagnostic`; otherwise push diagnostics are published              |
| Semantic-token range and delta    | Client advertises semantic-token range/full delta support; otherwise full-document tokens are used |
| Workspace-symbol range resolution | Client advertises `workspace.symbol.resolveSupport.properties` containing `location.range`         |
| Inlay-hint refresh                | Client advertises `workspace.inlayHint.refreshSupport`                                             |

No server-side setting enables these. See [LSP_PROTOCOL.md](LSP_PROTOCOL.md#2-base-capabilities).

## Troubleshooting across editors

| Symptom                            | Check                                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Server never starts                | Ensure `strudel-lsp-server` is on `PATH` or use an absolute command path; verify Node 24 or 26 and npm 11.x.  |
| No features in a `.strudel` buffer | Confirm the buffer uses language id `strudel` and the client attached to the server.                          |
| No completion popup                | The server supplies completion results; your editor may need a completion UI plugin. `.` is the trigger.      |
| Formatting does nothing            | Incomplete or already formatted documents produce no edits; range requests return a whole-document edit.      |
| Diagnostics seem absent            | Incomplete input is intentionally quiet; check `strudelLsp.diagnostics` settings.                             |
| Need logs                          | Capture the client's LSP trace or server stderr. Never paste raw server stdout, which is the protocol stream. |

Only VS Code and Neovim have local smoke harnesses in `smoke/`; other editors are supported in principle through the standard protocol but are not covered by those local checks.

## Further reading

- [NEOVIM.md](NEOVIM.md) — primary recommended setup.
- [USER_MANUAL.md](USER_MANUAL.md) — configuration and everyday use.
- [EXAMPLES.md](EXAMPLES.md) — worked examples.
- [LSP_PROTOCOL.md](LSP_PROTOCOL.md) — protocol details for integrators.
