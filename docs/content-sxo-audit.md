# Content Quality, SXO & E-E-A-T Audit Report

**Target Domain:** `https://kimx-web.vercel.app`  
**Audit Date:** 2026-11-27  
**Scope:** 39 pre-rendered public HTML routes (Homepage, About, Portfolio + 7 Case Studies, Articles + 3 Evergreen Guides, News Hub + 8 Categories + 16 News Articles).

---

## 1. Executive Summary
- **Heading & Canonical Health:** 100% of audited public pages have **exactly one `<h1>`** and a valid self-referencing canonical URL pointing to `https://kimx-web.vercel.app`.
- **Direct Fixes Applied in Phase 3:**
  - Fixed skipped heading levels (`H2` -> `H4`) in [about/page.tsx](file:///c:/Users/PC/Desktop/Backowork/KIMX-Wed-main/src/app/about/page.tsx) and [LocalSEOSection.tsx](file:///c:/Users/PC/Desktop/Backowork/KIMX-Wed-main/src/components/home/LocalSEOSection.tsx) by promoting card headings to `<h3>`.
  - Fixed missing `<h2>` (`H1` -> `H3` jump) across all 8 `/news/[category]` pages in [NewsCategoryView.tsx](file:///c:/Users/PC/Desktop/Backowork/KIMX-Wed-main/src/app/news/%5Bcategory%5D/NewsCategoryView.tsx) using an accessible `<h2 className="sr-only">`.
  - Added `AboutPage` + `ProfessionalService` + `BreadcrumbList` JSON-LD and a 40–60 word direct-answer E-E-A-T summary block on `/about`.

---

## 2. Prioritized Findings & Recommendations

### P0 — Critical / High: Topical Dilution & Category Overlap in `/news/*`
Several articles are assigned to mismatched categories, diluting topical authority (E-E-A-T) and creating weak SXO alignment:
| Current URL | Issue | Recommended Action |
|---|---|---|
| `/news/automotive/ai-search-and-seo` | SEO/AI Search topic placed under `automotive` | Re-map `categorySlug` to `digital-business` or `ai` (with 301 redirect from old slug in `next.config.ts`) |
| `/news/automotive/why-business-needs-weekly-seo-articles` | SEO strategy topic placed under `automotive` | Re-map `categorySlug` to `digital-business` (with 301 redirect) |
| `/news/phone/ai-tools-for-business` | Business AI tools placed under `phone` | Re-map `categorySlug` to `ai` or `digital-business` (with 301 redirect) |
| `/news/game/prompt-guide-for-content` | Content prompt engineering placed under `game` | Re-map `categorySlug` to `ai` or `how-to` (with 301 redirect) |

### P1 — High: Thin Category Hubs (Single-Article Categories)
Four news category pages currently contain **only 1 article** (~1,200 rendered text chars total, including nav/footer):
- `/news/ai` (1 article)
- `/news/cyber-security` (1 article)
- `/news/digital-business` (1 article)
- `/news/game` (1 article)

**Recommendation:**
1. **Option A (Enrich — Preferred):** Publish 2–3 original, business-focused Thai articles per category (especially `/news/digital-business`, `/news/ai`, and `/news/cyber-security`, which directly support KIMX Web's commercial services).
2. **Option B (Temporary `noindex` / Consolidate):** If `/news/game` will not be actively expanded with gaming/esports web projects, temporarily set `noIndex: true` on `/news/game` (and exclude from `sitemap.ts`) or consolidate off-topic tech/game news so crawl budget and topical authority stay focused on Web Design, SEO, AI, and Digital Business.

### P2 — Medium: Metadata Length Optimization
- **Long Titles (>85 chars, risk of SERP truncation):**
  - `/news/phone/apple-ios-27-public-beta-1-siri-ai-release` (109 chars)
  - `/news/automotive/new-zontes-368e-etc-2026-launch` (104 chars)
  - `/news/tech/website-speed-affects-sales` (102 chars)
  - `/news/automotive/ai-search-and-seo` (98 chars)
  - `/news/phone/samsung-galaxy-s25-one-ui-8-5-update` (96 chars)
- **Long Meta Descriptions (>165 chars):**
  - `/news/phone/apple-ios-27-public-beta-1-siri-ai-release` (204 chars)
  - `/news/automotive/excise-ev-finance-support-2026` (192 chars)
  - `/news/automotive/new-honda-city-2026-launch-thailand` (172 chars)
  - `/news/phone/xiaomi-18-pro-max-specs-leak-8000mah-battery` (169 chars)

**Recommendation:** Trim titles to 55–65 chars (including `| KIMX Web`) and descriptions to 120–155 chars in `src/data/news.ts` during the next editorial pass.

### P2 — Medium: E-E-A-T & Portfolio Schema Enrichment
- Portfolio detail pages (`/portfolio/[slug]`) currently have ~1,750–1,850 chars and no JSON-LD schema. Adding `CreativeWork` + `BreadcrumbList` schema and client testimonial quotes or before/after Core Web Vitals screenshots will strengthen commercial E-E-A-T.
- Author attribution currently defaults to `"KIMX Team"` / `"KIMX Tech Team"`. Adding an author bio section on `/about` and linking `author.url` in `Article` schema to `${siteUrl}/about` improves Google's Who/How/Why trust signals.
