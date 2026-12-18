# Yuveganlife: design

How the site looks and how its one stylesheet is built. The owner chose the "Open air" opening for the top pages and the articles; the study of the three directions that led there is kept at the end.

## Site-wide styles (`assets/css/site.css`)

Since 2026-12-14 every page uses one stylesheet, `assets/css/site.css`, in these parts, in this order: fonts; colours and sizes; base (page, type, links, hover and focus, helpers, buttons, fields, chips, crumbs); header; photo openings (the frame, title, credit and glass pills that the home photo and the top pages share); home photo; home sections; top-page openings (with the About body); articles; the left menu; directory (Food, Lifestyle, Services); tables; places (World, Canada, provinces, cities); resources; business, product and type pages; small pages (search, submit, 404); footer; print. Each part has one rule per thing it styles: first the rules for every screen width, then one block per width (wider ones first).

Since 2026-12-15 the stylesheet holds no rules that no page uses, and no rule that a later rule always overrides. When a page changes, its leftover rules go too. A second pass the same day (the "Clean up" copy, see `simplify-review-2026-12-15.md`) removed what the first had left: shared parts written twice are one rule each, settings that were page-class rules are custom properties or modifiers on the part itself (the top-page hero, the clear header), and the article opening, notes and web link lists no longer need a class that undoes their own base rules.

### Page classes

Each page's `<body>` names its template, once: `page-home`, `page-about`, `page-blog`, `page-world`, `page-resources`, `page-directory` with `page-food`, `page-lifestyle` or `page-services`, `page-article`, `page-type` (product types), `page-service` (service pages), `page-detail` (companies, products, stores), `page-links` (resource link pages; `page-entities` added on the table pages), `page-place` with `page-country`, `page-province` or `page-city`, `page-postcat`, `page-search`, `page-submit`. Two more are switches, not templates: `cover-top` (the clear header over a cover photo) and, on the articles, `oa-no-line` and `oa-intro` (the opening fade). The dropped category pages (`product-cats/`, `service-cats/`, `resource-cats/`) keep their old classes.

### Colours and sizes

Every colour and size is named once, in the `:root` at the top of the stylesheet. Rules use the names, never the values; print too, with `--print-ink` #000000, `--print-line` #999999 and `--print-fill` #EEEEEE.

| Name | Value | Used for |
|---|---|---|
| Mist `--mist` | #FAF9F6 | page background, the solid header |
| Paper `--paper` | #FFFFFF | white: search fields, boxes, white titles on photos |
| Aubergine `--aubergine` | #302438 | text, dark buttons, the footer |
| Slate `--slate` | #6A606D | quiet text: dates, counts, credits |
| Verbena `--verbena` | #684581 | links, the focus ring, the current page |
| Lilac `--lilac` | #EEE8F1 | soft fill: chips, table heads, the current menu item |
| Pollen `--pollen` | #F0C24A | hover and focus in the dark footer |
| Rose `--rose` | #A8385E | closed listings |
| Hair `--hair` | #DDD6DE | thin lines |
| Field `--field` | #A197A5 | field outlines, the line under the header |
| Rust `--rust` | #914332 | the live site's brown: the hover colour everywhere (`--hover`) |
| `--focus` | Verbena | the 3px focus ring; dark areas set it to Pollen, the clear header to its ink |
| Steel `--steel` | #9095A7 | the live site's grey: Services header words and title |
| Linen `--linen` | #F3F1EE | web link boxes, table stripes |
| Heather `--heather` | #C9B8D3 | the bars on the Food, Lifestyle and Services maps |
| Scrollbar `--scrollbar` | #B2A4B8 | scrollbar thumb |
| Track `--track` | #EFECF1 | the track of the sideways scroll bar under wide tables |
| Sky `--sky` | #9DB4D8 | the home sky, shown until the summit photo loads |

See-through colours and shadows:

