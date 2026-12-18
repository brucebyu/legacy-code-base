---
name: yuveganlife-hover-colors
description: "One site-wide hover - rust everywhere (one --hover token, no per-page rules), Pollen yellow in the footer, home dark cities band unchanged (white + underline)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 41876118-8ee2-4669-a07b-c6e8813c2307
  modified: 2026-12-15T06:34:36.670Z
---

Since 2026-12-14 the whole site uses one hover set (owner's choice): links, menu words, Search, the Directory panel, sort buttons and outline pills turn `--hover` = rust `#914332` (the live site's brown); filled buttons, chips and web link boxes fill with it. Home and About included. Keyboard focus looks the same as hover.

Exceptions, each set once as a token, never per page: the footer sets `--hover` to Pollen `#F0C24A` (golden yellow); the home page's dark "Vegan by city" band keeps its current hover (white text, underline only; `--hover: currentColor`). Current-page links, the skip link and `.btn--light` (Pollen fill on dark) keep their own.

**Why:** the owner found the rust hover written page by page (about 20 rules naming page classes, Home and About left out) "duplicate, not good practice" and asked for one rule for the whole site, footer included through the dark-area override.

**How to apply:** never add a hover colour rule for a page or page type; set colours through `--hover`, or change `--hover` for a dark area. Earlier history (Verbena in content, rust page by page from 2026-12-12) is superseded. Related: [[yuveganlife-cover-header]].
