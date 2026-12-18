import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Divider } from "@mui/material";
import { Admin, Layout, Menu, Resource, type LayoutProps } from "react-admin";
import { canRead, MENU, RESOURCES, titleOf } from "../shared/schema.ts";
import { call, dataProvider } from "./dataProvider.ts";
import { ResourceCreate, ResourceEdit, ResourceList } from "./screens.tsx";
import { SessionContext, useSession, type Session } from "./session.tsx";

/** The Jmix menu, in its order, with its dividers; only what the role may see. */
function AppMenu() {
  const { role } = useSession();
  return (
    <Menu>
      {MENU.map((item, i) =>
        item === "-" ? <Divider key={`d${i}`} /> : canRead(RESOURCES[item]!, role) ? <Menu.ResourceItem key={item} name={item} /> : null,
      )}
    </Menu>
  );
}

const AppLayout = ({ children }: LayoutProps) => <Layout menu={AppMenu}>{children}</Layout>;

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    call("GET", "me").then(setSession, (e: Error) => setError(e.message));
  }, []);
  if (error) return <p style={{ font: "16px system-ui", margin: 40 }}>Can't sign in: {error}</p>;
  if (!session) return null;
  return (
    <SessionContext.Provider value={session}>
      <Admin dataProvider={dataProvider} layout={AppLayout} title={`Yuveganlife admin (trial) · ${session.email} (${session.role})`} disableTelemetry>
        {Object.entries(RESOURCES)
          .filter(([, r]) => canRead(r, session.role))
          .map(([name, r]) => (
            <Resource
              key={name}
              name={name}
              options={{ label: r.label }}
              list={ResourceList}
              edit={r.form.length ? ResourceEdit : undefined}
              create={r.form.length && r.canCreate ? ResourceCreate : undefined}
              recordRepresentation={(rec) => titleOf(r, rec)}
            />
          ))}
      </Admin>
    </SessionContext.Provider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
