/** How values read on screen. Pure. */
import { ENUMS } from "./resources.ts";
import type { Field } from "./types.ts";

/** Times are stored in UTC and shown in BC local time (America/Vancouver), as 2026-12-18, 06:04. */
export function bcTime(iso: unknown): string {
  if (typeof iso !== "string" || iso === "") return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("en-CA", { timeZone: "America/Vancouver", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
}

/** An enum field's label for a stored number ("Active" for 10); the number itself if unknown. */
export function enumName(f: Field, v: unknown): string {
  return ENUMS[f.enum!]?.find((e) => e.id === Number(v))?.name ?? (v === null || v === undefined ? "" : String(v));
}
