import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  Gauge,
  Handshake,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getAboutPageSchema, safeJsonLd, ABOUT_TITLE, ABOUT_DESCRIPTION } from "@/lib/schema";
import { siteConfig } from "@/data/site";
import { aboutFaqs } from "@/data/faq";
import { portfolioItems } from "@/data/portfolio";
import { serviceAreaProvinces } from "@/data/service-areas";
import Container from "@/components/ui/Container";
import QuoteButton from "@/components/ui/QuoteButton";
import CopyChip from "@/components/ui/CopyChip";

export const metadata: Metadata = buildMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
});

// Verifiable working standards — no vanity stats.
const standards = [
  {
    icon: SearchCheck,
    title: "Technical SEO ตั้งแต่วันแรก",
    desc: "จัดโครงสร้าง Heading, Metadata, Schema (JSON-LD) และ XML Sitemap ให้ Google และ AI Search อ่านเว็บเข้าใจตั้งแต่วันเปิดตัว",
  },
  {
    icon: BadgeCheck,
    title: "ส่งมอบพร้อม Google Search Console",
    desc: "ตั้งค่า Search Console และส่ง Sitemap ให้ในวันส่งมอบ คุณเห็นข้อมูลการค้นหาจริงของเว็บตัวเองได้ทันที",
  },
  {
    icon: Gauge,
    title: "Mobile-first และ Core Web Vitals",
    desc: "ออกแบบจากจอมือถือก่อน และตั้งเป้าให้ผ่านเกณฑ์ความเร็วของ Google ทั้ง LCP, INP และ CLS",
  },
  {
    icon: ShieldCheck,
    title: "SSL, Backup และดูแลฟรี 1 ปี",
    desc: "ติดตั้ง SSL สำรองข้อมูลรายเดือน และดูแลระบบฟรี 1 ปีหลังส่งมอบ โดยไม่มีสัญญาผูกมัด",
  },
];

const proofChips = [
  { icon: Code2, label: "Next.js 16" },
  { icon: Gauge, label: "Core Web Vitals" },
  { icon: MapPin, label: "Local SEO 5 จังหวัด" },
  { icon: BadgeCheck, label: `เริ่มต้น ${siteConfig.pricingMin}` },
];

const tracks = [
  {
    icon: Building2,
    title: "SME และองค์กร",
    who: "ธุรกิจที่ต้องการเว็บไซต์ใหม่ หรือรีดีไซน์เว็บเดิมให้ขายได้จริง",
    points: ["ตั้งแต่ One Page ถึงเว็บองค์กรหลายหน้า", "โครงสร้าง SEO และ Local SEO ครบ", "ดูแลระบบฟรี 1 ปี"],
    price: `เริ่มต้น ${siteConfig.pricingMin}`,
    cta: "quote" as const,
    featured: true,
  },
  {
    icon: Handshake,
    title: "Agency Partner",
    who: "เอเจนซี่การตลาด ฟรีแลนซ์ และสตูดิโอออกแบบที่ต้องการทีมพัฒนาเว็บ",
    points: ["พัฒนาเว็บแบบ White-label ภายใต้แบรนด์ของคุณ", "ทำงานจากดีไซน์หรือบรีฟที่คุณส่งมา", "ส่งต่อพร้อมโครงสร้าง SEO"],
    price: "ประเมินราคาตามโปรเจกต์",
    cta: "line" as const,
    featured: false,
  },
  {
    icon: RefreshCw,
    title: "Retainer รายเดือน",
    who: "เว็บไซต์ที่ต้องการคนดูแล อัปเดต และติดตามผล SEO ต่อเนื่อง",
    points: ["อัปเดตเนื้อหาและแก้ไขหน้าเว็บ", "ติดตามผลผ่าน Search Console", "สำรองข้อมูลและดูแลความปลอดภัย"],
    price: "ราคาตามขอบเขตงาน",
    cta: "line" as const,
    featured: false,
  },
];

const clientWork = portfolioItems.filter((p) => p.liveUrl).slice(0, 3);

const card =
  "rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-20px_rgba(15,23,42,0.14)]";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]";

