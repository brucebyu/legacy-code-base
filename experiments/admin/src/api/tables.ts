/**
 * The table list: everything the generic API knows about each table.
 * Adding a table to the admin app = one entry here + a screen.
 */
import { z } from "zod";

export type Role = "admin" | "editor" | "moderator";
export type ColumnType = "int" | "text" | "bool";

export interface ManyToMany {
  /** Join table, the column pointing at this table, the column pointing at the other table. */
  join: string;
  self: string;
  other: string;
}

export interface TableDef {
  table: string;
  /** Column used as react-admin's `id`. */
  id: string;
  columns: Record<string, ColumnType>;
  /** Columns searched by the `q` filter. */
  search: string[];
  /** Fields that hold a list of linked IDs, stored in a join table. */
  links?: Record<string, ManyToMany>;
  /** Validation of what a client may write. Missing = read-only. */
  schema?: z.ZodObject<z.ZodRawShape>;
  read: Role[];
  write: Role[];
  /** Column set to the current time on every write. */
  touched?: string;
}

const SECTIONS = ["animals", "veganism", "eats", "shops", "products", "services", "health", "events"] as const;

export const TABLES: Record<string, TableDef> = {
  businesses: {
    table: "businesses",
    id: "id",
    columns: { id: "int", slug: "text", name: "text", fully_vegan: "bool", status: "text", updated_at: "text" },
    search: ["name", "slug"],
    links: { type_ids: { join: "business_types", self: "business_id", other: "type_id" } },
    schema: z.object({
      slug: z.string().trim().regex(/^[a-z0-9-]+$/, "lowercase letters, digits and hyphens only").max(200),
      name: z.string().trim().min(1, "required").max(200),
      fully_vegan: z.boolean(),
      status: z.enum(["active", "hidden"]),
      type_ids: z.array(z.number().int().positive()).max(50),
    }),
    read: ["admin", "editor", "moderator"],
    write: ["admin", "editor"],
    touched: "updated_at",
  },
  types: {
    table: "types",
    id: "id",
    columns: { id: "int", name: "text", section: "text" },
    search: ["name"],
    schema: z.object({
      name: z.string().trim().min(1, "required").max(200),
      section: z.enum(SECTIONS),
    }),
    read: ["admin", "editor", "moderator"],
    write: ["admin"],
  },
  changes: {
    table: "changes",
    id: "seq",
    columns: { seq: "int", table_name: "text", item_id: "int", change: "text", by_email: "text", at: "text" },
    search: ["table_name", "by_email"],
    read: ["admin"],
    write: [],
  },
};
