/** Who is signed in, and what their role lets them do on each screen. */
import { createContext, useContext } from "react";
import { canWrite, resourceOf, type Role } from "../shared/schema.ts";

export interface Session {
  email: string;
  role: Role;
}

export const SessionContext = createContext<Session>({ email: "", role: "moderator" });

export function useSession() {
  return useContext(SessionContext);
}

/** Whether the signed-in role may add, edit or remove records in this resource. */
export function useCanWrite(resource: string) {
  const { role } = useSession();
  const r = resourceOf(resource);
  return r !== undefined && canWrite(r, role);
}
