---
name: yuveganlife-test-page-set
description: "for CSS refactor checks, test only one page per template that the owner named, never the whole 942 pages or many widths"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 41876118-8ee2-4669-a07b-c6e8813c2307
  modified: 2026-12-15T05:57:29.257Z
---

Check refactor steps on one page per template only, at desktop width: a company (orgs/artisan-grains.html), a product (products/artisan-grains-wholegrain-freekeh.html), a service, a resource, all 16 articles (posts/*.html; owner asked to include all articles), the country (world/canada.html), the province (BC), the city (Vancouver), and all top pages: index, about, food, lifestyle, services, posts, resources, world, search, submit, disclaimer, 404. Suggested picks for the unnamed ones: services/vegan-conferences-and-summits.html, resources/aigc-tools.html, posts/2023-vegan-conferences-and-summits-list.html. The owner will delete the other pages themselves (don't delete any); rules for page types not on the list (product types, categories, entity tables) count as unused only after the owner confirms. Never sweep all 942 pages or many samples per template.

**Why:** the pages all come from a few templates; the owner found the long multi-page, multi-width runs a waste of time (2026-12-14) and interrupted a 942-page check.

**How to apply:** use this list for every test in the CSS fold (static checks in seconds first, then this page set). Related: [[yuveganlife-pages-are-samples]], [[yuveganlife-refactor-updates-design-md]].
