import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import Container from "../ui/Container";
import FooterHomeLink from "./FooterHomeLink";

type FooterLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "บริการ",
    links: [
      { label: "รับทำเว็บไซต์", href: "/services/website-agency" },
      { label: "รับทำเว็บไซต์บริษัท", href: "/services/corporate-website" },
      { label: "รับทำเว็บไซต์ขนส่ง", href: "/services/transport-website" },
      { label: "รับทำเว็บไซต์โรงงาน", href: "/services/factory-website" },
      { label: "รับทำ Landing Page", href: "/services/landing-page" },
      { label: "รับทำเว็บไซต์ขายของออนไลน์", href: "/services/ecommerce-website" },
      { label: "ดูแลเว็บไซต์และ SEO", href: "/services/website-care-seo" },
    ],
  },
  {
    title: "บริการเสริม",
    links: [
      { label: "รับทำเว็บไซต์ WordPress", href: "/services/wordpress-website" },
      { label: "รับออกแบบโลโก้บริษัท", href: "/services/logo-design" },
      { label: "ออกแบบกราฟิกโซเชียลมีเดีย", href: "/services/social-media-graphic" },
      { label: "ออกแบบ Company Profile", href: "/services/company-profile" },
    ],
  },
  {
    title: "บริษัท",
    links: [
      { label: "เกี่ยวกับเรา", href: "/about" },
      { label: "ผลงานของเรา", href: "/#portfolio" },
      { label: "ร่วมงานกับเรา", href: "/about#work-with-us" },
      { label: "พื้นที่ให้บริการ", href: "/areas" },
      { label: "ติดต่อเรา", href: "/#contact" },
    ],
  },
  {
    title: "ทรัพยากร",
    links: [
      { label: "แพ็กเกจราคา", href: "/#pricing" },
      { label: "บทความคลังความรู้", href: "/articles" },
      { label: "ข่าวไอทีและ AI", href: "/news" },
    ],
  },
];

const linkClass =
  "rounded-sm text-sm text-[#CBD5E1]! transition-colors duration-200 hover:text-[#5EEAD4]! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5EEAD4]";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="kimx-dark-section kimx-type-reset relative z-10 overflow-hidden bg-gradient-to-b from-[#0F172A] via-[#0B1220] to-[#070B14]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(40%_100%_at_15%_0%,rgba(20,184,166,0.15),transparent_70%),radial-gradient(35%_90%_at_85%_0%,rgba(14,165,233,0.10),transparent_70%)]"
      />
      <Container className="relative">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-14 sm:py-16 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <FooterHomeLink
              className="inline-block text-xl font-extrabold tracking-tight text-white! cursor-pointer"
              ariaLabel="KIMX Web หน้าหลัก"
            >
              KIMX <span className="italic text-[#5EEAD4]!">Web</span>
            </FooterHomeLink>
            <p className="mt-4 max-w-xs text-sm leading-[1.75] text-[#CBD5E1]!">
              รับทำเว็บไซต์กรุงเทพฯ และปริมณฑล (ออนไลน์ทั่วประเทศ) เขียนด้วยโค้ดจริง เร็วตั้งแต่โครงสร้าง
              พร้อมให้ Google กับ AI ค้นเจอ และดูแลต่อหลังส่งมอบ
            </p>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-5 text-sm font-semibold leading-none text-[#0F172A]! transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-teal-300 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none">
              เริ่มโปรเจกต์ <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-white">{col.title}</h2>
              <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Legal bar */}
        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-[#94A3B8]! sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.brandNameFull}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a href={siteConfig.telephoneRaw} className="text-[#94A3B8]! hover:text-[#5EEAD4]!">
              โทร {siteConfig.telephone}
            </a>
            <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8]! hover:text-[#5EEAD4]!">
              LINE {siteConfig.lineId}
            </a>
            <a href={siteConfig.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-[#94A3B8]! hover:text-[#5EEAD4]!">
              Facebook: {siteConfig.facebookName}
            </a>
            <a href={siteConfig.emailRaw} className="text-[#94A3B8]! hover:text-[#5EEAD4]!">
              {siteConfig.email}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
