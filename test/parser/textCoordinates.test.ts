import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  createTextLineIndex,
  offsetToPosition,
  offsetToPositionWithIndex,
  offsetsToRange,
  offsetsToRangeWithIndex,
} from '../../src/syntax/textCoordinates.js';

const TEXTS = [
  '',
  'note("bd sd").fast(2)',
  '// 🎵\r\nnote("bd sd")',
  '$:\n  s("bd sd")\r\n',
  '\n\n',
  'const emoji = "😀";\nconst pattern = s("bd");',
];

void test('indexed conversion matches direct conversion for every offset', () => {
  for (const text of TEXTS) {
    const index = createTextLineIndex(text);
    for (let offset = 0; offset <= text.length; offset += 1) {
      assert.deepEqual(
        offsetToPositionWithIndex(index, offset),
        offsetToPosition(text, offset),
        `position mismatch for ${JSON.stringify(text)} at ${offset}`,
      );
      const end = Math.min(text.length, offset + 2);
      assert.deepEqual(
        offsetsToRangeWithIndex(index, offset, end),
        offsetsToRange(text, offset, end),
        `range mismatch for ${JSON.stringify(text)} at ${offset}`,
      );
    }
  }
});

void test('indexed conversion clamps offsets like direct conversion', () => {
  const text = '// 🎵\r\nnote("bd sd")';
  const index = createTextLineIndex(text);

  for (const offset of [-10, -1, text.length, text.length + 10]) {
    assert.deepEqual(offsetToPositionWithIndex(index, offset), offsetToPosition(text, offset));
    assert.deepEqual(
      offsetsToRangeWithIndex(index, offset, offset + 3),
      offsetsToRange(text, offset, offset + 3),
    );
  }
});
