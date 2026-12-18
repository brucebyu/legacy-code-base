/**
 * The part of Cloudflare D1 the API uses. Real D1 fits it as is (wrangler dev, prod);
 * the tests use an adapter over Node's built-in SQLite (src/test/sqlite-d1.ts).
 */
export interface Stmt {
  bind(...values: unknown[]): Stmt;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<unknown>;
}

export interface Db {
  prepare(sql: string): Stmt;
  /** Runs all statements in one transaction: all succeed or none do. */
  batch(statements: Stmt[]): Promise<unknown[]>;
}
