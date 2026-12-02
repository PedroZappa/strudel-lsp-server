# Neovim Manual

This manual configures Neovim to use `strudel-lsp-server` for `.strudel` files. The server is editor-agnostic and ships no Neovim plugin; everything below is ordinary LSP client configuration.

The examples target Neovim 0.10 or newer and use the built-in LSP client. If you use `nvim-lspconfig`, see the optional registration near the end. For editor-independent concepts, read [USER_MANUAL.md](USER_MANUAL.md).

## 1. Install the server

```bash
npm install --global strudel-lsp-server@1.2.0
```

Check that the executable is visible to Neovim:

```vim
:lua print(vim.fn.exepath('strudel-lsp-server'))
```

If you installed locally instead, use the absolute path to `node_modules/.bin/strudel-lsp-server` as the first `cmd` entry.

## 2. Minimal setup

Add this to `init.lua`:

<!-- prettier-ignore -->
```lua
vim.filetype.add({ extension = { strudel = 'strudel' } })

vim.api.nvim_create_autocmd('FileType', {
  pattern = 'strudel',
  callback = function(args)
    local root = vim.fs.dirname(
      vim.fs.find({ '.git' }, { upward = true, path = args.file })[1]
    ) or vim.fn.getcwd()

    vim.lsp.start({
      name = 'strudel-lsp',
      cmd = { 'strudel-lsp-server' },
      filetypes = { 'strudel' },
      root_dir = root,
    })
  end,
})
```

Open a `.strudel` file and check that a client is attached:

```vim
:lua vim.print(vim.lsp.get_clients({ bufnr = 0 }))
```

## 3. All server configuration options

The server reads one LSP configuration section named `strudelLsp`. Neovim answers `workspace/configuration` requests from the `settings` table passed to `vim.lsp.start`, so this is the complete set of server options.

| Option                                                      | Type    | Default                          | Allowed values                                   |
| ----------------------------------------------------------- | ------- | -------------------------------- | ------------------------------------------------ |
| `strudelLsp.diagnostics.enabled`                            | boolean | `true`                           | `true`, `false`                                  |
| `strudelLsp.diagnostics.severity["syntax-error"]`           | string  | provider default (`warning`)     | `error`, `warning`, `information`, `hint`, `off` |
| `strudelLsp.diagnostics.severity["unknown-global"]`         | string  | provider default (`information`) | same five values                                 |
| `strudelLsp.diagnostics.severity["unknown-pattern-method"]` | string  | provider default (`information`) | same five values                                 |
| `strudelLsp.diagnostics.severity["empty-group"]`            | string  | provider default (`warning`)     | same five values                                 |
| `strudelLsp.diagnostics.severity["unmatched-close"]`        | string  | provider default (`warning`)     | same five values                                 |
| `strudelLsp.diagnostics.severity["mismatched-close"]`       | string  | provider default (`warning`)     | same five values                                 |
| `strudelLsp.diagnostics.severity["empty-step"]`             | string  | provider default (`warning`)     | same five values                                 |
| `strudelLsp.inlayHints.enabled`                             | boolean | `false`                          | `true`, `false`                                  |

Invalid or omitted values retain the provider default. `off` suppresses a diagnostic; quick fixes derived from a suppressed diagnostic disappear with it. Changing the inlay-hint setting requests a refresh when the client advertises `workspace.inlayHint.refreshSupport`.

Formatting options are **not** server settings. They come from standard LSP formatting options, which Neovim derives from buffer options or an explicit `options` table (`tabSize`, `insertSpaces`). See section 6.

### Complete settings example

```lua
vim.lsp.start({
  name = 'strudel-lsp',
  cmd = { 'strudel-lsp-server' },
  root_dir = vim.fn.getcwd(),
  settings = {
    strudelLsp = {
      diagnostics = {
        enabled = true,
        severity = {
          ['syntax-error'] = 'warning',
          ['unknown-global'] = 'information',
          ['unknown-pattern-method'] = 'information',
          ['empty-group'] = 'warning',
          ['unmatched-close'] = 'warning',
          ['mismatched-close'] = 'warning',
          ['empty-step'] = 'warning',
        },
      },
      inlayHints = {
        enabled = true,
      },
    },
  },
})
```

### Updating settings at runtime

```lua
vim.lsp.buf_notify(0, 'workspace/didChangeConfiguration', {
  settings = {
    strudelLsp = {
      diagnostics = { severity = { ['empty-group'] = 'off' } },
      inlayHints = { enabled = false },
    },
  },
})
```

Diagnostics are republished for all open documents after the change.

### Client capabilities the server negotiates

The server advertises push diagnostics by default and uses pull diagnostics only when the client advertises `textDocument.diagnostic`. Semantic-token range and delta requests are likewise negotiated. You do not need to enable these for basic use; if you want them, merge the corresponding capabilities into `make_client_capabilities()`:

```lua
local capabilities = vim.tbl_deep_extend('force', vim.lsp.protocol.make_client_capabilities(), {
  textDocument = {
    diagnostic = { dynamicRegistration = false, relatedDocumentSupport = false },
  },
})
```

Pass `capabilities = capabilities` to `vim.lsp.start`. There is no server-side setting for these features.

## 4. Keymaps and everyday use

Add these inside `on_attach` or in a `Ftplugin` for `strudel` buffers:

