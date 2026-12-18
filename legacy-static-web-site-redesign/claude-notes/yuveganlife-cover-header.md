---
name: yuveganlife-cover-header
description: "Owner wants hero photos under a clear header on home and top pages, white header text on all of them, green tree logo"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 19183279-001b-435e-bf08-8c53acccdb51
  modified: 2026-12-11T04:11:17.986Z
---

On 2026-12-10 the owner asked for the live site's behaviour: on the home page and the top pages, the hero photo starts at the very top under a clear header, which turns into the normal solid header once you scroll. Built in the Mock frontend-design folder (`body.cover-top`, end of `refinement.css`).

Two corrections the same day:
- "make all top pages and index logo greenish as before, not some become white": the tree mark stays green on Home and the top pages. Don't whiten or darken it to suit a photo.
- Later the same day, "on search pages, article pages etc, change the color of logo and yuveganlife to the same color of other text in header": on pages without a cover photo (Search, Disclaimer, 404, articles) the tree and name are Aubergine #302438 like the menu words. Then "Yes, match them": Home and top pages also show the Aubergine tree and name whenever their header is the light bar (scrolled, phone menu open). Green tree only over the hero photos. Rule: light header = Aubergine logo everywhere.
- "header text on top pages are white inside picture so color is consistent, now some black some white": the name, menu and search are white on all eight pages while over the photo, even where white measures low (Services about 1.2:1, About about 1.9:1). I had picked white or Aubergine per photo by measured contrast; the owner prefers one colour.

- Then "servie page is worst, use the color style of the header wording on my live site": Services' clear header uses the live site's grey #9095A7 (live `.gray-color`, the only live page not white). The live site is the reference for header ink: white everywhere except Services grey.
- Hover on the clear header: the owner asked which colour, then chose "use the hover color on live site": rust brown #914332, even though it fades on the dark photos (1.0–1.6:1). A Verbena-on-pill alternative was offered and set aside. The solid Mist header keeps Verbena hover (not yet asked to change).
- Later on 2026-12-10 I measured hover alternatives (Pollen #F0C24A would read 5.7–8.3:1 on the dark photos, where rust reads 1.4–2.0:1). The owner answered "keep hover color current on top pages, also add the same hover color on each blog pages": rust stays, and the 16 articles' solid header now hovers rust too. Don't propose other hover colours again.
- "service city about page change text to white to make it consistent with other pages": every top page's hero title is now white (About's motto too); only the home headline stays Aubergine. Then "service text in hero use grey as its header": the Services title is grey #9095A7, matching its header words. The owner picks consistency within each page over measured contrast.

**Why:** the owner values a consistent header over per-photo tuning, as on yuveganlife.com.

**How to apply:** keep one header ink over all hero photos. If legibility is raised, offer options (e.g. a soft letter shadow) instead of switching single pages back to Aubergine. Photo heights on the live site equal the local copies; see [[yuveganlife-photo-height]] and [[yuveganlife-top-page-mockups]].

On 2026-12-12 the owner asked to change the tree over the hero photos to white, the same as the other header words (grey on Services). Compared side by side on all eight pages, then "Keep white". Don't propose green again. This supersedes "tree stays green over photos".