| Name | Value | Used for |
|---|---|---|
| `--glass` | white at 66% | the glass pills on photos (home cities, top-page first links) |
| `--glass-edge` | white at 85% | their bright top edge |
| `--glass-line` | Aubergine at 16% | their outline |
| `--search-line` | Aubergine at 14% | the outline of the home search box |
| `--flag-line` | Aubergine at 18% | the hairline round each flag |
| `--line-dark` | Mist at 16% | thin lines on Aubergine: the home cities band, the footer |
| `--pill-line-dark` | Mist at 42% | the outline of the newsletter pill in the footer |
| `--cover-line-white`, `--cover-line-steel` | white at 60%, Steel at 70% | the Search outline on a clear header over a photo |
| `--veil`, `--viewer` | Aubergine at 60%, 96% | behind the photo viewer, and the viewer |
| `--shadow-search` | 0 14px 32px -14px, blue at 42% | under the home search box |
| `--shadow-menu` | 0 20px 44px -20px, Aubergine at 38% | under the Directory panel |

- **Fonts:** `--sans` Archivo, `--serif` Literata.
- **Sizes:** page column `--max` 1280px; side margin `--margin` clamp(16px, 4vw, 48px), 22px on phones; header `--header-h` 61px plus its 1px line (63px plus line under 900px); `--cover-h`, the header with its line: how far a cover photo runs up under the clear header; space above and below a section `--section` 88px (64px under 900px, 52px under 600px); `--below-header`, the header plus 24px: where a jump link lands and where the left menu sticks; `--title-list` clamp(22px, 2vw, 26px), the titles with a count above lists (types, countries, search result groups).
- **Motion:** `--slide` .34s cubic-bezier(.2, .7, .2, 1), the header sliding away and the left menu moving with it.
- **Corners:** `--pill` 999px (pills and round buttons); `--radius-menu` 14px (the Directory panel); `--radius-field` 8px (fields, the phone menu button, Directory panel items); `--radius` 6px (boxes: charts, notes, the About box, left menu items); `--radius-box` 5px (web link boxes, table rows); `--radius-photo` 4px (the About side photo); `--radius-sm` 2px (flags, map bars, the focus ring).

### Home and top-page openings

- **Home:** the summit photo fills most of the first screen; the headline, intro, search and city pills sit on its left in Aubergine. The credit sits under the photo, right-aligned.
- **Top pages (Open air):** the photo carries the title, intro and first links. The words sit low, 50px above the foot of the photo (About 56px, Articles 90px); under 900px About and Lifestyle move them to the top. Titles are white, Services Steel (the header ink, `--cover-ink`). About's motto is white too. What follows the opening starts 32px under the credit on every top page, World included.
- **Page settings, not page rules:** each top page sets its photo in the hero's `style` attribute: `--oa-pos` (and `--oa-pos-narrow` under 900px) for the crop, `--oa-ground` for the colour shown until the photo loads, `--oa-foot` for the space under the words (About 56px, Articles 90px), `--oa-align` for the words' alignment (About: right). Modifiers on the hero: `oa-hero--right` (the words in the right column: About, Services), `oa-hero--top` (the words at the top of the photo under 900px: About, Lifestyle), `oa-hero--veil` (a 10% white layer: Resources).
- **Shared with Home:** the home photo and the top-page hero share the frame (the words on the photo, the page sliding up under the clear header, clicks passing through the photo, the slow drift on scroll), the title size (clamp 44 to 72px, 36px on phones), the credit (Archivo 12px Slate, right-aligned; the article credits and the About caption use the same type) and the glass pills.
- **Glass pills:** the home city links and the top pages' first links are one design: `--glass` fill, `--glass-edge` top edge, `--glass-line` outline, 40px tall. On hover they turn white with a rust outline.

### Header

