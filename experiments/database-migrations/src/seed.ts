/**
 * Turns the dump's rows into rows for the target tables (conversions, place trimming), and writes
 * them as INSERT statements that run on SQLite and on D1.
 */
import { insertOrder, type TargetTable } from "./legacy.ts";
import type { DumpTable, DumpValue } from "./mysql-dump.ts";
import { emojiFromCodePoints, keepTranslations, placesToKeep, type KeptPlaces } from "./places.ts";

export type Row = Record<string, string | number | null>;

/** D1 refuses SQL statements over 100 KB; stay well under it. */
export const MAX_STATEMENT_BYTES = 90_000;

const PLACE_TABLES = { countries: "countries", states: "states", cities: "cities" } as const;

/** 'YYYY-MM-DD HH:MM:SS' as MySQL wrote it (UTC) -> 'YYYY-MM-DDTHH:MM:SSZ'. MySQL's zero date becomes null. */
export function isoUtc(v: DumpValue): string | null {
  if (v === null) return null;
  const s = String(v);
  if (s.startsWith("0000-00-00")) return null;
  const m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}:\d{2}(?:\.\d+)?)$/.exec(s);
  if (!m) throw new Error(`Not a MySQL datetime: ${s}`);
  return `${m[1]}T${m[2]}Z`;
}

/** The place IDs that the other tables point at, found through their foreign keys. */
export function placeUse(dump: Map<string, DumpTable>, targets: TargetTable[]) {
  const used = { countries: new Set<number>(), states: new Set<number>(), cities: new Set<number>() };
  for (const t of targets) {
    if (t.name in PLACE_TABLES) continue;
    const source = dump.get(t.source)!;
    for (const f of t.foreignKeys) {
      if (!(f.refTable in PLACE_TABLES) || f.columns.length !== 1) continue;
      const col = t.columns.find((c) => c.name === f.columns[0])!;
      const k = source.columns.findIndex((c) => c.name === col.source);
      for (const r of source.rows) if (r[k] !== null) used[f.refTable as keyof typeof used].add(Number(r[k]));
    }
  }
  return used;
}

function sourceRows(dump: Map<string, DumpTable>, name: string) {
  const t = dump.get(name);
  if (!t) throw new Error(`The dump has no ${name} table`);
  return t.rows.map((r) => Object.fromEntries(t.columns.map((c, k) => [c.name, r[k] ?? null])) as Record<string, DumpValue>);
}

export function keptPlaces(dump: Map<string, DumpTable>, targets: TargetTable[]): KeptPlaces {
  const num = (rows: Record<string, DumpValue>[]) => rows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Number(v)])));
  return placesToKeep(
    {
      countries: num(sourceRows(dump, "countries")) as { id: number }[],
      states: num(sourceRows(dump, "states")) as { id: number; country_id: number }[],
      cities: num(sourceRows(dump, "cities")) as { id: number; state_id: number; country_id: number; SORT_ORDER: number }[],
    },
    placeUse(dump, targets),
  );
}

/** Every target table's rows, converted. */
export function convertRows(dump: Map<string, DumpTable>, targets: TargetTable[]): Map<string, Row[]> {
  const kept = keptPlaces(dump, targets);
  const out = new Map<string, Row[]>();
  for (const t of targets) {
    let rows = sourceRows(dump, t.source);
    if (t.name in PLACE_TABLES) {
      const keep = kept[t.name as keyof KeptPlaces];
      rows = rows.filter((r) => keep.has(Number(r.id)));
    }
    out.set(
      t.name,
      rows.map((r) => {
        const row: Row = {};
        for (const c of t.columns) {
          const v = c.source === undefined ? null : (r[c.source] ?? null);
          row[c.name] =
            c.convert === "bit" ? (v === null ? null : Number(v) ? 1 : 0)
            : c.convert === "datetime" ? isoUtc(v)
            : c.convert === "translations" ? keepTranslations(v === null ? null : String(v))
            : c.convert === "emoji" ? emojiFromCodePoints(r.emojiU === null || r.emojiU === undefined ? null : String(r.emojiU))
            : c.convert === "none" ? (c.default ?? null)
            : v;
        }
        return row;
      }),
    );
  }
  return out;
}

export function sqlValue(v: string | number | null): string {
  if (v === null) return "NULL";
  if (typeof v === "number") {
    if (!Number.isFinite(v)) throw new Error(`Not a finite number: ${v}`);
    return String(v);
  }
  if (v.includes("\0")) throw new Error(`A text value holds a NUL character: ${JSON.stringify(v.slice(0, 60))}`);
  return `'${v.replace(/'/g, "''")}'`;
}

/** INSERT statements for one table, several rows each, every statement under maxBytes. */
export function insertStatements(t: TargetTable, rows: Row[], maxBytes = MAX_STATEMENT_BYTES): string[] {
  const head = `INSERT INTO ${t.name} (${t.columns.map((c) => c.name).join(", ")}) VALUES\n`;
  const out: string[] = [];
  let tuples: string[] = [];
  let size = head.length;
  for (const r of rows) {
    const tuple = `(${t.columns.map((c) => sqlValue(r[c.name] ?? null)).join(", ")})`;
    const bytes = Buffer.byteLength(tuple) + 2;
    if (head.length + bytes + 1 > maxBytes) throw new Error(`${t.name}: one row alone is over ${maxBytes} bytes`);
    if (tuples.length && size + bytes + 1 > maxBytes) {
      out.push(`${head}${tuples.join(",\n")};`);
      tuples = [];
      size = head.length;
    }
    tuples.push(tuple);
    size += bytes;
  }
  if (tuples.length) out.push(`${head}${tuples.join(",\n")};`);
  return out;
}

/**
 * The whole seed: tables in foreign-key order (parents first). A few rows point at rows of their own
 * table (a company bought by another company), so foreign keys are checked at the end of the import.
 */
export function seedSql(targets: TargetTable[], rows: Map<string, Row[]>): string {
  const parts = ["-- Legacy content data, made by `npm run migrate`. Do not edit: rebuild it.", "PRAGMA defer_foreign_keys = on;"];
  for (const t of insertOrder(targets)) parts.push(...insertStatements(t, rows.get(t.name) ?? []));
  return parts.join("\n\n") + "\n";
}