<!-- prettier-ignore -->
```lua
vim.keymap.set('n', 'K', vim.lsp.buf.hover, { buffer = bufnr, desc = 'Strudel hover' })
vim.keymap.set('n', 'gd', vim.lsp.buf.definition, { buffer = bufnr, desc = 'Strudel definition' })
vim.keymap.set('n', 'gr', vim.lsp.buf.references, { buffer = bufnr, desc = 'Strudel references' })
vim.keymap.set({ 'n', 'i' }, '<C-s>', vim.lsp.buf.signature_help, { buffer = bufnr, desc = 'Signature help' })
vim.keymap.set('n', '<leader>ca', vim.lsp.buf.code_action, { buffer = bufnr, desc = 'Code actions' })
vim.keymap.set('n', '<leader>rn', vim.lsp.buf.rename, { buffer = bufnr, desc = 'Rename' })
vim.keymap.set('n', '<leader>ih', function()
  local enabled = vim.lsp.inlay_hint.is_enabled({ bufnr = bufnr })
  vim.lsp.inlay_hint.enable(not enabled, { bufnr = bufnr })
end, { buffer = bufnr, desc = 'Toggle inlay hints' })
```

Completion uses Neovim's normal LSP completion pipeline; add a completion plugin if you want a popup UI. The server triggers completion on `.` and supplies mini-notation and import-path candidates at the right contexts.

Diagnostics display is controlled by Neovim:

```lua
vim.diagnostic.config({
  virtual_text = true,
  signs = true,
  underline = true,
  update_in_insert = false,
  severity_sort = true,
})
```

`update_in_insert = false` keeps the display quiet while you are typing, matching the server's live-coding policy.

## 5. Quick fixes and refactorings

Run `:lua vim.lsp.buf.code_action()` (or `<leader>ca`) on a diagnostic. The four mini-notation structural issues offer safe fixes: remove an empty group, remove an unmatched closer, replace a mismatched closer and remove a redundant separator. The server also offers inline-constant and extract refactorings where their safety gates pass.

## 6. Formatting

```lua
vim.keymap.set('n', '<leader>f', function()
  vim.lsp.buf.format({
    async = true,
    options = {
      tabSize = vim.bo.shiftwidth,
      insertSpaces = vim.bo.expandtab,
    },
  })
end, { desc = 'Format Strudel buffer' })
```

Optional format on save:

```lua
vim.api.nvim_create_autocmd('BufWritePre', {
  pattern = '*.strudel',
  callback = function()
    vim.lsp.buf.format({
      async = false,
      timeout_ms = 2000,
      options = { tabSize = vim.bo.shiftwidth, insertSpaces = vim.bo.expandtab },
    })
  end,
})
```

Range formatting selects a range in visual mode and calls `vim.lsp.buf.format({ range = ... })`. The server returns a whole-document edit that preserves everything outside its safe region; no edit is returned for incomplete or already formatted input.

## 7. Workspace and multi-file navigation

Set `root_dir` to a workspace root so relative `.strudel` import completion and cross-file definition/references have a bounded scan. The example in section 2 uses the nearest Git ancestor, falling back to the current directory. There is no Neovim-side index or watcher to configure.

## 8. Optional nvim-lspconfig registration

The server is not part of `nvim-lspconfig`'s built-in server list. Register it manually if you prefer that workflow:

<!-- prettier-ignore -->
```lua
local configs = require('lspconfig.configs')
local util = require('lspconfig.util')

if not configs.strudel then
  configs.strudel = {
    default_config = {
      cmd = { 'strudel-lsp-server' },
      filetypes = { 'strudel' },
      root_dir = function(fname)
        return util.find_git_ancestor(fname) or vim.fn.getcwd()
      end,
      settings = { strudelLsp = { diagnostics = { enabled = true }, inlayHints = { enabled = false } } },
    },
  }
end
require('lspconfig').strudel.setup({})
```

The exact `settings` table from section 3 can be used here too.

## 9. Troubleshooting in Neovim

| Symptom                 | Check                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------- |
| Client does not attach  | `:set filetype?` should print `strudel`; verify `vim.filetype.add` ran before opening the file.               |
| Executable not found    | `:lua print(vim.fn.exepath('strudel-lsp-server'))`; install globally or use an absolute `cmd` path.           |
| No hover or completion  | Confirm a client is attached with `vim.lsp.get_clients({ bufnr = 0 })` and check the LSP log.                 |
| Diagnostics look wrong  | Check `strudelLsp.diagnostics` settings and `vim.diagnostic.config`; incomplete input is intentionally quiet. |
| Formatting does nothing | Incomplete or already formatted documents have no edits; check `vim.bo.expandtab` and `vim.bo.shiftwidth`.    |
| Need detailed logs      | Use `:lua vim.lsp.set_log_level('debug')` and `:lua print(vim.lsp.get_log_path())`.                           |

Do not paste raw server stdout into an issue; it is the LSP protocol stream. See [USER_MANUAL.md](USER_MANUAL.md#12-reporting-problems) for the full reporting checklist.

## 10. Further reading

- [USER_MANUAL.md](USER_MANUAL.md) — editor-independent usage and configuration.
- [LSP_FEATURES.md](LSP_FEATURES.md) — exact capability contract.
- [EXAMPLES.md](EXAMPLES.md) — worked examples.
- [Generated API reference](api/index.html) — typeref HTML from the built declarations; generate with `npm run docs:api`.
