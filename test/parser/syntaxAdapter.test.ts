import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  createSyntaxAdapter,
  type SyntaxKind,
  type SyntaxNode,
  type TextDocumentSnapshot,
} from '../../src/syntax/index.js';
import { offsetsToRange, positionToOffset } from '../../src/syntax/textCoordinates.js';

function snapshot(text: string, version = 1): TextDocumentSnapshot {
  return { uri: 'file:///pattern.strdl', version, text };
}

function findNodes(node: SyntaxNode, kind: SyntaxKind): SyntaxNode[] {
  const matches = node.kind === kind ? [node] : [];
  for (const child of node.children) {
    matches.push(...findNodes(child, kind));
  }
  return matches;
}

void test('parses Strudel source into stable syntax kinds and ranges', () => {
  const adapter = createSyntaxAdapter();
  const text = 'note("bd sd").fast(2)';
  const document = adapter.parse(snapshot(text));

  assert.equal(document.hasErrors, false);
  assert.equal(document.root.kind, 'sourceFile');
  assert.deepEqual(document.root.range, {
    start: { line: 0, character: 0 },
    end: { line: 0, character: text.length },
    startOffset: 0,
    endOffset: text.length,
  });

  const statement = findNodes(document.root, 'expressionStatement')[0];
  assert.equal(statement.text, text);

  const calls = findNodes(document.root, 'callExpression');
  assert.equal(calls.length, 2);
  assert.equal(calls[0].text, 'note("bd sd").fast(2)');
  assert.equal(calls[0].range.startOffset, 0);
  assert.equal(calls[0].range.endOffset, 21);
  assert.equal(calls[1].text, 'note("bd sd")');
  assert.equal(calls[1].range.endOffset, 13);

  const member = findNodes(document.root, 'memberExpression')[0];
  assert.equal(member.text, 'note("bd sd").fast');

  const args = findNodes(document.root, 'arguments');
  assert.equal(args.length, 2);
  assert.equal(args[0].text, '("bd sd")');
  assert.equal(args[1].text, '(2)');
});

void test('parses variable declarations with chained methods', () => {
  const adapter = createSyntaxAdapter();
  const text = 'const pat = s("bd").fast(2)';
  const document = adapter.parse(snapshot(text));

  assert.equal(document.hasErrors, false);

  const declaration = findNodes(document.root, 'variableDeclaration')[0];
  assert.equal(declaration.text, text);

  const declarator = findNodes(document.root, 'variableDeclarator')[0];
  assert.equal(declarator.text, 'pat = s("bd").fast(2)');

  const member = findNodes(document.root, 'memberExpression')[0];
  assert.equal(member.text, 's("bd").fast');
});

void test('parses dollar-labelled active patterns and recovers from an incomplete label', () => {
  const adapter = createSyntaxAdapter();
  const text = '$: s("bd")';
  const document = adapter.parse(snapshot(text));

  assert.equal(document.hasErrors, false);
  const labeled = findNodes(document.root, 'labeledStatement')[0];
  assert.ok(labeled !== undefined);
  assert.equal(labeled.text, text);
  assert.deepEqual(
    labeled.children.filter((child) => child.named).map((child) => [child.kind, child.text]),
    [
      ['identifier', '$'],
      ['expressionStatement', 's("bd")'],
    ],
  );

  const incomplete = adapter.parse(snapshot('$:'));
  assert.equal(incomplete.hasErrors, true);
});

void test('maps non-ASCII offsets to UTF-16 source positions', () => {
  const adapter = createSyntaxAdapter();
  const text = '// 🎵\nnote("bd sd")';
  const document = adapter.parse(snapshot(text));

  assert.equal(document.hasErrors, false);

  const call = findNodes(document.root, 'callExpression')[0];
  assert.equal(call.range.startOffset, 6);
  assert.deepEqual(call.range.start, { line: 1, character: 0 });

  const identifier = findNodes(document.root, 'identifier')[0];
  assert.equal(identifier.text, 'note');
  assert.equal(identifier.range.startOffset, 6);
  assert.equal(identifier.range.endOffset, 10);
});

void test('maps LSP positions back to clamped UTF-16 offsets', () => {
  const text = '// 🎵\r\nnote("bd sd")';
  assert.equal(positionToOffset(text, { line: 0, character: 3 }), 3);
  assert.equal(positionToOffset(text, { line: 1, character: 0 }), 7);
  assert.equal(positionToOffset(text, { line: 1, character: 4 }), 11);
  assert.equal(positionToOffset(text, { line: 9, character: 100 }), text.length);
  assert.equal(positionToOffset(text, { line: -1, character: -1 }), 0);
});

void test('applies an incremental edit and preserves accurate ranges', () => {
  const adapter = createSyntaxAdapter();
  const initialText = 'note("bd sd")';
  const initial = adapter.parse(snapshot(initialText, 1));
  const insertionOffset = initialText.indexOf(')');
  const updatedText = 'note("bd sd cp")';

  const updated = adapter.update(initial, snapshot(updatedText, 2), [
    {
      startOffset: insertionOffset,
      oldEndOffset: insertionOffset,
      newEndOffset: insertionOffset + 3,
    },
  ]);

  assert.equal(updated.version, 2);
  assert.equal(updated.hasErrors, false);
  assert.equal(updated.text, updatedText);
  assert.equal(updated.root.range.endOffset, updatedText.length);
  assert.equal(findNodes(updated.root, 'string')[0].text, '"bd sd cp"');
  assert.equal(adapter.nodeAt(updated, updatedText.indexOf('cp'))?.kind, 'string');
});

