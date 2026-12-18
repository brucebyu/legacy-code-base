/**
 * The part of Cloudflare D1 the API uses. Real D1 fits it as is (wrangler dev, prod); the local
 * SQLite database and the tests use the adapter in sqlite-db.ts.
 */
export interface Stmt {
  bind(...values: unknown[]): Stmt;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}

/** One statement's outcome in a batch: rows (for RETURNING) and how many rows it changed. */
export interface BatchResult {
  results?: unknown[];
  meta: { changes: number };
}

export interface Db {
  prepare(sql: string): Stmt;
  /** Runs all statements in one transaction, in order: all succeed or none do. */
  batch(statements: Stmt[]): Promise<BatchResult[]>;
}
