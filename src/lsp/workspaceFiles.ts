import { constants } from 'node:fs';
import { lstat, open, readdir, readFile, realpath, stat } from 'node:fs/promises';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export interface WorkspaceScanToken {
  readonly isCancellationRequested: boolean;
}

export interface WorkspaceScanDirent {
  readonly name: string;
  isDirectory(): boolean;
  isFile(): boolean;
  isSymbolicLink(): boolean;
}

export interface WorkspaceScanFileDetails {
  readonly size: number;
  isFile(): boolean;
  isDirectory(): boolean;
  isSymbolicLink(): boolean;
}

export interface WorkspaceScanFileSystem {
  readdir(path: string): Promise<readonly WorkspaceScanDirent[]>;
  stat(path: string): Promise<{ readonly size: number }>;
  readFile(path: string): Promise<string>;
  /** Non-following metadata check, used to close the enumeration-to-read race. */
  lstat?(path: string): Promise<WorkspaceScanFileDetails>;
  /** Canonical root/path check so symlink targets cannot escape the scan root. */
  realpath?(path: string): Promise<string>;
  /** Reads from a descriptor opened without following symlinks. */
  readFileNoFollow?(path: string): Promise<string>;
}

export interface WorkspaceScanOptions {
  readonly maxFiles?: number;
  readonly maxFileBytes?: number;
  readonly maxDepth?: number;
  readonly maxDirectories?: number;
  readonly token?: WorkspaceScanToken;
  readonly fileSystem?: WorkspaceScanFileSystem;
}

export interface WorkspaceFile {
  readonly uri: string;
  readonly text: string;
}

interface WorkspaceScanConfig {
  readonly maxFiles: number;
  readonly maxFileBytes: number;
  readonly maxDepth: number;
  readonly maxDirectories: number;
  readonly token: WorkspaceScanToken | undefined;
  readonly fileSystem: WorkspaceScanFileSystem;
}

interface DirectoryEntry {
  readonly path: string;
  readonly depth: number;
}

const DEFAULT_MAX_FILES = 500;
const DEFAULT_MAX_FILE_BYTES = 1_000_000;
const DEFAULT_MAX_DEPTH = 12;
const DEFAULT_MAX_DIRECTORIES = 2_000;
const FILE_EXTENSION = '.strudel';
const IGNORED_DIRECTORIES = new Set([
  'node_modules',
  'dist',
  'coverage',
  'client',
  'server',
  '.git',
  '.vscode',
]);

const NODE_FILE_SYSTEM: WorkspaceScanFileSystem = {
  readdir: async (path) => readdir(path, { withFileTypes: true }),
  stat: async (path) => stat(path),
  readFile: async (path) => readFile(path, 'utf8'),
  lstat: async (path) => lstat(path),
  realpath: async (path) => realpath(path),
  readFileNoFollow: async (path) => {
    // Windows has no O_NOFOLLOW flag; lstat plus readFile is the closest
    // available check there, while POSIX opens the descriptor without following
    // symlinks and reads through the descriptor itself.
    if (process.platform === 'win32' || constants.O_NOFOLLOW === undefined) {
      const details = await lstat(path);
      if (details.isSymbolicLink() || !details.isFile()) {
        throw new Error('workspace entry is not a regular file');
      }
      return readFile(path, 'utf8');
    }
    const handle = await open(path, constants.O_RDONLY | constants.O_NOFOLLOW);
    try {
      const details = await handle.stat();
      if (!details.isFile()) {
        throw new Error('workspace entry is not a regular file');
      }
      return await handle.readFile({ encoding: 'utf8' });
    } finally {
      await handle.close();
    }
  },
};

function positiveInteger(value: number | undefined, fallback: number): number {
  return value === undefined || !Number.isInteger(value) || value <= 0 ? fallback : value;
}

function normalizeOptions(options: WorkspaceScanOptions): WorkspaceScanConfig {
  return {
    maxFiles: positiveInteger(options.maxFiles, DEFAULT_MAX_FILES),
    maxFileBytes: positiveInteger(options.maxFileBytes, DEFAULT_MAX_FILE_BYTES),
    maxDepth: positiveInteger(options.maxDepth, DEFAULT_MAX_DEPTH),
    maxDirectories: positiveInteger(options.maxDirectories, DEFAULT_MAX_DIRECTORIES),
    token: options.token,
    fileSystem: options.fileSystem ?? NODE_FILE_SYSTEM,
  };
}

function isCancelled(token: WorkspaceScanToken | undefined): boolean {
  return token?.isCancellationRequested === true;
}

