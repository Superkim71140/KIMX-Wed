import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronRight } from "lucide-react";
import { buildMetadata, siteUrl } from "@/lib/seo";
import { getBreadcrumbsSchema, safeJsonLd } from "@/lib/schema";
import { siteConfig } from "@/data/site";
import { serviceAreaProvinces } from "@/data/service-areas";
import { servicePages } from "@/data/services";
import Container from "@/components/ui/Container";
import { Eyebrow, SectionHead, LineLink, CtaOrbCard, darkPill, focus } from "@/components/ui/editorial";

const TITLE = "พื้นที่ให้บริการรับทำเว็บไซต์ 5 จังหวัด กรุงเทพและปริมณฑล | KIMX Web";
const DESCRIPTION =
  "KIMX Web รับทำเว็บไซต์และวางระบบ Local SEO ครอบคลุมกรุงเทพมหานคร นนทบุรี ปทุมธานี สมุทรปราการ และพื้นที่ปริมณฑล สำหรับ SME บริษัท โรงงาน และธุรกิจขนส่ง";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/areas" });

const localStandards = [
  "หน้าเว็บแยกตามบริการและพื้นที่ที่ลูกค้าค้นหาจริง",
  "Schema ธุรกิจพร้อมระบุพื้นที่ให้บริการ (areaServed)",
  "ชื่อ ที่อยู่ เบอร์โทร (NAP) ตรงกันทุกหน้า",
  "ปุ่มโทรและ LINE กดติดต่อได้ทันทีบนมือถือ",
  "ส่ง Sitemap เข้า Google Search Console ตั้งแต่วันเปิดเว็บ",
  "Responsive และ Core Web Vitals โหลดไวทุกอุปกรณ์",
];

export default function AreasHubPage() {
  const webServices = servicePages.filter((s) => s.kind !== "design");

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${siteUrl}/areas#collection`,
      url: `${siteUrl}/areas`,
      name: TITLE,
      description: DESCRIPTION,
      publisher: { "@id": `${siteUrl}/#organization` },
      about: { "@id": `${siteUrl}/#service` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: serviceAreaProvinces.map((prov, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: `${siteUrl}/areas/${prov.slug}`,
          name: prov.h1Keyword,
        })),
      },
    },
    getBreadcrumbsSchema([
      { name: "หน้าหลัก", url: "/" },
      { name: "พื้นที่ให้บริการ 5 จังหวัด", url: "/areas" },
    ]),
  ];

  return (
    <div className="kimx-type-reset relative bg-white pb-24 pt-24 text-[#475569] sm:pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }} />

      {/* HERO */}
      <section>
        <Container>
          <div className="rounded-3xl bg-[#F4F5F7] p-6 sm:p-8 md:p-12">
            <nav aria-label="Breadcrumb">
              <ol className="m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-sm text-[#64748B]">
                <li><Link href="/" className="hover:text-[#0F172A]">หน้าหลัก</Link></li>
                <li aria-hidden="true"><ChevronRight size={14} /></li>
                <li aria-current="page" className="font-medium text-[#0F172A]">พื้นที่ให้บริการ 5 จังหวัด</li>
              </ol>
            </nav>

            <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <Eyebrow>พื้นที่ให้บริการ Local SEO</Eyebrow>
                <h1 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem]">
                  พื้นที่ให้บริการรับทำเว็บไซต์ 5 จังหวัด
                </h1>
                <p className="mt-6 text-base leading-[1.85] text-[#475569]">
                  KIMX Web ดูแลธุรกิจในกรุงเทพมหานคร นนทบุรี ปทุมธานี สมุทรปราการ และพื้นที่ปริมณฑล
                  ตั้งแต่ร้านค้า SME บริษัท โรงงาน ไปจนถึงธุรกิจขนส่งและรถรับจ้าง พร้อมให้บริการออนไลน์ทั่วประเทศ
                </p>
                <p className="mt-4 text-base leading-[1.85] text-[#475569]">
                  ทุกเว็บวางโครงสร้าง Local SEO ให้ Google เข้าใจว่าคุณให้บริการที่ไหน
                  เพื่อให้ลูกค้าในพื้นที่ค้นเจอและติดต่อคุณได้ทันที
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <LineLink className={darkPill}>
                    ปรึกษาเรื่องเว็บไซต์ <ArrowRight size={15} aria-hidden="true" />
                  </LineLink>
                  <Link href="/#pricing" className={`inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-semibold text-[#0F766E] hover:underline ${focus}`}>
                    ดูแพ็กเกจราคา <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <dl className="m-0 divide-y divide-slate-100 rounded-2xl border border-slate-200/70 bg-white p-6 lg:col-span-5">
                <div className="pb-4">
                  <dt className="text-xs font-medium text-[#64748B]">พื้นที่หลัก</dt>
                  <dd className="m-0 mt-1 text-base font-semibold text-[#0F172A]">กรุงเทพฯ และปริมณฑล (ออนไลน์ทั่วประเทศ)</dd>
                </div>
                <div className="py-4">
                  <dt className="text-xs font-medium text-[#64748B]">ราคาเริ่มต้น</dt>
                  <dd className="m-0 mt-1 text-2xl font-bold tracking-tight text-[#0F172A]">{siteConfig.pricingMin}</dd>
                </div>
                <div className="pt-4">
                  <dt className="text-xs font-medium text-[#64748B]">รูปแบบการทำงาน</dt>
                  <dd className="m-0 mt-1 text-base font-semibold text-[#0F172A]">ปรึกษาออนไลน์หรือนัดคุยงานได้ทุกวัน 09:00–18:00 น.</dd>
                </div>
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* 01 — PROVINCES */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHead num="01" title="เลือกดูพื้นที่ให้บริการแยกตามจังหวัด" />
          <ul className="m-0 mt-10 grid list-none gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
            {serviceAreaProvinces.map((prov) => (
              <li key={prov.slug}>
                <Link
                  href={`/areas/${prov.slug}`}
                  className={`group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-slate-300 hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] ${focus}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100 text-[#0F172A]">
                      <Building2 size={19} aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-[#64748B]">
                      {prov.districts.length} {prov.districtLabel}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#0F172A]">{prov.h1Keyword}</h3>
                  <p className="mt-2 line-clamp-3 grow text-sm leading-[1.75] text-[#475569]">{prov.heroSubtitle}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A] group-hover:text-[#0F766E]">
                    ดูรายละเอียดพื้นที่ <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 02 — LOCAL SEO STANDARDS */}
      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
            <SectionHead num="02" title="ทุกเว็บไซต์ในพื้นที่เป้าหมาย รวมอะไรบ้าง" />
            <ul className="m-0 mt-6 grid list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {localStandards.map((x) => (
                <li key={x} className="flex gap-2.5 text-sm leading-snug text-[#334155]">
                  <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 03 — SERVICES */}
      <section className="border-t border-slate-100 pt-16 sm:pt-20">
        <Container>
          <SectionHead num="03" title="บริการออกแบบเว็บไซต์ครบวงจร" />
          <ul className="m-0 mt-8 grid list-none gap-x-12 p-0 md:grid-cols-2">
            {webServices.map((s) => (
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

          <CtaOrbCard className="mt-16" />
        </Container>
      </section>
    </div>
  );
}
