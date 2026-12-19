import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Plus,
} from "lucide-react";
import { buildMetadata, siteUrl } from "@/lib/seo";
import { getBreadcrumbsSchema, safeJsonLd } from "@/lib/schema";
import { PRICE, pricingPlans } from "@/data/pricing";
import { servicePages, getServiceBySlug } from "@/data/services";
import { portfolioItems } from "@/data/portfolio";
import { articles } from "@/data/articles";
import { serviceAreaProvinces } from "@/data/service-areas";
import Container from "@/components/ui/Container";
import TechStackStrip from "@/components/TechStackStrip";
import { Eyebrow, SectionHead, LineLink, CtaOrbCard, darkPill, ghostPill, focus } from "@/components/ui/editorial";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({ title: "ไม่พบบริการ", noIndex: true, path: `/services/${slug}` });
  }
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

// ---------------------------------------------------------------------------
// Shared content (original KIMX copy)
// ---------------------------------------------------------------------------
const comparisonCols = ["ทำเอง (Canva / Google Sites)", "เว็บสำเร็จรูปรายเดือน", "จ้าง KIMX Web"] as const;
const comparisonRows: { label: string; cells: [string, string, string] }[] = [
  { label: "ค่าใช้จ่าย", cells: ["ฟรีถึงหลักร้อยต่อเดือน แต่แลกด้วยเวลาของคุณเอง", "จ่ายรายเดือนต่อเนื่อง ราคาขึ้นตามฟีเจอร์", `เริ่ม ฿${PRICE.onePage} จ่ายครั้งเดียว ต่ออายุปีละ ฿${PRICE.renewalPerYear}`] },
  { label: "เวลาที่ใช้", cells: ["หลายสัปดาห์ ต้องเรียนรู้เอง", "1–3 วัน ถ้าใช้เทมเพลตตามเดิม", "3–14 วันทำการ ทีมทำให้ครบ"] },
  { label: "ดีไซน์", cells: ["เทมเพลตซ้ำกับคนอื่น", "ปรับได้ในกรอบของแพลตฟอร์ม", "ออกแบบเฉพาะแบรนด์ของคุณ"] },
  { label: "ความเร็วและ SEO", cells: ["ปรับแต่งได้น้อยมาก", "ขึ้นกับแพลตฟอร์ม", "Core Web Vitals + Technical SEO ตั้งแต่วันแรก"] },
  { label: "ระบบเฉพาะ", cells: ["แทบทำไม่ได้", "ต้องหาปลั๊กอินหรืออัปเกรดแพ็กเกจ", "เขียนเพิ่มได้ตามธุรกิจ เช่น จองคิว ตารางราคา"] },
  { label: "หลังเปิดเว็บ", cells: ["ดูแลเองทั้งหมด", "ย้ายออกจากแพลตฟอร์มได้ยาก", "ดูแลฟรี 1 ปี และเป็นเจ้าของเว็บ 100%"] },
  { label: "เหมาะกับ", cells: ["ทดลองไอเดีย ยังไม่มีงบ", "ร้านเล็กที่อยากเริ่มเร็ว", "ธุรกิจที่อยากได้ลูกค้าจาก Google จริง"] },
];

const inclusions = [
  "Responsive รองรับมือถือ แท็บเล็ต และคอมพิวเตอร์",
  "โครงสร้าง Technical SEO / AEO และ Schema",
  "SSL (HTTPS) ปลอดภัยทุกหน้า",
  "ติดตั้ง Google Search Console & Analytics",
  "พัฒนาด้วย Next.js โหลดไว",
  "ดูแลระบบฟรี 1 ปีหลังส่งมอบ",
];

const steps = [
  { title: "ปรึกษาและสรุปขอบเขต", desc: "คุยเป้าหมายธุรกิจฟรี แล้วสรุปหน้าเว็บ ฟังก์ชัน และราคาเป็นใบเสนอราคาที่ชัดเจน" },
  { title: "ออกแบบและพัฒนา", desc: "ออกแบบหน้าตาตามแบรนด์ เขียนโค้ดจริงด้วย Next.js และส่งลิงก์ให้ดูความคืบหน้า" },
  { title: "ตรวจ ปรับแก้ และวาง SEO", desc: "ปรับแก้ตามคอมเมนต์ ตรวจความเร็ว ใส่ Metadata, Schema และ Sitemap" },
  { title: "เปิดใช้งานและดูแลต่อ", desc: "เชื่อมโดเมน ส่ง Sitemap เข้า Search Console และดูแลระบบฟรี 1 ปี" },
];

