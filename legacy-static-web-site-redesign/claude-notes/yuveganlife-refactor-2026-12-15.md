---
name: yuveganlife-refactor-2026-12-15
description: Full CSS/HTML/JS clean-up of the Mock frontend-design folder done 2026-12-15; backup folder kept; category pages deliberately left untouched
metadata:
  node_type: memory
  type: project
  originSessionId: 70074b0c-4167-41cf-b490-8372d48cf037
  modified: 2026-12-15T13:38:42.974Z
---

On 2026-12-15 the owner had the whole clean-up list done without step-by-step approval ("I will check the result after all the refactor"): dead and overridden CSS removed, duplicates merged, base reordered, raw colours and corners named as tokens, home photo rules made one layer, one body class per template, unstyled classes and empty wrappers removed from 853 pages, dead JS removed, README rewritten, DESIGN.md restructured (styles first, the three-direction study moved to the end).

A full copy from before the refactor is at `_backup before refactor 2026-12-15` in the workspace root (the owner may delete it after checking).

**Why:** the owner wanted one efficient stylesheet for all pages before building templates. See [[yuveganlife-pages-are-samples]] and [[yuveganlife-refactor-updates-design-md]].

**How to apply:** the owner said to leave the dropped category pages (`product-cats/`, `service-cats/`, `resource-cats/`) and the CSS only they use (`.topic-list`, `.page-typebar .side__list:has(...)`) alone until they decide; see [[yuveganlife-no-category-pages]]. The only agreed visible change was the home glass pills going from white .62 to .66 (merged with the top-page pills).
