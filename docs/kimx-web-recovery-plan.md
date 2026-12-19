# KIMX Web 30-60-90 Day SEO Recovery & Growth Plan

**Migration Target:** `https://kimx-wed.vercel.app` → `https://kimx-web.vercel.app`  
**Future Target:** Custom `.com` domain (e.g., `https://kimxweb.com`)

---

## Days 1–30: GSC Stabilization, Indexing Cadence & Entity Signals
1. **Vercel & Domain Environment:**
   - Set `NEXT_PUBLIC_SITE_URL=https://kimx-web.vercel.app` in Vercel Project Settings (Production & Preview as needed).
   - Configure a permanent `301` redirect from `kimx-wed.vercel.app/*` → `https://kimx-web.vercel.app/:splat` (if the old Vercel project/alias is still active) or use Google Search Console's Change of Address tool if both properties are verified.
2. **Safe Indexing Cadence (Google Search Console):**
   - Verify `https://kimx-web.vercel.app` in Google Search Console (HTML tag or DNS/Vercel verification).
   - Submit `https://kimx-web.vercel.app/sitemap.xml` once.
   - Manually inspect and request indexing for the **15 priority URLs** listed in `docs/gsc-priority-urls.md` over 3–5 days (3–5 URLs/day). **Do NOT** run `scripts/bulk-index.ts` on standard pages (Google Indexing API v3 is strictly for `JobPosting`/`BroadcastEvent`).
3. **Brand Entity & NAP Alignment:**
   - Update Google Business Profile (GBP), Facebook Page, LINE Official (`@kimxweb`), and all social bios to `https://kimx-web.vercel.app` using `docs/local-seo-gbp-checklist.md`.
   - Ensure `"alternateName": ["KIMX Web", "KIMX Wed"]` remains in `Organization` and `ProfessionalService` JSON-LD so Google connects historical brand mentions to `kimx-web.vercel.app`.
4. **Safe Cross-Linking from Portfolio Sites:**
   - Update footer credits on client sites (`mj-th-express.com`, `nm18transport.com`, WMS Transport) to link naturally to `https://kimx-web.vercel.app` with branded anchor text (`ออกแบบเว็บไซต์โดย KIMX Web` or `KIMX Web Agency` — avoid exact-match commercial anchor stuffing, and use `rel="noopener"`).

---

## Days 31–60: High-Intent Local/Niche Landing Pages & Content Briefs
1. **Local & Niche Commercial Landing Pages:**
   - Create dedicated, non-doorway landing pages with unique local proof, pricing, and Samut Sakhon / Bangkok case studies (60%+ unique content per page):
     - `/services/corporate-website` — รับทำเว็บไซต์บริษัท / องค์กร (สมุทรสาคร & กรุงเทพฯ)
     - `/services/ecommerce-website` — รับทำเว็บไซต์ร้านค้าออนไลน์ & ระบบสั่งซื้อ
     - `/services/local-seo` — บริการทำ SEO ท้องถิ่นและ Technical SEO
2. **Competitor-Gap Content Briefs (Thai SME Intent):**
   - *Brief 1:* "ราคาทำเว็บไซต์ธุรกิจ 2026: เปรียบเทียบ One Page vs Corporate Website" (targets commercial comparison queries; links to `/#pricing` and `/portfolio/mj-express`).
   - *Brief 2:* "ทำไมธุรกิจในสมุทรสาคร-มหาชัย ต้องมีเว็บไซต์ที่รองรับ Local SEO และ AI Search" (targets local intent; links to `/#local-seo` and `/about`).
   - *Brief 3:* "เช็กลิสต์ย้ายโดเมนเว็บไซต์ไม่ให้อันดับตก (Zero-Traffic-Loss Migration)" (builds authority; links to `/articles/seo`).
3. **News Category Cleanup (`docs/content-sxo-audit.md`):**
   - Re-map misplaced SEO/AI articles out of `/news/automotive`, `/news/phone`, and `/news/game` with 301 redirects in `next.config.ts`, and enrich `/news/digital-business` and `/news/ai`.

---

## Days 61–90: Safe Backlinks & Zero-Traffic-Loss Custom `.com` Migration
1. **Safe Thai & Global Profile/Directory Backlinks:**
   - **Global Dev & Agency Profiles:** GitHub Organization (`github.com/kimx-web`), LinkedIn Company Page, Behance / Dribbble (UI/UX portfolio showcases), Product Hunt / Clutch / Sortlist.
   - **Thai Business & Freelance Channels:** Fastwork profile, Thai SME directories, Google Business Profile posts, and partner/client case study mentions.
   - **AI Citation Signals (`seo-geo`):** Publish YouTube Shorts/walkthroughs of portfolio speed tests (e.g., MJ-TH Express 100/100 SEO) and share technical insights on Thai dev/business communities to grow unlinked brand mentions.
2. **Zero-Traffic-Loss Custom `.com` Domain Migration Checklist:**
   - [ ] Purchase & verify custom `.com` domain on Vercel + DNS (HTTPS/SSL active).
   - [ ] Update `NEXT_PUBLIC_SITE_URL`, `src/lib/seo.ts`, `src/data/site.ts`, `public/llms.txt`, and `scripts/validate-sitemap.js` to the new `.com` domain.
   - [ ] Configure **301 Permanent Redirects** (1-to-1 URL mapping, zero redirect chains) from `kimx-web.vercel.app/*` → `https://<custom-domain>.com/:splat`.
   - [ ] Run `npm run build && npm run seo:check` to verify 100% canonicals, sitemap URLs, and JSON-LD `@id`s point to the new `.com` domain.
   - [ ] Verify both properties in Google Search Console, submit the new `.com` sitemap, and trigger **GSC Change of Address** from `kimx-web.vercel.app` to `<custom-domain>.com`.
   - [ ] Update GBP, Facebook, LINE, and portfolio footer links to the new `.com` domain, and monitor GSC Coverage + Crawl Stats weekly for 30 days.
