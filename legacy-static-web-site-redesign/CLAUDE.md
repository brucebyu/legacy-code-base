# Yuveganlife site redesign

Redesign of the prod site https://yuveganlife.com. The owner writes the site name "Yuveganlife" (lowercase only in the logo, never YuVeganLife).

## Notes from earlier work

`claude-notes/` and `claude-notes2` holds the notes Claude kept while working on this site in `D:\Documents\Codex Workspaces\yuveganlife-project` (copied 2026-12-16). Each file is one decision or preference of the owner. The list below is loaded at the start of every session; open a note when its topic comes up.

@claude-notes/MEMORY.md

- Folder names in the notes (for example "new site design resign Best So far - Mock frontend-design", "my current site") are in `D:\Documents\Codex Workspaces\yuveganlife-project`, unless the owner has copied them here.
- When the owner confirms or changes a decision, update the matching note in `claude-notes/` (and its line in `claude-notes/MEMORY.md`) rather than adding a duplicate.

## Architecture

The architecture discussion and its decisions are in `architeture design discussion.html` (file name spelled as the owner wrote it). Read it before advising on hosting, data, builds, search, languages, news or accounts. Update it only when the owner asks to record something; keep the decisions table, the sections, "Ideas considered and changed" and the open questions in step with each other.

Decided so far, in short: Cloudflare D1 for data, as two databases from the start (content, read by the build; users, used only by `/api`); an online admin app behind Cloudflare Access (react-admin over one generic Hono API, links management, batch import and export); pre-built static HTML rebuilt every 3 hours plus Build now, made with Hono SSG and JSX templates in TypeScript (decided 2026-12-17, replacing the own `build.cjs`); builds on GitHub Actions, skipping empty builds (partial builds later, with incremental snapshot reads); hosting on Cloudflare Pages, one project per language (`yuveganlife.com`, `zh.yuveganlife.com`, Simplified Chinese, read-only); dataset search, no Pagefind; news published automatically from trusted sources. Phase 1 = news aggregation and bilingual. Phase 2 = a user portal inside the English site (Sign in, Saved, Account; favourites in the user database, login with a login library; guests save on the device, added to the account at sign-in; manifest only, no service worker or offline pages; decided 2026-12-17, replacing the full PWA), recipes, health, Chinese submissions to be discussed.

## Working with the owner

- Discuss one step at a time; change the real pages only after the owner says yes. No mock-ups they didn't ask for.
- Desktop first.
