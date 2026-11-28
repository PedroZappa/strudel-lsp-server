import assert from 'node:assert/strict';
import { test } from 'node:test';

import { miniNotationAstNodes } from '../../src/miniNotation/index.js';
import { createInMemoryLocalTiming } from '../../src/performance/index.js';
import {
  createSemanticEngine,
  createStaticSemanticCatalog,
  findReferenceAt,
  findScopeAt,
  findSymbolAt,
  functionType,
  MINI_NOTATION_PATTERN_TYPE,
  patternMethodType,
  PATTERN_TYPE,
  resolveReference,
  SemanticAnalysisCancelledError,
  strudelType,
  UNKNOWN_TYPE,
  type SemanticDocument,
  type SemanticSignature,
  type SemanticSymbol,
} from '../../src/semantic/index.js';
import { sameType } from '../../src/semantic/model.js';
import type { FixtureNodeSpec } from './fixtures.js';
import { createFixtureDocument } from './fixtures.js';

const catalog = createStaticSemanticCatalog({
  version: 'fixture-1.2.6',
  globals: {
    s: {
      kind: 'function',
      type: functionType(PATTERN_TYPE),
      miniNotationArguments: [0],
    },
    note: {
      kind: 'function',
      type: functionType(PATTERN_TYPE),
      miniNotationArguments: [0],
    },
  },
  methods: {
    fast: { kind: 'method', type: patternMethodType(PATTERN_TYPE) },
    gain: { kind: 'method', type: patternMethodType(PATTERN_TYPE) },
  },
});

function symbolsNamed(document: SemanticDocument, name: string): SemanticSymbol[] {
  return [...document.symbols.values()].filter((symbol) => symbol.name === name);
}

function firstSymbol(document: SemanticDocument, name: string): SemanticSymbol {
  const symbol = symbolsNamed(document, name)[0];
  assert.ok(symbol !== undefined, `Expected symbol ${name}`);
  return symbol;
}

function chainedCallSpec(
  receiver: FixtureNodeSpec,
  method: string,
  argumentsText: string,
  callIndex: number,
): FixtureNodeSpec {
  return {
    kind: 'callExpression',
    text: `${receiver.text}.${method}${argumentsText}`,
    occurrence: callIndex,
    children: [
      {
        kind: 'memberExpression',
        text: `${receiver.text}.${method}`,
        occurrence: callIndex,
        children: [receiver, { kind: 'token', text: '.' }, { kind: 'identifier', text: method }],
      },
      {
        kind: 'arguments',
        text: argumentsText,
        children: [{ kind: 'number', text: argumentsText.slice(1, -1) }],
      },
    ],
  };
}

void test('builds parser-independent symbols, scopes, references and pattern types', () => {
  const text = 'const pat = s("bd sd").fast(2)\npat.gain(0.5)';
  const callS: FixtureNodeSpec = {
    kind: 'callExpression',
    text: 's("bd sd")',
    children: [
      { kind: 'identifier', text: 's', occurrence: 1 },
      {
        kind: 'arguments',
        text: '("bd sd")',
        children: [{ kind: 'string', text: '"bd sd"' }],
      },
    ],
  };
  const fastCall = chainedCallSpec(callS, 'fast', '(2)', 0);
  const patReference: FixtureNodeSpec = { kind: 'identifier', text: 'pat', occurrence: 1 };
  const gainCall: FixtureNodeSpec = {
    kind: 'callExpression',
    text: 'pat.gain(0.5)',
    children: [
      {
        kind: 'memberExpression',
        text: 'pat.gain',
        children: [
          patReference,
          { kind: 'token', text: '.' },
          { kind: 'identifier', text: 'gain' },
        ],
      },
      {
        kind: 'arguments',
        text: '(0.5)',
        children: [{ kind: 'number', text: '0.5' }],
      },
    ],
  };
  const { document } = createFixtureDocument(text, [
    {
      kind: 'variableDeclaration',
      text: 'const pat = s("bd sd").fast(2)',
      children: [
        { kind: 'token', text: 'const' },
        {
          kind: 'variableDeclarator',
          text: 'pat = s("bd sd").fast(2)',
          children: [
            { kind: 'identifier', text: 'pat', occurrence: 0 },
            { kind: 'token', text: '=' },
            fastCall,
          ],
        },
      ],
    },
    {
      kind: 'expressionStatement',
      text: 'pat.gain(0.5)',
      children: [gainCall],
    },
  ]);

  const result = createSemanticEngine(catalog).analyze(document);

  assert.equal(firstSymbol(result, 'pat').kind, 'variable');
  assert.equal(firstSymbol(result, 'pat').type.kind, 'Pattern');
  assert.equal(firstSymbol(result, 's').kind, 'builtin');
  assert.equal(firstSymbol(result, 's').type.kind, 'Function');
  assert.equal(firstSymbol(result, 's').type.returnType?.kind, 'Pattern');
  assert.equal(firstSymbol(result, 'fast').kind, 'method');
  assert.equal(firstSymbol(result, 'fast').type.kind, 'PatternMethod');
  assert.equal(firstSymbol(result, 'fast').type.returnType?.kind, 'Pattern');

  const callReference = result.references.find(
    (reference) => reference.name === 's' && reference.kind === 'call',
  );
  assert.ok(callReference !== undefined);
  assert.equal(resolveReference(result, callReference)?.name, 's');

  const gainReference = result.references.find(
    (reference) => reference.name === 'gain' && reference.kind === 'method',
  );
  assert.ok(gainReference !== undefined);
  assert.equal(resolveReference(result, gainReference)?.name, 'gain');

  const miniNotation = result.miniNotationArguments[0];
  assert.ok(miniNotation !== undefined);
  assert.equal(miniNotation.ownerName, 's');
  assert.equal(miniNotation.inferredType, MINI_NOTATION_PATTERN_TYPE);
  assert.equal(miniNotation.range.startOffset, text.indexOf('"bd sd"'));
  const ast = miniNotation.analysis?.ast;
  assert.ok(ast !== undefined);
  assert.equal(ast.root.kind, 'sequence');
  assert.deepEqual(
    miniNotationAstNodes(ast.root)
      .filter((node) => node.kind === 'step')
      .map((node) => node.text),
    ['bd', 'sd'],
  );

  assert.equal(findSymbolAt(result, text.indexOf('const pat') + 6)?.name, 'pat');
  assert.equal(findReferenceAt(result, text.indexOf('pat.gain') + 1)?.name, 'pat');
});

