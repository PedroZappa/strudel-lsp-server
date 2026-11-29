local uv = vim.uv or vim.loop

local root = os.getenv('STRUDEL_SMOKE_ROOT') or vim.fn.getcwd()
local server_module = os.getenv('STRUDEL_SERVER_MODULE') or root .. '/dist/src/server.js'
local server_label = os.getenv('STRUDEL_SERVER_LABEL') or 'dist/src/server.js'
local node_bin = os.getenv('STRUDEL_NODE_BIN') or 'node'
local result_path = os.getenv('STRUDEL_SMOKE_RESULT_PATH')
local document_path
local source = table.concat({
  'import { kick } from "./li"',
  'samples({ bd: "bd.wav" })',
  's("bd").fa',
  'const tempo = 120',
  'tempo',
  'cpm',
  'missingGlobal()',
}, '\n')

local function write_result(result)
  if not result_path then
    return
  end
  vim.fn.mkdir(vim.fn.fnamemodify(result_path, ':h'), 'p')
  local encoded = vim.fn.json_encode(result)
  local ok, err = pcall(vim.fn.writefile, { encoded }, result_path)
  if not ok then
    error(err)
  end
end

local function wait_for(label, predicate, timeout_ms)
  local deadline = uv.hrtime() + (timeout_ms or 10000) * 1e6
  while uv.hrtime() < deadline do
    if predicate() then
      return
    end
    vim.wait(50)
  end
  error('timed out waiting for ' .. label)
end

local function request(method, params, timeout_ms)
  local responses = vim.lsp.buf_request_sync(0, method, params, timeout_ms or 5000)
  if not responses then
    error('no response for ' .. method)
  end
  for _, response in pairs(responses) do
    if response.error then
      error(method .. ' failed: ' .. vim.inspect(response.error))
    end
    if response.result ~= nil then
      return response.result
    end
  end
  error('empty response for ' .. method)
end

local function diagnostic_code(diagnostic)
  local code = diagnostic.code
  if type(code) == 'string' then
    return code
  end
  if type(code) == 'table' and type(code.value) == 'string' then
    return code.value
  end
  return nil
end

local function has_symbol(symbols, name)
  for _, symbol in ipairs(symbols or {}) do
    if symbol.name == name or has_symbol(symbol.children, name) then
      return true
    end
  end
  return false
end

local function find_item(items, label)
  for _, item in ipairs((items or {}).items or items or {}) do
    if item.label == label then
      return item
    end
  end
  return nil
end

local function text_of(contents)
  if type(contents) == 'string' then
    return contents
  end
  if type(contents) == 'table' then
    if contents.value ~= nil then
      return tostring(contents.value)
    end
    local values = {}
    for _, value in ipairs(contents) do
      table.insert(values, text_of(value))
    end
    return table.concat(values, '\n')
  end
  return ''
end

