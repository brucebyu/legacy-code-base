---
name: yuveganlife-resources-pages
description: "Resource pages design - aigc-tools.html is the model for all web-link pages; entity pages (like Vegan Societies) are a different format; design and CSS only, ignore newer live content"
metadata:
  type: project
---

On 2026-12-12 the owner chose `resources/aigc-tools.html` as the page to design first; the result then goes to the other resource pages that list web links. Pages that list entities (businesses and organizations, such as Vegan Societies) have a different format and get their own design later.

**Why:** the owner said "don't bother if prod page has new info than current one, we just work on the design and css look and feel".

**How to apply:** keep each resource page's current content, even when the live page is newer. First decision: no "Resources / Online IT Resources / AiGC Tools" path line above the title. Work one step at a time, see [[yuveganlife-step-by-step]].

Link style decided on AiGC Tools (2026-12-12): the live site's small boxes, side by side and wrapping, at this design's font size; NOT three columns of plain names (tried, rejected). Left menu: "Resources" link, then "On this page". Hover rust, see [[yuveganlife-hover-colors]].

2026-12-13: no left bar on resource TABLE pages only ("cleaner", header Resources is the way back). Web link pages (like aigc-tools) must keep the left bar with their subtitles; removing it there was rolled back.

Pages in resource-cats/ (e.g. Vegan Organizations) are CATEGORY pages, a different kind from resource pages; resource-page requests do not apply to them.

2026-12-13: resource category pages (resource-cats/) are not needed in the new design; owner will redirect each to its anchor on the Resources page once on prod. Later tasks are kept in TODO.md in the project folder; add to it when the owner says "record it".

2026-12-13 (later): resources.html has a left bar like Food: Resources (#browse), Category and Page dropdowns, Clear filters, Suggest. Web link pages have the "Resources" link again above "On this page", going to resources.html#browse to skip the photo. Table pages still have no bar.

2026-12-13 (later): the total stands in the title, "Vegan Societies (21)", small and grey, on resource, service and product type pages; no separate count line. Owner dislikes large empty gaps around the search box.
