# Trial: Hono SSG city page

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

## How it fits together

```
src/data/vancouver.json   listings taken from the approved sample (stand-in for D1)
src/data/source.ts        where data comes from; D1 replaces the JSON later, templates don't change
src/site/address.ts       every page address: slug rule copied from Jmix, folder vs clean links
src/site/city.ts          city page rules as plain functions: sections, order, counts, title
src/templates/            Layout (head, header, footer) and CityPage, in JSX
src/app.tsx               one Hono route per page kind; ssgParams lists which pages exist
src/build.ts              toSSG() writes every route to dist/, then copies the design's assets
src/dev.ts                the same app as a local server
tools/                    the one-off script that made vancouver.json from the sample
```

`admin/` is a separate trial: admin screens with react-admin over one generic Hono API on a local D1 (see `admin/README.md`).

The trial covers one page kind only. Not in it yet: D1, the Chinese site, images and hashed asset names, other page kinds, sitemaps and search data.
