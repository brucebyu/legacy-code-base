/** How a field's value looks in a list or a linked table. */
import { DataTable, ReferenceField } from "react-admin";
import { bcTime, enumName } from "../shared/format.ts";
import { RESOURCES, type Resource } from "../shared/schema.ts";

export { bcTime };

const short = (v: unknown, n = 80) => {
  const s = v === null || v === undefined ? "" : String(v);
  return s.length > n ? `${s.slice(0, n)}…` : s;
};

/** One DataTable column for a field (or a computed column) of a resource. */
export function column(r: Resource, col: string) {
  const computed = r.computed?.[col];
  if (computed) return <DataTable.Col key={col} source={col} label={computed.label} disableSort render={(rec) => short(rec[col], 60)} />;
  const f = r.fields[col];
  if (!f) return null;
  switch (f.kind) {
    case "ref":
      return (
        <DataTable.Col key={col} source={col} label={f.label}>
          <ReferenceField source={col} reference={f.ref!} link={RESOURCES[f.ref!]!.form.length ? "edit" : false} />
        </DataTable.Col>
      );
    case "bool":
      return <DataTable.Col key={col} source={col} label={f.label} render={(rec) => (rec[col] ? "✓" : "")} />;
    case "enum":
      return <DataTable.Col key={col} source={col} label={f.label} render={(rec) => enumName(f, rec[col])} />;
    case "datetime":
      return <DataTable.Col key={col} source={col} label={`${f.label} (BC)`} render={(rec) => bcTime(rec[col])} />;
    case "date":
      return <DataTable.Col key={col} source={col} label={f.label} render={(rec) => short(rec[col], 10)} />;
    default:
      return <DataTable.Col key={col} source={col} label={f.label} render={(rec) => short(rec[col])} />;
  }
}
