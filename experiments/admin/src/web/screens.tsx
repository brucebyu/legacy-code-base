/**
 * The generic screens, driven by RESOURCES as Jmix's were by their XML: a browse list (filters, columns
 * you can show or hide, paging, export, bulk actions) and an edit form (fields, linked tables, audit).
 */
import { Box, Divider, Typography } from "@mui/material";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  AutocompleteInput, BulkDeleteButton, BulkExportButton, BulkUpdateButton, ColumnsButton, Create, CreateButton, DataTable, DeleteButton,
  Edit, ExportButton, FilterButton, List, NumberInput, Pagination, ReferenceInput, ReferenceManyField, SaveButton, SearchInput,
  SelectInput, SimpleForm, TextInput, Toolbar, TopToolbar, useRecordContext, useResourceContext,
} from "react-admin";
import { ENUMS, RESOURCES, titleOf, type Resource } from "../shared/schema.ts";
import { Behaviours } from "./behaviours.tsx";
import { bcTime, column } from "./display.tsx";
import { FieldInput, type Mode } from "./inputs.tsx";
import { useCanWrite } from "./session.tsx";

const PAGE_SIZES = [25, 50, 100, 250, 500];

function useResource(): [string, Resource] {
  const name = useResourceContext()!;
  return [name, RESOURCES[name]!];
}

/** Where to go after saving: back to the parent record when opened from its linked table. */
function useBack(): string | undefined {
  const [params] = useSearchParams();
  const back = params.get("back");
  return back && back.startsWith("/") && !back.startsWith("//") ? back : undefined;
}

// ---------- browse ----------

/** Jmix's filter (properties include=".*"): a search box, plus a filter for every list column. */
function filtersFor(r: Resource) {
  const out = [<SearchInput key="q" source="q" alwaysOn placeholder={`Search ${r.search.map((c) => r.fields[c]?.label.toLowerCase()).join(", ")}`} />];
  for (const col of r.list) {
    const f = r.fields[col];
    if (!f) continue;
    if (f.kind === "text") out.push(<TextInput key={col} source={`${col}_like`} label={`${f.label} contains`} />);
    else if (f.kind === "int" && col !== "id") out.push(<NumberInput key={col} source={col} label={f.label} />);
    else if (f.kind === "bool") out.push(<SelectInput key={col} source={col} label={f.label} choices={[{ id: true, name: "Yes" }, { id: false, name: "No" }]} />);
    else if (f.kind === "enum") out.push(<SelectInput key={col} source={col} label={f.label} choices={ENUMS[f.enum!] ?? []} />);
    else if (f.kind === "ref") {
      const target = RESOURCES[f.ref!]!;
      out.push(
        <ReferenceInput key={col} source={col} reference={f.ref!} sort={{ field: target.title, order: "ASC" }} perPage={50}>
          <AutocompleteInput label={f.label} optionText={(rec: Record<string, unknown>) => titleOf(target, rec)} filterToQuery={(q: string) => ({ q })} />
        </ReferenceInput>,
      );
    }
  }
  return out;
}

function ListActions({ r, canWrite }: { r: Resource; canWrite: boolean }) {
  return (
    <TopToolbar>
      <FilterButton />
      <ColumnsButton />
      {canWrite && r.canCreate && r.form.length > 0 && <CreateButton />}
      <ExportButton maxResults={1000} />
    </TopToolbar>
  );
}

function BulkActions({ r, canWrite }: { r: Resource; canWrite: boolean }) {
  const bulk = Object.entries(r.fields).filter(([, f]) => f.bulk && f.kind === "enum");
  return (
    <>
      {canWrite &&
        bulk.flatMap(([col, f]) =>
          (ENUMS[f.enum!] ?? []).map((e) => <BulkUpdateButton key={`${col}-${e.id}`} label={`${e.name}`} data={{ [col]: e.id }} mutationMode="pessimistic" />),
        )}
      <BulkExportButton />
      {canWrite && r.canDelete && <BulkDeleteButton mutationMode="pessimistic" />}
    </>
  );
}

export function ResourceList() {
  const [name, r] = useResource();
  const canWrite = useCanWrite(name);
  return (
    <List
      filters={filtersFor(r)}
      actions={<ListActions r={r} canWrite={canWrite} />}
      perPage={r.perPage}
      pagination={<Pagination rowsPerPageOptions={PAGE_SIZES} />}
      sort={{ field: "id", order: name === "changes" ? "DESC" : "ASC" }}
    >
      <DataTable rowClick={r.form.length ? "edit" : false} bulkActionButtons={<BulkActions r={r} canWrite={canWrite} />}>
        {r.list.map((col) => column(r, col))}
      </DataTable>
    </List>
  );
}

