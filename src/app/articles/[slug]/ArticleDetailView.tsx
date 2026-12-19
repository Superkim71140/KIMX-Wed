import React from "react";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { buildMetadata, siteUrl } from "@/lib/seo";
import { getArticleSchema, safeJsonLd } from "@/lib/schema";
import ArticleHero from "@/components/articles/ArticleHero";
import ArticleContent from "@/components/articles/ArticleContent";
import ArticleCTA from "@/components/articles/ArticleCTA";
import ArticleCard from "@/components/articles/ArticleCard";
import Container from "@/components/ui/Container";
import ArticleFooterActions from "@/components/articles/ArticleFooterActions";
import ContextualInternalLinks from "@/components/articles/ContextualInternalLinks";

export const revalidate = 86400;

interface ViewProps {
  params: Promise<{ slug: string }>;
}

// Generate Static Params for build pre-rendering
export async function generateStaticParams() {
  // News-mapped articles live only at /news/[category]/[slug] (308 via next.config / permanentRedirect)
  return articles.filter((article) => !article.categorySlug).map((article) => ({
    slug: article.slug,
  }));
}

// Dynamic SEO Metadata Generator
export async function generateMetadata({ params }: ViewProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((art) => art.slug === slug);

  if (!article) {
    return buildMetadata({
      title: "บทความไม่พบ",
      noIndex: true,
      path: `/articles/${slug}`,
    });
  }

  const canonicalPath = article.categorySlug
    ? `/news/${article.categorySlug}/${article.slug}`
    : `/articles/${article.slug}`;

  return buildMetadata({
    title: article.title,
    description: article.description,
    path: canonicalPath,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    author: article.author || "KIMX Team",
  });
}

export default async function ArticleDetailView({ params }: ViewProps) {
  const { slug } = await params;
  const article = articles.find((art) => art.slug === slug);

  if (!article) {
    notFound();
  }

  // Redirect to news route if this article is mapped as a news category item
  if (article.categorySlug) {
    permanentRedirect(`/news/${article.categorySlug}/${article.slug}`);
  }

  // Related articles (excluding current article)
  const relatedArticles = articles
    .filter((art) => art.slug !== slug)
    .slice(0, 3);

  // Absolute Image URL for schema
  const imagePath = article.image || "/assets/images/kimx-web-og-1200x630.jpg";
  const absoluteImageUrl = imagePath.startsWith("http")
    ? imagePath
    : `${siteUrl}${imagePath.startsWith("/") ? "" : "/"}${imagePath}`;

  const schemas = getArticleSchema(article);

  return (
    <>
      {/* Schema Injection */}
      {Array.isArray(schemas) ? (
        schemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
          />
        ))
      ) : (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }}
        />
      )}

      <article className="bg-transparent">
        {/* Article Hero */}
        <ArticleHero article={article} />

        {/* Dynamic Rich Text Content Nodes */}
        <ArticleContent article={article} />

        {/* Related Action Box */}
        <ArticleCTA slug={article.slug} accentColor={article.accentColor} />

        <Container>
          <ArticleFooterActions 
            returnUrl="/articles"
            title={article.title}
            canonicalUrl={`${siteUrl}/articles/${article.slug}`}
          />
        </Container>

        {/* ===== CONTEXTUAL INTERNAL LINKS ===== */}
        <ContextualInternalLinks
          articleSlug={article.slug}
          categorySlug={article.categorySlug}
          tags={article.tags}
        />

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="py-12 pb-24 border-t border-slate-200/60 bg-transparent">
            <Container>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8 font-sans">
                บทความอื่นๆ ที่น่าสนใจ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {relatedArticles.map((relatedArt) => (
                  <ArticleCard key={relatedArt.slug} article={relatedArt} />
                ))}
              </div>
            </Container>
          </section>
        )}
      </article>
    </>
  );
}
