---
name: yuveganlife-article-title-lines
description: "Article titles - longest line first, each next line shorter; smaller 38px size on desktop; three lines at most"
metadata:
  type: feedback
---

On 2026-12-12 the owner wanted article titles smaller on desktop (38px, was 49px) and broken so the first line is the longest and the 2nd and 3rd get shorter. Balanced/even lines with a short first line "not look good".

**Why:** the owner compared with Emergence Magazine, whose titles fill the first line.

**How to apply:** CSS cannot do this, so breaks are hand-set (`br.po__br`) in each article title; give new articles their own, at natural phrase breaks, without a lone leftover word. See [[yuveganlife-article-opening-taste]].

Spaces the owner chose to keep on laptop (2026-12-12, side by side with the original): header to photo 65px, photo to title letters 75px (50 and 70 tried first), title to date 20px. Date and read time are centred under the title, no icons, a dot between.
