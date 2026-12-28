import assert from 'node:assert/strict';
import type { PartialFormatConfig } from 'strudel-formatter';

import { test } from 'node:test';

import {
  createFormatter,
  expectedNarrowEdit,
  rangeToSourceRange,
} from '../helpers/formatterModule.js';

import {
  isFormatterAvailable,
  provideFormatting,
  provideRangeFormatting,
  type FormattingOptions,
} from '../../src/features/index.js';

import { createFeatureHarness } from './helpers.js';

const SPACES: FormattingOptions = { tabSize: 2, insertSpaces: true };
const SPACE_CONFIG: PartialFormatConfig = { tabWidth: 2, useTabs: false };

interface LspEdit {
  readonly range: {
    readonly start: { readonly line: number; readonly character: number };
    readonly end: { readonly line: number; readonly character: number };
  };
  readonly newText: string;
}

function asLspEdit(edit: {
  readonly range: {
    readonly start: { readonly line: number; readonly character: number };
    readonly end: { readonly line: number; readonly character: number };
  };
  readonly newText: string;
}): LspEdit {
  return {
    range: {
      start: { line: edit.range.start.line, character: edit.range.start.character },
      end: { line: edit.range.end.line, character: edit.range.end.character },
    },
    newText: edit.newText,
  };
}

void test('formatting delegates to createFormatter and returns a narrow edit', () => {
  assert.equal(isFormatterAvailable(), true);
  const text = 'function f() {\n    return s("bd")\n  }';
  const { context } = createFeatureHarness(text);
  const result = createFormatter(SPACE_CONFIG).format(text, SPACE_CONFIG);
  const expected = expectedNarrowEdit(text, result);

  const [edit] = provideFormatting(context, SPACES).edits;
  assert.deepEqual(edit === undefined ? [] : [asLspEdit(edit)], [expected]);
  assert.ok(edit !== undefined);
  assert.equal(
    text.slice(0, edit.range.startOffset) + edit.newText + text.slice(edit.range.endOffset),
    result.formatted,
  );
});

void test('narrow formatting edits cover only the changed span', () => {
  const text = 'const x=1\n';
  const { context } = createFeatureHarness(text);
  const edits = provideFormatting(context, SPACES).edits.map(asLspEdit);
  assert.deepEqual(edits, [
    {
      range: { start: { line: 0, character: 7 }, end: { line: 0, character: 8 } },
      newText: ' = ',
    },
  ]);
});

void test('narrow formatting edits preserve CRLF and emoji UTF-16 offsets', () => {
  const text = '$: note("c😀3")\r\n    note("e3")';
  const { context } = createFeatureHarness(text);
  const edits = provideFormatting(context, SPACES).edits.map(asLspEdit);
  assert.deepEqual(edits, [
    {
      range: { start: { line: 1, character: 0 }, end: { line: 1, character: 4 } },
      newText: '',
    },
  ]);
  const result = createFormatter(SPACE_CONFIG).format(text, SPACE_CONFIG);
  assert.equal(text.slice(0, 17) + edits[0].newText + text.slice(21), result.formatted);
});

void test('formatter options come from standard LSP tab preferences', () => {
  const text = 'function f() {\n    return s("bd")\n  }';
  const { context } = createFeatureHarness(text);
  const tabs = { tabWidth: 4, useTabs: true };
  const edits = provideFormatting(context, { tabSize: 4, insertSpaces: false }).edits.map(
    asLspEdit,
  );
  assert.deepEqual(edits, [expectedNarrowEdit(text, createFormatter(tabs).format(text, tabs))]);
  assert.match(edits[0]?.newText ?? '', /\treturn/);

  const fallback = { tabWidth: 2, useTabs: false };
  const invalid = provideFormatting(context, { tabSize: 0, insertSpaces: true }).edits.map(
    asLspEdit,
  );
  assert.deepEqual(invalid, [
    expectedNarrowEdit(text, createFormatter(fallback).format(text, fallback)),
  ]);
});

void test('empty and invalid documents produce no edits', () => {
  for (const text of ['', 'const pat = s("bd").fast(']) {
    const { context } = createFeatureHarness(text);
    assert.deepEqual(provideFormatting(context, SPACES).edits, []);
  }
});

void test('range formatting converts LSP positions with the formatter adapter', () => {
  const text = 'const a=1;\nfunction f() {\n    return s("😀")\n}\nconst b=2;';
  const { context } = createFeatureHarness(text);
  const range = {
    start: { line: 1, character: 0 },
    end: { line: 3, character: 1 },
    startOffset: text.indexOf('function'),
    endOffset: text.indexOf('const b'),
  };
  const expected = createFormatter(SPACE_CONFIG).formatRange(
    text,
    rangeToSourceRange(text, {
      start: { line: range.start.line, character: range.start.character },
      end: { line: range.end.line, character: range.end.character },
    }),
    SPACE_CONFIG,
  );

  const edits = provideRangeFormatting(context, SPACES, range).edits.map(asLspEdit);
  assert.deepEqual(edits, [expectedNarrowEdit(text, expected)]);
  assert.ok((edits[0]?.range.start.line ?? -1) >= 1);
  assert.equal(edits[0]?.newText.includes('const a=1;'), false);
});
