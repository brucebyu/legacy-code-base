# Trial: admin screens with react-admin

The admin app's approach from `architeture design discussion.html` (sections 5.1 and 5.2), tried on a small part of the data: **react-admin** screens over **one generic Hono API**, on a **local D1** database. Uses only react-admin's free edition.

## Try it

```
npm install
copy .dev.vars.example .dev.vars     (who you are locally: owner@localhost, an admin)
npm run db:reset                     local D1: create the tables, load the Vancouver listings
npm run dev:api                      the API on http://127.0.0.1:8787 (wrangler dev)
npm run dev:web                      the screens on http://localhost:5173 (second window)
```

To try other roles, change `DEV_USER_EMAIL` in `.dev.vars` to `editor@localhost` or `helper@localhost` (moderator) and restart `dev:api`.

## What to try

| Screen | Shows |
|---|---|
| **Businesses** | List with search, filter by status or type, sorting, paging. Tick rows → **Hide** / **Show** (one request, one D1 batch) or **Export** (CSV). Click a row → edit name, page name, fully vegan, status and its **types** (linked rows, saved in the join table). |
| **Types** | Click a type → its **businesses** (the linked rows Jmix showed on a parent screen). Only admins can save a type. |
| **Changes** | The change log: every edit, who made it, when (UTC). Admins only. |

Not in this trial: adding and deleting records, import, places, translations, Cloudflare Access itself.

## How it fits together

```
src/web/       react-admin screens; dataProvider.ts is the only file that knows the API
src/api/
  tables.ts    the table list: columns, validation, linked tables, roles. Adding a table = one entry
  resource.ts  one implementation for every table: list, get, update, batch update, changes rows
  app.ts       the routes (/api/<table>), and the sign-in and role check on every route
  db.ts        the database seam: real D1 in wrangler dev and prod, SQLite in the tests
  worker.ts    the Worker
src/test/      API tests on Node's built-in SQLite (no browser, no Cloudflare)
migrations/    numbered SQL migrations for D1
seed/          trial data, made by tools/make-seed.ts from ../src/data/vancouver.json
```

## Before this could go to prod

- Verify Cloudflare Access's signed token (`Cf-Access-Jwt-Assertion`) in the API, not only the email header.
- Serve the screens from the same Worker (static assets) behind Access, on the admin address.
- Add create, soft delete, import (validate → preview → apply) and the other tables.
