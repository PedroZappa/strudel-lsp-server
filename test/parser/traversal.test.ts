import assert from 'node:assert/strict';

import { test } from 'node:test';

import { descendants, findNodes, MAX_TRAVERSAL_NODES } from '../../src/syntax/index.js';
import type { SyntaxNode } from '../../src/syntax/index.js';

function syntheticNode(id: number, kind: SyntaxNode['kind'], children: SyntaxNode[]): SyntaxNode {
  return {
    id,
    kind,
    named: true,
    hasError: false,
    isError: false,
    isMissing: false,
    text: '',
    range: {
      start: { line: 0, character: 0 },
      end: { line: 0, character: 0 },
      startOffset: 0,
      endOffset: 0,
    },
    children,
  };
}

/** Builds a chain far deeper than the JavaScript call stack can recurse. */
function deepChain(depth: number): SyntaxNode {
  let node = syntheticNode(depth, 'identifier', []);
  for (let id = depth - 1; id >= 0; id -= 1) {
    node = syntheticNode(id, id % 2 === 0 ? 'callExpression' : 'identifier', [node]);
  }
  return node;
}

void test('descendants walks deep nesting iteratively in pre-order', () => {
  const root = deepChain(12_000);
  const nodes = descendants(root);
  assert.equal(nodes.length, 12_001);
  assert.equal(nodes[0]?.id, 0);
  assert.equal(nodes.at(-1)?.id, 12_000);
  assert.equal(findNodes(root, 'callExpression').length, 6_000);
});

void test('descendants enforces a bounded node budget', () => {
  const root = deepChain(25);
  assert.throws(() => descendants(root, 10), RangeError);
  assert.equal(descendants(deepChain(9), 10).length, 10);
  assert.equal(MAX_TRAVERSAL_NODES, 50_000);
});
