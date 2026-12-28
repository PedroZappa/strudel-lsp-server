import type { SyntaxNode } from './types.js';

/** Global node budget for iterative syntax-tree walks. */
export const MAX_TRAVERSAL_NODES = 50_000;

/**
 * Iterative pre-order traversal of a syntax tree. Explicit stack depth avoids
 * JavaScript call-stack overflow on adversarial deep nesting, and the node
 * budget bounds total work.
 */
export function descendants(root: SyntaxNode, maxNodes = MAX_TRAVERSAL_NODES): SyntaxNode[] {
  const nodes: SyntaxNode[] = [];
  const stack: SyntaxNode[] = [root];
  while (stack.length > 0) {
    const node = stack.pop();
    if (node === undefined) {
      break;
    }
    if (nodes.length >= maxNodes) {
      throw new RangeError('Syntax traversal exceeded its node budget');
    }
    nodes.push(node);
    for (let index = node.children.length - 1; index >= 0; index -= 1) {
      const child = node.children[index];
      if (child !== undefined) {
        stack.push(child);
      }
    }
  }
  return nodes;
}

export function findNodes(
  root: SyntaxNode,
  kind: SyntaxNode['kind'],
  maxNodes = MAX_TRAVERSAL_NODES,
): SyntaxNode[] {
  return descendants(root, maxNodes).filter((node) => node.kind === kind);
}
