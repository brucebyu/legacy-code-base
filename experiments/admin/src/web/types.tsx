import { DataTable, Edit, List, ReferenceManyField, SearchInput, SelectInput, SimpleForm, TextInput, required } from "react-admin";

const SECTIONS = ["animals", "veganism", "eats", "shops", "products", "services", "health", "events"].map((id) => ({ id, name: id }));

export const TypeList = () => (
  <List filters={[<SearchInput key="q" source="q" alwaysOn />, <SelectInput key="s" source="section" choices={SECTIONS} />]} sort={{ field: "name", order: "ASC" }}>
    <DataTable rowClick="edit" bulkActionButtons={false}>
      <DataTable.Col source="name" />
      <DataTable.Col source="section" />
    </DataTable>
  </List>
);

/** A type, and every business linked to it (the linked rows Jmix showed on a parent screen). */
export const TypeEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <SelectInput source="section" choices={SECTIONS} validate={required()} />
      <ReferenceManyField label="Businesses with this type" reference="businesses" target="type_ids" sort={{ field: "name", order: "ASC" }} perPage={50}>
        <DataTable rowClick="edit" bulkActionButtons={false}>
          <DataTable.Col source="name" />
          <DataTable.Col source="status" />
        </DataTable>
      </ReferenceManyField>
    </SimpleForm>
  </Edit>
);