const relatedArticleSlugs = ["seo", "speed-performance", "web-design-2025"];

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const kind = service.kind ?? "web";
  const isWeb = kind === "web";
  const relatedPortfolio = service.relatedPortfolioSlugs
    .map((s) => portfolioItems.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const otherServices = servicePages.filter((s) => s.slug !== service.slug);
  const relatedArticles = relatedArticleSlugs
    .map((s) => articles.find((a) => a.slug === s && !a.categorySlug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  const numericPrice = service.startingPrice.replace(/[^\d]/g, "");

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${siteUrl}/services/${service.slug}#service`,
      name: service.keyword,
      description: service.metaDescription,
      url: `${siteUrl}/services/${service.slug}`,
      provider: { "@id": `${siteUrl}/#service` },
      areaServed: serviceAreaProvinces.map((p) => ({ "@type": "AdministrativeArea", name: p.provinceName })),
      ...(numericPrice
        ? { offers: { "@type": "Offer", priceCurrency: "THB", price: numericPrice, url: `${siteUrl}/services/${service.slug}#service-pricing` } }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${siteUrl}/services/${service.slug}#faq`,
      mainEntity: service.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "บริการ", url: "/#services" },
      { name: service.keyword, url: `/services/${service.slug}` },
    ]),
  ];

  return (
    <div className="kimx-type-reset relative bg-white pb-24 pt-24 text-[#475569] sm:pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }} />

      {/* 1. HERO CARD */}
      <section>
        <Container>
          <div className="rounded-3xl bg-[#F4F5F7] p-6 sm:p-8 md:p-12">
            <nav aria-label="Breadcrumb">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm text-[#64748B]">
                <li><Link href="/" className="hover:text-[#0F172A]">หน้าหลัก</Link></li>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
                <li><Link href="/#services" className="hover:text-[#0F172A]">บริการ</Link></li>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
                <li aria-current="page" className="font-medium text-[#0F172A]">{service.keyword}</li>
              </ol>
            </nav>

            <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <Eyebrow>{service.keyword}</Eyebrow>
                <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
                  {service.h1}
                </h1>
                <p className="mt-6 text-base leading-[1.85] text-[#475569]">{service.heroSummary}</p>
                <p className="mt-4 text-base leading-[1.85] text-[#475569]">
                  ทุกงานเขียนด้วยโค้ดจริงบน Next.js วางโครงสร้าง SEO และ Schema ตั้งแต่วันแรก
                  แล้วส่งมอบพร้อม Google Search Console เพื่อให้คุณวัดผลได้จริงหลังเปิดเว็บ
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <LineLink className={darkPill}>
                    ปรึกษาเรื่องเว็บไซต์ <ArrowRight size={15} aria-hidden="true" />
                  </LineLink>
                  <a href="#service-pricing" className={`inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-[#0F766E] hover:underline ${focus}`}>
                    ดูราคา <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <dl className="m-0 divide-y divide-slate-100 rounded-2xl border border-slate-200/70 bg-white p-6 lg:col-span-5">
                <div className="pb-4">
                  <dt className="text-xs font-medium text-[#64748B]">ราคาเริ่มต้น</dt>
                  <dd className="m-0 mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">{service.startingPrice}</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-medium text-[#64748B]">ระยะเวลา</dt>
                  <dd className="m-0 mt-1 text-base font-semibold text-[#0F172A]">{service.timeline}</dd>
                </div>
                <div className="pt-4">
                  <dt className="text-xs font-medium text-[#64748B]">เริ่มต้นอย่างไร</dt>
                  <dd className="m-0 mt-1 text-base font-semibold text-[#0F172A]">ปรึกษาฟรี พร้อมใบเสนอราคาที่ระบุขอบเขตชัดเจน</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. PRICING */}
      <section id="service-pricing" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <SectionHead
            num="01"
            title={isWeb ? "ราคารับทำเว็บไซต์ 2026" : `ราคา${service.keyword}`}
            sub={isWeb ? "ราคาชัดเจนตั้งแต่ต้น ทุกแพ็กเกจรวมโครงสร้าง SEO และดูแลฟรี 1 ปี ราคาสุดท้ายขึ้นกับฟังก์ชันที่ต้องการ" : "ทีมงานประเมินจากขอบเขตงานจริง และแจ้งราคาก่อนเริ่มงานทุกครั้ง"}
          />
          {isWeb ? (
            <ul className="m-0 mt-10 grid list-none divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-0 md:grid-cols-3 md:divide-x md:divide-y-0">
              {pricingPlans.map((plan) => (
                <li key={plan.id} className="relative flex flex-col p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#0F172A]">{plan.name}</h3>
                    {plan.isPopular && <span className="rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white">ยอดนิยม</span>}
                  </div>
                  <p className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A]">฿{plan.price}</p>
                  <p className="mt-1 text-sm text-[#64748B]">{plan.description}</p>
                  <ul className="m-0 mt-6 grow list-none space-y-2.5 p-0">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm leading-snug text-[#334155]">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <LineLink className={`mt-8 ${plan.isPopular ? darkPill : ghostPill}`}>
                    ปรึกษาทาง LINE <ArrowRight size={15} aria-hidden="true" />
                  </LineLink>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#64748B]">ราคาเริ่มต้น</p>
                <p className="mt-1 text-3xl font-bold tracking-tight text-[#0F172A]">{service.startingPrice}</p>
                <p className="mt-1 text-sm text-[#64748B]">ระยะเวลา {service.timeline}</p>
              </div>
              <LineLink className={darkPill}>
                ปรึกษาทาง LINE <ArrowRight size={15} aria-hidden="true" />
              </LineLink>
            </div>
          )}
        </Container>
      </section>

      {/* 3. COMPARISON (website services only) */}
      {isWeb && (
        <section className="bg-slate-50/90 py-16 sm:py-20">
          <Container>
            <SectionHead title="ทำเว็บไซต์เอง ใช้เว็บสำเร็จรูป หรือจ้าง KIMX Web?" sub="เทียบให้เห็นภาพก่อนตัดสินใจ เลือกแบบที่คุ้มที่สุดกับธุรกิจของคุณ" />
            <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th scope="col" className="w-[18%] px-5 py-4 font-semibold text-[#64748B]"><span className="sr-only">หัวข้อ</span></th>
                    {comparisonCols.map((c, i) => (
                      <th key={c} scope="col" className={`px-5 py-4 font-semibold ${i === 2 ? "bg-[#F0FDFA] text-[#0F766E]" : "text-[#0F172A]"}`}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-100 last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold text-[#0F172A]">{row.label}</th>
                      {row.cells.map((cell, i) => (
                        <td key={i} className={`px-5 py-4 leading-relaxed ${i === 2 ? "bg-[#F0FDFA]/60 font-medium text-[#0F172A]" : "text-[#475569]"}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </section>
      )}

      {/* 4. SCOPE */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHead num="02" title="สิ่งที่คุณจะได้รับ" sub={`โจทย์ที่เจอบ่อยในงาน${service.keyword} และวิธีที่ KIMX Web แก้ให้`} />
          <ul className="m-0 mt-10 grid list-none gap-x-12 p-0 md:grid-cols-2">
            {service.painPoints.map((p) => (
              <li key={p.title} className="flex gap-4 border-b border-slate-200/70 py-6">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-white" aria-hidden="true">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-snug text-[#0F172A]">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.75] text-[#475569]">{p.detail}</p>
                </div>
              </li>
            ))}
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-4 border-b border-slate-200/70 py-6">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#14B8A6]/15 text-[#0F766E]" aria-hidden="true">
                  <Check size={14} strokeWidth={2.5} />
                </span>
                <p className="text-[15px] font-semibold leading-snug text-[#0F172A]">{d}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5. STANDARD INCLUSIONS */}
      {kind !== "design" && (
        <section className="pb-16 sm:pb-20">
          <Container>
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#0F172A]">ทุกเว็บไซต์จาก KIMX Web รวมอะไรบ้าง</h2>
              <ul className="m-0 mt-5 grid list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {inclusions.map((x) => (
                  <li key={x} className="flex gap-2.5 text-sm leading-snug text-[#334155]">
                    <Check size={16} className="mt-0.5 shrink-0 text-[#0F766E]" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>
      )}

      {/* 6. PROCESS */}
      <section className="border-t border-slate-100 py-16 sm:py-20">
        <Container>
          <SectionHead num="03" title="ขั้นตอนการทำงาน" />
          <ol className="m-0 mt-12 grid list-none gap-10 p-0 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="absolute left-12 right-0 top-5 hidden h-px bg-slate-200 md:block" />
                )}
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] font-mono text-sm font-semibold text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-base font-semibold text-[#0F172A]">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.75] text-[#475569]">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7. FAQ (synced with FAQPage schema) */}
      <section className="border-t border-slate-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHead num="04" title="คำถามที่พบบ่อย" />
            </div>
            <div className="lg:col-span-8">
              {service.faqs.map((f, i) => (
                <details key={f.question} className="group border-t border-slate-200 last:border-b" open={i === 0}>
                  <summary className={`flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden ${focus}`}>
                    <h3 className="text-base font-semibold leading-snug text-[#0F172A]">{f.question}</h3>
                    <Plus size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#475569] transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none" />
                  </summary>
                  <p className="pb-6 pr-10 text-[15px] leading-[1.8] text-[#475569]">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 8. TECH STACK */}
      {kind !== "design" && (
        <TechStackStrip className="border-t border-slate-100 py-16 sm:py-20" />
      )}

      {/* 9. REAL WORK + ARTICLES */}
      <section className="border-t border-slate-100 py-16 sm:py-20">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            {relatedPortfolio.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">ผลงานที่เราส่งมอบแล้ว</h2>
                <ul className="m-0 mt-6 list-none p-0">
                  {relatedPortfolio.map((p) => (
                    <li key={p.slug} className="flex items-start justify-between gap-4 border-t border-slate-200 py-5 last:border-b">
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">{p.industry}</p>
                        <Link href={`/portfolio/${p.slug}`} className="mt-1 block text-base font-semibold text-[#0F172A] hover:text-[#0F766E]">
                          {p.title}
                        </Link>
                        <p className="mt-1 line-clamp-1 text-sm text-[#475569]">{p.description}</p>
                      </div>
                      {p.liveUrl ? (
                        <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#0F766E] hover:underline">
                          ดูเว็บไซต์จริง <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <Link href={`/portfolio/${p.slug}`} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-semibold text-[#0F766E] hover:underline">
                          อ่านกรณีศึกษา <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">บทความที่เกี่ยวข้อง</h2>
              <ul className="m-0 mt-6 list-none p-0">
                {relatedArticles.map((a) => (
                  <li key={a.slug} className="border-t border-slate-200 py-5 last:border-b">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#64748B]">{a.category}</p>
                    <Link href={`/articles/${a.slug}`} className="mt-1 flex items-start justify-between gap-4 text-base font-semibold text-[#0F172A] hover:text-[#0F766E]">
                      <span className="line-clamp-2">{a.title}</span>
                      <ArrowUpRight size={16} className="mt-1 shrink-0 text-[#64748B]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 10. RELATED SERVICES + CTA */}
      <section className="border-t border-slate-100 pt-16 sm:pt-20">
        <Container>
          <h2 className="text-xl font-bold text-[#0F172A]">บริการเฉพาะทางและบริการที่เกี่ยวข้อง</h2>
          <ul className="m-0 mt-6 grid list-none gap-x-12 p-0 md:grid-cols-2">
            {otherServices.map((s) => (
              <li key={s.slug} className="border-b border-slate-200">
                <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-4">
                  <span className="text-[15px] font-semibold text-[#0F172A] group-hover:text-[#0F766E]">{s.keyword}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-[#64748B] group-hover:text-[#0F766E]">
                    ดูรายละเอียด <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">{service.keyword}ในพื้นที่</p>
            <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
              {serviceAreaProvinces.map((p) => (
                <li key={p.slug}>
                  <Link href={`/areas/${p.slug}`} className="text-sm font-medium text-[#0F766E] hover:underline">
                    {p.provinceName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <CtaOrbCard className="mt-16" />
        </Container>
      </section>
    </div>
  );
}
