---
name: yuveganlife-architecture-plan
description: "Agreed 2026-12-15 architecture for the rebuild (D1, static daily build, zh subdomain, no Pagefind); full record in \"architeture design discussion.html\""
metadata:
  node_type: memory
  type: project
  originSessionId: 7da17c41-096d-4c25-bb4b-f5df42ae5056
  modified: 2026-12-17T03:47:44.622Z
---

On 2026-12-15 the owner agreed a new architecture for Yuveganlife, recorded in full in `architeture design discussion.html` at the project root (file name spelled as the owner wrote it; converted from .md to HTML on 2026-12-16, the .md is gone).

Key decisions: Cloudflare D1 replaces MySQL; online admin app behind Cloudflare Access replaces Spring Boot + Jmix; pages stay static files rebuilt daily (not Worker-rendered, because robot traffic would count); Chinese is Simplified only on `zh.yuveganlife.com` as a separate project, read-only in phase 1, aimed at mainland China; translation table per table with a `lang` column; machine translations go live at once; Pagefind dropped in favour of the dataset search; English site is an installable PWA with favourites saved on the device first, plus login (email code + Google) with a master copy of favourites in D1 so users can sync devices and recover them (phase 1 or right after, still open); no login on the Chinese site; free Cloudflare plan.

2026-12-16: owner confirmed the phase 1 architecture: pre-built HTML for all content pages in both languages including news (C); static JSON only for search data and an optional latest-news.json (A); live /api only for login, favourites, submissions (B1); Worker-built pages kept in reserve per page kind (B2). Phase 1 focus = news aggregation + bilingual. Build tool decided 2026-12-16: owner's own templates and JavaScript build (build.cjs approach), not Astro or Next.js; use an auto-escaping html`` template helper for outside text. Also decided 2026-12-16: automatic rebuild every 3 hours plus a Build now button; favourites (PWA) and login moved to phase 2. Data files are JSON wrapped in JS (window.YVL), only for search (and the phase 2 Saved page); latest news goes in the HTML, latest-news.json dropped. Builds run on GitHub Actions (agreed 2026-12-16): private repo, Linux runners, schedule every 3 h + workflow_dispatch for Build now. 2026-12-17: owner weighed GitLab (thought GitHub had 500 MB storage; that is Packages/Actions artifacts, repos have no hard cap, 10 GB recommended; GitLab Free is 10 GiB per project) and Cloudflare Pages builds (500 builds/month, maybe shared by both sites), then kept GitHub for code and GitHub Actions for builds. Decided 2026-12-16 (owner's words): host on Cloudflare Pages (not Workers static assets; 20,000 files per project on the free plan, en and zh each count separately); news publishes automatically from trusted sources; phase 2 login uses a login library (not a hosted service); Chinese submissions held for discussion in phase 2. Recorded in the HTML page 2026-12-16, with a trusted flag per news source and a Hide button for published news.

**Why:** owner wants a light, low-cost stack, mostly robot traffic, future move of the Chinese site to a China host.

**How to apply:** read that file before advising on hosting, data, search, languages or accounts; update it only when the owner asks (they asked to record at the end of a discussion, not mid-way). Related: [[yuveganlife-pages-are-samples]], [[yuveganlife-redesign-requirements]].
