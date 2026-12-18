import {
  AutocompleteArrayInput, AutocompleteInput, BooleanInput, BulkExportButton, BulkUpdateButton, ChipField, DataTable, Edit,
  Labeled, List, ReferenceArrayField, ReferenceArrayInput, ReferenceInput, SearchInput, SelectInput, SimpleForm,
  SingleFieldList, TextField, TextInput, required,
} from "react-admin";

const STATUS = [
  { id: "active", name: "Active" },
  { id: "hidden", name: "Hidden" },
];

const filters = [
  <SearchInput key="q" source="q" alwaysOn placeholder="Name or page name" />,
  <SelectInput key="status" source="status" choices={STATUS} />,
  <ReferenceInput key="type" source="type_ids" reference="types" perPage={200} sort={{ field: "name", order: "ASC" }}>
    <AutocompleteInput label="Type" optionText="name" />
  </ReferenceInput>,
];

/** Tick rows, then Hide or Show: one request, one D1 batch, all or nothing. */
const BulkActions = () => (
  <>
    <BulkUpdateButton label="Hide" data={{ status: "hidden" }} mutationMode="pessimistic" />
    <BulkUpdateButton label="Show" data={{ status: "active" }} mutationMode="pessimistic" />
    <BulkExportButton />
  </>
);

export const BusinessList = () => (
  <List filters={filters} sort={{ field: "name", order: "ASC" }} perPage={25}>
    <DataTable bulkActionButtons={<BulkActions />} rowClick="edit">
      <DataTable.Col source="name" />
      <DataTable.Col source="slug" label="Page name" />
      <DataTable.Col label="Types" disableSort>
        <ReferenceArrayField source="type_ids" reference="types">
          <SingleFieldList linkType={false}>
            <ChipField source="name" size="small" />
          </SingleFieldList>
        </ReferenceArrayField>
      </DataTable.Col>
      <DataTable.Col source="fully_vegan" label="Fully vegan" render={(r) => (r.fully_vegan ? "Ⓥ" : "")} />
      <DataTable.Col source="status" />
      <DataTable.Col source="updated_at" label="Updated (UTC)" />
    </DataTable>
  </List>
);

export const BusinessEdit = () => (
  <Edit mutationMode="pessimistic">
    <SimpleForm>
      <TextInput source="name" validate={required()} />
      <TextInput source="slug" label="Page name" helperText="Changing it changes the page's address: add a redirect too" />
      <BooleanInput source="fully_vegan" label="Fully vegan (Ⓥ)" />
      <SelectInput source="status" choices={STATUS} validate={required()} />
      <ReferenceArrayInput source="type_ids" reference="types" perPage={200} sort={{ field: "name", order: "ASC" }}>
        <AutocompleteArrayInput label="Types" optionText="name" />
      </ReferenceArrayInput>
      <Labeled label="Updated (UTC)">
        <TextField source="updated_at" />
      </Labeled>
    </SimpleForm>
  </Edit>
);
