---
name: yuveganlife-cleanup-copy
description: "Second clean-up (4 reviews) done in the owner's copy \"... Mock frontend-design - Clean up\" on 2026-12-15; owner's choices on jumps, World gap, removed features"
metadata:
  node_type: memory
  type: project
  originSessionId: 595bc09c-b776-4c55-8767-d93a1552d356
  modified: 2026-12-16T04:31:41.074Z
---

On 2026-12-15 the owner copied the Mock frontend-design folder to `new site design resign Best So far - Mock frontend-design - Clean up` and had the four /simplify reviews (reuse, simplification, efficiency, altitude) applied there; the original folder was left untouched. The findings and each one's outcome are in `simplify-review-2026-12-15.md` in that copy.

Owner's choices: jump links land 24px under the header (`--below-header`; they landed ~170px, two gaps added up); World's list starts 32px under the credit like the other top pages; `posts.html?type=`, `?show=` on Food/Lifestyle/Services and the two-row table-heading sort were removed.

**Why:** the owner wanted the redundant code gone before building templates, in a copy they can compare with the original.

**How to apply:** treat the Clean up copy as the newest version when the owner works on it. Hero tweaks now go through the hero's style attribute (`--oa-foot`, `--oa-align`) and modifiers (`oa-hero--top`, `--veil`), not page-class rules; dark areas set `--focus` as well as `--hover`. A preview entry `yvl-mock-fd-cleanup` (port 4220) was added to the workspace `.claude/launch.json`. Related: [[yuveganlife-refactor-2026-12-15]], [[yuveganlife-hover-colors]], [[yuveganlife-test-page-set]].
