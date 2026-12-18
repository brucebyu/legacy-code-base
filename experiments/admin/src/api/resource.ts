/**
 * One implementation for every resource: list (search, filters, sort, paging, computed columns),
 * get, create, update (with Jmix's optimistic lock on `version`), bulk update, remove (with Jmix's
 * delete rules). Every write adds a `changes` row in the same D1 batch, so either both happen or neither.
 *
 * SQL safety: table and column names only ever come from RESOURCES; values are always bound.
 */
import { slug } from "../shared/rules.ts";
import { idColumn, referencesTo, RESOURCES, resourceOf, titleOf } from "../shared/schema.ts";
import type { BatchResult, Db, Stmt } from "./db.ts";
import { ApiError } from "./errors.ts";
import { checkRow, checkWrite, type Values } from "./validate.ts";

export interface ListQuery {
  sort?: [string, string];
  range?: [number, number];
  filter?: Record<string, unknown>;
}

type Row = Record<string, unknown>;

const MAX_PAGE = 1000; // react-admin's Export asks for up to 1,000 rows
const MAX_BATCH = 500;

export function resource(db: Db, name: string, by: string, now: () => string) {
  const found = resourceOf(name);
  if (!found) throw new ApiError(404, `No such list: ${name}`);
  const r = found;
  const idCol = idColumn(r);
  const columns = Object.keys(r.fields);
  const has = (col: string) => col in r.fields;
  const whereEntries = Object.entries(r.where ?? {});

  /** Rows of a shared table that are this resource's (related_info_url by dtype). */
  const scope = () => ({ sql: whereEntries.map(([c]) => `t.${c} = ?`), values: whereEntries.map(([, v]) => v) });
  const andScope = () => scope().sql.map((x) => ` AND ${x}`).join("");

  function computedSql(key: string): string {
    const c = r.computed![key]!;
    const child = RESOURCES[c.child]!;
    const childScope = Object.entries(child.where ?? {}).map(([col, v]) => ` AND c.${col} = '${v.replace(/'/g, "''")}'`).join("");
    const [name, join] = c.show
      ? (() => {
          const target = RESOURCES[child.fields[c.show]!.ref!]!;
          return [`p.${target.title}`, ` JOIN ${target.table} p ON p.id = c.${c.show}`];
        })()
      : [`c.${child.title}`, ""];
    return `(SELECT group_concat(name, ', ') FROM (SELECT ${name} AS name FROM ${child.table} c${join} WHERE c.${c.target} = t.${idCol}${childScope} ORDER BY c.id)) AS ${key}`;
  }

  const selectList = [
    ...columns.map((c) => `t.${c}`),
    ...(idCol !== "id" ? [`t.${idCol} AS id`] : []),
    ...Object.keys(r.computed ?? {}).map(computedSql),
  ].join(", ");

  function where(filter: Record<string, unknown> = {}) {
    const s = scope();
    const parts = [...s.sql];
    const values: unknown[] = [...s.values];
    for (const [key, value] of Object.entries(filter)) {
      if (value === undefined || value === "" || value === null) continue;
      const vf = r.virtualFilters?.[key];
      const likeCol = key.endsWith("_like") ? key.slice(0, -5) : undefined;
      if (key === "q") {
        // No search columns: a search finds nothing, rather than an SQL error
        parts.push(r.search.length ? `(${r.search.map((c) => `t.${c} LIKE ?`).join(" OR ")})` : "0");
        values.push(...r.search.map(() => `%${String(value)}%`));
      } else if (key === "id") {
        const ids = (Array.isArray(value) ? value : [value]).map(toInt);
        parts.push(ids.length ? `t.${idCol} IN (${ids.map(() => "?").join(", ")})` : "0");
        values.push(...ids);
      } else if (vf) {
        parts.push(`t.${vf.column} IN (SELECT id FROM ${vf.table} WHERE ${vf.match} = ?)`);
        values.push(value);
      } else if (likeCol && has(likeCol) && r.fields[likeCol]!.kind === "text") {
        parts.push(`t.${likeCol} LIKE ?`);
        values.push(`%${String(value)}%`);
      } else if (has(key)) {
        const f = r.fields[key]!;
        const list = Array.isArray(value) ? value : [value];
        if (list.length === 0) continue;
        parts.push(`t.${key} IN (${list.map(() => "?").join(", ")})`);
        values.push(...list.map((v) => (f.kind === "bool" ? (v === true || v === 1 || v === "true" ? 1 : 0) : v)));
      } else {
        throw new ApiError(400, `Unknown filter: ${key}`);
      }
    }
    return { sql: parts.length ? ` WHERE ${parts.join(" AND ")}` : "", values };
  }

  function fromDb(row: Row): Row {
    const out: Row = { ...row, id: row.id ?? row[idCol] };
    for (const [col, f] of Object.entries(r.fields)) if (f.kind === "bool" && out[col] !== null && out[col] !== undefined) out[col] = out[col] === 1;
    return out;
  }

  async function list(query: ListQuery) {
    const [field, order] = query.sort ?? [idCol, "ASC"];
    const sortCol = field === "id" ? idCol : field;
    if (!has(sortCol) && sortCol !== idCol) throw new ApiError(400, `Can't sort by: ${field}`);
    const dir = String(order).toUpperCase() === "DESC" ? "DESC" : "ASC";
    const [start, end] = query.range ?? [0, 24];
    if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end < start) throw new ApiError(400, "Bad range");
    const limit = Math.min(end - start + 1, MAX_PAGE);
    const w = where(query.filter);
    const total = await db.prepare(`SELECT COUNT(*) AS n FROM ${r.table} t${w.sql}`).bind(...w.values).first<{ n: number }>();
    const { results } = await db
      .prepare(`SELECT ${selectList} FROM ${r.table} t${w.sql} ORDER BY t.${sortCol} ${dir}, t.${idCol} ASC LIMIT ? OFFSET ?`)
      .bind(...w.values, limit, start)
      .all<Row>();
    return { data: results.map(fromDb), total: total?.n ?? 0 };
  }

  async function raw(id: number): Promise<Row> {
    const row = await db.prepare(`SELECT ${selectList} FROM ${r.table} t WHERE t.${idCol} = ?${andScope()}`).bind(id, ...scope().values).first<Row>();
    if (!row) throw new ApiError(404, `${r.label}: record ${id} not found`);
    return row;
  }

  const get = async (id: number) => fromDb(await raw(id));

  function writableCheck() {
    if (r.write.length === 0) throw new ApiError(405, `${r.label} is read-only`);
  }

  const fieldError = (field: string, message: string) => new ApiError(400, "Please fix the marked fields", { [field]: message });

  /** Values the server works out: page names, codes copied from the linked state and country. */
  async function derive(values: Values, current: Row | undefined) {
    const s = r.slug;
    if (s && s.from in values && (current === undefined || values[s.from] !== current[s.from])) {
      values[s.to] = slug(String(values[s.from] ?? ""));
    }
    if (name !== "city" && name !== "state") return;
    const countryId = values.country_id ?? current?.country_id;
    if ("country_id" in values || current === undefined) {
      const c = await db.prepare("SELECT iso2 FROM countries WHERE id = ?").bind(countryId).first<{ iso2: string }>();
      if (!c) throw fieldError("country_id", "No such country");
      values.country_code = c.iso2;
    }
    if (name === "city" && ("state_id" in values || current === undefined)) {
      const st = await db.prepare("SELECT iso2, country_id FROM states WHERE id = ?").bind(values.state_id ?? current?.state_id).first<{ iso2: string; country_id: number }>();
      if (!st) throw fieldError("state_id", "No such province or state");
      if (st.country_id !== countryId) throw fieldError("state_id", "This province or state is in another country");
      values.state_code = st.iso2;
    }
  }

  /** ProductEdit: a product whose type's category has a group needs a group type. */
  async function serverChecks(row: Row): Promise<Record<string, string>> {
    if (name === "product" && row.belonged_product_type_id && !row.prod_cat_group_type_id) {
      const g = await db
        .prepare("SELECT c.prod_cat_group_name_id AS g FROM product_type pt JOIN product_category c ON c.id = pt.belonged_product_category WHERE pt.id = ?")
        .bind(row.belonged_product_type_id)
        .first<{ g: number | null }>();
      if (g?.g) return { prod_cat_group_type_id: "Required: this product type's category has group types" };
    }
    return {};
  }

  function fail(errors: Record<string, string>) {
    if (Object.keys(errors).length) throw new ApiError(400, "Please fix the marked fields", errors);
  }

  /** The change-log row. onlyIfChanged: written only if the statement before it changed a row. */
  const logStmt = (change: "added" | "edited" | "removed", id: number | "last", detail: unknown, at: string, onlyIfChanged = false) =>
    db
      .prepare(
        `INSERT INTO changes (table_name, item_id, change, detail, by_email, at) SELECT ?, ${id === "last" ? "last_insert_rowid()" : "?"}, ?, ?, ?, ?${onlyIfChanged ? " WHERE changes() = 1" : ""}`,
      )
      .bind(...[r.table, ...(id === "last" ? [] : [id]), change, JSON.stringify(detail), by, at]);

  async function run(stmts: Stmt[]): Promise<BatchResult[]> {
    try {
      return await db.batch(stmts);
    } catch (e) {
      const msg = String((e as Error)?.message ?? e);
      if (/UNIQUE/i.test(msg)) throw new ApiError(409, "Another record already has this value: names, page names and links must be unique");
      if (/FOREIGN KEY/i.test(msg)) throw new ApiError(409, "This change would leave a link pointing at nothing (a linked record is missing, or still in use)");
      if (/CHECK|NOT NULL/i.test(msg)) throw new ApiError(400, `The database refused the values: ${msg}`);
      throw e;
    }
  }

  async function create(body: unknown) {
    writableCheck();
    if (!r.canCreate) throw new ApiError(405, `Records can't be added to ${r.label}`);
    const { values, errors } = checkWrite(r, asObject(body), "create");
    fail(errors);
    await derive(values, undefined);
    fail({ ...checkRow(r, values, Object.keys(values)), ...(await serverChecks(values)) });
    const at = now();
    for (const [c, v] of whereEntries) values[c] = v;
    if (has("version")) values.version = 1;
    if (has("created_by")) Object.assign(values, { created_by: by, created_date: at });
    if (has("last_modified_by")) Object.assign(values, { last_modified_by: by, last_modified_date: at });
    const cols = Object.keys(values);
    const [inserted] = await run([
      db.prepare(`INSERT INTO ${r.table} (${cols.join(", ")}) VALUES (${cols.map(() => "?").join(", ")}) RETURNING ${idCol} AS id`).bind(...cols.map((c) => values[c])),
      logStmt("added", "last", values, at),
    ]);
    return get(Number((inserted!.results![0] as { id: number }).id));
  }

  /** body: { data: the changed fields, version?: the version the client last saw }. */
  async function update(id: number, body: unknown) {
    writableCheck();
    const { data, version } = asObject(body) as { data?: unknown; version?: unknown };
    const current = await raw(id);
    const { values, errors } = checkWrite(r, asObject(data), "update");
    fail(errors);
    await derive(values, current);
    const merged = { ...current, ...values };
    fail({ ...checkRow(r, merged, Object.keys(values)), ...(await serverChecks(merged)) });

    const detail = Object.fromEntries(Object.keys(values).filter((c) => values[c] !== current[c]).map((c) => [c, [current[c], values[c]]]));
    if (Object.keys(detail).length === 0) return get(id);
    const at = now();
    const set: Values = { ...values };
    if (has("last_modified_by")) Object.assign(set, { last_modified_by: by, last_modified_date: at });
    const lock = has("version") && version !== undefined && version !== null;
    const cols = Object.keys(set);
    const [updated] = await run([
      db
        .prepare(`UPDATE ${r.table} SET ${cols.map((c) => `${c} = ?`).join(", ")}${has("version") ? ", version = version + 1" : ""} WHERE ${idCol} = ?${lock ? " AND version = ?" : ""}`)
        .bind(...cols.map((c) => set[c]), id, ...(lock ? [toInt(version)] : [])),
      logStmt("edited", id, detail, at, true),
    ]);
    if (updated!.meta.changes === 0) {
      throw new ApiError(409, `Someone else changed this record since you opened it (last by ${String(current.last_modified_by ?? "someone")}). Reload to see their change, then edit again.`);
    }
    return get(id);
  }

  /** The bulk action: the same change to many rows, in one batch (all or nothing). */
  async function updateMany(body: unknown) {
    writableCheck();
    const { ids, data } = asObject(body) as { ids?: unknown; data?: unknown };
    const wanted = idList(ids);
    const { values, errors } = checkWrite(r, asObject(data), "update");
    fail(errors);
    if (Object.keys(values).length === 0) throw new ApiError(400, "Nothing to change");
    if (r.slug && r.slug.from in values) throw new ApiError(400, "Names can't be changed in bulk");
    await existing(wanted);
    const at = now();
    const set: Values = { ...values };
    if (has("last_modified_by")) Object.assign(set, { last_modified_by: by, last_modified_date: at });
    const cols = Object.keys(set);
    await run(
      wanted.flatMap((id) => [
        db.prepare(`UPDATE ${r.table} SET ${cols.map((c) => `${c} = ?`).join(", ")}${has("version") ? ", version = version + 1" : ""} WHERE ${idCol} = ?`).bind(...cols.map((c) => set[c]), id),
        logStmt("edited", id, Object.fromEntries(Object.entries(values).map(([k, v]) => [k, [null, v]])), at),
      ]),
    );
    return { data: wanted };
  }

  async function existing(ids: number[]) {
    const rows = await db
      .prepare(`SELECT t.${idCol} AS id FROM ${r.table} t WHERE t.${idCol} IN (${ids.map(() => "?").join(", ")})${andScope()}`)
      .bind(...ids, ...scope().values)
      .all<{ id: number }>();
    const missing = ids.filter((id) => !rows.results.some((f) => f.id === id));
    if (missing.length) throw new ApiError(404, `Not found: ${missing.join(", ")}`);
  }

  /** What still points at a record and would stop its removal (Jmix's delete rules aside). */
  async function blockers(id: number): Promise<string[]> {
    const handled = new Set([...(r.onDelete?.cascade ?? []), ...(r.onDelete?.unlink ?? [])].map(([t, c]) => `${t}.${c}`));
    const out: string[] = [];
    for (const ref of referencesTo(name)) {
      if (handled.has(`${ref.table}.${ref.column}`)) continue;
      const n = await db.prepare(`SELECT COUNT(*) AS n FROM ${ref.table} WHERE ${ref.column} = ?`).bind(id).first<{ n: number }>();
      if (n && n.n > 0) out.push(`${n.n} in ${RESOURCES[ref.resource]!.label} (${RESOURCES[ref.resource]!.fields[ref.column]!.label})`);
    }
    return out;
  }

  async function removeStmts(id: number, at: string): Promise<Stmt[]> {
    const row = await raw(id);
    const blocked = await blockers(id);
    if (blocked.length) throw new ApiError(409, `"${titleOf(r, row)}" is still used by ${blocked.join(", ")}. Change or remove those first.`);
    return [
      ...(r.onDelete?.cascade ?? []).map(([t, c]) => db.prepare(`DELETE FROM ${t} WHERE ${c} = ?`).bind(id)),
      ...(r.onDelete?.unlink ?? []).map(([t, c]) => db.prepare(`UPDATE ${t} SET ${c} = NULL WHERE ${c} = ?`).bind(id)),
      db.prepare(`DELETE FROM ${r.table} WHERE ${idCol} = ?`).bind(id),
      logStmt("removed", id, Object.fromEntries(columns.map((c) => [c, row[c]])), at, true),
    ];
  }

  function removableCheck() {
    writableCheck();
    if (!r.canDelete) throw new ApiError(405, `Records can't be removed from ${r.label}`);
  }

  async function remove(id: number) {
    removableCheck();
    const before = await get(id);
    await run(await removeStmts(id, now()));
    return before;
  }

  async function removeMany(ids: unknown) {
    removableCheck();
    const wanted = idList(ids);
    const at = now();
    const stmts: Stmt[] = [];
    for (const id of wanted) stmts.push(...(await removeStmts(id, at)));
    await run(stmts);
    return { data: wanted };
  }

  return { list, get, create, update, updateMany, remove, removeMany };
}

function asObject(v: unknown): Record<string, unknown> {
  if (typeof v !== "object" || v === null || Array.isArray(v)) throw new ApiError(400, "Expected a JSON object");
  return v as Record<string, unknown>;
}

function toInt(v: unknown): number {
  const n = Number(v);
  if (!Number.isInteger(n)) throw new ApiError(400, `Not an ID: ${String(v)}`);
  return n;
}

function idList(ids: unknown): number[] {
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > MAX_BATCH) throw new ApiError(400, `ids: 1 to ${MAX_BATCH} IDs`);
  return [...new Set(ids.map(toInt))];
}
