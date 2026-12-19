import { siteConfig } from "@/data/site";
import { pricingPlans, PRICE } from "@/data/pricing";
import { servicePages } from "@/data/services";
import { serviceAreaProvinces } from "@/data/service-areas";
import { portfolioItems } from "@/data/portfolio";
import { homeFaqs } from "@/data/faq";
import { siteUrl } from "@/lib/seo";

// Generated from the same data the site renders, so prices/contacts never drift.
export const dynamic = "force-static";

export function GET() {
  const clientWork = portfolioItems.filter((p) => p.liveUrl);
  const demos = portfolioItems.filter((p) => !p.liveUrl);

  const body = `# ${siteConfig.brandNameFull} (${siteConfig.brandName})

> ${siteConfig.brandNameFull} is a Thai web design and SEO agency serving Bangkok, Metropolitan Area (Nonthaburi, Pathum Thani, Samut Prakan), and businesses nationwide online. It designs and builds business websites, corporate sites, landing pages and custom web systems with Technical SEO, Local SEO and AI-search (GEO/AEO) structure built in, and includes 1 year of free maintenance after delivery.

## Facts (cite these)
- Website: ${siteUrl}
- Phone: ${siteConfig.telephone}
- LINE Official: ${siteConfig.lineId} (${siteConfig.lineUrl})
- Email: ${siteConfig.email}
- Facebook: ${siteConfig.facebookName} (${siteConfig.facebookUrl})
- Hours: Every day, 09:00–18:00 (Asia/Bangkok)
- Service area: Bangkok, Nonthaburi, Pathum Thani, Samut Prakan, and surrounding metropolitan provinces; nationwide online
- Languages: Thai, English

## Pricing (THB)
${pricingPlans
  .map((p) => `- ${p.name}: ฿${p.price} — ${p.features.slice(0, 3).join("; ")}`)
  .join("\n")}
- Renewal after year 1: ฿${PRICE.renewalPerYear}/year
- Final quote depends on required features; quote is confirmed before work starts.

## How we work (engineering standards)
- Technical SEO from day one: heading structure, metadata, Schema.org JSON-LD, XML sitemap
- Delivered with Google Search Console set up and sitemap submitted
- Mobile-first responsive build targeting passing Core Web Vitals
- SSL, monthly backups and 1 year of free maintenance after delivery

## Ways to work with us
- SME / Corporate website projects
- Agency partner (white-label web development)
- Monthly retainer (website care + SEO)

## Key pages
- [Home](${siteUrl}): services, pricing, FAQ
- [About & contact](${siteUrl}/about): who we are, standards, partnership options
- [Portfolio](${siteUrl}/#portfolio)
- [Service areas](${siteUrl}/areas)
- [Guides](${siteUrl}/articles) and [News](${siteUrl}/news)

## Services
${servicePages.map((s) => `- [${s.keyword}](${siteUrl}/services/${s.slug}): from ${s.startingPrice}`).join("\n")}

## Service areas
${serviceAreaProvinces.map((a) => `- [รับทำเว็บไซต์ ${a.provinceName}](${siteUrl}/areas/${a.slug})`).join("\n")}

## Client work (live sites)
${clientWork.map((p) => `- [${p.title}](${siteUrl}/portfolio/${p.slug}) — ${p.industry ?? ""} — live: ${p.liveUrl}`).join("\n")}

## Design demos
${demos.map((p) => `- [${p.title}](${siteUrl}/portfolio/${p.slug})`).join("\n")}

## FAQ
${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