function LineButton({ label = `แชท LINE ${siteConfig.lineId}`, className = "" }: { label?: string; className?: string }) {
  return (
    <a
      href={siteConfig.lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#06C755] px-6 py-3.5 text-[15px] font-semibold text-[#052E16] shadow-[0_8px_20px_-8px_rgba(6,199,85,0.6)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-8px_rgba(6,199,85,0.7)] active:translate-y-0 motion-reduce:transition-none ${focusRing} ${className}`}
    >
      <Image src="/line-ar21.svg" alt="" width={36} height={18} className="h-5 w-auto" />
      <span>{label}</span>
    </a>
  );
}

export default function AboutPage() {
  const aboutSchema = getAboutPageSchema();

  return (
    <div className="kimx-type-reset relative bg-[#F8FAFC] pb-24 pt-28 text-[#334155]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutSchema) }} />

      {/* ===== HERO: 2-column editorial ===== */}
      <section className="pb-16 pt-2 sm:pb-24 sm:pt-4">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="m-0 flex list-none items-center gap-2 p-0 text-sm text-[#64748B]">
              <li>
                <Link href="/" className={`rounded-sm text-[#0F766E] hover:underline ${focusRing}`}>
                  หน้าหลัก
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="font-medium text-[#0F172A]">
                เกี่ยวกับเรา
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="text-4xl font-bold leading-[1.18] tracking-tight sm:text-5xl lg:text-[3.4rem]">
                KIMX Web คือใคร?
                <br />
                <span className="text-[#0F766E]">ทีมรับทำเว็บไซต์และ SEO</span> กรุงเทพฯ และปริมณฑล
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-[1.75] text-[#334155]">
                เราออกแบบและเขียนเว็บไซต์ธุรกิจด้วยโค้ดจริง วางโครงสร้าง SEO ตั้งแต่วันแรก
                และดูแลต่อหลังส่งมอบ ให้เว็บของคุณทั้งเร็ว ค้นเจอ และขายได้
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <LineButton />
                <a
                  href={siteConfig.telephoneRaw}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0F172A] transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 ${focusRing}`}
                >
                  <Phone size={17} aria-hidden="true" />
                  <span>โทร {siteConfig.telephone}</span>
                </a>
              </div>
              <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-sm text-[#64748B]">
                <li className="flex items-center gap-1.5">
                  <Clock size={15} className="text-[#0F766E]" aria-hidden="true" /> ทุกวัน 09:00–18:00 น.
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin size={15} className="text-[#0F766E]" aria-hidden="true" /> กรุงเทพฯ และปริมณฑล
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-[#0F766E]" aria-hidden="true" /> ดูแลฟรี 1 ปี
                </li>
              </ul>
            </div>

            {/* Agency snapshot bento + AEO direct answer */}
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-[48px] bg-[radial-gradient(60%_60%_at_70%_30%,rgba(20,184,166,0.16),transparent_70%),radial-gradient(50%_50%_at_20%_80%,rgba(14,165,233,0.12),transparent_70%)]"
              />
              <div className={`relative ${card} p-6 sm:p-8`}>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">สรุปสั้น · Agency snapshot</p>
                <p className="mt-5 text-[15px] leading-[1.8] text-[#334155]">
                  <strong className="font-semibold text-[#0F172A]">{siteConfig.brandNameFull}</strong> คือทีมรับทำเว็บไซต์และวางระบบ SEO
                  ให้บริการธุรกิจในกรุงเทพฯ และปริมณฑล (นนทบุรี ปทุมธานี สมุทรปราการ และพื้นที่ใกล้เคียง) พร้อมดูแลลูกค้าออนไลน์ทั่วประเทศ
                  ออกแบบเว็บไซต์บริษัท เว็บธุรกิจ และระบบเว็บเฉพาะทาง ราคาเริ่มต้น {siteConfig.pricingMin} ดูแลฟรี 1 ปี
                  ติดต่อได้ทุกวัน 09:00–18:00 น. โทร {siteConfig.telephone}
                </p>
                <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-2.5 p-0">
                  {proofChips.map(({ icon: Icon, label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 text-[13px] font-semibold text-[#0F172A]"
                    >
                      <Icon size={16} className="shrink-0 text-[#0F766E]" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ===== STANDARDS: 2×2 bento ===== */}
      <section className="kimx-reveal border-y border-slate-200/80 bg-white py-16 sm:py-24">
        <Container className="max-w-5xl">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">KIMX Web ทำเว็บไซต์ด้วยมาตรฐานอะไร?</h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#334155]">
              เว็บไซต์ที่ดีต้องเร็ว ปลอดภัย และค้นหาเจอ เราจึงยึด 4 มาตรฐานนี้กับทุกงาน ทุกข้อตรวจสอบได้จริงหลังส่งมอบ
            </p>
          </div>
          <ol className="m-0 mt-10 grid list-none gap-5 p-0 sm:grid-cols-2">
            {standards.map(({ icon: Icon, ...s }, i) => (
              <li
                key={s.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-6 transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#14B8A6]/40 hover:bg-white hover:shadow-[0_16px_40px_-24px_rgba(15,23,42,0.25)] sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-4 select-none font-mono text-[88px] font-bold leading-none text-[#0F172A]/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-[#0F766E] shadow-sm">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 text-lg font-semibold text-[#0F172A]">{s.title}</h3>
                <p className="relative mt-2 text-[15px] leading-[1.75] text-[#334155]">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ===== REAL CLIENT WORK ===== */}
      {clientWork.length > 0 && (
        <section className="kimx-reveal py-16 sm:py-24">
          <Container className="max-w-5xl">
            <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">ผลงานที่เปิดใช้งานจริง</h2>
              <Link href="/#portfolio" className={`inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-[#0F766E] hover:underline ${focusRing}`}>
                ดูผลงานทั้งหมด <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
              {clientWork.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className={`group block overflow-hidden ${card} transition-shadow duration-300 hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.25)] ${focusRing}`}
                  >
                    <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                      />
                    </div>
                    <div className="p-5">
                      {item.industry && <p className="text-xs font-medium text-[#64748B]">{item.industry}</p>}
                      <h3 className="mt-1 flex items-center justify-between gap-2 text-base font-semibold text-[#0F172A]">
                        {item.title}
                        <ArrowUpRight size={16} className="text-[#64748B] transition-colors group-hover:text-[#0F766E]" aria-hidden="true" />
                      </h3>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* ===== WORK WITH US ===== */}
      <section id="work-with-us" className="kimx-reveal scroll-mt-24 border-t border-slate-200/80 py-16 sm:py-24">
        <Container className="max-w-5xl">
          <h2 className="max-w-2xl text-2xl font-bold leading-snug tracking-tight sm:text-3xl">ร่วมงานกับ KIMX Web ได้แบบไหนบ้าง?</h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-[1.8] text-[#334155]">
            เลือกรูปแบบที่ตรงกับธุรกิจของคุณ ทุกแบบเริ่มจากคุยรายละเอียดฟรี และแจ้งราคาก่อนเริ่มงานเสมอ
          </p>
          <ul className="m-0 mt-10 grid list-none items-stretch gap-6 p-0 md:grid-cols-3">
            {tracks.map(({ icon: Icon, ...t }) => (
              <li
                key={t.title}
                className={`relative flex flex-col overflow-hidden p-6 ${card} ${t.featured ? "border-[#14B8A6]/40 ring-1 ring-[#14B8A6]/20" : ""}`}
              >
                {t.featured && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#14B8A6] to-[#0EA5E9]" />}
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100 text-[#0F172A]">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  {t.featured && (
                    <span className="rounded-full bg-[#0F172A] px-2.5 py-1 text-[11px] font-semibold text-white">แนะนำ</span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#0F172A]">{t.title}</h3>
                <p className="mt-1.5 text-sm leading-[1.7] text-[#64748B]">{t.who}</p>
                <ul className="m-0 mt-5 grow list-none space-y-2.5 p-0">
                  {t.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5 text-sm leading-[1.6] text-[#334155]">
                      <Check size={16} strokeWidth={2.5} className="mt-0.5 shrink-0 text-[#0F172A]" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-slate-200/80 pt-5">
                  <p className="text-base font-bold text-[#0F172A]">{t.price}</p>
                  {t.cta === "quote" ? (
                    <QuoteButton
                      className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none ${focusRing}`}
                    >
                      ขอใบเสนอราคา <ArrowUpRight size={15} aria-hidden="true" />
                    </QuoteButton>
                  ) : (
                    <a
                      href={siteConfig.lineUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 ${focusRing}`}
                    >
                      คุยทาง LINE <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact-info" className="kimx-reveal scroll-mt-24 border-t border-slate-200/80 bg-white py-16 sm:py-24">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">ติดต่อ KIMX Web ได้อย่างไร?</h2>
          <ul className="m-0 mt-10 grid list-none gap-4 p-0 sm:grid-cols-2">
            <li className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors duration-200 hover:border-[#14B8A6]/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F766E] shadow-sm">
                <Phone size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0 grow">
                <p className="text-xs font-medium text-[#64748B]">โทรศัพท์</p>
                <a href={siteConfig.telephoneRaw} className="text-lg font-semibold text-[#0F172A] hover:underline">
                  {siteConfig.telephone}
                </a>
              </div>
              <CopyChip value={siteConfig.telephone} label="เบอร์โทร" />
            </li>
            <li className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors duration-200 hover:border-[#06C755]/50">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                <Image src="/line-ar21.svg" alt="" width={36} height={18} className="h-5 w-auto" />
              </span>
              <div className="min-w-0 grow">
                <p className="text-xs font-medium text-[#64748B]">LINE Official · ตอบเร็วที่สุด</p>
                <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-[#0F172A] hover:underline">
                  {siteConfig.lineId}
                </a>
              </div>
              <CopyChip value={siteConfig.lineId} label="LINE ID" />
            </li>
            <li className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition-colors duration-200 hover:border-[#14B8A6]/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F766E] shadow-sm">
                <Mail size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0 grow">
                <p className="text-xs font-medium text-[#64748B]">อีเมล · ส่งบรีฟหรือเอกสาร</p>
                <a href={siteConfig.emailRaw} className="block truncate text-lg font-semibold text-[#0F172A] hover:underline">
                  {siteConfig.email}
                </a>
              </div>
              <CopyChip value={siteConfig.email} label="อีเมล" />
            </li>
            <li className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F766E] shadow-sm">
                <Clock size={19} aria-hidden="true" />
              </span>
              <div className="min-w-0 grow">
                <p className="text-xs font-medium text-[#64748B]">เวลาทำการ</p>
                <p className="text-lg font-semibold text-[#0F172A]">ทุกวัน 09:00–18:00 น.</p>
              </div>
            </li>
          </ul>

          <div className="mt-12 border-t border-slate-200/80 pt-8">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
              <MapPin size={16} className="text-[#0F766E]" aria-hidden="true" />
              พื้นที่ให้บริการหลัก
            </p>
            <ul className="m-0 mt-4 flex list-none flex-wrap gap-2.5 p-0">
              {serviceAreaProvinces.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/areas/${a.slug}`}
                    className={`inline-flex rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-[#334155] transition-colors duration-200 hover:border-[#14B8A6] hover:text-[#0F766E] ${focusRing}`}
                  >
                    รับทำเว็บไซต์ {a.provinceName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ===== FAQ (mirrors FAQPage schema) ===== */}
      <section className="kimx-reveal border-t border-slate-200/80 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold leading-snug tracking-tight sm:text-3xl">คำถามที่พบบ่อยเกี่ยวกับ KIMX Web</h2>
          <div className={`mt-8 divide-y divide-slate-200/80 ${card}`}>
            {aboutFaqs.map((f, i) => (
              <details key={f.q} className="group px-6 py-5" open={i === 0}>
                <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm [&::-webkit-details-marker]:hidden ${focusRing}`}>
                  <h3 className="text-base font-semibold text-[#0F172A]">{f.q}</h3>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#334155]">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ===== CTA BAND ===== */}
      <section className="pt-4">
        <Container className="max-w-5xl">
          <div className="kimx-dark-section kimx-reveal relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_0%,rgba(20,184,166,0.28),transparent_70%)]"
            />
            <h2 className="relative text-2xl font-bold leading-snug tracking-tight sm:text-3xl">พร้อมเริ่มโปรเจกต์เว็บไซต์ของคุณหรือยัง?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-[15px] leading-[1.8] text-[#CBD5E1]">
              ส่งรายละเอียดธุรกิจมาทาง LINE เราจะประเมินขอบเขตงานและแจ้งราคาให้ฟรี ไม่มีข้อผูกมัด
            </p>
            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LineButton />
              <QuoteButton className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:border-white/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                ขอใบเสนอราคา
              </QuoteButton>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