void test('ADR-093 analyzes substitution-free template literals but not template substitutions', () => {
  const templateText = 's(`bd sd`)';
  const templateCall: FixtureNodeSpec = {
    kind: 'expressionStatement',
    text: templateText,
    children: [
      {
        kind: 'callExpression',
        text: templateText,
        children: [
          { kind: 'identifier', text: 's' },
          {
            kind: 'arguments',
            text: '(`bd sd`)',
            children: [{ kind: 'templateString', text: '`bd sd`' }],
          },
        ],
      },
    ],
  };
  const templateResult = createSemanticEngine(catalog).analyze(
    createFixtureDocument(templateText, [templateCall]).document,
  );
  const templateArgument = templateResult.miniNotationArguments[0];
  assert.ok(templateArgument !== undefined);
  assert.equal(templateArgument.ownerName, 's');
  assert.equal(templateArgument.inferredType, MINI_NOTATION_PATTERN_TYPE);
  assert.deepEqual([templateArgument.range.startOffset, templateArgument.range.endOffset], [2, 9]);
  const analysis = templateArgument.analysis;
  assert.ok(analysis !== undefined);
  assert.deepEqual(
    analysis.tokens.map((token) => [token.kind, token.text, token.range.startOffset]),
    [
      ['step', 'bd', 3],
      ['whitespace', ' ', 5],
      ['step', 'sd', 6],
    ],
  );
  assert.deepEqual(
    [analysis.ast.root.range.startOffset, analysis.ast.root.range.endOffset],
    [3, 8],
  );
  assert.deepEqual(
    analysis.ast.root.children?.map((node) => [node.kind, node.text, node.range.startOffset]),
    [
      ['step', 'bd', 3],
      ['step', 'sd', 6],
    ],
  );

  const substitutedText = 's(`bd ${seed} sd`)';
  const substitutedCall: FixtureNodeSpec = {
    kind: 'expressionStatement',
    text: substitutedText,
    children: [
      {
        kind: 'callExpression',
        text: substitutedText,
        children: [
          { kind: 'identifier', text: 's' },
          {
            kind: 'arguments',
            text: '(`bd ${seed} sd`)',
            children: [
              {
                kind: 'templateString',
                text: '`bd ${seed} sd`',
                children: [
                  {
                    kind: 'templateSubstitution',
                    text: '${seed}',
                    children: [{ kind: 'identifier', text: 'seed' }],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
  const substitutedResult = createSemanticEngine(catalog).analyze(
    createFixtureDocument(substitutedText, [substitutedCall]).document,
  );
  const substitutedArgument = substitutedResult.miniNotationArguments[0];
  assert.ok(substitutedArgument !== undefined);
  assert.equal(substitutedArgument.analysis, undefined);
  assert.deepEqual(
    substitutedResult.references.map((reference) => [reference.name, reference.kind]),
    [
      ['s', 'call'],
      ['seed', 'value'],
    ],
  );
});

void test('models dollar active patterns without creating an identifier binding', () => {
  const text = '$: s("bd")\n$';
  const body: FixtureNodeSpec = {
    kind: 'expressionStatement',
    text: 's("bd")',
    children: [
      {
        kind: 'callExpression',
        text: 's("bd")',
        children: [
          { kind: 'identifier', text: 's' },
          {
            kind: 'arguments',
            text: '("bd")',
            children: [{ kind: 'string', text: '"bd"' }],
          },
        ],
      },
    ],
  };
  const { document } = createFixtureDocument(text, [
    {
      kind: 'labeledStatement',
      text: '$: s("bd")',
      children: [{ kind: 'identifier', text: '$' }, { kind: 'token', text: ':' }, body],
    },
    {
      kind: 'expressionStatement',
      text: '$',
      children: [{ kind: 'identifier', text: '$', occurrence: 1 }],
    },
  ]);

  const result = createSemanticEngine(catalog).analyze(document);
  const symbol = firstSymbol(result, '$');
  assert.equal(symbol.kind, 'activePattern');
  assert.equal(sameType(symbol.type, PATTERN_TYPE), true);
  assert.equal(symbol.declaration?.startOffset, 0);
  assert.equal(symbol.declaration?.endOffset, 1);
  assert.equal(findSymbolAt(result, 0)?.kind, 'activePattern');

  const reference = findReferenceAt(result, text.lastIndexOf('$'));
  assert.ok(reference !== undefined);
  assert.equal(reference.name, '$');
  assert.equal(reference.resolvedSymbolId, undefined);

  const incomplete = createFixtureDocument('$:', [
    {
      kind: 'labeledStatement',
      text: '$:',
      children: [
        { kind: 'identifier', text: '$' },
        { kind: 'token', text: ':' },
      ],
    },
  ]);
  assert.equal(createSemanticEngine(catalog).analyze(incomplete.document).symbols.size, 0);
});

void test('resolves user functions, parameters and lexical scopes', () => {
  const text = 'const x = 1\nfunction shape(x){ return note(x) }\nshape("c e")';
  const innerX: FixtureNodeSpec = { kind: 'identifier', text: 'x', occurrence: 2 };
  const { document } = createFixtureDocument(text, [
    {
      kind: 'variableDeclaration',
      text: 'const x = 1',
      children: [
        { kind: 'token', text: 'const' },
        {
          kind: 'variableDeclarator',
          text: 'x = 1',
          children: [
            { kind: 'identifier', text: 'x', occurrence: 0 },
            { kind: 'token', text: '=' },
            { kind: 'number', text: '1' },
          ],
        },
      ],
    },
    {
      kind: 'functionDeclaration',
      text: 'function shape(x){ return note(x) }',
      children: [
        { kind: 'token', text: 'function' },
        { kind: 'identifier', text: 'shape' },
        {
          kind: 'formalParameters',
          text: '(x)',
          children: [{ kind: 'identifier', text: 'x', occurrence: 1 }],
        },
        {
          kind: 'block',
          text: '{ return note(x) }',
          children: [
            {
              kind: 'returnStatement',
              text: 'return note(x)',
              children: [
                { kind: 'token', text: 'return' },
                {
                  kind: 'callExpression',
                  text: 'note(x)',
                  children: [
                    { kind: 'identifier', text: 'note' },
                    {
                      kind: 'arguments',
                      text: '(x)',
                      children: [innerX],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'expressionStatement',
      text: 'shape("c e")',
      children: [
        {
          kind: 'callExpression',
          text: 'shape("c e")',
          children: [
            { kind: 'identifier', text: 'shape' },
            {
              kind: 'arguments',
              text: '("c e")',
              children: [{ kind: 'string', text: '"c e"' }],
            },
          ],
        },
      ],
    },
  ]);

  const result = createSemanticEngine(catalog).analyze(document);
  const globalX = firstSymbol(result, 'x');
  const parameterX = symbolsNamed(result, 'x').find((symbol) => symbol.kind === 'parameter');
  assert.equal(globalX.type.kind, 'Number');
  assert.ok(parameterX !== undefined);

  const innerXOffset = text.indexOf('note(x)') + 5;
  const reference = findReferenceAt(result, innerXOffset);
  assert.ok(reference !== undefined);
  assert.equal(resolveReference(result, reference)?.id, parameterX.id);

  const shape = firstSymbol(result, 'shape');
  assert.equal(shape.kind, 'function');
  assert.equal(shape.type.kind, 'Function');
  assert.equal(shape.type.returnType?.kind, 'Pattern');

  const scope = findScopeAt(result, innerXOffset);
  assert.ok(scope !== undefined);
  assert.ok(scope.id.includes('function:shape'));
});

void test('resolves imported bindings through the injected catalog', () => {
  const text = 'import { note as n } from "@strudel/core"\nn("c")';
  const { document } = createFixtureDocument(text, [
    {
      kind: 'importDeclaration',
      text: 'import { note as n } from "@strudel/core"',
      children: [
        { kind: 'token', text: 'import' },
        {
          kind: 'namedImports',
          text: '{ note as n }',
          children: [
            {
              kind: 'importSpecifier',
              text: 'note as n',
              children: [
                { kind: 'identifier', text: 'note', occurrence: 0 },
                { kind: 'token', text: 'as' },
                { kind: 'identifier', text: 'n', occurrence: 1 },
              ],
            },
          ],
        },
        { kind: 'token', text: 'from' },
        { kind: 'string', text: '"@strudel/core"' },
      ],
    },
    {
      kind: 'expressionStatement',
      text: 'n("c")',
      children: [
        {
          kind: 'callExpression',
          text: 'n("c")',
          children: [
            { kind: 'identifier', text: 'n', occurrence: 2 },
            {
              kind: 'arguments',
              text: '("c")',
              children: [{ kind: 'string', text: '"c"' }],
            },
          ],
        },
      ],
    },
  ]);

  const result = createSemanticEngine(catalog).analyze(document);
  const imported = firstSymbol(result, 'n');
  assert.equal(imported.kind, 'import');
  assert.equal(imported.type.kind, 'Function');
  assert.equal(imported.type.returnType?.kind, 'Pattern');

  const reference = result.references.find((item) => item.name === 'n' && item.kind === 'call');
  assert.ok(reference !== undefined);
  assert.equal(resolveReference(result, reference)?.id, imported.id);
});

void test('recovers from incomplete calls and partial chains', () => {
  const text = 'note("c"';
  const { document } = createFixtureDocument(text, [
    {
      kind: 'expressionStatement',
      text,
      children: [
        {
          kind: 'error',
          text,
          isError: true,
          children: [
            { kind: 'identifier', text: 'note' },
            {
              kind: 'arguments',
              text: '("c"',
              children: [{ kind: 'string', text: '"c"' }],
            },
          ],
        },
      ],
    },
  ]);

  const result = createSemanticEngine(catalog).analyze(document);
  assert.equal(result.version, 1);
  assert.equal(result.symbols.size > 0, true);
  const note = result.references.find((reference) => reference.name === 'note');
  assert.ok(note !== undefined);
  assert.equal(resolveReference(result, note)?.kind, 'builtin');

  const partialChainText = 's("bd").';
  const partial = createFixtureDocument(partialChainText, [
    {
      kind: 'expressionStatement',
      text: partialChainText,
      children: [
        {
          kind: 'error',
          text: partialChainText,
          isError: true,
          children: [
            {
              kind: 'callExpression',
              text: 's("bd")',
              children: [
                { kind: 'identifier', text: 's', occurrence: 0 },
                {
                  kind: 'arguments',
                  text: '("bd")',
                  children: [{ kind: 'string', text: '"bd"' }],
                },
              ],
            },
            { kind: 'token', text: '.' },
          ],
        },
      ],
    },
  ]);

  assert.doesNotThrow(() => createSemanticEngine(catalog).analyze(partial.document));
});

void test('reuses unaffected statement analysis after a non-declaration edit', () => {
  const sharedChildren: FixtureNodeSpec[] = [
    {
      kind: 'variableDeclaration',
      text: 'const pat = s("bd")',
      children: [
        { kind: 'token', text: 'const' },
        {
          kind: 'variableDeclarator',
          text: 'pat = s("bd")',
          children: [
            { kind: 'identifier', text: 'pat', occurrence: 0 },
            { kind: 'token', text: '=' },
            {
              kind: 'callExpression',
              text: 's("bd")',
              children: [
                { kind: 'identifier', text: 's', occurrence: 1 },
                {
                  kind: 'arguments',
                  text: '("bd")',
                  children: [{ kind: 'string', text: '"bd"' }],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      kind: 'expressionStatement',
      text: 'pat.gain(0.5)',
      children: [
        {
          kind: 'callExpression',
          text: 'pat.gain(0.5)',
          children: [
            {
              kind: 'memberExpression',
              text: 'pat.gain',
              children: [
                { kind: 'identifier', text: 'pat', occurrence: 1 },
                { kind: 'token', text: '.' },
                { kind: 'identifier', text: 'gain' },
              ],
            },
            {
              kind: 'arguments',
              text: '(0.5)',
              children: [{ kind: 'number', text: '0.5' }],
            },
          ],
        },
      ],
    },
  ];

  const engine = createSemanticEngine(catalog);
  const firstText = 'const pat = s("bd")\npat.gain(0.5)';
  const secondText = '// edit\nconst pat = s("bd")\npat.gain(0.5)';
  const first = engine.analyze(createFixtureDocument(firstText, sharedChildren, 1).document);
  const second = engine.analyze(createFixtureDocument(secondText, sharedChildren, 2).document, {
    previous: first,
  });

  const firstPat = firstSymbol(first, 'pat');
  const secondPat = firstSymbol(second, 'pat');
  assert.equal(second.version, 2);
  assert.equal(secondPat.id, firstPat.id);
  assert.equal(secondPat.type, firstPat.type);
  assert.equal(secondPat.declaration?.startOffset, (firstPat.declaration?.startOffset ?? 0) + 8);

  const firstReference = first.references[0];
  const secondReference = second.references[0];
  assert.ok(firstReference !== undefined && secondReference !== undefined);
  assert.equal(secondReference.id, firstReference.id);
  assert.equal(secondReference.range.startOffset, firstReference.range.startOffset + 8);
});

void test('reuses unaffected statements when a declaration initializer preserves its type', () => {
  const engine = createSemanticEngine(catalog);
  const timing = createInMemoryLocalTiming();
  const firstText = 'const pat = s("bd")\npat.gain(0.5)';
  const first = engine.analyze(
    createFixtureDocument(firstText, [
      {
        kind: 'variableDeclaration',
        text: 'const pat = s("bd")',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'pat = s("bd")',
            children: [
              { kind: 'identifier', text: 'pat', occurrence: 0 },
              {
                kind: 'callExpression',
                text: 's("bd")',
                children: [
                  { kind: 'identifier', text: 's', occurrence: 1 },
                  {
                    kind: 'arguments',
                    text: '("bd")',
                    children: [{ kind: 'string', text: '"bd"' }],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'pat.gain(0.5)',
        children: [
          {
            kind: 'callExpression',
            text: 'pat.gain(0.5)',
            children: [
              {
                kind: 'memberExpression',
                text: 'pat.gain',
                children: [
                  { kind: 'identifier', text: 'pat', occurrence: 1 },
                  { kind: 'token', text: '.' },
                  { kind: 'identifier', text: 'gain' },
                ],
              },
              {
                kind: 'arguments',
                text: '(0.5)',
                children: [{ kind: 'number', text: '0.5' }],
              },
            ],
          },
        ],
      },
    ]).document,
  );

  const secondText = 'const pat = s("sd")\npat.gain(0.5)';
  const second = engine.analyze(
    createFixtureDocument(secondText, [
      {
        kind: 'variableDeclaration',
        text: 'const pat = s("sd")',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'pat = s("sd")',
            children: [
              { kind: 'identifier', text: 'pat', occurrence: 0 },
              {
                kind: 'callExpression',
                text: 's("sd")',
                children: [
                  { kind: 'identifier', text: 's', occurrence: 1 },
                  {
                    kind: 'arguments',
                    text: '("sd")',
                    children: [{ kind: 'string', text: '"sd"' }],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'pat.gain(0.5)',
        children: [
          {
            kind: 'callExpression',
            text: 'pat.gain(0.5)',
            children: [
              {
                kind: 'memberExpression',
                text: 'pat.gain',
                children: [
                  { kind: 'identifier', text: 'pat', occurrence: 1 },
                  { kind: 'token', text: '.' },
                  { kind: 'identifier', text: 'gain' },
                ],
              },
              {
                kind: 'arguments',
                text: '(0.5)',
                children: [{ kind: 'number', text: '0.5' }],
              },
            ],
          },
        ],
      },
    ]).document,
    { previous: first, timing: timing.recorder },
  );

  const firstPat = firstSymbol(first, 'pat');
  const secondPat = firstSymbol(second, 'pat');
  const reusedReference = second.references.find((reference) => reference.name === 'pat');
  const count = (name: string): number =>
    timing.samples().find((sample) => sample.name === name)?.count ?? 0;

  // Declaration identity and inferred type are stable, so unchanged statements
  // keep resolving to it and are reused instead of rebuilt.
  assert.equal(secondPat.id, firstPat.id);
  assert.equal(firstPat.type.kind, 'Pattern');
  assert.equal(secondPat.type.kind, 'Pattern');
  assert.equal(reusedReference?.resolvedSymbolId, secondPat.id);
  assert.equal(count('semantic.statements.reused'), 1);
  assert.equal(count('semantic.statements.analyzed'), 1);
});

void test('rebuilds when a declaration initializer changes its inferred type', () => {
  const engine = createSemanticEngine(catalog);
  const timing = createInMemoryLocalTiming();
  const first = engine.analyze(
    createFixtureDocument('const pat = s("bd")\npat', [
      {
        kind: 'variableDeclaration',
        text: 'const pat = s("bd")',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'pat = s("bd")',
            children: [
              { kind: 'identifier', text: 'pat', occurrence: 0 },
              {
                kind: 'callExpression',
                text: 's("bd")',
                children: [
                  { kind: 'identifier', text: 's', occurrence: 1 },
                  {
                    kind: 'arguments',
                    text: '("bd")',
                    children: [{ kind: 'string', text: '"bd"' }],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'pat',
        children: [{ kind: 'identifier', text: 'pat', occurrence: 1 }],
      },
    ]).document,
  );
  const second = engine.analyze(
    createFixtureDocument('const pat = 42\npat', [
      {
        kind: 'variableDeclaration',
        text: 'const pat = 42',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'pat = 42',
            children: [
              { kind: 'identifier', text: 'pat', occurrence: 0 },
              { kind: 'token', text: '=' },
              { kind: 'number', text: '42' },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'pat',
        children: [{ kind: 'identifier', text: 'pat', occurrence: 1 }],
      },
    ]).document,
    { previous: first, timing: timing.recorder },
  );

  const secondPat = firstSymbol(second, 'pat');
  const count = (name: string): number =>
    timing.samples().find((sample) => sample.name === name)?.count ?? 0;

  assert.equal(secondPat.type.kind, 'Number');
  assert.equal(count('semantic.statements.reused'), 0);
  assert.equal(count('semantic.statements.analyzed'), 2);
});

void test('invalidates cached analysis when a global declaration identity changes', () => {
  const engine = createSemanticEngine(catalog);
  const timing = createInMemoryLocalTiming();
  const firstText = 'const pat = s("bd")\npat.gain(0.5)';
  const first = engine.analyze(
    createFixtureDocument(firstText, [
      {
        kind: 'variableDeclaration',
        text: 'const pat = s("bd")',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'pat = s("bd")',
            children: [
              { kind: 'identifier', text: 'pat', occurrence: 0 },
              {
                kind: 'callExpression',
                text: 's("bd")',
                children: [
                  { kind: 'identifier', text: 's', occurrence: 1 },
                  {
                    kind: 'arguments',
                    text: '("bd")',
                    children: [{ kind: 'string', text: '"bd"' }],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'pat.gain(0.5)',
        children: [
          {
            kind: 'callExpression',
            text: 'pat.gain(0.5)',
            children: [
              {
                kind: 'memberExpression',
                text: 'pat.gain',
                children: [
                  { kind: 'identifier', text: 'pat', occurrence: 1 },
                  { kind: 'token', text: '.' },
                  { kind: 'identifier', text: 'gain' },
                ],
              },
              {
                kind: 'arguments',
                text: '(0.5)',
                children: [{ kind: 'number', text: '0.5' }],
              },
            ],
          },
        ],
      },
    ]).document,
  );

  const secondText = 'const beat = s("bd")\nbeat.gain(0.5)';
  const second = engine.analyze(
    createFixtureDocument(secondText, [
      {
        kind: 'variableDeclaration',
        text: 'const beat = s("bd")',
        children: [
          {
            kind: 'variableDeclarator',
            text: 'beat = s("bd")',
            children: [
              { kind: 'identifier', text: 'beat', occurrence: 0 },
              {
                kind: 'callExpression',
                text: 's("bd")',
                children: [
                  { kind: 'identifier', text: 's', occurrence: 1 },
                  {
                    kind: 'arguments',
                    text: '("bd")',
                    children: [{ kind: 'string', text: '"bd"' }],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        kind: 'expressionStatement',
        text: 'beat.gain(0.5)',
        children: [
          {
            kind: 'callExpression',
            text: 'beat.gain(0.5)',
            children: [
              {
                kind: 'memberExpression',
                text: 'beat.gain',
                children: [
                  { kind: 'identifier', text: 'beat', occurrence: 1 },
                  { kind: 'token', text: '.' },
                  { kind: 'identifier', text: 'gain' },
                ],
              },
              {
                kind: 'arguments',
                text: '(0.5)',
                children: [{ kind: 'number', text: '0.5' }],
              },
            ],
          },
        ],
      },
    ]).document,
    { previous: first, timing: timing.recorder },
  );

  const count = (name: string): number =>
    timing.samples().find((sample) => sample.name === name)?.count ?? 0;

  assert.notEqual(firstSymbol(second, 'beat').id, firstSymbol(first, 'pat').id);
  assert.equal(count('semantic.statements.reused'), 0);
  assert.equal(count('semantic.statements.analyzed'), 2);
});

void test('supports cancellation before and during analysis', () => {
  const { document } = createFixtureDocument('note("c")', [
    {
      kind: 'expressionStatement',
      text: 'note("c")',
      children: [
        {
          kind: 'callExpression',
          text: 'note("c")',
          children: [
            { kind: 'identifier', text: 'note' },
            {
              kind: 'arguments',
              text: '("c")',
              children: [{ kind: 'string', text: '"c"' }],
            },
          ],
        },
      ],
    },
  ]);
  const engine = createSemanticEngine(catalog);

  assert.throws(
    () => engine.analyze(document, { token: { isCancellationRequested: true } }),
    SemanticAnalysisCancelledError,
  );

  let checks = 0;
  const lateToken = {
    get isCancellationRequested(): boolean {
      checks += 1;
      return checks >= 2;
    },
  };
  assert.throws(
    () => engine.analyze(document, { token: lateToken }),
    SemanticAnalysisCancelledError,
  );
});

void test('resolves exact sample names only from explicit catalog metadata', () => {
  const sampleCatalog = createStaticSemanticCatalog({
    version: 'fixture-samples',
    globals: {
      s: {
        kind: 'function',
        type: functionType(PATTERN_TYPE),
        miniNotationArguments: [0],
      },
    },
    samples: {
      bd: { kind: 'sample', type: strudelType('SampleName') },
    },
  });
  const text = 's("bd")\ns("bd sd")\ns("zz")';
  const callSpec = (argument: string, sOccurrence: number): FixtureNodeSpec => ({
    kind: 'expressionStatement',
    text: `s("${argument}")`,
    children: [
      {
        kind: 'callExpression',
        text: `s("${argument}")`,
        children: [
          { kind: 'identifier', text: 's', occurrence: sOccurrence },
          {
            kind: 'arguments',
            text: `("${argument}")`,
            children: [{ kind: 'string', text: `"${argument}"` }],
          },
        ],
      },
    ],
  });
  const { document } = createFixtureDocument(text, [
    callSpec('bd', 0),
    callSpec('bd sd', 1),
    callSpec('zz', 2),
  ]);

  const result = createSemanticEngine(sampleCatalog).analyze(document);
  const sampleReferences = result.references.filter((reference) =>
    ['bd', 'zz'].includes(reference.name),
  );
  assert.equal(sampleReferences.length, 1);
  assert.equal(sampleReferences[0]?.name, 'bd');
  assert.deepEqual(
    [sampleReferences[0]?.range.startOffset, sampleReferences[0]?.range.endOffset],
    [text.indexOf('bd'), text.indexOf('bd') + 2],
  );
  assert.ok(sampleReferences[0]?.resolvedSymbolId !== undefined);
  const resolvedSample =
    sampleReferences[0] === undefined ? undefined : resolveReference(result, sampleReferences[0]);
  assert.equal(resolvedSample?.kind, 'sample');
  assert.equal(
    result.references.some((reference) => ['zz', 'bd sd'].includes(reference.name)),
    false,
  );
});

void test('infers pattern parameter types from conservative receiver usage', () => {
  const usageCatalog = createStaticSemanticCatalog({
    version: 'fixture-usage',
    methods: {
      slow: { kind: 'method', type: patternMethodType(PATTERN_TYPE) },
    },
  });
  const text = 'function slower(p){ return p.slow(2) }';
  const parameter: FixtureNodeSpec = { kind: 'identifier', text: 'p', occurrence: 0 };
  const receiver: FixtureNodeSpec = { kind: 'identifier', text: 'p', occurrence: 1 };
  const { document } = createFixtureDocument(text, [
    {
      kind: 'functionDeclaration',
      text,
      children: [
        { kind: 'token', text: 'function' },
        { kind: 'identifier', text: 'slower' },
        {
          kind: 'formalParameters',
          text: '(p)',
          children: [parameter],
        },
        {
          kind: 'block',
          text: '{ return p.slow(2) }',
          children: [
            {
              kind: 'returnStatement',
              text: 'return p.slow(2)',
              children: [
                { kind: 'token', text: 'return' },
                {
                  kind: 'callExpression',
                  text: 'p.slow(2)',
                  children: [
                    {
                      kind: 'memberExpression',
                      text: 'p.slow',
                      children: [
                        receiver,
                        { kind: 'token', text: '.' },
                        { kind: 'identifier', text: 'slow' },
                      ],
                    },
                    { kind: 'arguments', text: '(2)', children: [{ kind: 'number', text: '2' }] },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ]);

  const result = createSemanticEngine(usageCatalog).analyze(document);
  const parameterSymbol = symbolsNamed(result, 'p').find((symbol) => symbol.kind === 'parameter');
  assert.ok(parameterSymbol !== undefined);
  assert.equal(parameterSymbol.type.kind, 'Pattern');

  const slower = firstSymbol(result, 'slower');
  assert.equal(slower.signature?.label, 'slower(p: Pattern)');
  assert.equal(slower.signature?.source, 'user');

  const methodReference = result.references.find((reference) => reference.name === 'slow');
  assert.ok(methodReference !== undefined);
  assert.ok(methodReference.resolvedSymbolId !== undefined);
});

void test('suppresses pattern inference for ambiguous or conflicting receiver methods', () => {
  const usageCatalog = createStaticSemanticCatalog({
    version: 'fixture-usage-conflict',
    methods: {
      slow: { kind: 'method', type: patternMethodType(PATTERN_TYPE) },
      slice: { kind: 'method', type: patternMethodType(PATTERN_TYPE) },
    },
  });
  const parameter: FixtureNodeSpec = { kind: 'identifier', text: 'p', occurrence: 0 };
  const receiver: FixtureNodeSpec = { kind: 'identifier', text: 'p', occurrence: 1 };
  const secondReceiver: FixtureNodeSpec = { kind: 'identifier', text: 'p', occurrence: 2 };
  const callSpec = (
    method: string,
    args: string,
    receiverNode: FixtureNodeSpec,
  ): FixtureNodeSpec => ({
    kind: 'callExpression',
    text: `p.${method}${args}`,
    children: [
      {
        kind: 'memberExpression',
        text: `p.${method}`,
        children: [
          receiverNode,
          { kind: 'token', text: '.' },
          { kind: 'identifier', text: method },
        ],
      },
      { kind: 'arguments', text: args, children: [{ kind: 'number', text: args.slice(1, -1) }] },
    ],
  });
  const text = 'function mixed(p){ p.slow(2); return p.slice(0) }';
  const { document } = createFixtureDocument(text, [
    {
      kind: 'functionDeclaration',
      text,
      children: [
        { kind: 'token', text: 'function' },
        { kind: 'identifier', text: 'mixed' },
        { kind: 'formalParameters', text: '(p)', children: [parameter] },
        {
          kind: 'block',
          text: '{ p.slow(2); return p.slice(0) }',
          children: [
            {
              kind: 'expressionStatement',
              text: 'p.slow(2)',
              children: [callSpec('slow', '(2)', receiver)],
            },
            {
              kind: 'returnStatement',
              text: 'return p.slice(0)',
              children: [
                { kind: 'token', text: 'return' },
                callSpec('slice', '(0)', secondReceiver),
              ],
            },
          ],
        },
      ],
    },
  ]);

  const result = createSemanticEngine(usageCatalog).analyze(document);
  const parameterSymbol = symbolsNamed(result, 'p').find((symbol) => symbol.kind === 'parameter');
  assert.ok(parameterSymbol !== undefined);
  assert.equal(parameterSymbol.type.kind, 'Unknown');
});

void test('compares structurally equivalent callable signatures by value', () => {
  const left: SemanticSignature = {
    label: 'id(value: Unknown)',
    parameters: [{ label: 'value: Unknown' }],
    source: 'user',
  };
  const right: SemanticSignature = {
    label: 'id(value: Unknown)',
    parameters: [{ label: 'value: Unknown' }],
    source: 'user',
  };

  assert.equal(sameType(functionType(UNKNOWN_TYPE, left), functionType(UNKNOWN_TYPE, right)), true);
  assert.equal(
    sameType(functionType(UNKNOWN_TYPE, left), functionType(PATTERN_TYPE, right)),
    false,
  );
  assert.equal(
    sameType(
      functionType(UNKNOWN_TYPE, left),
      functionType(UNKNOWN_TYPE, { ...right, source: 'catalog' }),
    ),
    false,
  );
});