function compareStrings(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

function isSafeEntryName(name: string): boolean {
  return (
    name.length > 0 &&
    name !== '.' &&
    name !== '..' &&
    !name.includes('/') &&
    !name.includes('\\') &&
    !name.includes('\0')
  );
}

function isWithinRoot(rootPath: string, candidatePath: string): boolean {
  const relativePath = relative(rootPath, candidatePath);
  return (
    relativePath === '' ||
    (!isAbsolute(relativePath) && relativePath !== '..' && !relativePath.startsWith(`..${sep}`))
  );
}

async function collectPaths(
  rootPath: string,
  budget: { remaining: number; directories: number },
  config: WorkspaceScanConfig,
): Promise<string[]> {
  const paths: string[] = [];
  const queue: DirectoryEntry[] = [{ path: rootPath, depth: 0 }];
  let cursor = 0;

  while (
    cursor < queue.length &&
    budget.remaining > 0 &&
    budget.directories > 0 &&
    !isCancelled(config.token)
  ) {
    const current = queue[cursor];
    cursor += 1;
    if (current === undefined) {
      break;
    }

    budget.directories -= 1;
    let entries: readonly WorkspaceScanDirent[];
    try {
      entries = await config.fileSystem.readdir(current.path);
    } catch {
      continue;
    }

    for (const entry of [...entries].sort((left, right) => compareStrings(left.name, right.name))) {
      if (budget.remaining <= 0 || isCancelled(config.token)) {
        break;
      }
      if (!isSafeEntryName(entry.name)) {
        continue;
      }

      const path = join(current.path, entry.name);
      if (!isWithinRoot(rootPath, path)) {
        continue;
      }

      // Symlinks are never followed: a link inside a workspace could otherwise
      // escape the bounded root or duplicate an open document under a new URI.
      if (entry.isSymbolicLink()) {
        continue;
      }

      if (entry.isDirectory()) {
        if (
          entry.name.startsWith('.') ||
          IGNORED_DIRECTORIES.has(entry.name) ||
          current.depth >= config.maxDepth
        ) {
          continue;
        }
        queue.push({ path, depth: current.depth + 1 });
        continue;
      }

      if (entry.isFile() && entry.name.endsWith(FILE_EXTENSION)) {
        paths.push(path);
        budget.remaining -= 1;
      }
    }
  }

  return paths.sort(compareStrings);
}

/**
 * Discovers `.strudel` files beneath the supplied workspace folder URIs with
 * explicit file-count, file-size and depth limits. Hidden, generated and
 * symlinked directories are skipped, and unsafe entry names or paths that
 * escape the root are ignored. Errors for individual entries are ignored so
 * one inaccessible path cannot fail the whole symbol request. Results use
 * locale-independent ordering for deterministic symbol responses.
 */
export async function readWorkspaceFiles(
  rootUris: readonly string[],
  options: WorkspaceScanOptions = {},
): Promise<readonly WorkspaceFile[]> {
  const config = normalizeOptions(options);
  const budget = { remaining: config.maxFiles, directories: config.maxDirectories };
  const files: WorkspaceFile[] = [];
  const seenUris = new Set<string>();

  for (const rootUri of rootUris) {
    if (isCancelled(config.token)) {
      break;
    }

    let rootPath: string;
    let safeRootPath: string;
    try {
      rootPath = resolve(fileURLToPath(rootUri));
      safeRootPath =
        config.fileSystem.realpath === undefined
          ? rootPath
          : await config.fileSystem.realpath(rootPath);
    } catch {
      continue;
    }

    const paths = await collectPaths(rootPath, budget, config);
    for (const path of paths) {
      if (isCancelled(config.token)) {
        break;
      }

      const uri = pathToFileURL(path).href;
      if (seenUris.has(uri)) {
        continue;
      }
      seenUris.add(uri);

      let text: string;
      try {
        if (config.fileSystem.lstat === undefined) {
          const details = await config.fileSystem.stat(path);
          if (details.size > config.maxFileBytes) {
            continue;
          }
        } else {
          const details = await config.fileSystem.lstat(path);
          if (details.size > config.maxFileBytes || !details.isFile() || details.isSymbolicLink()) {
            continue;
          }
        }
        let canonicalPath: string | undefined;
        if (config.fileSystem.realpath !== undefined) {
          canonicalPath = await config.fileSystem.realpath(path);
          if (!isWithinRoot(safeRootPath, canonicalPath)) {
            continue;
          }
        }
        text =
          config.fileSystem.readFileNoFollow === undefined
            ? await config.fileSystem.readFile(path)
            : await config.fileSystem.readFileNoFollow(path);
        // Re-check the resolved parent after the read to narrow the TOCTOU
        // window where a directory is swapped for a symlink mid-scan.
        if (config.fileSystem.realpath !== undefined) {
          const afterPath = await config.fileSystem.realpath(path);
          if (!isWithinRoot(safeRootPath, afterPath) || afterPath !== canonicalPath) {
            continue;
          }
        }
      } catch {
        continue;
      }
      if (Buffer.byteLength(text, 'utf8') > config.maxFileBytes) {
        continue;
      }
      files.push({ uri, text });
    }
  }

  return files;
}
