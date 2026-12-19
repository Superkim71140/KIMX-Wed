"use client";

import React from "react";
import Image from "next/image";
import Container from "../ui/Container";
import { siteConfig } from "@/data/site";
import { useQuoteModal } from "@/context/QuoteModalContext";

interface ServiceCard {
  id: string;
  title: string;
  description: string;
  imagePath: string;
}

const servicesData: ServiceCard[] = [
  {
    id: "uiux-experience",
    title: "เว็บไซต์สวย ทันสมัย ใช้งานง่าย ไม่ใช้เทมเพลตสำเร็จรูป",
    description:
      "ออกแบบเว็บไซต์โดยทีมดีไซเนอร์ วาง UI สวยงาม ใช้งานง่าย โดดเด่น ไม่ซ้ำใคร สร้างประสบการณ์ผู้ใช้ที่ดี (UX) เหมาะกับการใช้งานในแต่ละธุรกิจ โดยไม่พึ่งพาเทมเพลตเว็บสำเร็จรูป",
    imagePath: "/images/portfolio/A2Custom UIUX Experience.webp",
  },
  {
    id: "nextgen-arch",
    title: "เว็บโหลดเร็ว รองรับการทำ SEO",
    description:
      "พัฒนาเว็บไซต์ให้โหลดเร็วที่สุด เพื่อลดอัตราการปิดหน้าเว็บไซค์ (Bounce Rate) สร้างประสบการณ์ใช้งานเว็บที่ลื่นไหล และทำ On-Page SEO เพิ่ม Organic Traffic ให้กับเว็บไซต์ของคุณ",
    imagePath: "/images/portfolio/A1Next-Gen Architecture.webp",
  },
  {
    id: "endtoend-hardening",
    title: "ความปลอดภัยของเว็บไซต์ ทั้งหน้าบ้านและหลังบ้าน",
    description:
      "การป้องกันข้อมูลและความเป็นส่วนตัว ด้วยการติดตั้ง SSL Certificate, อัปเดตระบบและปลั๊กอินอย่างสม่ำเสมอ และเว็บไซต์อยู่บนระบบ Cloud ที่ไว้ใจได้ ป้องกันข้อมูลเว็บไซต์ศูนย์หาย",
    imagePath: "/images/portfolio/A3End-to-End Hardening.webp",
  },
];

export default function ServicesSection() {
  const { openModal } = useQuoteModal();

  return (
    <section className="py-24 bg-transparent relative" id="services" aria-labelledby="services-heading">
      <Container>
        {/* Section Header */}
        <div className="relative text-center max-w-3xl mx-auto z-10">
          {/* Centered glowing ambient backdrop shape */}
          <div className="section-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Elite 3-Orb Overlapping Layering Cluster */}
          <div className="absolute inset-0 -z-10 pointer-events-none overflow-visible">
            <div className="absolute top-[-20%] left-[35%] w-48 h-48 rounded-full bg-teal-400/12 blur-2xl animate-float-slow" />
            <div className="absolute top-[0%] left-[48%] w-44 h-44 rounded-full bg-cyan-400/10 blur-2xl animate-float-slower" />
            <div className="absolute top-[-30%] left-[58%] w-3 h-3 rounded-full bg-teal-400/30 blur-xs animate-float-slow" style={{ animationDelay: '-4s' }} />
          </div>

          <h2
            id="services-heading"
            className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900 relative z-10"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            3 รากฐานทางวิศวกรรม
            <br />
            <span className="kimx-gradient-text">
              เบื้องหลังเว็บไซต์ระดับ High-End
            </span>
          </h2>

          <p className="text-slate-500 max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed font-medium relative z-10" data-aos="fade-up" data-aos-delay="400">
            เจาะลึก 3 ปัจจัยสำคัญในการขับเคลื่อนสถาปัตยกรรมเว็บยุคใหม่ ที่ออกแบบขึ้นมาเพื่อสร้างความน่าเชื่อถือและความเติบโตอย่างยั่งยืนให้กับแบรนด์คุณ
          </p>
        </div>

        {/* Cards Grid: 3-column system */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 mt-16 relative z-10">
          {servicesData.map((card, index) => (
            <div
              key={card.id}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className="h-full"
            >
              <div
                className="service-card-gpu flex flex-col items-center text-center p-10 bg-white/95 backdrop-blur-xs border border-slate-100/50 rounded-4xl h-full transition-[transform,box-shadow] duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_32px_64px_-16px_rgba(15,23,42,0.03)]"
              >
                {/* Visual Mockup Illustration Image */}
                <div className="relative aspect-16/10 w-full max-w-xs mx-auto overflow-hidden rounded-2xl mb-8 group/illust shrink-0">
                  <Image
                    src={card.imagePath}
                    alt={card.title}
                    fill={true}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover/illust:scale-105"
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-extrabold text-slate-900 mb-4 tracking-tight">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation card */}
        <div className="kimx-type-reset relative z-10 mx-auto mt-14 w-full max-w-5xl">
          <div className="kimx-dark-section relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] px-6 py-8 sm:px-10 sm:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_80%_at_0%_0%,rgba(20,184,166,0.15),transparent_70%),radial-gradient(40%_70%_at_100%_100%,rgba(14,165,233,0.10),transparent_70%)]"
            />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-teal-300!">
                  <span className="h-[2px] w-5 rounded-full bg-teal-400" aria-hidden="true" />
                  ปรึกษาฟรี ไม่มีค่าใช้จ่าย
                </span>
                <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight sm:text-[1.7rem]">ยังไม่แน่ใจว่าต้องใช้บริการไหน?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300!">
                  ให้เราช่วยวิเคราะห์ความต้องการและโครงสร้างเว็บฟรี ก่อนตัดสินใจ
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-2.5 text-sm font-semibold leading-none text-[#0F172A] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
                >
                  ขอใบเสนอราคาด่วน <span aria-hidden="true">→</span>
                </button>
                <a
                  href={siteConfig.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#06C755] px-6 py-2.5 text-sm font-semibold leading-none text-[#052E16]! transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755] motion-reduce:transition-none"
                >
                  <Image src="/line-ar21.svg" alt="" width={36} height={18} className="h-4 w-auto shrink-0" />
                  คุยไลน์ด่วน
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
