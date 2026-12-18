/**
 * The admin API: /api/<resource>, the same routes for every resource in RESOURCES.
 * Every route checks who is asking and what their role allows.
 */
import { Hono } from "hono";
import { canRead, canWrite, resourceOf, type Role } from "../shared/schema.ts";
import type { Db } from "./db.ts";
import { ApiError } from "./errors.ts";
import { pageInfo, type Fetcher } from "./page-info.ts";
import { resource, type ListQuery } from "./resource.ts";

export interface ApiOptions {
  db: Db;
  now: () => string;
  /** Local development only: who is signed in when Cloudflare Access isn't there. */
  devUser?: string;
  /** For reading company home pages (tests pass a fake). */
  fetcher?: Fetcher;
}

type Vars = { Variables: { email: string; role: Role } };

export function createApi({ db, now, devUser, fetcher = (url, init) => fetch(url, init) }: ApiOptions) {
  const app = new Hono<Vars>().basePath("/api");

  // Who is asking. In prod, Cloudflare Access signs people in and adds this header.
  // Before prod: also verify Access's signed token (Cf-Access-Jwt-Assertion), and keep workers.dev off.
  app.use("*", async (c, next) => {
    const host = new URL(c.req.url).hostname;
    const local = host === "localhost" || host === "127.0.0.1";
    const email = c.req.header("Cf-Access-Authenticated-User-Email") ?? (local ? devUser : undefined);
    if (!email) throw new ApiError(401, "Not signed in");
    const row = await db.prepare("SELECT role FROM roles WHERE email = ?").bind(email.toLowerCase()).first<{ role: Role }>();
    if (!row) throw new ApiError(403, "No role for this account");
    c.set("email", email.toLowerCase());
    c.set("role", row.role);
    await next();
  });

  const allowed = (name: string, need: "read" | "write", role: Role) => {
    const r = resourceOf(name);
    if (!r) throw new ApiError(404, `No such list: ${name}`);
    if (!(need === "read" ? canRead(r, role) : canWrite(r, role))) throw new ApiError(403, `Your role can't ${need === "read" ? "see" : "change"} ${r.label}`);
    return name;
  };
  const rs = (c: { get(k: "email"): string }, name: string) => resource(db, name, c.get("email"), now);

  app.get("/me", (c) => c.json({ email: c.get("email"), role: c.get("role") }));

  /** CompanyEdit: read a company's home page for its name and social links. */
  app.post("/tools/page-info", async (c) => {
    if (c.get("role") === "moderator") throw new ApiError(403, "Your role can't change companies");
    const { url } = (await body(c.req.raw)) as { url?: unknown };
    return c.json(await pageInfo(url, fetcher));
  });

  app.get("/:res", async (c) => {
    const name = allowed(c.req.param("res"), "read", c.get("role"));
    const query: ListQuery = {
      sort: json(c.req.query("sort")) as ListQuery["sort"],
      range: json(c.req.query("range")) as ListQuery["range"],
      filter: json(c.req.query("filter")) as ListQuery["filter"],
    };
    return c.json(await rs(c, name).list(query));
  });

  app.get("/:res/:id", async (c) => {
    const name = allowed(c.req.param("res"), "read", c.get("role"));
    return c.json(await rs(c, name).get(id(c.req.param("id"))));
  });

  app.post("/:res", async (c) => {
    const name = allowed(c.req.param("res"), "write", c.get("role"));
    return c.json(await rs(c, name).create(await body(c.req.raw)), 201);
  });

  app.put("/:res/:id", async (c) => {
    const name = allowed(c.req.param("res"), "write", c.get("role"));
    return c.json(await rs(c, name).update(id(c.req.param("id")), await body(c.req.raw)));
  });

  app.patch("/:res", async (c) => {
    const name = allowed(c.req.param("res"), "write", c.get("role"));
    return c.json(await rs(c, name).updateMany(await body(c.req.raw)));
  });

  app.delete("/:res/:id", async (c) => {
    const name = allowed(c.req.param("res"), "write", c.get("role"));
    return c.json(await rs(c, name).remove(id(c.req.param("id"))));
  });

  app.delete("/:res", async (c) => {
    const name = allowed(c.req.param("res"), "write", c.get("role"));
    return c.json(await rs(c, name).removeMany(json(c.req.query("ids"))));
  });

  app.onError((err, c) => {
    if (err instanceof ApiError) return c.json({ error: err.message, errors: err.errors }, err.status as 400);
    console.error(err);
    return c.json({ error: "Something went wrong" }, 500);
  });

  return app;
}

function json(s: string | undefined): unknown {
  if (s === undefined) return undefined;
  try {
    return JSON.parse(s);
  } catch {
    throw new ApiError(400, "Query parameters must be JSON");
  }
}

function id(s: string): number {
  const n = Number(s);
  if (!Number.isInteger(n) || n < 1) throw new ApiError(400, `Not an ID: ${s}`);
  return n;
}

async function body(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    throw new ApiError(400, "Expected a JSON body");
  }
}
