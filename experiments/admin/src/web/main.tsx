import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Admin, Resource } from "react-admin";
import { BusinessEdit, BusinessList } from "./businesses.tsx";
import { ChangeList } from "./changes.tsx";
import { dataProvider } from "./dataProvider.ts";
import { TypeEdit, TypeList } from "./types.tsx";

const App = () => (
  <Admin dataProvider={dataProvider} title="Yuveganlife admin (trial)" disableTelemetry>
    <Resource name="businesses" list={BusinessList} edit={BusinessEdit} recordRepresentation="name" />
    <Resource name="types" list={TypeList} edit={TypeEdit} recordRepresentation="name" />
    <Resource name="changes" list={ChangeList} />
  </Admin>
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
