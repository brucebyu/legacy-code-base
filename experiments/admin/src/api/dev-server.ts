/**
 * The admin API on this computer, over the local SQLite database that `npm run migrate` builds in
 * ../database-migrations/out. Changes you make here stay in that file until the next migrate.
 *
 *   npm run dev:api        (DEV_USER_EMAIL=editor@localhost npm run dev:api to try another role)
 */
import { serve } from "@hono/node-server";
import { existsSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { createApi } from "./app.ts";
import { sqliteDb } from "./sqlite-db.ts";

const file = process.env.CONTENT_DB ?? fileURLToPath(new URL("../../../database-migrations/out/yuveganlife-content.sqlite", import.meta.url));
if (!existsSync(file)) {
  console.error(`No local database at ${file}.\nBuild it first: cd ../database-migrations && npm run migrate`);
  process.exit(1);
}

const api = createApi({
  db: sqliteDb(new DatabaseSync(file)),
  now: () => new Date().toISOString(),
  devUser: process.env.DEV_USER_EMAIL ?? "owner@localhost",
});

const port = Number(process.env.PORT ?? 8787);
serve({ fetch: api.fetch, port, hostname: "127.0.0.1" }, () => console.log(`Admin API on http://127.0.0.1:${port}/api (database ${file})`));