void test('preserves text-derived ranges after a CRLF and Unicode incremental edit', () => {
  const adapter = createSyntaxAdapter();
  const initialText = '// 🎵\r\nnote("bd sd").fast(2)\r\n$: s("sd")';
  const updatedText = initialText.replace('fast(2)', 'fast(3)');
  const editOffset = initialText.indexOf('fast(2)') + 'fast('.length;
  const initial = adapter.parse(snapshot(initialText, 1));
  const updated = adapter.update(initial, snapshot(updatedText, 2), [
    {
      startOffset: editOffset,
      oldEndOffset: editOffset + 1,
      newEndOffset: editOffset + 1,
    },
  ]);

  const assertRanges = (node: SyntaxNode): void => {
    assert.deepEqual(
      node.range,
      offsetsToRange(updatedText, node.range.startOffset, node.range.endOffset),
    );
    for (const child of node.children) {
      assertRanges(child);
    }
  };

  assert.equal(updated.hasErrors, false);
  assert.equal(updated.text, updatedText);
  assertRanges(updated.root);
});

void test('recovers from malformed input and repairs it incrementally', () => {
  const adapter = createSyntaxAdapter();
  const malformedText = 'note("bd sd"';
  const malformed = adapter.parse(snapshot(malformedText, 1));

  assert.equal(malformed.hasErrors, true);
  assert.ok(malformed.root !== undefined);

  const repairedText = 'note("bd sd")';
  const repaired = adapter.update(malformed, snapshot(repairedText, 2), [
    {
      startOffset: malformedText.length,
      oldEndOffset: malformedText.length,
      newEndOffset: repairedText.length,
    },
  ]);

  assert.equal(repaired.hasErrors, false);
  assert.equal(repaired.root.range.endOffset, repairedText.length);
});

void test('keeps comment markers inside quoted strings and templates literal', () => {
  const adapter = createSyntaxAdapter();
  const texts = ['s("https://example.com/samples/bd.wav")', 's(`bd // hh ${note("c3")}`)'];

  for (const text of texts) {
    const document = adapter.parse(snapshot(text));
    assert.equal(document.hasErrors, false, text);
    assert.equal(findNodes(document.root, 'comment').length, 0, text);
    assert.ok(
      findNodes(document.root, 'string').length +
        findNodes(document.root, 'templateString').length >
        0,
      text,
    );
  }
});

void test('accepts sequenced Euclidean mini-notation added in parser 2.2.1', () => {
  const adapter = createSyntaxAdapter();
  const texts = ['s("bd(3 5,8 16)")', 's("bd(3<0 2>,8)")', 's("bd(3)")'];

  for (const text of texts) {
    const document = adapter.parse(snapshot(text));
    assert.equal(document.hasErrors, false, text);
  }
});

void test('parses previously unsupported host operators cleanly in parser 3.0.2', () => {
  const adapter = createSyntaxAdapter();
  const texts = [
    'const x = 5 % 2;',
    'const y = value ?? 1;',
    'const z = a && b || c;',
    'const o = obj?.prop;',
    'const u = obj?.prop ?? 1;',
    'let n = 1; n += 2; n ??= 3;',
  ];

  for (const text of texts) {
    const document = adapter.parse(snapshot(text));
    assert.equal(document.hasErrors, false, text);
    assert.equal(findNodes(document.root, 'error').length, 0, text);
  }
});

void test('parses non-ASCII JavaScript identifiers in declarations and template substitutions', () => {
  const adapter = createSyntaxAdapter();
  const texts = ['const café = "bd sd";', 's(`${café}`)'];

  for (const text of texts) {
    const document = adapter.parse(snapshot(text));
    assert.equal(document.hasErrors, false, text);
    assert.equal(findNodes(document.root, 'error').length, 0, text);
  }

  const declaration = adapter.parse(snapshot('const café = "bd sd";'));
  assert.deepEqual(
    findNodes(declaration.root, 'identifier').map((node) => node.text),
    ['café'],
  );
  const template = adapter.parse(snapshot('s(`${café}`)'));
  assert.deepEqual(
    findNodes(template.root, 'identifier').map((node) => node.text),
    ['s', 'café'],
  );
  assert.equal(findNodes(template.root, 'templateSubstitution').length, 1);
});

void test('exposes the assignment_expression operator as an anonymous child', () => {
  const adapter = createSyntaxAdapter();
  const document = adapter.parse(snapshot('let n = 1; n += 2;'));

  assert.equal(document.hasErrors, false);
  const assignments = findNodes(document.root, 'assignmentExpression');
  assert.equal(assignments.length, 1);
  assert.equal(assignments[0].text, 'n += 2');
  const operators = assignments[0].children
    .filter((child) => !child.named)
    .map((child) => child.text);
  assert.deepEqual(operators, ['+=']);
});

void test('projects 2.1.0 mini-notation nodes out of the stable syntax tree', () => {
  const adapter = createSyntaxAdapter();

  for (const text of [
    's("bd sd")',
    's("[bd>")',
    's("a%4")',
    's("bd sd [")',
    'import { kick } from "./',
  ]) {
    const document = adapter.parse(snapshot(text));
    assert.equal(document.hasErrors, false, text);
    assert.equal(findNodes(document.root, 'string').length > 0, true, text);
    assert.equal(
      findNodes(document.root, 'unknown').length,
      0,
      `${text}: mini nodes must not leak into SyntaxKind`,
    );
  }

  const template = adapter.parse(snapshot('s(`bd ${sound} sd`)'));
  assert.equal(template.hasErrors, false);
  assert.equal(findNodes(template.root, 'templateString').length, 1);
  assert.equal(findNodes(template.root, 'templateSubstitution').length, 1);
});
