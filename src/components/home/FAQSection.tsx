"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import Container from "../ui/Container";
import { siteConfig } from "@/data/site";
import { homeFaqs as faqs } from "@/data/faq";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="kimx-type-reset relative scroll-mt-20 py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: sticky intro + help card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#0F766E]">
                <span className="h-[2px] w-5 rounded-full bg-[#0F766E]" aria-hidden="true" />
                ไขข้อสงสัยก่อนเริ่มงาน
              </span>
              <h2 className="mt-5 text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl">
                คำถามที่พบบ่อย{" "}
                <span className="bg-gradient-to-r from-[#0F766E] to-[#0EA5E9] bg-clip-text text-transparent">(FAQs)</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-[#475569]">
                รวมคำตอบเรื่องราคา ระยะเวลา SEO และการดูแลหลังส่งมอบ ที่ลูกค้าถามบ่อยที่สุดก่อนเริ่มทำเว็บไซต์กับเรา
              </p>

              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-20px_rgba(15,23,42,0.16)]">
                <p className="text-sm font-semibold text-[#0F172A]">ไม่เจอคำตอบที่ต้องการ?</p>
                <p className="mt-1 text-sm leading-relaxed text-[#64748B]">ทักมาถามทีมงานได้โดยตรง ตอบทุกวัน 09:00–18:00 น.</p>
                <a
                  href={siteConfig.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#06C755] px-5 text-sm font-semibold leading-none text-[#052E16] transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#06C755] motion-reduce:transition-none"
                >
                  <Image src="/line-ar21.svg" alt="" width={36} height={18} className="h-4 w-auto shrink-0" />
                  ถามทาง LINE {siteConfig.lineId}
                </a>
              </div>
            </div>
          </div>

          {/* Right: accordion */}
          <ol className="m-0 list-none space-y-3 p-0 lg:col-span-7">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const panelId = `faq-panel-${index}`;
              const buttonId = `faq-button-${index}`;
              return (
                <li
                  key={faq.q}
                  className={`relative overflow-hidden rounded-2xl border bg-white transition-[border-color,box-shadow] duration-300 ${
                    isOpen
                      ? "border-[#14B8A6]/40 shadow-[0_16px_40px_-24px_rgba(15,118,110,0.35)]"
                      : "border-slate-200/80 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#14B8A6] to-[#0EA5E9] transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
                  />
                  <h3 className="m-0">
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setActiveIndex(isOpen ? null : index)}
                      className="flex w-full items-start gap-4 px-5 py-5 text-left sm:px-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0F766E]"
                    >
                      <span className={`pt-0.5 font-mono text-xs font-semibold tabular-nums ${isOpen ? "text-[#0F766E]" : "text-[#64748B]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className={`grow text-[15px] font-semibold leading-snug sm:text-base ${isOpen ? "text-[#0F766E]" : "text-[#0F172A]"}`}>
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 motion-reduce:transition-none ${
                          isOpen ? "rotate-45 border-[#14B8A6] bg-[#14B8A6] text-white" : "border-slate-200 bg-white text-[#475569]"
                        }`}
                      >
                        <Plus size={15} />
                      </span>
                    </button>
                  </h3>
                  {/* grid-rows 0fr→1fr: smooth height without measuring */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <p className="px-5 pb-6 pl-[3.25rem] text-[15px] leading-[1.8] text-[#334155] sm:px-6 sm:pl-[3.5rem]">{faq.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
