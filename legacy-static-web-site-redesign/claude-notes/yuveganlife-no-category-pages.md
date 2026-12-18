---
name: yuveganlife-no-category-pages
description: Category pages (food, lifestyle, services, resources) are dropped in the new design; links go to the category's anchor on the top page
metadata:
  type: project
---

On 2026-12-13 the owner dropped all category pages (product-cats, service-cats, resource-cats). Links go to anchors such as food.html#snacks or resources.html#vegan-cuisine; the owner adds the redirects on prod (listed in TODO.md in the project folder). Owner confirmed 2026-12-16: the back link from a type page (e.g. a snacks type page) rightly goes to the top page filtered, food.html?cat=product-cats%2F…#browse; the anchors are for the redirects and links that stand in for the old category pages.

**Why:** the top pages already list every category.
**How to apply:** don't link to or restyle category pages. On top pages, category names are plain headings; types, services and resource pages are the links, types keep the "+2 more" buttons (showing all was tried and rolled back), and photo buttons open type, service or resource pages. See [[yuveganlife-pages-are-samples]], [[yuveganlife-resources-pages]].

2026-12-13 (later): product type and service pages have no left bar; "Food / Grains" links stand under the title (top page #browse, then ?cat= preselected). Left bars remain only on the top pages, web link resource pages and World/place pages.
