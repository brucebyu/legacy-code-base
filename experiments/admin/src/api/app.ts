/**
 * The admin API: /api/<table>, the same routes for every table in TABLES.
 * Every route checks who is asking and what their role allows.
 */
import { Hono } from "hono";
import type { Db } from "./db.ts";
import { ApiError, resource, type ListQuery } from "./resource.ts";
import { TABLES, type Role } from "./tables.ts";

export interface ApiOptions {
  db: Db;
  now: () => string;
  /** Local development only: who is signed in when Cloudflare Access isn't there. */
  devUser?: string;
}

type Vars = { Variables: { email: string; role: Role } };

export function createApi({ db, now, devUser }: ApiOptions) {
  const app = new Hono<Vars>().basePath("/api");

  // Who is asking. In prod, Cloudflare Access signs people in and adds this header.
  // Before prod: also verify Access's signed token (Cf-Access-Jwt-Assertion), and turn off workers.dev.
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

  const table = (name: string, need: "read" | "write", role: Role) => {
    const def = TABLES[name];
    if (!def) throw new ApiError(404, `No table: ${name}`);
    if (!def[need].includes(role)) throw new ApiError(403, `Your role can't ${need} ${name}`);
    return def;
  };
  const rs = (c: { get(k: "email"): string }, def: (typeof TABLES)[string]) => resource(db, def, c.get("email"), now);

  app.get("/me", (c) => c.json({ email: c.get("email"), role: c.get("role") }));

  app.get("/:table", async (c) => {
    const def = table(c.req.param("table"), "read", c.get("role"));
    const query: ListQuery = {
      sort: json(c.req.query("sort")) as ListQuery["sort"],
      range: json(c.req.query("range")) as ListQuery["range"],
      filter: json(c.req.query("filter")) as ListQuery["filter"],
    };
    return c.json(await rs(c, def).list(query));
  });

  app.get("/:table/:id", async (c) => {
    const def = table(c.req.param("table"), "read", c.get("role"));
    return c.json(await rs(c, def).get(id(c.req.param("id"))));
  });

  app.put("/:table/:id", async (c) => {
    const def = table(c.req.param("table"), "write", c.get("role"));
    return c.json(await rs(c, def).update(id(c.req.param("id")), await body(c.req.raw)));
  });

  app.patch("/:table", async (c) => {
    const def = table(c.req.param("table"), "write", c.get("role"));
    return c.json(await rs(c, def).updateMany(await body(c.req.raw)));
  });

  app.onError((err, c) => {
    if (err instanceof ApiError) {
      return c.json({ error: err.message, details: err.details }, err.status as 400);
    }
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
