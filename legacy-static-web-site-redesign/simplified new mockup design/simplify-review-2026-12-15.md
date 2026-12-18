# Clean-up review, 15 December 2026

## Result (done in this "Clean up" copy, 15 December 2026)

Every finding below is done, except where this section says otherwise. Each step was checked by loading the owner's test pages (all top pages, the 16 articles, Canada, BC, Vancouver, the artisan-grains company and product, the conferences service page, the AIGC tools page; desktop width) from both folders side by side, and comparing every element's computed style, size and position, in the opening, scrolled, slid-away and hover states. Searches, filters, sorting, the menus and the photo viewer gave the same results in both.

**Your choices (A):** jump links land 24px under the header (1); World's list starts 32px under the credit like the other top pages (2); `posts.html?type=`, `?show=` and the two-row heading sort are removed (8).

**What changes on screen:**
- Jumps land 85px from the top, not about 170px. "Clear filters" lands where it did.
- World's list starts 8px higher.
- The bar under a wide table follows the table after filtering: the conferences page filtered to "poland" now fits, so the bar goes (3).
- Without JavaScript, the four notes read as normal text (5).

**Changed from the review after testing:**
- 26/28: `.submit-page .note { max-width: none }` is kept. It undoes the 980px search column; the review said it only repeated the default.
- 6: Articles (posts.html) and About keep the Literata preload: serif text shows within the first screen there (826px and 734px). About also preloads the italic for its motto. Product type pages drop the preload too: no serif text near their top.
- 31: the company and product link underline stays one rule for those pages, now in the Links part. Folding it into the shared hover lists breaks the cascade order. It sets no colour, so the one-hover rule holds.
- 34: `rank` now uses `score`. The two sorts stay separate: the directory lists businesses first when nothing is searched, and the site search puts closed businesses last.
- 38: what is counted and the Category dropdown are now attributes on the search box (`data-filter-noun`, `data-filter-scope`). The Resources block still re-runs the filter with an input event, the usual way.

