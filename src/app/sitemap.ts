import { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { newsArticles } from "@/data/news";
import { portfolioItems } from "@/data/portfolio";
import { serviceAreaProvinces } from "@/data/service-areas";
import { servicePages } from "@/data/services";
import { siteUrl } from "@/lib/seo";

export const revalidate = 86400;

function getLatestCategoryDate(categorySlug: string): Date {
  const categoryArticles = newsArticles.filter((art) => art.categorySlug === categorySlug);
  if (categoryArticles.length === 0) return new Date();
  
  const latest = categoryArticles.reduce((latestArt, currentArt) => 
    new Date(currentArt.updatedAt) > new Date(latestArt.updatedAt) ? currentArt : latestArt
  );
  return new Date(latest.updatedAt);
}

function getLatestNewsDate(): Date {
  if (newsArticles.length === 0) return new Date("2026-10-01T00:00:00Z");
  const latest = newsArticles.reduce((latestArt, currentArt) =>
    new Date(currentArt.updatedAt) > new Date(latestArt.updatedAt) ? currentArt : latestArt
  );
  return new Date(latest.updatedAt);
}

function getLatestArticleDate(): Date {
  const evergreen = articles.filter((a) => a.slug && !a.categorySlug);
  if (evergreen.length === 0) return new Date("2026-10-01T00:00:00Z");
  const latest = evergreen.reduce((latestArt, currentArt) =>
    new Date(currentArt.updatedAt) > new Date(latestArt.updatedAt) ? currentArt : latestArt
  );
  return new Date(latest.updatedAt);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteUrl.endsWith('/') ? siteUrl.slice(0, -1) : siteUrl;
  const latestNewsDate = getLatestNewsDate();
  const latestArticleDate = getLatestArticleDate();

  // Static routes with realistic modification dates
  const routes = [
    {
      url: `${baseUrl}`,
      lastModified: new Date("2026-12-14T00:00:00Z"),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-14T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: latestArticleDate,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
  ];

  // Dynamic article routes (excluding news articles with categorySlug)
  const articleRoutes = articles
    .filter((article) => article.slug && !article.categorySlug)
    .map((article) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // Dynamic portfolio routes
  const portfolioRoutes = portfolioItems
    .filter((item) => item.slug)
    .map((item) => ({
      url: `${baseUrl}/portfolio/${item.slug}`,
      lastModified: new Date("2026-12-14T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // News Hub main route
  const newsRoutes = [
    {
      url: `${baseUrl}/news`,
      lastModified: latestNewsDate,
      changeFrequency: "daily" as const,
      priority: 0.8,
    },
  ];

  // News Category routes
  const categories = [
    "ai",
    "phone",
    "game",
    "tech",
    "automotive",
    "cyber-security",
    "digital-business",
    "how-to"
  ];
  const newsCategoryRoutes = categories
    .filter((cat) => newsArticles.some((art) => art.categorySlug === cat))
    .map((cat) => ({
      url: `${baseUrl}/news/${cat}`,
      lastModified: getLatestCategoryDate(cat),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // News Article detail routes
  const newsArticleRoutes = newsArticles
    .filter((art) => art.slug && art.categorySlug)
    .map((art) => ({
      url: `${baseUrl}/news/${art.categorySlug}/${art.slug}`,
      lastModified: new Date(art.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  // Area Hub & Provincial Pages
  const areaRoutes = [
    {
      url: `${baseUrl}/areas`,
      lastModified: new Date("2026-11-27T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...serviceAreaProvinces.map((prov) => ({
      url: `${baseUrl}/areas/${prov.slug}`,
      lastModified: new Date("2026-11-27T00:00:00Z"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  // Dedicated Service Pages
  const serviceRoutes = servicePages.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: new Date("2026-11-27T00:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...routes,
    ...areaRoutes,
    ...serviceRoutes,
    ...articleRoutes,
    ...portfolioRoutes,
    ...newsRoutes,
    ...newsCategoryRoutes,
    ...newsArticleRoutes,
  ];
}
