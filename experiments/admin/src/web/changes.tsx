import { DataTable, List, SearchInput } from "react-admin";

/** The change log (architecture file 6.6), read-only: who changed what, and when. Admins only. */
export const ChangeList = () => (
  <List filters={[<SearchInput key="q" source="q" alwaysOn placeholder="Table or email" />]} sort={{ field: "seq", order: "DESC" }}>
    <DataTable bulkActionButtons={false} rowClick={false}>
      <DataTable.Col source="id" label="#" />
      <DataTable.Col source="table_name" label="Table" />
      <DataTable.Col source="item_id" label="Item" />
      <DataTable.Col source="change" />
      <DataTable.Col source="by_email" label="By" />
      <DataTable.Col source="at" label="When (UTC)" />
    </DataTable>
  </List>
);