**Left as they were:**
- 4: the phone layout of company and product facts (desktop first).
- 7: one search file per page, which is your generator's job, in the sibling folder.
- 9: the article fade script stays in the pages.
- 19: the two "hidden but read aloud" copies (they apply at different widths).
- The 80px header guess in site.js (the home search's visibility margin).
- `focusable` in `search-index.js` (a generated file).

**One small side effect:** over a photo, the line under "Directory" on Food, Lifestyle and Services now stays white while its panel is open and the pointer is elsewhere (for example, opened from the keyboard). It turned rust before; it still does on hover.

**Sizes:** site.css 1,191 → 1,154 lines (89.6 → 85.5 KB), site.js 429 → 416, search.js 394 → 351.

Four read-only passes over `assets/css/site.css`, `assets/js/site.js`, `assets/js/search.js`, `tools/serve.cjs` and the test pages (all top pages, the 16 articles, Canada, British Columbia, Vancouver, artisan-grains company and product, the conferences service page, the AIGC tools resource page). Duplicates across the four passes are merged. Nothing has been changed. Line numbers are for today's files.

## A. Needs your decision

These would change something you can see, or belong to your generator.

1. **Jump links land about twice as far down as meant.** site.css:121 (`scroll-padding-top` on the page) and site.css:134 (`scroll-margin-top` on every heading and id) each add the header + 24px, and browsers add the two together: a target lands about 170px below the top, not 85px. site.css:838 (`#browse, #main-list` at −40px) patches this for "Clear filters". Fix: keep one of the two. Visible: yes, every jump (left bar, `food.html#snacks`, table of contents) would land higher, unless the one kept is set to today's 170px.
2. **World starts 40px under the photo credit; the other top pages 32px.** site.css:568 lists the blocks that may follow a hero, and `.world-main` is not in it. Visible: World moves up 8px if made the same.
3. **The bar under wide tables keeps its old width after filtering.** site.js:131-149 measures only on load and resize. Filtering the conferences page to "poland" shrinks the table from 1669px to 1079px; the bar stays 1669px. Fix: a ResizeObserver. Visible: the bar follows the table (a fix).
4. **Phones: company and product facts never stack.** site.css:1075 `.page-detail .facts__row` (190px column) beats the phone rule at 1090. Phones only, so left for later (desktop first).
5. **The notes without JavaScript.** `.note` (site.css:811) is a flex box for an icon no note has; 825 pages add `note--plain` to undo it. The 4 `<noscript>` notes without it show their text and links as separate pieces with 8px gaps. Fix: make `.note` plain and drop `note--plain` from the templates. Visible: only with JavaScript off.
6. **Fonts loaded early.** Literata normal (110 KB) is preloaded on every page, but shows no visible text on 11 of the 20 test pages (Food, Lifestyle, Services, Resources, World, BC, Vancouver, the web link page, the service page, company, product). Hidden screen-reader text set in it (site.css:176, `.sr-only`) is what makes the browser fetch it. Literata italic (113 KB) is the About motto, above the fold, and is not preloaded. Fix: `.sr-only` in Archivo; preload Literata only on templates with serif text near the top; preload the italic on About. Visible: the About motto may appear in its font sooner.
7. **One search file per directory page.** Food, Lifestyle and Services each load the full 764 KB index (2,190 items) but show 640, 261 and 1,241. Separate files would be 398, 256 and 518 KB. This changes `tools/build.cjs`, which is in the sibling "after Review" folder, so it is for your generator.
8. **Features nothing in this folder uses.** Keep them if prod uses them:
   - `posts.html?type=` (site.js:298-310 and the `data-types` attributes).
   - `?show=` on Food, Lifestyle and Services (search.js:143, 193, 199-200, 229, 276), left over from the old Show radios.
   - Multi-row and joined table headings in the sort code (site.js:99-106).
9. **The article fade script is copied into every article** (12 lines). Moving it into site.js could let the fade start before it is paused. I would leave it.

## B. Safe clean-ups: stylesheet (no visible change)

### Shared parts written twice

10. **Home photo and top-page photo**, six parts: site.css:362-419 vs 524-603 (see the side-by-side in the chat).
11. **Chart tables copy the shared table rules**: site.css:630-633 = 897-900, and again in print 1185-1187. All 16 article tables already have `data-table`.
12. **The Resources column map repeats the Food map**:
    - The `.topics` grid (1037, 1051, 1054) = `.pantry__cols` (845, 870, 878).
    - `.topics .topic__title` (1039) is nearly the same as `.pantry__title` (846).
    - `.topic__lists a` (1041) is nearly the same as `.pantry__name` (849).
13. **Section headings with a count**: `.entity__section h2` (1071) = `.result-group h2` (1097). `.list-section__title` (806), `.country__name` (963) and `.ct__title` (982) share the same size.
14. **The small grey credit text is written four times**: 373, 549, 557, 678. The two 14px captions (516, 627) are near-copies.
15. **Header words**:
    - `.site-nav a` (254), `.header-search` (256) and `.sub-toggle` (265) repeat the same 8 lines.
    - The current-page underline is the same at 255 and 267.
    - In the phone menu, 302 and 303 share 5 lines.
16. **Filter labels and fields**:
    - `.filters__label` (817) = `.list-filter label` (1019).
    - `.filters .field` (819) and `.list-filter .field` (1020) repeat `.field--big` (204).
    - Three page rules set `.list-filter` to 28px below (980, 993, 1028) and a fourth to 4px (1049), so the base 36px (1018) has become the exception.
17. **The "fill with rust" set** (background, outline, white text) is written three times: 193, 214, 1035.
18. **Focus ring**: the yellow focus is set three times (429, 672, 1121), and `.field:focus-within` (201) repeats 172. One `--focus` token, set by the dark areas the way they set `--hover`, would replace them.
19. **Small repeats**:
    - The screen-reader-only pattern is copied at 297 and 412.
    - Header + 24px is written four times (121, 134, 751, 982); 982 is already covered by 134.
    - The header slide timing is written twice (239, 331).
    - `.site-header__inner` (240) restates `.wrap` (180).
    - Print uses raw colours (#999 four times, #eee, #000, #fff), against the tokens rule.

### Rules that a later rule always overrides

DESIGN.md:9 says there are none.

20. **Articles**: `.po--plain` is on all 16 articles, so what it overrides is dead:
    - the `.po` gap and top padding (673)
    - the title's top margin (693, 734)
    - the date line's 15px and 13px (608, 735)
    - the `.po .article-head__meta` margin (675)
    - most of `.po--square` (681-685)
    - the phone `order: -1` (723)
    - `.po--wide .po__text` (711)

    Fix: move the plain rules into `.po` and drop the class. The comment at 699 names `.po--portrait`, which no page has.
21. **Share always follows Discuss** (16 of 16): the 64px margin, padding and line on `.share` (645) are always undone by 689.
22. **Web link pages**: `.link-group`, `.link-group__title` and `.link-list` (1022-1026) appear only on link pages, where the `.page-links` versions (1028-1035) replace them all. The hover underline at 163 is always beaten by 1035. Fix: one set of rules without the page prefix.
23. **About**:
    - The `.about` 8fr/4fr columns (551) never apply.
    - The `.mk-about-body` padding (554, 581) always loses to 568.
    - `.page-about .mk-side-photo` 464px (559) is undone again from 900px up (577).

    Fix: one rule each, and drop `mk-about-body`.
24. **The company and product box**: `.visit__social` gets 16px above it (1066) but always follows a title, where 1080 and 1084 set it back to 0. Their `padding-top: 0; border-top: 0`, and 1085, undo nothing.
25. **Map bars**: the hover bar (851) also catches the h3 category names; 866 undoes that, and 868 brings it back for `:target`. Fix: limit 851 to `a.pantry__name`.
26. **Others**:
    - `.topic` and `.topic__title` (1017, 1027) vs 1038-1039.
    - The `.region` margins (965-966) vs 973-975.
    - The phone `.side__list a` rule (786) repeats the base.
    - `.page-resources .oa-hero__photo { position: relative }` (572) repeats 525.
    - `.horizon__frame picture { height: 100% }` (365) is always undone by 369.
    - `.result__title` (1104) is always beaten.
    - `.world-main` is 40px at the top (997), but 999 sets 18px on type, service, detail and table pages (671 pages), so the base is the exception.
27. **`!important` not needed**: 856-857 (`.pantry__extra`) and 743.
28. **Lines that repeat a default or an earlier value**:
    - the `.chip--link` colour (215)
    - the 14px at 755, 757 and 758 (the toc rule ends up empty)
    - `box-shadow: none` (763)
    - the 21px card title (502) and the 16px hero search (407)
    - 381 and 920
    - the `.seal--page:hover` colour (825), which never applies because line 150 wins
    - `text-decoration-color: currentColor` (1078)
    - `display: block` and `height: auto` on images (538, 556, 677)
    - `font-stretch: 100%`, 17 times, though no parent sets another width

### Special cases on the shared parts

29. **Hero settings by page class**: About's foot 56px (541), Articles 90px (542), About right-aligned (561), the Resources white layer (572-573), About and Lifestyle words up on tablets (585), the grey Services title (547). The hero already takes `--oa-pos`, `--oa-pos-narrow` and `--oa-ground` from the page. These could be the same kind of setting (`--oa-foot`, a right-aligned modifier, `--oa-veil`), and the Services title can use `--cover-ink`, which Services already sets to Steel. The looks stay the same, and the next page tweak needs no new CSS rule.
30. **The clear header over a photo**: 342 sets the header words' colour so strongly that 346 has to repeat the hover, and 347 repeats what 342 already does. Fix: the clear state sets only a `--header-ink` colour.
31. **Hover rules still tied to one page type**, against the one-hover rule: 1035 (`.page-links main .link-list [data-filter-item] a[href]`) and 1077-1078 (`.page-detail main a:not…`). Fix: add them to the shared lists at 143-171. DESIGN.md:84 says none remain.

## C. Safe clean-ups: scripts (no visible change)

32. **The three blocks at the end of site.js** (357-429):
    - They look up the Menu button, the page root and the 900px check again.
    - A MutationObserver watches what `setNav` itself sets; `inert` can be set in `setNav` instead.
    - There are three scroll listeners (26, 402, 426); they could be one.
    - Line 427 rewrites `onMQ` (9).
33. **search.js rewrites `$`, `$$` and `norm`** (8-14). site.js always runs first, so the fallback never runs.
34. **The search scoring is written twice**: `rank` (search.js:308-318) repeats `score` (92-103), and the result sort (338) copies 207-211.
35. **Dead branches in the directory list** (search.js):
    - Closed items are dropped at 203, so the closed sort (208), the closed count and the "N closed" / "Closed businesses are last." text (250, 254, 258) never run.
    - The guards at 134, 139, 218 and 281 are never needed: all three pages have the search box, Clear and the map.
    - `pick` (269) has one caller.
36. **Old-browser guards** for browsers the file can't run in anyway: `addListener` (9), `'IntersectionObserver' in window` (31, 67), the `showModal` check (153).
37. **Unused**:
    - `places` on every search item (search.js:89) is never read.
    - The `visible` list in the table of contents (site.js:78-80) is written but never read.
38. **The shared filter code knows page ids**:
    - It picks its words by list id (site.js:207).
    - It carries Resources-only code (213, 222, 231).
    - The Resources block re-runs it with a fake input event (260).

    Fix: `data-filter-noun` and `data-filter-scope` attributes.
39. **Small helpers written twice**:
    - the address bar update (site.js:269-271, search.js:124-127)
    - the "Clear filters" click (site.js:282-288, search.js:269-280)
    - the "1 article / 2 articles" wording, in about 8 places
    - the number format
40. **Speed, small**:
    - The directory pages prepare all 2,190 items before anything shows (21-28 ms, search.js:73, 81-91), though the first view needs none of it.
    - The list filter re-reads the page on every keystroke with no pause (site.js:220-252); on World that is 209 + 681 lookups per key. Its first pass at load does nothing.
    - The Resources filter runs three times on load (252, 290, 291), because `pageshow` also fires on a first visit.
    - The table sort recomputes each cell on every comparison (115-123).
    - `score` re-cleans the query for every item (94).
41. **Stale comments**:
    - site.js:29 says "site.css, section 3", but there are no numbered sections.
    - search.js:106 points to `tools/build.cjs`, which is not in this folder.

## D. Pages (your templates)

42. `data-viewer-scope` is on the 16 articles, and nothing reads it.
43. `--po-pos: 50%` (7 articles) and `--oa-pos: 50% 50%` (services.html) repeat the CSS fallbacks.
44. `aria-labelledby` on the article `<header class="po">` has no effect there.
45. `focusable="false"` on every SVG is an old Internet Explorer workaround.

## E. Preview server (tools/serve.cjs, low priority)

46. `Cache-Control: no-store` (line 18) re-sends every file on every page; `no-cache` with Last-Modified would answer 304. A malformed address makes line 12 throw, which stops the server.
