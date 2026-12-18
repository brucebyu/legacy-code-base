/** The Worker: the admin API on Cloudflare (wrangler dev locally, with a local D1). */
import { createApi } from "./app.ts";
import type { Db } from "./db.ts";

interface Env {
  CONTENT_DB: Db;
  DEV_USER_EMAIL?: string; // only from .dev.vars, only honoured on localhost
}

export default {
  fetch(req: Request, env: Env) {
    return createApi({ db: env.CONTENT_DB, devUser: env.DEV_USER_EMAIL, now: () => new Date().toISOString() }).fetch(req);
  },
};
