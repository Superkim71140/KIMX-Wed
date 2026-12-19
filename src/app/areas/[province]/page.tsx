import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, Phone, CheckCircle2, ArrowRight, MapPin } from "lucide-react";
import { buildMetadata, siteUrl } from "@/lib/seo";
import { getBreadcrumbsSchema, safeJsonLd } from "@/lib/schema";
import { siteConfig } from "@/data/site";
import { serviceAreaProvinces, getProvinceBySlug } from "@/data/service-areas";
import { servicePages } from "@/data/services";
import { portfolioItems } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import CTAButton from "@/components/ui/CTAButton";
import DistrictAccordion from "@/components/areas/DistrictAccordion";

interface PageProps {
  params: Promise<{ province: string }>;
}

export async function generateStaticParams() {
  return serviceAreaProvinces.map((p) => ({
    province: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { province } = await params;
  const data = getProvinceBySlug(province);

  if (!data) {
    return buildMetadata({
      title: "ไม่พบพื้นที่ให้บริการ",
      noIndex: true,
      path: `/areas/${province}`,
    });
  }

  return buildMetadata({
    title: data.metaTitle,
    description: data.metaDescription,
    path: `/areas/${data.slug}`,
  });
}

export default async function ProvinceAreaPage({ params }: PageProps) {
  const { province } = await params;
  const data = getProvinceBySlug(province);

  if (!data) {
    notFound();
  }

  const totalSubDistricts = data.districts.reduce(
    (sum, d) => sum + d.subDistricts.length,
    0
  );

  const areaServedEntities = [
    { "@type": "AdministrativeArea", name: data.provinceName },
    ...data.districts.map((d) => ({
      "@type": "City",
      name: `${d.name}, ${data.provinceName}`,
    })),
  ];

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/areas/${data.slug}#localbusiness`,
      name: `${siteConfig.brandNameFull} — ${data.provinceName}`,
      alternateName: "KIMX Web",
      parentOrganization: { "@id": `${siteUrl}/#organization` },
      url: `${siteUrl}/areas/${data.slug}`,
      image: `${siteUrl}/assets/images/kimx-web-og-1200x630.jpg`,
      telephone: siteConfig.telephone,
      email: siteConfig.email,
      priceRange: `${siteConfig.pricingMin} - ${siteConfig.pricingMax}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bangkok",
        addressRegion: "Bangkok",
        addressCountry: "TH",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
      areaServed: areaServedEntities,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/areas/${data.slug}#service`,
      name: data.h1Keyword,
      description: data.metaDescription,
      provider: { "@id": `${siteUrl}/#organization` },
      areaServed: areaServedEntities,
      serviceType: "Web Design & SEO",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${siteUrl}/areas/${data.slug}#faq`,
      mainEntity: data.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "พื้นที่ให้บริการ", url: "/areas" },
      { name: data.provinceName, url: `/areas/${data.slug}` },
    ]),
  ];

  const otherProvinces = serviceAreaProvinces.filter((p) => p.slug !== data.slug);
  // Real live client sites; BLK99 serves Samut Sakhon–Bangkok so it leads on those two pages.
  const caseStudies = portfolioItems
    .filter((p) => p.liveUrl)
    .sort((a, b) =>
      ["samut-sakhon", "bangkok"].includes(data.slug)
        ? Number(b.slug === "blk99-transport") - Number(a.slug === "blk99-transport")
        : 0
    )
    .slice(0, 3);

  return (
    <div className="relative pt-28 pb-24 overflow-x-clip bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }}
      />

      <Container>
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-slate-600 m-0 p-0 list-none">
            <li>
              <Link href="/" className="hover:text-slate-900 transition-colors">
                หน้าหลัก
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-slate-400" />
            </li>
            <li>
              <Link href="/areas" className="hover:text-slate-900 transition-colors">
                พื้นที่ให้บริการ
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={14} className="text-slate-400" />
            </li>
            <li>
              <span className="text-slate-900 font-semibold" aria-current="page">
                {data.provinceName}
              </span>
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <header className="max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 mb-4">
            <MapPin size={14} />
            <span>
              ครอบคลุม {data.districts.length} {data.districtLabel} • {totalSubDistricts}{" "}
              {data.subDistrictLabel}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-5">
            {data.h1Keyword}
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-6">
            {data.heroSubtitle}
          </p>

          {/* AI Overview Direct-Answer Summary Block */}
          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/50 p-5 sm:p-6 mb-8">
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
              {data.aiOverviewSummary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <CTAButton variant="line" size="lg" href={siteConfig.lineUrl} external>
              <span className="flex items-center justify-center gap-2">
                <Image
                  src="/line-ar21.svg"
                  alt="LINE"
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain"
                />
                <span>ปรึกษาฟรีทาง LINE ({siteConfig.lineId})</span>
              </span>
            </CTAButton>
            <CTAButton variant="outline" size="lg" href={siteConfig.telephoneRaw} external>
              <span className="flex items-center justify-center gap-2">
                <Phone size={18} />
                <span>โทร {siteConfig.telephone}</span>
              </span>
            </CTAButton>
          </div>
        </header>

        {/* Featured H2 Subsections */}
        <section className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.featuredSubsections.map((sub) => (
              <div
                key={sub.h2}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs"
              >
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
                  {sub.h2}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {sub.summary}
                </p>
              </div>
            ))}

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">
                จุดเด่นเว็บไซต์สำหรับธุรกิจใน{data.provinceName}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                {data.localInsights}
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600 shrink-0" />
                  <span>โหลดไวระดับ A+ รองรับมือถือ 100%</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-teal-600 shrink-0" />
                  <span>วาง LocalBusiness Schema และ Google Search Console ฟรี</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Complete District & Sub-district Directory (Tabs / Accordion) */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            รายชื่อ{data.districtLabel}และ{data.subDistrictLabel}ที่ให้บริการในจังหวัด
            {data.provinceName}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mb-6">
            คลิกเลือก{data.districtLabel}เพื่อดูรายชื่อ{data.subDistrictLabel}ทั้งหมด (
            {data.districts.length} {data.districtLabel} {totalSubDistricts}{" "}
            {data.subDistrictLabel})
          </p>

          <DistrictAccordion
            districts={data.districts}
            districtLabel={data.districtLabel}
            subDistrictLabel={data.subDistrictLabel}
          />
        </section>

        {/* FAQs */}
        <section className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6">
            คำถามที่พบบ่อยเกี่ยวกับการทำเว็บไซต์ใน{data.provinceName}
          </h2>
          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Real delivered work → case studies */}
        <section className="mb-8 rounded-3xl border border-slate-200 bg-white p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">ผลงานเว็บไซต์จริงที่ KIMX Web ส่งมอบแล้ว</h2>
            <Link href="/services/transport-website" className="text-sm font-semibold text-teal-700 hover:underline">
              ดูบริการรับทำเว็บไซต์ขนส่ง →
            </Link>
          </div>
          <ul className="m-0 mt-4 list-none p-0">
            {caseStudies.map((p) => (
              <li key={p.slug} className="flex items-center justify-between gap-4 border-t border-slate-100 py-3.5">
                <div className="min-w-0">
                  <Link href={`/portfolio/${p.slug}`} className="font-semibold text-slate-900 hover:text-teal-700">
                    {p.title}
                  </Link>
                  <span className="ml-2 text-sm text-slate-500">{p.industry}</span>
                </div>
                <Link href={`/portfolio/${p.slug}`} className="shrink-0 text-sm font-semibold text-teal-700 hover:underline">
                  อ่านกรณีศึกษา →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Internal Links to Services & Other Provinces */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4">
              บริการที่แนะนำสำหรับธุรกิจใน{data.provinceName}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {servicePages.slice(0, 6).map((svc) => (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-800 hover:border-teal-500/50 hover:text-teal-700 transition-colors"
                >
                  <span>{svc.keyword}</span>
                  <ArrowRight size={14} className="text-teal-600 shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7">
            <h2 className="text-xl font-extrabold text-slate-900 mb-4">
              พื้นที่ให้บริการจังหวัดใกล้เคียง
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {otherProvinces.map((p) => (
                <Link
                  key={p.slug}
                  href={`/areas/${p.slug}`}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-800 hover:border-teal-500/50 hover:text-teal-700 transition-colors"
                >
                  <span>{p.h1Keyword}</span>
                  <ArrowRight size={14} className="text-teal-600 shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Container>
    </div>
  );
}
