/**
 * Checks what a client sends against the resource's fields: types, required fields, lengths, formats,
 * enum values. Pure: returns the cleaned values and field -> message problems.
 */
import { ENUMS, writable, type Field, type Resource } from "../shared/schema.ts";
import { formatProblem, yearOrderProblems } from "../shared/rules.ts";

export type Values = Record<string, string | number | null>;

export interface Checked {
  values: Values;
  errors: Record<string, string>;
}

function clean(f: Field, v: unknown): { value?: string | number | null; error?: string } {
  if (v === null || v === undefined || (v === "" && f.kind !== "text")) {
    return f.required ? { error: "Required" } : { value: f.kind === "bool" ? 0 : null };
  }
  switch (f.kind) {
    case "text": {
      if (typeof v !== "string") return { error: "Expected text" };
      const s = v.trim();
      if (f.required && s === "") return { error: "Required" };
      if (f.max !== undefined && s.length > f.max) return { error: `At most ${f.max} characters (now ${s.length})` };
      const problem = f.format ? formatProblem(f.format, s) : null;
      return problem ? { error: problem } : { value: s };
    }
    case "int":
    case "ref": {
      const n = typeof v === "string" && /^-?\d+$/.test(v.trim()) ? Number(v) : v;
      if (typeof n !== "number" || !Number.isInteger(n)) return { error: "Expected a whole number" };
      if (f.kind === "ref" && n < 1) return { error: "Pick a record" };
      return { value: n };
    }
    case "real": {
      const n = typeof v === "string" ? Number(v) : v;
      return typeof n === "number" && Number.isFinite(n) ? { value: n } : { error: "Expected a number" };
    }
    case "bool":
      if (v === true || v === 1 || v === "true") return { value: 1 };
      if (v === false || v === 0 || v === "false") return { value: 0 };
      return { error: "Expected yes or no" };
    case "enum": {
      const n = Number(v);
      return ENUMS[f.enum!]?.some((e) => e.id === n) ? { value: n } : { error: "Not one of the choices" };
    }
    case "date":
      return typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? { value: v.slice(0, 10) } : { error: "Expected a date" };
    case "datetime":
      return typeof v === "string" ? { value: v } : { error: "Expected a date and time" };
  }
}

/**
 * Create: every writable field is checked, missing ones take their defaults (or empty).
 * Update: only the fields sent are checked. Fields a client may not write are ignored.
 */
export function checkWrite(r: Resource, body: Record<string, unknown>, mode: "create" | "update"): Checked {
  const values: Values = {};
  const errors: Record<string, string> = {};
  for (const [col, f] of Object.entries(r.fields)) {
    if (!writable(f, mode)) continue;
    let v = body[col];
    if (!(col in body)) {
      if (mode === "update") continue;
      v = r.defaults?.[col];
    }
    const c = clean(f, v);
    if (c.error) errors[col] = c.error;
    else values[col] = c.value!;
  }
  return { values, errors };
}

/** Cross-field checks, on the record as it will be (current row merged with the new values). */
export function checkRow(r: Resource, row: Record<string, unknown>, changed: string[]): Record<string, string> {
  let errors: Record<string, string> = {};
  if (r.checks?.includes("yearOrder")) {
    const involved = ["start_date", "vegan_year", "vegan_end_year", "closed_year"];
    if (changed.some((c) => involved.includes(c))) errors = { ...errors, ...yearOrderProblems(row) };
  }
  return errors;
}
