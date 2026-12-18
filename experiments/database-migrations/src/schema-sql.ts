/** Writes the CREATE TABLE statements (SQLite / D1) for the target tables. */
import { insertOrder, type TargetColumn, type TargetTable } from "./legacy.ts";

export function literal(v: string | number): string {
  return typeof v === "number" ? String(v) : `'${v.replace(/'/g, "''")}'`;
}

function columnSql(t: TargetTable, c: TargetColumn): string {
  const parts = [c.name, c.type];
  const singlePk = t.primaryKey.length === 1 && t.primaryKey[0] === c.name;
  if (singlePk) {
    // IDs are permanent: AUTOINCREMENT means a deleted row's ID is never handed out again.
    parts.push(c.type === "INTEGER" ? "PRIMARY KEY AUTOINCREMENT" : "PRIMARY KEY NOT NULL");
  } else if (c.notNull) {
    parts.push("NOT NULL");
  }
  if (c.default !== undefined) parts.push(`DEFAULT ${literal(c.default)}`);
  if (c.nocase) parts.push("COLLATE NOCASE");
  if (c.convert === "bit") parts.push(`CHECK (${c.name} IN (0, 1))`);
  return parts.join(" ");
}

export function createTableSql(t: TargetTable): string {
  const lines = t.columns.map((c) => columnSql(t, c));
  if (t.primaryKey.length > 1) lines.push(`PRIMARY KEY (${t.primaryKey.join(", ")})`);
  for (const u of t.uniques) lines.push(`UNIQUE (${u.columns.join(", ")})`);
  for (const f of t.foreignKeys) {
    const action = f.onDelete && f.onDelete !== "RESTRICT" && f.onDelete !== "NO ACTION" ? ` ON DELETE ${f.onDelete}` : "";
    lines.push(`FOREIGN KEY (${f.columns.join(", ")}) REFERENCES ${f.refTable} (${f.refColumns.join(", ")})${action}`);
  }
  const indexes = t.indexes.map((k) => `CREATE INDEX ${k.name} ON ${t.name} (${k.columns.join(", ")});`);
  return [`CREATE TABLE ${t.name} (\n  ${lines.join(",\n  ")}\n);`, ...indexes].join("\n");
}

export const SCHEMA_HEADER = `
-- The legacy content tables, moved from the Jmix MySQL database (dump yuvegan-entities-with-cities-v1-6,
-- plus changelog 2026/01/13: vegan_end_year). Made by \`npm run schema\` (tools/make-schema.ts).
--
-- Same tables and columns as MySQL, names lowercased (typos such as sor_order and
-- store_muliti_url_and_short_name_id kept, so the Jmix mapping still lines up). Changes:
--   * Jmix's own tables (users, roles, screen settings, Liquibase) are not moved.
--   * countries, states and cities keep only the columns the site uses, plus translations
--     (Chinese "cn" and Spanish "es" names). Which rows are kept: rule PL-1 in src/places.ts.
--   * Types: INTEGER, TEXT, REAL. bit(1) is INTEGER 0 or 1. Times are UTC text: 2024-03-02T23:31:07Z.
--   * Unique text columns compare without letter case, as MySQL's utf8mb4_unicode_ci did.
--   * IDs use AUTOINCREMENT: a deleted row's ID is never reused.
`;

export function schemaSql(tables: TargetTable[], header: string): string {
  return `${header.trim()}\n\n${insertOrder(tables).map(createTableSql).join("\n\n")}\n`;
}
