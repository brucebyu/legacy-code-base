---
name: yuveganlife-top-page-mockups
description: Owner chose Open air as the site direction for top pages and blog articles (rolled out in Mock frontend-design); keep it
metadata:
  node_type: memory
  type: project
  originSessionId: 6d721be5-e5a2-4637-b963-df8ee5aee322
  modified: 2026-12-10T14:50:28.453Z
---

On 2026-12-09 the owner said the top pages and blog articles (live site and the "Larger Pic" folder) are dull: a photo band with no message on it. They noted the "overlap" folder's shorter photo (about 350px) and asked for mockups.

Two rounds were built, both copies of "Larger Pic":
- `new site design resign Best So far - Mock`: About A (panel rising into the photo), B (text on the geese sky), C (split with photo pair), plus Food and Blog with the panel at overlap's photo height.
- `new site design resign Best So far - Mock frontend-design`: three site-wide directions shown on About and Services: 1 Open air (tall photo with text, homepage style), 2 Dyed by the photo (colour field sampled from the photo, photo fading into it), 3 Index first (contents as a big running sentence of links, photo as a plate). Plan in its DESIGN.md.

Photo limits found: the About close-up of goslings is only 720px wide; Services corn leaf is 1018px. The geese-in-sky photo (about3) is the About photo with open space for text.

Later on 2026-12-09 the owner picked **Open air** and it was applied to all eight photo top pages and the 16 blog articles (copied into that folder's posts/) via assets/css/openair.css; busy photos get a small frosted card behind the text. They also asked for food-dye.html (Food in Dyed by the photo) to compare. A separate session had recorded the owner asking for no upscaled photos and no repeat of these openings ([[yuveganlife-top-pages-opening]]). Asked which stands, the owner answered "Keep Open air" (2026-12-09).

On 2026-12-10 the owner tried motion and chose: a header that slides away on scroll down and returns on scroll up, plus a slow photo drift (parallax) on hero photos, on all pages. They removed the on-load entrance animation (photo zoom settle, words rising in); don't bring it back. They also rejected a Directory tab bar and a "Directory /" label above titles, but kept a Directory dropdown in the header (Food, Lifestyle, Services; indented under Directory in the phone menu).

**Why:** it carries the homepage hero they like to every page.

**How to apply:** build further top-page and article work on Open air (assets/css/openair.css in the Mock frontend-design folder). Some photos (Services 1018px, Cities 1575x500, article photos) are shown slightly larger than real size; that was accepted with this choice. See [[yuveganlife-hero-direction]].

2026-12-10: Owner deleted the main Directory page (directory.html; they kept their own copy). In the header, Directory is now a button with no arrow: mouse hover (or a click) opens Food, Lifestyle, Services; on phone the three are always listed under it. Don't bring back a Directory landing page or link to one.
