/**
 * How the legacy MySQL tables become SQLite / D1 tables. The content tables keep every column and
 * the same names (lowercased), so code written against the Jmix schema still lines up.
 * What changes: Jmix's own tables are dropped, the place tables are trimmed, types become SQLite's.
 */
import type { DumpColumn, DumpTable } from "./mysql-dump.ts";

export type SqlType = "INTEGER" | "TEXT" | "REAL";

/** How a value is carried over from the dump. */
export type Convert =
  | "copy"
  | "bit" //          bit(1): 0 or 1
  | "datetime" //     'YYYY-MM-DD HH:MM:SS' (UTC) -> 'YYYY-MM-DDTHH:MM:SSZ'
  | "translations" // keep the Chinese and Spanish names only
  | "emoji" //        rebuilt from the emojiU code points
  | "none"; //        a new column: starts empty

export interface TargetColumn {
  name: string;
  type: SqlType;
  notNull: boolean;
  default?: string | number;
  /** Compare without letter case, as MySQL's utf8mb4_unicode_ci did (used for unique columns). */
  nocase: boolean;
  /** The dump column the value comes from. */
  source?: string;
  convert: Convert;
}

export interface TargetKey {
  name: string;
  columns: string[];
}

export interface TargetForeignKey {
  columns: string[];
  refTable: string;
  refColumns: string[];
  onDelete?: string;
}

export interface TargetTable {
  name: string;
  source: string;
  columns: TargetColumn[];
  primaryKey: string[];
  uniques: TargetKey[];
  indexes: TargetKey[];
  foreignKeys: TargetForeignKey[];
}

/** Jmix's own tables (sign-in, roles, screen settings, Liquibase history). Users move to the users database. */
export const DROPPED_TABLES = new Set([
  "DATABASECHANGELOG", "DATABASECHANGELOGLOCK", "SEC_RESOURCE_POLICY", "SEC_RESOURCE_ROLE", "SEC_ROLE_ASSIGNMENT",
  "SEC_ROW_LEVEL_POLICY", "SEC_ROW_LEVEL_ROLE", "SEC_USER_SUBSTITUTION", "SYS_SEQUENCE", "UI_FILTER_CONFIGURATION",
  "UI_SETTING", "UI_TABLE_PRESENTATION", "USER_", "persistent_logins",
]);

/** The place tables keep only these columns (in this order). `translations` holds names in other languages. */
export const PLACE_COLUMNS: Record<string, string[]> = {
  countries: ["id", "name", "iso2", "iso3", "phonecode", "region", "subregion", "emoji", "translations", "SORT_ORDER"],
  states: ["id", "name", "country_id", "country_code", "iso2", "type", "translations", "SORT_ORDER"],
  cities: ["id", "name", "state_id", "state_code", "country_id", "country_code", "latitude", "longitude", "translations", "SORT_ORDER"],
};

/** Columns that newer Liquibase changesets added after the dump was taken. */
export const ADDED_COLUMNS: Record<string, { name: string; type: string; default: string }[]> = {
  // changelog/2026/01/13-204428: the year a business stopped being vegan
  COMPANY: [{ name: "VEGAN_END_YEAR", type: "varchar(4)", default: "" }],
  STORE: [{ name: "VEGAN_END_YEAR", type: "varchar(4)", default: "" }],
};

export function sqlType(mysqlType: string): SqlType {
  if (/^(tinyint|smallint|mediumint|int|bigint|bit)\b/.test(mysqlType)) return "INTEGER";
  if (/^(decimal|float|double)\b/.test(mysqlType)) return "REAL";
  return "TEXT";
}

function convertFor(table: string, column: string, mysqlType: string): Convert {
  if (table === "countries" && column === "translations") return "translations";
  if (table === "countries" && column === "emoji") return "emoji";
  if (mysqlType.startsWith("bit")) return "bit";
  if (mysqlType === "datetime" || mysqlType === "timestamp") return "datetime";
  return "copy";
}

