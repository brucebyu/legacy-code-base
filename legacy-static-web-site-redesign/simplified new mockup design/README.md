# Yuveganlife: the new site design

The redesigned Yuveganlife site, in the "Open air" style the owner chose in December 2026: each top page and article opens with a tall photo of the owner's own, carrying its title. The design, colours, sizes and how the stylesheet is built are in `DESIGN.md`; what is left to do on the live site is in `TODO.md`.

Every page opens by double-click; no server is needed. `tools/serve.cjs` is an optional preview server (`node tools/serve.cjs`, port 4200, or set PORT).

## What is here

- **Top pages:** `index.html` (home), `food.html`, `lifestyle.html`, `services.html` (the directory), `world.html`, `posts.html` (articles), `resources.html`, `about.html`; and `search.html`, `submit.html`, `disclaimer.html`, `404.html`.
- **Articles:** `posts/` (16), with their category pages in `post-cats/`.
- **Directory pages:** `product-types/`, `services/`, and the company, product and store pages in `orgs/`, `products/`, `stores/`.
- **Places:** `world/` (Canada, its provinces and cities, and a few cities elsewhere).
- **Resources:** `resources/`, the web link and table pages.
- **Dropped category pages:** `product-cats/`, `service-cats/`, `resource-cats/` are no longer part of the design. Nothing links to them; `TODO.md` lists the redirects that replace them.

These pages are samples: the owner updates their own templates from them to build the live site.

This copy ("… - Clean up") has the second clean-up of 2026-12-15: the four reviews listed in `simplify-review-2026-12-15.md`, with the result of each at the top of that file.

## Files

- `assets/css/site.css`: the one stylesheet for every page.
- `assets/js/site.js`: header, menus, sortable tables, the photo viewer, list filters, the article and Resources filters, copy link and print; also the small helpers search.js shares (`window.YVLkit`).
- `assets/js/search.js` and `assets/data/search-index.js`: the site search and the Food, Lifestyle and Services lists. search.js loads after site.js.
- List filters are set on their search box: `data-filter` (the list), `data-filter-noun` (what is counted, such as `place places`), `data-filter-scope` (a dropdown that shows one group), `data-filter-swap` (a block shown until something is typed).
- `assets/fonts/`: Archivo and Literata (both under the SIL Open Font License; see the `-OFL.txt` files).
- `assets/img/`: photos, flags and the tree logo.

Some links to businesses, products, places and resource lists still open the sibling "new site design redesign by Claude after Review" folder, so keep both folders side by side.

Photo size: Services (1018px wide), Cities (1575 × 500) and the article photos are shown somewhat larger than their real size on a laptop; the others are not.
