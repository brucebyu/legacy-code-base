/** Questions about the resources that the API and the screens both ask. */
import { RESOURCES } from "./resources.ts";
import type { Field, Resource, Role } from "./types.ts";

export { ENUMS, MENU, RESOURCES } from "./resources.ts";
export type * from "./types.ts";

export function resourceOf(name: string): Resource | undefined {
  return Object.hasOwn(RESOURCES, name) ? RESOURCES[name] : undefined;
}

export const idColumn = (r: Resource) => r.idColumn ?? "id";

export const canRead = (r: Resource, role: Role) => r.read.includes(role);
export const canWrite = (r: Resource, role: Role) => r.write.includes(role);

/** Whether a client may write this field: when adding a record (create) or changing one (update). */
export function writable(f: Field, mode: "create" | "update"): boolean {
  if (f.readOnly) return false;
  return mode === "create" || !f.createOnly;
}

/** Fields of other resources that point at this resource's table: what stops or follows a removal. */
export function referencesTo(name: string): { resource: string; table: string; column: string }[] {
  const table = RESOURCES[name]!.table;
  const seen = new Set<string>();
  const out: { resource: string; table: string; column: string }[] = [];
  for (const [rname, r] of Object.entries(RESOURCES)) {
    for (const [col, f] of Object.entries(r.fields)) {
      if (f.kind !== "ref" || !f.ref || RESOURCES[f.ref]?.table !== table) continue;
      const key = `${r.table}.${col}`;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ resource: rname, table: r.table, column: col });
    }
  }
  return out;
}

/** A record's name for lists and titles. */
export function titleOf(r: Resource, row: Record<string, unknown>): string {
  const v = row[r.title];
  return v === null || v === undefined || v === "" ? `#${String(row.id ?? "")}` : String(v);
}