function defaultFor(type: SqlType, raw: string | null | undefined): string | number | undefined {
  if (raw === undefined || raw === null) return undefined;
  if (type === "TEXT") return raw;
  const bit = /^b'([01])'$/.exec(raw);
  if (bit) return Number(bit[1]);
  const n = Number(raw);
  if (Number.isFinite(n)) return n;
  throw new Error(`Unexpected DEFAULT ${raw} for a ${type} column`);
}

export const tableName = (source: string) => source.toLowerCase();
const columnName = (source: string) => source.toLowerCase();

/** The SQLite tables for the tables of a dump. */
export function targetTables(dump: Map<string, DumpTable>): TargetTable[] {
  const out: TargetTable[] = [];
  for (const t of dump.values()) {
    if (DROPPED_TABLES.has(t.name)) continue;
    const name = tableName(t.name);
    const keep = PLACE_COLUMNS[t.name];
    const uniqueCols = new Set(t.uniques.flatMap((u) => u.columns));

    // A column that isn't in the dump (a place table's new translations, a newer changeset's column) is "added".
    // Only translations may be new in a place table: any other missing column means the dump changed.
    const placeColumn = (c: string): DumpColumn & { added?: true } => {
      const found = t.columns.find((d) => d.name === c);
      if (found) return found;
      if (c === "translations") return { name: c, type: "text", notNull: false, autoIncrement: false, added: true };
      throw new Error(`${t.name}: the dump has no ${c} column (PLACE_COLUMNS expects it)`);
    };
    const sources: (DumpColumn & { added?: true })[] = keep
      ? keep.map(placeColumn)
      : [...t.columns, ...(ADDED_COLUMNS[t.name] ?? []).map((a) => ({ ...a, notNull: false, autoIncrement: false, added: true as const }))];

    const columns: TargetColumn[] = sources.map((c) => {
      const type = sqlType(c.type);
      const added = c.added === true;
      return {
        name: columnName(c.name),
        type,
        notNull: c.notNull,
        default: defaultFor(type, c.default),
        nocase: type === "TEXT" && uniqueCols.has(c.name),
        source: added ? undefined : c.name,
        convert: added ? "none" : convertFor(t.name, c.name, c.type),
      };
    });
    const kept = new Set(sources.map((c) => c.name));

    const pk = t.primaryKey.map(columnName);
    const sameAs = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
    const uniques = t.uniques.map((u) => ({ name: u.name.toLowerCase(), columns: u.columns.map(columnName) }));
    const indexes = t.indexes
      .filter((k) => k.columns.every((c) => kept.has(c)))
      .map((k) => ({ name: `${name}__${k.name.toLowerCase()}`, columns: k.columns.map(columnName) }))
      // a unique key or the primary key already gives SQLite an index on the same columns
      .filter((k) => !sameAs(k.columns, pk) && !uniques.some((u) => sameAs(u.columns, k.columns)));
    const foreignKeys = t.foreignKeys
      .filter((f) => !DROPPED_TABLES.has(f.refTable) && f.columns.every((c) => kept.has(c)))
      .map((f) => ({
        columns: f.columns.map(columnName),
        refTable: tableName(f.refTable),
        refColumns: f.refColumns.map(columnName),
        onDelete: f.onDelete,
      }));

    out.push({ name, source: t.name, columns, primaryKey: pk, uniques, indexes, foreignKeys });
  }
  return out;
}

/** Tables in an order where every table comes after the tables it points at (self-references aside). */
export function insertOrder(tables: TargetTable[]): TargetTable[] {
  const byName = new Map(tables.map((t) => [t.name, t]));
  const done = new Set<string>();
  const out: TargetTable[] = [];
  const visit = (t: TargetTable, path: string[]) => {
    if (done.has(t.name)) return;
    if (path.includes(t.name)) throw new Error(`Foreign keys go round in a circle: ${[...path, t.name].join(" -> ")}`);
    for (const f of t.foreignKeys) {
      const parent = byName.get(f.refTable);
      if (parent && parent !== t) visit(parent, [...path, t.name]);
    }
    done.add(t.name);
    out.push(t);
  };
  for (const t of tables) visit(t, []);
  return out;
}
