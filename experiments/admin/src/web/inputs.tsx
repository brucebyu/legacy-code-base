/** One input per field kind, as the Jmix forms had (textField, checkBox, comboBox, entityComboBox …). */
import { useEffect, useRef, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import {
  AutocompleteInput, BooleanInput, DateInput, NumberInput, ReferenceInput, SelectInput, TextInput, required, useDataProvider,
} from "react-admin";
import { ENUMS, RESOURCES, titleOf, type Field, type Resource } from "../shared/schema.ts";
import { bcTime } from "../shared/format.ts";

export type Mode = "create" | "edit";

/** Calls fn when a form value changes after the form has loaded (not for the value it opened with). */
export function useOnChange(name: string, fn: (value: unknown, previous: unknown) => void) {
  const value = useWatch({ name });
  const previous = useRef<unknown>(value);
  const ready = useRef(false);
  useEffect(() => {
    if (!ready.current) {
      ready.current = true;
      previous.current = value;
      return;
    }
    if (previous.current !== value) {
      const before = previous.current;
      previous.current = value;
      fn(value, before);
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
}

function helper(r: Resource, col: string, f: Field): string | undefined {
  if (r.slug?.to === col) return "Follows the name (the Jmix page-name rule). Changing the name changes the page's address.";
  return f.prompt;
}

interface InputProps {
  r: Resource;
  col: string;
  mode: Mode;
  locked?: boolean;
}

export function FieldInput({ r, col, mode, locked }: InputProps) {
  const f = r.fields[col];
  if (!f) return null;
  if (r.behaviours?.includes("productGroupType") && col === "prod_cat_group_type_id") return <GroupTypeInput r={r} col={col} mode={mode} locked={locked} />;
  const disabled = locked || f.readOnly || (mode === "edit" && f.createOnly) || false;
  const validate = f.required && !disabled ? required() : undefined;
  const common = { source: col, label: f.label, disabled, validate, helperText: helper(r, col, f) ?? false };
  switch (f.kind) {
    case "text":
      return <TextInput {...common} multiline={(f.max ?? 0) > 300} sx={{ width: (f.max ?? 255) <= 10 ? 160 : 480 }} />;
    case "int":
    case "real":
      return <NumberInput {...common} sx={{ width: 200 }} />;
    case "bool":
      return <BooleanInput source={col} label={f.label} disabled={disabled} helperText={common.helperText} />;
    case "enum":
      return <SelectInput {...common} choices={ENUMS[f.enum!] ?? []} emptyText="—" sx={{ width: 280 }} />;
    case "date":
      return <DateInput {...common} sx={{ width: 220 }} />;
    case "datetime":
      return <TextInput {...common} disabled format={bcTime} sx={{ width: 280 }} />;
    case "ref":
      return <RefInput r={r} col={col} mode={mode} locked={disabled} />;
  }
}

/** A picker for a linked record: types to search on the server; options can follow another field. */
function RefInput({ r, col, locked, extraFilter, helperText }: InputProps & { extraFilter?: Record<string, unknown>; helperText?: string }) {
  const f = r.fields[col]!;
  const target = RESOURCES[f.ref!]!;
  const { setValue } = useFormContext();
  const parent = useWatch({ name: f.filterBy?.field ?? "__no_parent__" });
  // Jmix: choosing another country empties the state, another state empties the city
  useOnChange(f.filterBy?.field ?? "__no_parent__", () => {
    if (f.filterBy) setValue(col, null, { shouldDirty: true });
  });
  const filter = { ...(f.options ?? {}), ...(f.filterBy && parent ? { [f.filterBy.column]: parent } : {}), ...(extraFilter ?? {}) };
  return (
    <ReferenceInput source={col} reference={f.ref!} filter={filter} sort={{ field: target.title, order: "ASC" }} perPage={50}>
      <AutocompleteInput
        label={f.label}
        optionText={(rec: Record<string, unknown>) => titleOf(target, rec)}
        filterToQuery={(q: string) => ({ q })}
        validate={f.required && !locked ? required() : undefined}
        disabled={locked}
        helperText={helperText ?? (f.filterBy && !parent ? `Pick the ${r.fields[f.filterBy.field]?.label.toLowerCase() ?? "field above"} first to narrow this list` : false)}
        sx={{ width: 480 }}
      />
    </ReferenceInput>
  );
}

/**
 * ProductEdit: the group type options are those of the group that the product type's category
 * belongs to; required when there is such a group (the API checks this too).
 */
function GroupTypeInput(props: InputProps) {
  const dataProvider = useDataProvider();
  const typeId = useWatch({ name: "belonged_product_type_id" });
  const [group, setGroup] = useState<number | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    if (!typeId) {
      setGroup(null);
      return;
    }
    (async () => {
      const type = await dataProvider.getOne("product_type", { id: typeId });
      const cat = await dataProvider.getOne("product_category", { id: type.data.belonged_product_category });
      if (live) setGroup((cat.data.prod_cat_group_name_id as number | null) ?? null);
    })().catch(() => live && setGroup(null));
    return () => {
      live = false;
    };
  }, [typeId, dataProvider]);
  if (group === null) {
    return <RefInput {...props} locked extraFilter={{ belonged_group_name_id: -1 }} helperText="This product type's category has no group types" />;
  }
  return <RefInput {...props} extraFilter={{ belonged_group_name_id: group ?? -1 }} helperText="Required: the type's category has group types" />;
}
