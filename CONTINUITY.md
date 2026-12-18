# Continuity

## Current state
- Architecture decisions live in `legacy-static-web-site-redesign/architeture design discussion.html` (summary in that folder's `CLAUDE.md`).
- `experiments/admin/`: trial of the admin app with react-admin over one generic Hono API on a local D1; 11 tests pass (`npm run verify`). See `experiments/admin/README.md`.
- `experiments/`: trial of the Vancouver city page built with Hono SSG + JSX in TypeScript. Matches the approved sample; 12 tests pass (`npm run verify`). See `experiments/README.md`.

## Decisions
- 2026-12-17: build with Hono SSG and JSX templates in TypeScript, on GitHub Actions (replaces own `build.cjs`). Reason: same shape as the Jmix controller-per-page build without the localhost crawl; escaping by default like Thymeleaf `th:text`; same Hono as the admin app and `/api`.
- 2026-12-17: two D1 databases from the start (content for the build, users for `/api` only); skip empty builds via a `changes` log; partial builds later with incremental snapshot reads. Reason: the build never sees personal data, an export or import of one never blocks the other. Recorded in the architecture file, sections 4.7 and 6.6.

## Gotchas
- Node 24 runs `.ts` directly but not `.tsx` (type stripping has no JSX): run the build and tests with `tsx`.
- Hono JSX types `tabindex` as a number: write `tabindex={-1}`.
- Admin API trusts the `Cf-Access-Authenticated-User-Email` header: fine locally, but prod must verify Access's signed token (`Cf-Access-Jwt-Assertion`) too, and keep `workers_dev` off.
- Page names must use the Jmix slug rule exactly (`experiments/src/site/address.ts`): no collapsing of repeated hyphens; 80 prod pages depend on it.


## Log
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
