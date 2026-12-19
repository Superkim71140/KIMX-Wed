import { siteConfig } from "@/data/site";
import { siteUrl, defaultTitle, defaultDescription } from "./seo";
import { pricingPlans } from "@/data/pricing";
import { homeFaqs, aboutFaqs, type Faq } from "@/data/faq";
import { Article } from "@/data/articles";
import { NewsArticle } from "@/data/news";
import { PortfolioItem } from "@/data/portfolio";
import { NormalizedArticle } from "@/lib/articles/types";

/**
 * safeJsonLd — Serializes structured data objects to a JSON string and replaces
 * '<' characters with Unicode escape sequences to prevent script injection.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

// ---------------------------------------------------------------------------
// Shared entity graph — every page references the same @id nodes (E-E-A-T).
// ---------------------------------------------------------------------------
const ORG_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;
const SERVICE_ID = `${siteUrl}/#service`;
const LOGO_URL = `${siteUrl}/assets/images/kimx-web-logo-512.png`;
const OG_URL = `${siteUrl}/assets/images/kimx-web-og-1200x630.jpg`;
const TELEPHONE_E164 = `+66-${siteConfig.telephone.replace(/^0/, "")}`;

const openingHours = {
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  "opens": "09:00",
  "closes": "18:00",
};

const areaServed = [
  { "@type": "AdministrativeArea", "name": "Bangkok", "alternateName": "กรุงเทพมหานคร" },
  { "@type": "AdministrativeArea", "name": "Nonthaburi", "alternateName": "นนทบุรี" },
  { "@type": "AdministrativeArea", "name": "Pathum Thani", "alternateName": "ปทุมธานี" },
  { "@type": "AdministrativeArea", "name": "Samut Prakan", "alternateName": "สมุทรปราการ" },
  { "@type": "AdministrativeArea", "name": "Samut Sakhon", "alternateName": "สมุทรสาคร" },
];

const toNumber = (price: string) => Number(price.replace(/[^0-9.]/g, ""));

function getOrganizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    "name": siteConfig.brandNameFull,
    "alternateName": siteConfig.brandName,
    "url": siteUrl,
    "logo": { "@type": "ImageObject", "@id": `${siteUrl}/#logo`, "url": LOGO_URL, "width": 512, "height": 512, "caption": siteConfig.brandNameFull },
    "image": { "@id": `${siteUrl}/#logo` },
    "email": siteConfig.email,
    "telephone": TELEPHONE_E164,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": TELEPHONE_E164,
      "contactType": "customer service",
      "email": siteConfig.email,
      "availableLanguage": ["th", "en"],
      "areaServed": "TH",
      "hoursAvailable": openingHours,
    },
    "sameAs": [siteConfig.facebookUrl, siteConfig.lineUrl],
  };
}

function getServiceNode() {
  return {
    "@type": "ProfessionalService",
    "@id": SERVICE_ID,
    "name": siteConfig.brandNameFull,
    "alternateName": siteConfig.brandName,
    "url": siteUrl,
    "image": OG_URL,
    "logo": { "@id": `${siteUrl}/#logo` },
    "parentOrganization": { "@id": ORG_ID },
    "telephone": TELEPHONE_E164,
    "email": siteConfig.email,
    "priceRange": `${siteConfig.pricingMin} - ${siteConfig.pricingMax}`,
    "currenciesAccepted": "THB",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bangkok",
      "addressRegion": "Bangkok",
      "addressCountry": "TH",
    },
    "geo": { "@type": "GeoCoordinates", "latitude": 13.7563, "longitude": 100.5018 },
    "openingHoursSpecification": openingHours,
    "areaServed": areaServed,
    "knowsAbout": ["Web Design", "Next.js", "Technical SEO", "Local SEO", "Generative Engine Optimization", "Core Web Vitals"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "แพ็กเกจรับทำเว็บไซต์",
      "itemListElement": pricingPlans.map((plan) => ({
        "@type": "Offer",
        "name": plan.name,
        "description": plan.features.join(", "),
        "priceCurrency": "THB",
        "price": toNumber(plan.price),
        "priceSpecification": {
          "@type": "PriceSpecification",
          "priceCurrency": "THB",
          "minPrice": toNumber(plan.price),
          ...(plan.price.endsWith("+") ? {} : { "maxPrice": toNumber(plan.price) }),
        },
        "itemOffered": { "@type": "Service", "name": plan.name, "provider": { "@id": SERVICE_ID } },
        "url": `${siteUrl}/#pricing`,
      })),
    },
  };
}

function getWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    "name": siteConfig.brandName,
    "url": siteUrl,
    "inLanguage": "th-TH",
    "publisher": { "@id": ORG_ID },
  };
}

function getFaqNode(faqs: Faq[], pageId: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageId}#faq`,
    "isPartOf": { "@id": pageId },
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
}

/**
 * getHomepageSchema — one connected @graph: Organization, WebSite, WebPage,
 * ProfessionalService (with offers) and an FAQPage that mirrors the visible FAQ.
 */
export function getHomepageSchema() {
  const webPageId = `${siteUrl}/#webpage`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebsiteNode(),
      {
        "@type": "WebPage",
        "@id": webPageId,
        "url": siteUrl,
        "name": defaultTitle,
        "description": defaultDescription,
        "inLanguage": "th-TH",
        "isPartOf": { "@id": WEBSITE_ID },
        "about": { "@id": SERVICE_ID },
        "primaryImageOfPage": { "@type": "ImageObject", "url": OG_URL },
      },
      getServiceNode(),
      getFaqNode(homeFaqs, webPageId),
    ],
  };
}

