/**
 * One implementation for every table in TABLES: list (with search, filters, sort, paging),
 * get, update and batch update. Every write adds `changes` rows in the same D1 batch.
 * Column names only ever come from the table list; values are always bound, never pasted into SQL.
 */
import type { Db, Stmt } from "./db.ts";
import type { TableDef } from "./tables.ts";

export class ApiError extends Error {
  constructor(public status: number, message: string, public details?: unknown) {
    super(message);
  }
}

export interface ListQuery {
  sort?: [string, string];
  range?: [number, number];
  filter?: Record<string, unknown>;
}

type Row = Record<string, unknown>;

const MAX_PAGE = 1000; // react-admin's Export asks for up to 1,000 rows
const MAX_BATCH = 500;

export function resource(db: Db, def: TableDef, by: string, now: () => string) {
  const cols = Object.keys(def.columns);
  const idCol = def.id;

  function where(filter: Record<string, unknown> = {}) {
    const parts: string[] = [];
    const values: unknown[] = [];
    for (const [key, value] of Object.entries(filter)) {
      if (value === undefined || value === "") continue;
      if (key === "q") {
        parts.push(`(${def.search.map((c) => `${c} LIKE ?`).join(" OR ")})`);
        values.push(...def.search.map(() => `%${String(value)}%`));
      } else if (key === "id") {
        const ids = (Array.isArray(value) ? value : [value]).map(toInt);
        if (ids.length === 0) parts.push("0");
        else {
          parts.push(`${idCol} IN (${ids.map(() => "?").join(", ")})`);
          values.push(...ids);
        }
      } else if (def.links?.[key]) {
        const l = def.links[key]!;
        parts.push(`${idCol} IN (SELECT ${l.self} FROM ${l.join} WHERE ${l.other} = ?)`);
        values.push(toInt(value));
      } else if (key in def.columns) {
        parts.push(`${key} = ?`);
        values.push(toDb(def.columns[key]!, value));
      } else {
        throw new ApiError(400, `Unknown filter: ${key}`);
      }
    }
    return { sql: parts.length ? ` WHERE ${parts.join(" AND ")}` : "", values };
  }

  async function withLinks(rows: Row[]): Promise<Row[]> {
    const out = rows.map((r) => fromDb(def, r));
    for (const [field, l] of Object.entries(def.links ?? {})) {
      for (const r of out) r[field] = [];
      if (out.length === 0) continue;
      const ids = out.map((r) => r.id as number);
      const { results } = await db
        .prepare(`SELECT ${l.self} AS self, ${l.other} AS other FROM ${l.join} WHERE ${l.self} IN (${ids.map(() => "?").join(", ")}) ORDER BY sort`)
        .bind(...ids)
        .all<{ self: number; other: number }>();
      const byId = new Map(out.map((r) => [r.id as number, r]));
      for (const { self, other } of results) (byId.get(self)![field] as number[]).push(other);
    }
    return out;
  }

  async function list(query: ListQuery) {
    const [field, order] = query.sort ?? [idCol, "ASC"];
    const sortCol = field === "id" ? idCol : field;
    if (!(sortCol in def.columns)) throw new ApiError(400, `Can't sort by: ${field}`);
    const dir = order.toUpperCase() === "DESC" ? "DESC" : "ASC";
    const [start, end] = query.range ?? [0, 24];
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start) throw new ApiError(400, "Bad range");
    const limit = Math.min(end - start + 1, MAX_PAGE);

    const w = where(query.filter);
    const total = await db.prepare(`SELECT COUNT(*) AS n FROM ${def.table}${w.sql}`).bind(...w.values).first<{ n: number }>();
    const { results } = await db
      .prepare(`SELECT ${cols.join(", ")} FROM ${def.table}${w.sql} ORDER BY ${sortCol} ${dir}, ${idCol} ASC LIMIT ? OFFSET ?`)
      .bind(...w.values, limit, start)
      .all();
    return { data: await withLinks(results), total: total?.n ?? 0 };
  }

  async function get(id: number) {
    const row = await db.prepare(`SELECT ${cols.join(", ")} FROM ${def.table} WHERE ${idCol} = ?`).bind(id).first();
    if (!row) throw new ApiError(404, `${def.table} ${id} not found`);
    return (await withLinks([row]))[0]!;
  }

  /** Validate a write. Fields the client may not write (id, updated_at …) are ignored. */
  function validate(body: unknown): Row {
    if (!def.schema) throw new ApiError(405, `${def.table} is read-only`);
    if (typeof body !== "object" || body === null) throw new ApiError(400, "Expected a JSON object");
    const shape = def.schema.shape;
    const picked = Object.fromEntries(Object.entries(body).filter(([k]) => k in shape));
    const result = def.schema.partial().safeParse(picked);
    if (!result.success) {
      throw new ApiError(400, "Invalid data", result.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })));
    }
    return result.data as Row;
  }

  function writes(id: number, data: Row, at: string): Stmt[] {
    const stmts: Stmt[] = [];
    const set = Object.entries(data).filter(([k]) => k in def.columns);
    if (def.touched) set.push([def.touched, at]);
    if (set.length) {
      stmts.push(
        db.prepare(`UPDATE ${def.table} SET ${set.map(([k]) => `${k} = ?`).join(", ")} WHERE ${idCol} = ?`)
          .bind(...set.map(([k, v]) => toDb(def.columns[k]!, v)), id),
      );
    }
    for (const [field, l] of Object.entries(def.links ?? {})) {
      const linked = data[field] as number[] | undefined;
      if (!linked) continue;
      stmts.push(db.prepare(`DELETE FROM ${l.join} WHERE ${l.self} = ?`).bind(id));
      [...new Set(linked)].forEach((other, sort) => {
        stmts.push(db.prepare(`INSERT INTO ${l.join} (${l.self}, ${l.other}, sort) VALUES (?, ?, ?)`).bind(id, other, sort));
      });
    }
    stmts.push(
      db.prepare("INSERT INTO changes (table_name, item_id, change, by_email, at) VALUES (?, ?, 'edited', ?, ?)")
        .bind(def.table, id, by, at),
    );
    return stmts;
  }

  async function run(stmts: Stmt[]) {
    try {
      await db.batch(stmts);
    } catch (e) {
      const msg = String((e as Error)?.message ?? e);
      if (/FOREIGN KEY/i.test(msg)) throw new ApiError(400, "A linked record doesn't exist");
      if (/UNIQUE/i.test(msg)) throw new ApiError(409, "That value is already used by another record");
      throw e;
    }
  }

  async function update(id: number, body: unknown) {
    const data = validate(body);
    await get(id); // 404 if missing
    await run(writes(id, data, now()));
    return get(id);
  }

  /** The bulk action: the same change to many rows, in one batch (all or nothing). */
  async function updateMany(body: unknown) {
    const { ids, data } = (body ?? {}) as { ids?: unknown; data?: unknown };
    if (!Array.isArray(ids) || ids.length === 0 || ids.length > MAX_BATCH) throw new ApiError(400, `ids: 1 to ${MAX_BATCH} IDs`);
    const wanted = [...new Set(ids.map(toInt))];
    const values = validate(data);
    if (Object.keys(values).length === 0) throw new ApiError(400, "Nothing to change");
    const found = await db
      .prepare(`SELECT ${idCol} AS id FROM ${def.table} WHERE ${idCol} IN (${wanted.map(() => "?").join(", ")})`)
      .bind(...wanted)
      .all<{ id: number }>();
    const missing = wanted.filter((id) => !found.results.some((r) => r.id === id));
    if (missing.length) throw new ApiError(404, `Not found: ${missing.join(", ")}`);
    const at = now();
    await run(wanted.flatMap((id) => writes(id, values, at)));
    return { data: wanted };
  }

  return { list, get, update, updateMany };
}

function toInt(v: unknown): number {
  const n = Number(v);
  if (!Number.isInteger(n)) throw new ApiError(400, `Not an ID: ${String(v)}`);
  return n;
}

function toDb(type: string, v: unknown) {
  if (type === "bool") return v === true || v === 1 || v === "true" ? 1 : 0;
  if (type === "int") return toInt(v);
  return v;
}

function fromDb(def: TableDef, row: Row): Row {
  const out: Row = { id: row[def.id] };
  for (const [k, type] of Object.entries(def.columns)) {
    if (k === def.id && k !== "id") continue;
    out[k] = type === "bool" ? row[k] === 1 : row[k];
  }
  return out;
}
