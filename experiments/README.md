# Trials: the new site, the content database, the admin app

| Folder | What |
|---|---|
| `.` (this one) | The new-design site with **Hono SSG and JSX templates**: the Vancouver city page and the articles |
| `database-migrations/` | The content database: migrations, and the legacy MySQL data moved into a local SQLite file for prototypes and tests (see its README) |
| `admin/` | The Jmix admin screens rebuilt with react-admin over one generic Hono API, on that database (see its README) |
| `test/` | The tests of all three: `test/site/`, `test/database-migrations/`, `test/admin/` (the city page's first tests are still in `src/test/`) |

A hook checks the work: after Claude edits files here, `npm run verify` runs in each changed package before it finishes (`.claude/settings.json` at the repo root).

## The site

The new-design Vancouver city page (`world/canada/british-columbia/vancouver.html` in `legacy-static-web-site-redesign/simplified new mockup design/`), built from data with **Hono SSG and JSX templates in TypeScript**, as decided on 2026-12-17 (see `architeture design discussion.html`, section 6.3).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Once, after checking out |
| `npm run build` | Writes `dist/` with links like the samples (relative, `.html`): open `dist/world/canada/british-columbia/vancouver.html` by double-click |
| `npm run build:clean` | Writes `dist/` with clean root links as on prod (`/orgs/folke`); needs a web server |
| `npm run dev` | Live preview on http://localhost:4300/ from the same app: save a template, refresh |
| `npm test` | Escaping, page addresses, city rules, and the built page against the approved sample |
| `npm run verify` | Typecheck, tests and build |
| `npm run new-post -- "Title" --category vegan-info` | Starts an article (see below) |
| `npm run check-posts` | Checks every article: header, links to site pages, photos |

## Writing an article

Before, an article needed a product type row in Jmix first, just to get its id. That id then named the hand-written template (`zpost910.html`, Thymeleaf with the site's CSS classes) and the photos (`post910.webp`), and the date shown was the row's creation date.

Now:

1. `npm run new-post -- "12 Vegan Bakeries in Vancouver" --category vegan-info` makes `content/posts/12-vegan-bakeries-in-vancouver.md`. It holds a header (the next free id, today's date, `status: draft`) and a short example text.
2. `npm run dev`, then open http://localhost:4300/posts. The list shows every article, drafts included, with what each still needs. Open one, edit the `.md` file, refresh.
3. Write in the article format (`src/blog/markdown.ts`):
   - `## headings` become "On this page";
   - `**bold**`, `- lists`, `[links](https://…)`, photos `![alt](file.webp "caption")`;
   - tables and charts can be HTML blocks.
4. Link a site page by its page name: `[[org:folke]]`, `[[store:etsy]]`, `[[product-type:oat-milk]]`, `[[resource:vegan-recipes]]`, `[[post:fall-updates-are-here]]`. The link is checked against the content database, filled in with the page's name, and written for the page's link style.
5. Photos go in `content/posts/images/`: `<image>-1600.webp`, `-900.webp`, `-s.webp`, named by the `image:` header field.
6. Set `status: published`. The build refuses a published article with a broken link or a missing photo; a draft never reaches the build.

The file name is the page's address, so a new title never breaks links. No database row is needed. The 16 existing articles were moved from the approved design (`npm run import-posts`): they keep their old ids, photos and addresses.

## How it fits together

```
src/data/vancouver.json   listings taken from the approved sample (stand-in for D1)
src/data/source.ts        where data comes from; D1 replaces the JSON later, templates don't change
src/site/address.ts       every page address: slug rule copied from Jmix, folder vs clean links
src/site/city.ts          city page rules as plain functions: sections, order, counts, title
src/templates/            Layout (head, header, footer) and CityPage, in JSX
src/blog/                 articles: the header, the text format, site links, checks, reading content/posts
content/posts/            the articles, one Markdown file each
src/app.tsx               one Hono route per page kind; ssgParams lists which pages exist
src/build.ts              toSSG() writes every route to dist/, then copies the design's assets
src/dev.ts                the same app as a local server
tools/                    the one-off script that made vancouver.json from the sample
```

The trial covers city pages and articles. Not in it yet: D1, the Chinese site, images and hashed asset names, other page kinds, sitemaps and search data.
