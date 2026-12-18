# Continuity

## Current state
- Architecture decisions live in `legacy-static-web-site-redesign/architeture design discussion.html` (summary in that folder's `CLAUDE.md`).
- `experiments/database-migrations/`: the content database. Migrations 0001 (legacy schema from the newest MySQL dump) and 0002 (admin roles and change log); `npm run migrate` builds the local SQLite file `out/yuveganlife-content.sqlite` (3 MB, 2 s). See its README.
- `experiments/admin/`: the 30 Jmix screens rebuilt with react-admin over one generic Hono API on that database, keeping Jmix's defaults, checks, delete rules, linked tables, optimistic lock and screen logic. See `experiments/admin/README.md`.
- `experiments/`: the new-design site with Hono SSG + JSX: the Vancouver city page, and articles as Markdown files in `content/posts/` (16 moved from the design). See `experiments/README.md`.
- Tests live in `experiments/test/<package>/` (the city page's first tests still in `experiments/src/test/`). A Stop hook (`.claude/settings.json` at the repo root) runs `npm run verify` in each changed package when Claude finishes a reply.

## Decisions
- 2026-12-18: the content database keeps the legacy table and column names (lowercased) for now. Reason: the admin and the build line up with Jmix; renames can come as later migrations. Places trimmed by rule PL-1 (`experiments/database-migrations/src/places.ts`).
- 2026-12-18: articles are Markdown files in the repo, named by page name, with ids picked by `npm run new-post`, not database rows. Reason: no row needed to start writing, previews on refresh, links to site pages checked by page name. Owner to confirm before it goes in the architecture record.
- 2026-12-17: build with Hono SSG and JSX templates in TypeScript, on GitHub Actions (replaces own `build.cjs`). Reason: same shape as the Jmix controller-per-page build without the localhost crawl; escaping by default like Thymeleaf `th:text`; same Hono as the admin app and `/api`.
- 2026-12-17: two D1 databases from the start (content for the build, users for `/api` only); skip empty builds via a `changes` log; partial builds later with incremental snapshot reads. Reason: the build never sees personal data, an export or import of one never blocks the other. Recorded in the architecture file, sections 4.7 and 6.6.

## Gotchas
- Node 24 runs `.ts` directly but not `.tsx` (type stripping has no JSX): run the build and tests with `tsx`.
- Hono JSX types `tabindex` as a number: write `tabindex={-1}`.
- Admin API trusts the `Cf-Access-Authenticated-User-Email` header: fine locally, but prod must verify Access's signed token (`Cf-Access-Jwt-Assertion`) too, and keep `workers_dev` off.
- The dump's country flags are `??`: rebuild them from `emojiU` (done in the migration); other 4-byte characters looked fine.
- `experiments/admin/src/shared/resources.ts` was generated once from the Jmix sources and is now edited by hand: don't regenerate it over hand edits.
- Page names must use the Jmix slug rule exactly (`experiments/src/site/address.ts`): no collapsing of repeated hyphens; 80 prod pages depend on it.


## Log
- 2026-12-18: legacy MySQL data moved into `experiments/database-migrations` (local SQLite); admin rebuilt on it with the Jmix screens' features; articles prototype (Markdown, preview, checked links) in `experiments/`. Verify hook set up.
- 2026-12-17: Hono SSG city page trial in `experiments/`; architecture record updated with the build-tool decision.
- 2026-12-17: owner confirmed BR-1 (a business with company + store page counts once in a city total); added to `Docs/REQUIREMENTS.md`, tests named BR-1.
- 2026-12-17: admin trial built in `experiments/admin/`; record updated (5.1 trial result, Enterprise Edition not needed; backup `claude-notes2/discussion-before-admin-trial.html`).
- 2026-12-17: recorded the admin app: react-admin over one generic Hono API, links management, batch import and export (architecture file 5.1, 5.2; backup `claude-notes2/discussion-before-react-admin.html`).
- 2026-12-17: added Resend as the free email choice, with a comparison table (architecture file 12.3, 13, 16; backup `claude-notes2/discussion-before-resend.html`).
- 2026-12-17: added Cloudflare Email Service for login codes (recommended, sender login@mail.yuveganlife.com) to the architecture file 12.3, 13, 16; backup `claude-notes2/discussion-before-cloudflare-email.html`.
- 2026-12-17: hearts on business, product, city, recipe, article and resource pages; favourites keep kind + ID (architecture file 4.2, 8.5, 12.1, 12.3; backup `claude-notes2/discussion-before-hearts.html`).
- 2026-12-17: recorded the user portal inside the site, replacing the full PWA (architecture file 12.1, 12.3; backup `claude-notes2/discussion-before-user-portal.html`).
- 2026-12-17: recorded the R2 snapshot approach as an alternative to try in prod (architecture file 6.7; benchmark `experiments/tools/bench-snapshot.ts`; backup `claude-notes2/discussion-before-r2-snapshot.html`).
- 2026-12-17: recorded two databases, skipping empty builds and incremental snapshot reads (architecture file 4.7, 6.6; backup in `claude-notes2/discussion-before-user-database.html`).