- **The bar:** sticky at the top of every page, Mist, 62px tall with its 1px Field line (64px under 900px), no shadow. Its content sits on the page column.
- **The name:** the Aubergine tree (34px tall; 30px under 900px, 29px under 600px) and "yuveganlife" in Archivo at 125% width, weight 600, 21px (19px under 900px). Rust on hover.
- **The menu:** Directory, World, Articles, Resources, About, then Search. Archivo 15px, weight 500, Aubergine, 125% width on laptop. Rust on hover; the current page is underlined in Verbena (2px, 8px below the words). Search is a pill with a Hair outline, 34px tall on laptop, and only its icon under 900px.
- **Directory:** a button, not a page. On laptop it opens a white panel, at least 230px wide with 14px corners, listing Food, Lifestyle and Services with their counts in Slate; Lilac on hover and for the current page. In the phone menu the three are always listed, indented under Directory.
- **The phone menu (under 900px):** the Menu button opens a full-screen Mist list, with words at 28px and Directory's three links at 21px.
- **Slides away:** the bar slides up while you read down the page and comes back on the first scroll up; the pinned left menu moves with it.
- **Clear over a cover photo (Home and the top pages):** at the top of the page the bar has no fill and no line. The name, menu words and Search outline take the header ink: white as on the live site, or Steel on Services, where white disappears on the corn leaf (there the current-page line and focus ring are Verbena). A tree in the same ink replaces the Aubergine one. Hover is rust; only the name keeps the ink when pointed at. The clear bar only sets the header's own colours (`--header-ink`, `--header-mark`, `--focus`), so it needs no hover rules of its own. After 8px of scrolling, or with the phone menu open, the bar is solid again.
- **Jumps:** a link to a place on the page (the left bar, `food.html#snacks`, an article's contents) lands 24px under the header (`--below-header`). "Clear filters" lands just above the left bar.
- **Hover:** the site-wide hover (see Hover below); the current item in the Directory panel stays Verbena.
- **Small cases:** on the articles there is no line under the bar at the top of the page; on Home the header Search hides while the photo's own search is on screen; without JavaScript the bar is always solid and Directory's three links sit in the row.

### Hover

One set for the whole site, through one name, `--hover`, which is rust:

- **Links, menu words, Search, the Directory panel and sort buttons** turn rust. Name links (Aubergine, with no line until pointed at: titles, names, list entries) get an underline on hover and keyboard focus: the font's own line on names and titles, a 1px line in running lists.
- **Filled buttons, chips and web link boxes** fill with rust, with white text. **Outline pills** (the photo pills) take rust on their outline.
- **Keyboard focus** looks the same as hover, with the 3px `--focus` ring.
- **Dark areas** set their own `--hover` and `--focus` once: the footer is Pollen yellow; the home page's dark "Vegan by city" band keeps white text with an underline and a Pollen ring; the photo viewer's ring is Pollen. No page has a hover colour rule of its own. Company, product and store pages show their place, website and social links without a line until pointed at (one rule in the Links part).
- **Kept as they are:** current-page links (underlined in Verbena), the skip link, and the light button on dark backgrounds (Pollen fill).

### Words on the pages

- **The name:** "Yuveganlife" in text; lowercase "yuveganlife" only in the logo; never "YuVeganLife".
- **Category and group names** in sentence case ("Supplements and vitamins", "Animal services"), the Services groups included.
- **Menu names:** World (not Cities), Articles (not Blog; the address stays `posts.html`).
- **Photo credits:** what the photo shows, then where: place, city, BC, Canada; no year; no full stop at the end; Archivo 12px Slate under the photo. The owner's own photos carry no name.

### Articles

- **Opening:** the photo first, then the title and the date line, centred. The photo is shown whole, never cropped, in its own shape: `po--wide` (full width of the page column, credit right-aligned) or `po--square` (460px square, credit centred). No card, no shade, nothing over the photo. On the articles the header has no line at the top of the page.
- **Title:** Archivo at 125% width, weight 400, `clamp(32px, 2.7vw, 38px)` (28px on phones). Each line is shorter than the one above: the breaks are set by hand in the page (`br.po__br`, plus `--desktop` and `--tablet` breaks for the two longest titles), used from 820px; narrower screens balance the lines. Three lines at most on desktop.
- **Slow fade:** with `oa-intro`, everything waits until the photo has loaded, then fades in, in the owner's timing: photo from 0.2s (1.6s long), header 1.6s, title and credit 1.7s, date line and text 2.4s. Off when the visitor asks for less motion.
- **Text:** Literata 19px (18px on phones), line height 1.65, lines at most 66 characters, in a 760px column; headings in Archivo; list markers Verbena. What follows the opening starts 48px under the credit (32px under 900px).
- **Inside the text:** photos in a 1px Hair frame that open the photo viewer (Aubergine at 96%, Pollen focus ring, caption and previous/next); charts in a white box with 6px corners, a legend and a "data" switch that shows the numbers as a table; tables as described under Tables.
- **After the text:** a Hair line, then "Comment on this article" with a quiet button to Yuveganlife’s Facebook page (to be pointed at the article’s own post); then "Share this article": Copy link, Email, Facebook, X, LinkedIn, Print as quiet outline buttons; then the white About box with the tree; then previous and next, each with a Hair line above.
- **Articles page (`posts.html`):** one list, newest first: the newest large on top, the rest in two columns. The type filters (photo pills and left menu) show a white status line with the filter chosen.

### Left menu

- A 200px column to the left of the main list (180px under 1100px), 48px apart (32px under 1100px). It sticks 24px under the header (`--below-header`) and moves with the header when it slides.
- A small Slate heading (Archivo 13px, weight 600), then links in Archivo 14px, at least 44px tall, with their counts in Slate at the right. White on hover; the current item is Lilac and bold. Sub-lists are indented 12px.
- On place pages the country and its province read as one path, with no gap. On city pages the city stays highlighted and the section in view is only bold.
- Under 900px the menu becomes a white button with 8px corners that opens the list in place.

### Directory: Food, Lifestyle, Services

- **Opening:** the Open air photo (see above). Under it, the left menu and the main column.
- **Column map**, shown until something is searched or chosen: three columns from 1100px (two from 700px). Each category is a plain heading, not a link, with a 3px Heather bar under it as long as its number of products; the bar turns rust on hover, and when the category is opened by its anchor (`food.html#snacks`). Under it its types in Slate, comma-separated, with a "+2 more" button for the rest.
- **Results:** grouped by type, each group titled with its count (`--title-list`) and the category in grey at the right. Each row: the name (Archivo 18px, weight 500), the maker and country (Slate 14px, links without a line), then the chips; side by side from 1100px, in a 4 : 3 : 5 split.
- **Marks:** "Fully vegan" is a yellow V seal; closed listings say Closed in Rose, and their names turn Slate.

### Tables

- **Listing tables** (product types, services, table resource pages): Archivo 16px (15px with many columns), a Lilac heading row in 14px (13px with eight columns), body text in Slate, every other row in Linen, rows with 5px corners. Every cell stays on one line; a wide table slides sideways, with the first column fixed on desktop and its own scroll bar kept in view at the foot of the screen (Scrollbar on Track). Headings are sort buttons, with Slate arrows that turn rust on hover and on the sorted column.
- **Product type tables** show the prod columns, in prod's order, for one product or fifty, never added columns: Food: Brand, Product Name, Country, Vegan, Organic, Non-GMO, Gluten-Free. Lifestyle: Brand, Product Name, Country, Vegan, Organic, Cruelty-free, Packaging. Brand opens the company, Product Name the product.
- **Tables in articles:** a white box with a Hair outline and 6px corners, Archivo 15px, a Lilac heading row; on phones the first column stays in place.

### Places: World, Canada, provinces, cities

- **World:** the Open air photo; the list starts 32px under the credit. Countries with their flags (4:3, 2px corners, a hairline round them) and counts; their provinces and states, each with its cities in a running list.
- **Canada, provinces and cities** open like the company pages (no photo): the name with its flag, then a line with the counts ("383 vegan listings in 95 cities"). The left menu holds the path (World, the country, the province) and the sections.
- **City pages:** grouped by group, then type, then names, with the live site's wording; Animals first, then Veganism. Each group has a title (`--title-list`); each row has the type in Slate on the left (240px) and the names in up to three columns on the right, with Hair lines between rows. No list repeats another.
- **Province pages:** the same rows, made from their cities, with the city in grey after each name. The cities themselves are only in the left menu.
- A find box (560px) sits above the list on city, province and web link pages.

### Resources

- **Resources page:** the Open air photo with its 10% white layer; the topics in three columns, like the directory maps. With one topic chosen, its list is as wide as the find box.
- **Web link pages** (the model is `resources/aigc-tools.html`): no path line above the title; groups with titles in Archivo 21–24px; the links as wrapping boxes, as on the live site, not columns: Linen fill, Hair outline, 5px corners, Archivo 16px; they fill with rust, white text, when pointed at.
- **Table resource pages** (organizations and the like) are separate pages, using the listing tables.

### Company, product, type and service pages

- **No photo opening:** these pages open like `canada.html`: the name in Archivo at weight 400, `clamp(38px, 4.2vw, 56px)`, 52px under the header (32px under 900px).
- **Company, product and store pages:** next to the name, the "Fully vegan" seal as a white pill (Lilac on hover), linking to the criteria article. Then two columns, 7 : 5: a list of facts (labels in Slate 15px in a 190px column, values in 17px, Hair lines between) and the white Visit box: the website, then Connect with the social links, then "Reviews and map on Google" last, only where prod has a Google link. Below: sections such as "Products 4" with their count, and on product pages "Buy from retailers" and "More from" the maker.
- **Type and service pages:** the name with its count in Slate ("(6 products)"), and under it the way back in Slate: "Food / Ready-to-eat foods", which open Food, the second filtered to that category. Then the listing table. On food type pages, a place is kept above the table for a future nutrition panel; nothing shows until it has content.
- The dropped category pages (`product-cats/`, `service-cats/`, `resource-cats/`) are left as they were.

### Small pages

- **Search:** a 980px column; results in groups with counts, each result a title (Archivo at 125% width, 18px, weight 600) and a line of text, with Hair lines between.
- **Submit:** the form in a 640px column, the note above it as wide as the page.
- **404:** a short list of big links (Archivo at 125% width, 24px).

### Footer

- Aubergine, with Mist text and lines in `--line-dark`; Pollen on hover and focus.
- Left: the tree and name (linking home), the italic Literata motto in Lilac, the "made in" line, and the newsletter pill (Mist outline, 44px tall), which opens the Substack page in a new tab.
- Right: four lists, Explore, Read, About, Follow (two columns under 1100px, one on phones).
- The bottom row is one line on the left: the copyright and the photo line.

### Print

Articles and listings print in black on white (`--print-ink`, `--print-line`, `--print-fill`), without the header, left menu, footer, share, previous and next, the About box, find boxes and buttons.

## Background: three directions for the top-page openings (December 2026)

Folder at the time: `new site design resign Best So far - Mock frontend-design` (a copy of "Best So far - Larger Pic"). This folder, "simplified new mockup design", is a copy of its "Clean up" version (2026-12-15).
Mockups: About and Services in each direction. The rest of each page (the About text, the Services list and filters) is unchanged, so the comparison is about the opening.

### The problem

On the live site and in Larger Pic, every top page and blog article opens the same way: a photo band that carries no words, then a plain title below it. The photos are good and personal (all taken by the owner, with a place for each), but they do no work. Nothing on the first screen tells you what the page holds or what you can do on it, and every page looks like every other.

### Subject, audience, job

- **Subject:** Yuveganlife, a one-person vegan information site and world directory made in British Columbia, illustrated only with the owner's own photographs of plants, animals and places.
- **Audience:** vegans and the vegan-curious looking for a business, a product, a guide or a story.
- **Job of a top page's opening:** say what the page holds, in numbers and in plain words, and give the first action (search, browse a group, read), with the photo as part of that message, not above it.

### Fixed by the owner (all three directions keep these)

- Photos in their own colours: no dark shade, no wash, no blur over them. Aubergine text.
- Every photo kept; cropping allowed. Credits name the place, without the year.
- Existing wording kept. New words are only plain facts from the site's own data (counts, group names).
- Pages open by double-click. No new fonts: Archivo (variable width 62–125%, weight 100–900) and Literata (roman and italic).

### Direction 1: Open air (the photo is the page)

The homepage's summit hero, carried to every top page. A tall photo fills most of the first screen, and the title, intro and first actions sit straight on its calmest part. Each page uses the photo with the most open space (About: the geese in the sky; Services: the corn leaf, which is soft and bright all over).

```
+------------------------------------------------------------------+
| header                                                           |
+------------------------------------------------------------------+
|  PHOTO, full width, about 60% of the screen                      |
|                                                                  |
|  Services                                   (calm part of photo) |
|  1,181 vegan businesses and organizations…                       |
|  [ search ......................... (Search) ]                   |
|  (Manufacturing 376) (Food services 240) (Animal services 124)   |
+------------------------------------------------------------------+
  credit, right                                                     
  list and filters as now                                          
```

- **Colour:** Aubergine #302438 text, Mist #FAF9F6 page, Paper #FFFFFF search field, glass pills rgba(255,255,255,.66) with a 1px white inner edge, Verbena #684581 for hover.
- **Type:** Archivo at 125% width, weight 400, the homepage headline style; intro in Archivo 112% width; body stays Literata.
- **Memorable thing:** the photo itself, as large as on the homepage, with the page's own message on it.
- **Blog articles:** the lead photo full width at the same height, with the title on it only when the photo has open space; otherwise the title sits below as now.

### Direction 2: Dyed by the photo (colour from the photo)

Each top page takes its colour from its own photograph. The opening is a field of that colour holding a big title, the intro and the actions; the photo sits beside it and dissolves into the same colour at its edge, so photo and page read as one surface. Every top page gets its own colour, so the site stops looking the same everywhere: Services is corn-leaf green, About is the pale sky of the geese photo, and later Food would be chard green, Resources verbena purple, Cities sunflower-sky blue.

```
+-------------------------+----------------------------------------+
| COLOUR FIELD (sampled)  | PHOTO, fades into the field at its     |
|                         | left edge (a fade to its own colour,   |
| Services                | not a shade)                           |
| (condensed, very big)   |                                        |
| 1,181 vegan businesses… |                                        |
| [ search ....... (Search) ]                                      |
| Biggest groups: Vegan Manufacturing 376, Vegan Food Services 240 |
+-------------------------+----------------------------------------+
```

- **Colour (per page, sampled from the photo):** Services field #CBEF5E (corn leaf); About field #C4CAD6 (the geese photo's sky). Aubergine #302438 text on both (contrast over 9:1). Paper #FFFFFF search field. Aubergine buttons.
- **Type:** the title in Archivo at 68% width, weight 760, very large (up to 150px): a tall, poster-like word that fills the colour field. Intro in Literata. This is the one place the type gets loud.
- **Memorable thing:** the colour. Each page announces itself by colour before you read a word.
- **Blog articles:** the article header on a field sampled from its lead photo, title in the same condensed style (smaller), photo beside it.

### Direction 3: Index first (the contents are the opening)

The opening is the page's own contents, set as one large flowing sentence of links with their counts. Services opens with every service group, largest first, so the first screen is already the directory. About opens with the site in numbers, as a sentence, each number a link to where it leads. The photo becomes a portrait plate beside the index, with its credit as a proper caption.

```
+--------------------------------------------------+---------------+
| Services                                         | PORTRAIT      |
| 1,181 vegan businesses and organizations…        | PHOTO (4:5)   |
| [ search ............................ (Search) ] |               |
|                                                  | caption       |
| Vegan Manufacturing 376, Vegan Food Services 240,|               |
| Animal Services 124, Veganism Services 124,      |               |
| Vegan Media and Publishing 101, … (all 25 groups)|               |
+--------------------------------------------------+---------------+
```

- **Colour:** Paper #FFFFFF page (brighter than Mist, so the plate photo pops), Aubergine #302438 text, Leaf #2F6E5E (a darker cut of the logo's #549D8B, 6:1 on white) for the counts, Hair #E4DFE6 for the one rule under the index.
- **Type:** the index in Archivo at 100% width, weight 300, 30–44px, counts in weight 600 Leaf green with lining figures. The title is quieter than in the other two (Archivo 125%, 44px), because the index is the headline.
- **Memorable thing:** the big running index; you read the whole page's contents in one glance.
- **Blog articles:** the title, then "On this page" set as the same big running index of section names, with the lead photo as a plate beside it.

### Review against the brief (what changed after a second look)

- Direction 3 first used a column list with numbered rows. The groups are not a sequence, so numbers would be decoration: changed to a flowing sentence sorted by size, with the count after each name.
- Direction 2 first used a solid aubergine block with white text. That is close to the generic dark block with one bright accent and does not come from the photo: changed to colour sampled from each photo, so the colour carries meaning (it is the photo's own).
- Direction 1 first put the text on a frosted white panel. The owner rejected washed-out photos on the homepage: dropped the panel and chose photos with open space instead.
- No all-caps labels, no labels above headings, no middle-dot strings, no arrows added to links.