local function run()
  local behaviours = {}
  local client_id
  document_path = vim.fn.resolve(vim.fn.tempname()) .. '.strudel'
  local workspace_dir = vim.fn.fnamemodify(document_path, ':h')

  vim.fn.mkdir(workspace_dir .. '/lib', 'p')
  vim.fn.writefile({ 'export const kick = 1;' }, workspace_dir .. '/lib/kick.strudel')
  vim.fn.writefile(vim.split(source, '\n'), document_path)
  vim.cmd('edit! ' .. vim.fn.fnameescape(document_path))
  vim.bo.filetype = 'strudel'

  local resolved_node = vim.fn.exepath(node_bin)
  assert(resolved_node ~= '', 'node executable not found: ' .. node_bin)

  client_id = vim.lsp.start({
    name = 'strudel-lsp-smoke',
    cmd = { resolved_node, server_module },
    root_dir = workspace_dir,
    capabilities = vim.lsp.protocol.make_client_capabilities(),
  })
  assert(client_id ~= nil, 'vim.lsp.start did not return a client id')

  wait_for('client attachment', function()
    return #vim.lsp.get_clients({ bufnr = 0 }) > 0
  end)

  local client = vim.lsp.get_client_by_id(client_id)
  assert(client ~= nil, 'client disappeared after attachment')
  local capabilities = client.server_capabilities
  assert(capabilities.completionProvider ~= nil, 'completion capability is missing')
  assert(capabilities.documentSymbolProvider ~= nil, 'document symbol capability is missing')
  assert(capabilities.hoverProvider == true, 'hover capability is missing')
  assert(capabilities.documentHighlightProvider == true, 'documentHighlight capability is missing')
  assert(capabilities.codeLensProvider == nil, 'unexpected codeLens capability')
  assert(capabilities.inlineValueProvider == nil, 'unexpected inlineValue capability')
  assert(capabilities.diagnosticProvider == nil, 'unexpected pull-diagnostic capability')
  assert(
    capabilities.completionProvider.triggerCharacters ~= nil
      and capabilities.completionProvider.triggerCharacters[1] == '.',
    'unexpected completion trigger characters'
  )
  table.insert(behaviours, 'initialize/capabilities match the published v1 surface')

  local diagnostics_ok, diagnostics_error = pcall(wait_for, 'unknown-global diagnostic', function()
    for _, diagnostic in ipairs(vim.diagnostic.get(0)) do
      if diagnostic_code(diagnostic) == 'unknown-global' then
        return true
      end
    end
    return false
  end, 10000)
  assert(diagnostics_ok, tostring(diagnostics_error) .. ': ' .. vim.inspect(vim.diagnostic.get(0)))
  table.insert(behaviours, 'didOpen publishes diagnostics for an unresolved global')

  local uri = vim.uri_from_bufnr(0)
  local local_completion = request('textDocument/completion', {
    textDocument = { uri = uri },
    position = { line = 4, character = #'tempo' },
  })
  assert(find_item(local_completion, 'tempo') ~= nil, 'local completion was not returned')
  table.insert(behaviours, 'position-aware completion returns the local declaration')

  local symbols = request('textDocument/documentSymbol', {
    textDocument = { uri = uri },
  })
  assert(has_symbol(symbols, 'tempo'), 'document symbols omit tempo')
  table.insert(behaviours, 'document symbols expose the declared pattern')

  vim.api.nvim_buf_set_lines(0, 6, 6, false, { 'const changed = 3;' })
  wait_for('updated document symbols', function()
    local updated = request('textDocument/documentSymbol', {
      textDocument = { uri = uri },
    })
    return has_symbol(updated, 'changed')
  end)
  table.insert(behaviours, 'didChange is synchronized and updates document symbols')

  local import_items = request('textDocument/completion', {
    textDocument = { uri = uri },
    position = { line = 0, character = string.find(source, './li', 1, true) + 3 },
  })
  assert(
    find_item(import_items, './lib/kick.strudel') ~= nil,
    'bounded relative import-path completion did not offer the workspace file'
  )
  table.insert(behaviours, 'ADR-077 relative import-path completion uses the editor workspace folder')

  local step_character = string.find('s("bd").fa', 'bd', 1, true)
  local step_items = request('textDocument/completion', {
    textDocument = { uri = uri },
    position = { line = 2, character = step_character },
  })
  local step_item = find_item(step_items, 'bd')
  assert(step_item ~= nil, 'source-local sample-key completion omitted bd')
  assert(
    step_item.textEdit ~= nil
      and step_item.textEdit.range ~= nil
      and step_item.textEdit.range.start.character == step_character - 1,
    'source-local sample-key completion returned an incorrect range'
  )
  table.insert(behaviours, 'ADR-077 source-local mini-notation step completion')

  local step_hover = request('textDocument/hover', {
    textDocument = { uri = uri },
    position = { line = 2, character = step_character },
  })
  assert(string.find(text_of(step_hover.contents), 'sample key', 1, true) ~= nil, 'step hover omitted sample-key context')
  table.insert(behaviours, 'ADR-077 source-local mini-notation step hover')

  local deprecated_items = request('textDocument/completion', {
    textDocument = { uri = uri },
    position = { line = 5, character = 1 },
  })
  local cpm_item = find_item(deprecated_items, 'cpm')
  assert(cpm_item ~= nil and cpm_item.deprecated == true, 'completion did not mark cpm deprecated')
  local resolved_deprecated = request('completionItem/resolve', {
    label = 'cpm',
    data = cpm_item.data,
  })
  assert(resolved_deprecated.deprecated == true, 'resolved completion did not mark cpm deprecated')
  assert(
    string.find(text_of(resolved_deprecated.documentation), 'Deprecated', 1, true) ~= nil,
    'resolved documentation omitted the deprecation note'
  )
  local deprecated_hover = request('textDocument/hover', {
    textDocument = { uri = uri },
    position = { line = 5, character = 1 },
  })
  assert(
    string.find(text_of(deprecated_hover.contents), 'Deprecated', 1, true) ~= nil,
    'hover omitted the deprecation note'
  )
  table.insert(behaviours, 'ADR-077 deprecation metadata in completion, resolve and hover')

  local highlights = request('textDocument/documentHighlight', {
    textDocument = { uri = uri },
    position = { line = 4, character = 1 },
  })
  local expected = {
    { 3, 6, 11, 3 },
    { 4, 0, 5, 2 },
  }
  assert(#highlights == #expected, 'unexpected document-highlight count')
  for index, highlight in ipairs(highlights) do
    local actual = {
      highlight.range.start.line,
      highlight.range.start.character,
      highlight.range['end'].character,
      highlight.kind,
    }
    assert(vim.deep_equal(actual, expected[index]), 'unexpected document highlight: ' .. vim.inspect(actual))
  end
  table.insert(behaviours, 'ADR-077 document highlights resolve declarations and reads')

  client:stop()
  wait_for('client shutdown', function()
    return vim.lsp.get_client_by_id(client_id) == nil
  end, 5000)
  client_id = nil
  table.insert(behaviours, 'shutdown and client stop complete')

  write_result({
    schemaVersion = 2,
    client = 'nvim',
    editorVersion = vim.version().major .. '.' .. vim.version().minor .. '.' .. vim.version().patch,
    clientLibraryVersion = 'built-in',
    serverModule = server_label,
    transport = 'stdio',
    status = 'pass',
    behaviours = behaviours,
  })
end

local ok, err = pcall(run)

if document_path then
  vim.fn.delete(document_path)
end

if not ok then
  write_result({
    schemaVersion = 2,
    client = 'nvim',
    status = 'fail',
    error = tostring(err),
  })
  print('Neovim smoke failure: ' .. tostring(err))
  vim.cmd('cquit 1')
else
  vim.cmd('qa!')
end
