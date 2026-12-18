# Trial: the Jmix admin, rebuilt

The Jmix admin screens rebuilt with **react-admin over one generic Hono API**, on the migrated content database. That's every list-and-edit screen pair in `legacy-java-jmix/.../screen`, in the Jmix menu's order. Uses only react-admin's free edition. Local only, never deployed.

## Run it

```sh
cd ../database-migrations && npm install && npm run migrate   # the local database, once (again for a fresh copy)
cd ../admin && npm install
npm run dev:api     # the API on http://127.0.0.1:8787 over that database
npm run dev:web     # the screens on http://localhost:5173
```

You are signed in as `owner@localhost` (an admin). To try other roles, use `DEV_USER_EMAIL=editor@localhost npm run dev:api`, or `helper@localhost` for a moderator.

Edits are saved in `../database-migrations/out/yuveganlife-content.sqlite` until the next `npm run migrate`.

For a local D1 instead (the prod runtime): `npm run d1:reset` once, then `npm run dev:worker` in place of `dev:api`.

## What it keeps from Jmix

| Jmix | Here |
|---|---|
| 30 browse and edit screens, menu with separators | The same 30 lists and forms, the menu in the same order. Labels come from `messages_en.properties`. Users is gone (Cloudflare Access signs people in); the Change log is new |
| Filter on any property (`include=".*"`) | A search box, plus "Add filter" for every list column (text contains, numbers, yes/no, choices, linked records) |
| Column settings, paging (500 per page) | Show or hide columns (remembered); 25 to 500 rows per page; CSV export |
| Create, edit, remove | The same, with Jmix's delete rules (`@OnDeleteInverse`): a company's feature rows go with it; a record still in use can't be removed, and the message says by what |
| Linked tables in the edit screen (groupBox tables) | The same tables under the form, with Add (the parent is filled in) and remove. After saving a linked record you're back on the parent |
| entityComboBox, entityPicker | A picker that searches on the server as you type |
| Country, then state, then city | Each list follows the one above; choosing another country empties the state and city |
| Page name from the name (`convertNameToPath`) | The same rule; the server works it out, and the form shows it as you type |
| New-record defaults (`InitEntityEvent`) | The same: status Active, sort orders 100 or 1000, notes "no", company URL "https://"… |
| Field checks (`@Pattern`, `@Email`, `@Size`) | The same: years are four digits, URLs start with http, emails, lengths. Checked on the server, shown under the field |
| CompanyEdit years | Vegan, vegan end and closed years can't be before the start year; a closed year sets the status to Closed, clearing it sets Active |
| CompanyEdit page reading | A new company's URL reads its home page for the name and social links, or "no crawl;" in the notes |
| StoreCarryProductEdit | A sell URL's domain finds the store and its short name (Etsy with its country: etsy.com/ca) |
| ProductEdit | Group type options follow the product type's category; required when that category has groups |
| Company and store product types | Only service types are offered (top-level subject 5) |
| Notes URL → "Details", a feature's sort order copied | The same |
| Links (`RelatedInfoUrl…`) | Four screens over one table, split by `dtype`; new links start with the first page sub title and link type |
| `version` and audit columns | Jmix's optimistic lock: saving over someone else's newer change is refused. The form shows who added or changed a record, and when (BC time) |

## Added

- **Change log:** every add, edit and removal, written in the same batch as the change: who, when, old and new values, or the whole removed row. Admins only.
- **Bulk status:** tick rows and set their status (Active, Inactive, Closed, Do not show) in one batch.
- **Roles on every route:**
  - admins: everything;
  - editors: companies, stores, brands, products, links;
  - moderators: look only.
- **Edits send only the changed fields,** so an old bad value elsewhere in a record doesn't block saving.

## Not the same as Jmix

- **Linked rows save when you save them,** not with the parent (Jmix saved compositions together with the parent).
- **No grouping by column** (Jmix's groupTable).

## How it fits together

```
src/shared/resources.ts  every resource: fields, list, form, linked tables, defaults, roles. Generated
                         once from the Jmix entities, screen XML and labels; edited by hand since
src/shared/types.ts      what a resource definition holds        src/shared/rules.ts   the screens' rules, pure
src/api/resource.ts      list, get, create, update, bulk, remove for every resource (SQL from the definitions only)
src/api/app.ts           routes, sign-in, roles                   src/api/validate.ts   field checks
src/api/page-info.ts     reading a company's home page            src/api/sqlite-db.ts  local SQLite behind the D1 seam
src/web/screens.tsx      the generic list, edit and create screens
src/web/inputs.tsx       one input per field kind                  src/web/behaviours.tsx the controllers' form logic
```

Tests are in `../test/admin/`. `npm run verify` runs the typecheck, the tests and the screens' build.

## Before prod

- Verify Access's signed token (`Cf-Access-Jwt-Assertion`), not only the email header.
- Serve the screens from the same Worker, behind Access.
- Add import, and the batch link tools (architecture file 5.2).