export function getArticleSchema(article: Article | NewsArticle | NormalizedArticle) {
  const isNews = "categorySlug" in article && !!article.categorySlug;
  const canonicalUrl = isNews
    ? `${siteUrl}/news/${article.categorySlug}/${article.slug}`
    : `${siteUrl}/articles/${article.slug}`;

  const rawImage = "coverImage" in article && article.coverImage
    ? article.coverImage
    : ("image" in article && article.image ? article.image : "/assets/images/kimx-web-og-1200x630.jpg");

  const absoluteImageUrl = rawImage.startsWith("http")
    ? rawImage
    : `${siteUrl}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  const schemaType = isNews ? "NewsArticle" : "Article";
  const desc = "excerpt" in article ? article.excerpt : article.description;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${canonicalUrl}#article`,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": canonicalUrl
    },
    "headline": article.title,
    "description": desc,
    "image": [absoluteImageUrl],
    "datePublished": article.publishedAt,
    "dateModified": article.updatedAt,
    "author": {
      "@type": "Person",
      "name": article.author || "KIMX Team"
    },
    "publisher": {
      "@type": "Organization",
      "@id": ORG_ID,
      "name": "KIMX Web Agency",
      "logo": {
        "@type": "ImageObject",
        "url": `${siteUrl}/assets/images/kimx-web-logo-512.png`
      }
    }
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "หน้าหลัก",
        "item": siteUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": isNews ? "ข่าวสาร" : "บทความ",
        "item": isNews ? `${siteUrl}/news` : `${siteUrl}/articles`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": article.title,
        "item": canonicalUrl
      }
    ]
  };

  return [articleSchema, breadcrumbs];
}

export function getAboutPageSchema() {
  const pageUrl = `${siteUrl}/about`;
  const pageId = `${pageUrl}#aboutpage`;
  const breadcrumb = {
    ...getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "เกี่ยวกับเรา", url: "/about" },
    ]),
    "@context": undefined,
    "@id": `${pageUrl}#breadcrumb`,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      getOrganizationNode(),
      getWebsiteNode(),
      getServiceNode(),
      {
        "@type": "AboutPage",
        "@id": pageId,
        "url": pageUrl,
        "name": ABOUT_TITLE,
        "description": ABOUT_DESCRIPTION,
        "inLanguage": "th-TH",
        "isPartOf": { "@id": WEBSITE_ID },
        "about": { "@id": ORG_ID },
        "mainEntity": { "@id": SERVICE_ID },
        "breadcrumb": { "@id": `${pageUrl}#breadcrumb` },
      },
      breadcrumb,
      getFaqNode(aboutFaqs, pageId),
    ],
  };
}

export const ABOUT_TITLE = "เกี่ยวกับ KIMX Web | ทีมรับทำเว็บไซต์และ SEO กรุงเทพฯ และปริมณฑล";
export const ABOUT_DESCRIPTION =
  `รู้จัก KIMX Web Agency ทีมรับทำเว็บไซต์และวางระบบ SEO กรุงเทพฯ และปริมณฑล มาตรฐานงาน วิธีร่วมงาน (SME, Agency Partner, Retainer) และช่องทางติดต่อ โทร ${siteConfig.telephone}`;

export function getArticlesCollectionSchema(items: Article[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${siteUrl}/articles#collection`,
      "url": `${siteUrl}/articles`,
      "name": "บทความ SEO และ Web Design | คลังความรู้จาก KIMX Web",
      "description": "รวมบทความเทคนิค SEO, Web Performance, Web Design และกลยุทธ์เว็บไซต์สำหรับธุรกิจที่ต้องการเติบโตบน Google",
      "publisher": { "@id": `${siteUrl}/#organization` },
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": items.map((art, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "url": art.categorySlug
            ? `${siteUrl}/news/${art.categorySlug}/${art.slug}`
            : `${siteUrl}/articles/${art.slug}`,
          "name": art.title,
        })),
      },
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "บทความ", url: "/articles" },
    ]),
  ];
}

export function getPortfolioCollectionSchema(items: PortfolioItem[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${siteUrl}/portfolio#collection`,
      "url": `${siteUrl}/portfolio`,
      "name": "ผลงานรับทำเว็บไซต์ | Portfolio - KIMX Web",
      "description": "ชมผลงานออกแบบและพัฒนาเว็บไซต์จาก KIMX Web ทั้งเว็บไซต์บริษัท E-commerce Landing Page และ Custom Web System",
      "publisher": { "@id": `${siteUrl}/#organization` },
      "mainEntity": {
        "@type": "ItemList",
        "itemListElement": items.map((item, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "url": `${siteUrl}/portfolio/${item.slug}`,
          "name": item.title,
        })),
      },
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "ผลงาน", url: "/#portfolio" },
    ]),
  ];
}

export function getPortfolioItemSchema(item: PortfolioItem) {
  const canonicalUrl = `${siteUrl}/portfolio/${item.slug}`;
  const imageUrl = item.image.startsWith("http")
    ? item.image
    : `${siteUrl}${item.image.startsWith("/") ? "" : "/"}${item.image}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      "@id": `${canonicalUrl}#work`,
      "url": canonicalUrl,
      "name": item.title,
      "headline": `${item.title} | Portfolio Case Study`,
      "description": item.description,
      "image": imageUrl,
      "creator": {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        "name": "KIMX Web Agency",
      },
      "about": item.industry || "Web Design & SEO",
      "keywords": item.tags.join(", "),
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "ผลงาน", url: "/#portfolio" },
      { name: item.title, url: `/portfolio/${item.slug}` },
    ]),
  ];
}

export function getBreadcrumbsSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url.startsWith("http") ? item.url : `${siteUrl}${item.url}`
    }))
  };
}
