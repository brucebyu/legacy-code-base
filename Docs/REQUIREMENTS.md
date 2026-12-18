# Requirements

Business rules for the new Yuveganlife build. Each rule has an ID, the owner's decision date, examples, and the test that checks it.

## City pages

### BR-1: a business counts once in a city's total

Confirmed by the owner, 2026-12-17.

A city's total ("122 vegan businesses and organizations in Vancouver…", and the count next to the city in the left bar) counts each business **once**, even when it has both a company page and a store page. Today a company and a store are the same business when they have the same page name (slug).

Section counts follow the same rule: a business listed under several types in one section counts once in that section.

| Example | City total |
|---|---|
| Eternal Abundance has a company page (`/orgs/eternal-abundance`, Vegan cafe) and a store page (`/stores/eternal-abundance`, Vegan grocery stores) in Vancouver | Counts **1**, not 2 |
| Vancouver as in the approved sample: 123 pages, Eternal Abundance among them | **122** |

Test: `experiments/src/test/city.test.ts`, "BR-1 …" tests. Code: `cityContent()` in `experiments/src/site/city.ts`.
