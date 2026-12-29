import assert from 'node:assert/strict';

import { test } from 'node:test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  readWorkspaceFiles,
  type WorkspaceScanFileDetails,
  type WorkspaceScanFileSystem,
} from '../../src/lsp/index.js';

const ROOT = resolve('/workspace');
const ROOT_URI = pathToFileURL(ROOT).href;
const SAFE = resolve(ROOT, 'safe.strudel');
const RACED = resolve(ROOT, 'raced.strudel');

function details(size: number, symlink = false): WorkspaceScanFileDetails {
  return {
    size,
    isFile: () => !symlink,
    isDirectory: () => false,
    isSymbolicLink: () => symlink,
  };
}

void test('workspace reads close the symlink race with lstat, realpath and no-follow reads', async () => {
  const noFollowReads: string[] = [];
  const fileSystem: WorkspaceScanFileSystem = {
    readdir: (path) => {
      assert.equal(path, ROOT);
      return Promise.resolve([
        {
          name: 'safe.strudel',
          isDirectory: () => false,
          isFile: () => true,
          isSymbolicLink: () => false,
        },
        {
          name: 'raced.strudel',
          isDirectory: () => false,
          isFile: () => true,
          isSymbolicLink: () => false,
        },
        {
          name: 'escape.strudel',
          isDirectory: () => false,
          isFile: () => true,
          isSymbolicLink: () => false,
        },
      ]);
    },
    stat: () => Promise.resolve(details(10)),
    readFile: (path) => Promise.reject(new Error(`unexpected plain readFile for ${path}`)),
    lstat: (path) => {
      // `raced.strudel` was a regular file at readdir time and a symlink now.
      return Promise.resolve(path === RACED ? details(10, true) : details(10));
    },
    realpath: (path) =>
      Promise.resolve(
        path === ROOT || path === SAFE || path === RACED
          ? path
          : resolve('/outside', 'escape.strudel'),
      ),
    readFileNoFollow: (path) => {
      noFollowReads.push(path);
      return path === SAFE
        ? Promise.resolve('const safe = 1;')
        : Promise.reject(new Error(`unsafe no-follow read of ${path}`));
    },
  };

  const files = await readWorkspaceFiles([ROOT_URI], { fileSystem });
  assert.deepEqual(
    files.map((file) => file.text),
    ['const safe = 1;'],
  );
  assert.deepEqual(noFollowReads, [SAFE]);
});

void test('workspace reads reject a parent swapped between realpath checks', async () => {
  let realpathCalls = 0;
  const fileSystem: WorkspaceScanFileSystem = {
    readdir: () =>
      Promise.resolve([
        {
          name: 'swapped.strudel',
          isDirectory: () => false,
          isFile: () => true,
          isSymbolicLink: () => false,
        },
      ]),
    stat: () => Promise.resolve(details(10)),
    readFile: () => Promise.reject(new Error('unexpected plain readFile')),
    lstat: () => Promise.resolve(details(10)),
    realpath: (path) => {
      realpathCalls += 1;
      return Promise.resolve(realpathCalls === 1 ? path : resolve('/outside', 'escaped.strudel'));
    },
    readFileNoFollow: () => Promise.resolve('const leaked = "outside";'),
  };
  const files = await readWorkspaceFiles([ROOT_URI], { fileSystem });
  assert.deepEqual(files, [], 'text read after a path swap must be discarded');
});
