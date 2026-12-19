import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [25, 50, 75, 90, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about.html",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/articles.html",
        destination: "/articles",
        permanent: true,
      },
      {
        source: "/article-seo.html",
        destination: "/articles/seo",
        permanent: true,
      },
      {
        source: "/article-speed.html",
        destination: "/articles/speed-performance",
        permanent: true,
      },
      {
        source: "/article-design.html",
        destination: "/articles/web-design-2025",
        permanent: true,
      },
      // Duplicate article: keep the news URL as canonical
      {
        source: "/articles/excise-ev-finance-support-2026",
        destination: "/news/automotive/excise-ev-finance-support-2026",
        permanent: true,
      },
      // Portfolio hub now lives on the homepage section
      { source: "/portfolio", destination: "/#portfolio", permanent: true },
      // Removed mockup case studies (replaced by real client sites)
      { source: "/portfolio/ecommerce-online-store", destination: "/#portfolio", permanent: true },
      { source: "/portfolio/landing-sale-page", destination: "/#portfolio", permanent: true },
      { source: "/portfolio/custom-web-system", destination: "/#portfolio", permanent: true },
      // News articles moved to their correct categories (2026-12)
      {
        source: "/news/phone/ai-tools-for-business",
        destination: "/news/ai/ai-tools-for-business",
        permanent: true,
      },
      {
        source: "/news/game/prompt-guide-for-content",
        destination: "/news/how-to/prompt-guide-for-content",
        permanent: true,
      },
      {
        source: "/news/automotive/why-business-needs-weekly-seo-articles",
        destination: "/news/digital-business/why-business-needs-weekly-seo-articles",
        permanent: true,
      },
      {
        source: "/news/automotive/ai-search-and-seo",
        destination: "/news/ai/ai-search-and-seo",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

initOpenNextCloudflareForDev();
