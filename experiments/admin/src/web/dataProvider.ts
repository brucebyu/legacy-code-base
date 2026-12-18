/** How react-admin talks to the generic API (/api/<resource>). One file for every screen. */
import { HttpError, type DataProvider } from "react-admin";
import { changedFields } from "../shared/rules.ts";

export async function call(method: string, path: string, body?: unknown) {
  const res = await fetch(`/api/${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  // react-admin shows `errors` under the matching inputs (server-side validation)
  if (!res.ok) throw new HttpError(json.error ?? res.statusText, res.status, json.errors ? { errors: json.errors } : json);
  return json;
}

const query = (params: Record<string, unknown>) =>
  new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, JSON.stringify(v)])).toString();

/** react-admin's filter form keeps empty values; the API wants only real ones. */
const realFilter = (f: Record<string, unknown> = {}) => Object.fromEntries(Object.entries(f).filter(([, v]) => v !== "" && v !== undefined && v !== null));

async function list(resource: string, p: { pagination?: { page: number; perPage: number }; sort?: { field: string; order: string }; filter?: Record<string, unknown> }) {
  const { page, perPage } = p.pagination ?? { page: 1, perPage: 25 };
  const r = await call("GET", `${resource}?${query({
    sort: p.sort?.field ? [p.sort.field, p.sort.order] : undefined,
    range: [(page - 1) * perPage, page * perPage - 1],
    filter: realFilter(p.filter),
  })}`);
  return { data: r.data, total: r.total };
}

export const dataProvider = {
  getList: (resource, params) => list(resource, params),
  getOne: async (resource, { id }) => ({ data: await call("GET", `${resource}/${id}`) }),
  getMany: async (resource, { ids }) => {
    if (ids.length === 0) return { data: [] };
    const r = await call("GET", `${resource}?${query({ filter: { id: ids }, range: [0, ids.length - 1] })}`);
    return { data: r.data };
  },
  getManyReference: (resource, { target, id, filter, ...rest }) => list(resource, { ...rest, filter: { ...filter, [target]: id } }),
  create: async (resource, { data }) => ({ data: await call("POST", resource, data) }),
  // Only the changed fields go, with the version the screen was opened at (Jmix's optimistic lock).
  update: async (resource, { id, data, previousData }) => {
    const changes = changedFields(data, previousData ?? {});
    if (Object.keys(changes).length === 0) return { data: previousData };
    return { data: await call("PUT", `${resource}/${id}`, { data: changes, version: previousData?.version }) };
  },
  updateMany: (resource, { ids, data }) => call("PATCH", resource, { ids, data }),
  delete: async (resource, { id }) => ({ data: await call("DELETE", `${resource}/${id}`) }),
  deleteMany: (resource, { ids }) => call("DELETE", `${resource}?${query({ ids })}`),
} as DataProvider;
