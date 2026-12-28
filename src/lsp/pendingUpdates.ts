import type { CancellationToken } from 'vscode-languageserver/node';

/** Upper bound on tracked document URIs with in-flight update notifications. */
export const MAX_PENDING_DOCUMENT_UPDATES = 256;

export interface PendingUpdatesOptions {
  readonly maxPending?: number;
  readonly onError?: (message: string) => void;
}

/**
 * Tracks scheduled document analysis tasks and their latest versions with a
 * global URI quota so a client emitting unbounded `didChange` notifications for
 * distinct URIs cannot grow server memory without bound.
 */
export class PendingDocumentUpdates {
  private readonly tasks = new Map<string, Promise<void>>();
  private readonly latestVersions = new Map<string, number>();
  private readonly maxPending: number;
  private readonly onError: (message: string) => void;

  constructor(options: PendingUpdatesOptions = {}) {
    const maxPending = options.maxPending ?? MAX_PENDING_DOCUMENT_UPDATES;
    if (!Number.isInteger(maxPending) || maxPending < 1) {
      throw new RangeError('maxPending must be a positive integer');
    }
    this.maxPending = maxPending;
    this.onError = options.onError ?? (() => undefined);
  }

  get size(): number {
    return this.tasks.size;
  }

  versionOf(uri: string): number | undefined {
    return this.latestVersions.get(uri);
  }

  all(): readonly Promise<void>[] {
    return [...this.tasks.values()];
  }

  schedule(uri: string, version: number, update: () => void): void {
    const latestVersion = this.latestVersions.get(uri);
    if (latestVersion !== undefined && version <= latestVersion) {
      return;
    }
    while (this.latestVersions.size >= this.maxPending && !this.latestVersions.has(uri)) {
      const oldest = this.latestVersions.keys().next().value;
      if (oldest === undefined) {
        break;
      }
      this.cancel(oldest);
    }
    this.latestVersions.delete(uri);
    this.latestVersions.set(uri, version);
    const task = new Promise<void>((resolveTask) => {
      setImmediate(() => {
        try {
          if (this.latestVersions.get(uri) !== version) {
            return;
          }
          update();
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          this.onError(`Strudel document analysis failed: ${message}`);
        } finally {
          resolveTask();
        }
      });
    });

    this.tasks.delete(uri);
    this.tasks.set(uri, task);
    void task.then(() => {
      if (this.tasks.get(uri) === task) {
        this.tasks.delete(uri);
      }
    });
  }

  async awaitAnalysis(uri: string): Promise<void> {
    const task = this.tasks.get(uri);
    if (task !== undefined) {
      await task;
    }
  }

  async awaitStable(uri: string, token: CancellationToken): Promise<void> {
    while (!token.isCancellationRequested) {
      const task = this.tasks.get(uri);
      if (task === undefined) {
        return;
      }
      await task;
    }
  }

  cancel(uri: string): void {
    this.latestVersions.delete(uri);
    this.tasks.delete(uri);
  }
}