// ---------- edit / create ----------

/** A linked table on the edit screen (Jmix: a table in a groupBox, with Create / Edit / Remove). */
function ChildTable({ child }: { child: NonNullable<Resource["children"]>[number] }) {
  const record = useRecordContext();
  const location = useLocation();
  const canWrite = useCanWrite(child.resource);
  const c = RESOURCES[child.resource]!;
  if (!record) return null;
  const back = `${location.pathname}`;
  const rowPath = (id: unknown) => `/${child.resource}/${String(id)}?back=${encodeURIComponent(back)}`;
  return (
    <Box sx={{ mt: 3, width: "100%" }}>
      <Divider />
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 1 }}>
        <Typography variant="h6">{child.label}</Typography>
        {canWrite && c.canCreate && (
          <CreateButton
            resource={child.resource}
            label="Add"
            to={{ pathname: `/${child.resource}/create`, search: `?back=${encodeURIComponent(back)}`, state: { record: { [child.target]: record.id } } }}
          />
        )}
      </Box>
      <ReferenceManyField reference={child.resource} target={child.target} perPage={25} pagination={<Pagination rowsPerPageOptions={[25, 50, 100]} />} sort={{ field: "id", order: "ASC" }}>
        <DataTable rowClick={(id) => rowPath(id)} bulkActionButtons={canWrite && c.canDelete ? <BulkDeleteButton mutationMode="pessimistic" /> : false}>
          {child.columns.map((col) => column(c, col))}
        </DataTable>
      </ReferenceManyField>
    </Box>
  );
}

function Audit({ r }: { r: Resource }) {
  const rec = useRecordContext();
  if (!rec || !("last_modified_by" in r.fields || "version" in r.fields)) return null;
  const bits = [
    rec.created_by && `Added by ${rec.created_by} ${bcTime(rec.created_date)}`,
    rec.last_modified_by && `last changed by ${rec.last_modified_by} ${bcTime(rec.last_modified_date)} (BC time)`,
    rec.version !== undefined && rec.version !== null && `version ${rec.version}`,
  ].filter(Boolean);
  return bits.length ? <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>{bits.join(", ")}</Typography> : null;
}

function FormToolbar({ name, r, mode }: { name: string; r: Resource; mode: Mode }) {
  const canWrite = useCanWrite(name);
  if (!canWrite) return <Toolbar><Typography color="text.secondary">Your role can only look at {r.label.toLowerCase()}.</Typography></Toolbar>;
  return (
    <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
      <SaveButton />
      {mode === "edit" && r.canDelete && (
        <DeleteButton
          mutationMode="pessimistic"
          confirmTitle="Remove this record?"
          confirmContent={r.onDelete?.cascade?.length ? `Its ${r.onDelete.cascade.map(([t]) => t.replace(/_/g, " ")).join(", ")} rows go with it. The change log keeps a copy.` : "The change log keeps a copy."}
        />
      )}
    </Toolbar>
  );
}

function ResourceForm({ name, r, mode }: { name: string; r: Resource; mode: Mode }) {
  const canWrite = useCanWrite(name);
  return (
    <SimpleForm defaultValues={mode === "create" ? r.defaults : undefined} toolbar={<FormToolbar name={name} r={r} mode={mode} />}>
      {r.form.map((col) => <FieldInput key={col} r={r} col={col} mode={mode} locked={!canWrite} />)}
      <Behaviours r={r} mode={mode} />
      {mode === "edit" && <Audit r={r} />}
      {mode === "edit" && (r.children ?? []).map((child) => <ChildTable key={`${child.resource}.${child.target}`} child={child} />)}
    </SimpleForm>
  );
}

function EditTitle({ r }: { r: Resource }) {
  const rec = useRecordContext();
  return <span>{r.label}{rec ? `: ${titleOf(r, rec)}` : ""}</span>;
}

export function ResourceEdit() {
  const [name, r] = useResource();
  const back = useBack();
  return (
    <Edit mutationMode="pessimistic" redirect={back ?? "list"} title={<EditTitle r={r} />}>
      <ResourceForm name={name} r={r} mode="edit" />
    </Edit>
  );
}

export function ResourceCreate() {
  const [name, r] = useResource();
  const back = useBack();
  return (
    <Create redirect={back ?? "edit"} title={`New: ${r.label}`}>
      <ResourceForm name={name} r={r} mode="create" />
    </Create>
  );
}
