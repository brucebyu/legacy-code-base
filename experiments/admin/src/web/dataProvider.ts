/** How react-admin talks to the generic API (/api/<table>). One file for every screen. */
import { HttpError, type DataProvider } from "react-admin";

async function call(method: string, path: string, body?: unknown) {
  const res = await fetch(`/api/${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const details = Array.isArray(json.details) ? json.details.map((d: { field: string; message: string }) => `${d.field}: ${d.message}`).join("; ") : "";
    throw new HttpError(details ? `${json.error}. ${details}` : (json.error ?? res.statusText), res.status, json);
  }
  return json;
}

const query = (params: Record<string, unknown>) =>
  new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined).map(([k, v]) => [k, JSON.stringify(v)])).toString();

async function list(resource: string, p: { pagination?: { page: number; perPage: number }; sort?: { field: string; order: string }; filter?: unknown }) {
  const { page, perPage } = p.pagination ?? { page: 1, perPage: 25 };
  const r = await call("GET", `${resource}?${query({
    sort: p.sort ? [p.sort.field, p.sort.order] : undefined,
    range: [(page - 1) * perPage, page * perPage - 1],
    filter: p.filter,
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
  update: async (resource, { id, data }) => ({ data: await call("PUT", `${resource}/${id}`, data) }),
  updateMany: (resource, { ids, data }) => call("PATCH", resource, { ids, data }),
  create: () => Promise.reject(new Error("Adding records isn't part of this trial")),
  delete: () => Promise.reject(new Error("Deleting isn't part of this trial: use Hide")),
  deleteMany: () => Promise.reject(new Error("Deleting isn't part of this trial: use Hide")),
} as DataProvider;
