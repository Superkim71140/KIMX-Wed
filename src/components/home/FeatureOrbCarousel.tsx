"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Code2, Gauge, LifeBuoy, ReceiptText, SearchCheck } from "lucide-react";
import Container from "../ui/Container";
import { siteConfig } from "@/data/site";

type Feature = {
  title: string;
  desc: string;
  proof: string;
  icon: React.ElementType;
  /** Multi-stop radial mesh — each orb gets its own cohesive palette. */
  mesh: string;
};

const features: Feature[] = [
  {
    title: "Next.js เขียนโค้ดจริง",
    desc: "โค้ดสะอาด ไม่ใช่เทมเพลตสำเร็จรูป ขยายระบบต่อได้จริง",
    proof: "โค้ดเป็นของคุณ",
    icon: Code2,
    mesh: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0%, transparent 38%), radial-gradient(circle at 72% 72%, #A5F3FC 0%, transparent 58%), radial-gradient(circle at 50% 50%, #99F6E4 0%, #5EEAD4 80%)",
  },
  {
    title: "Core Web Vitals",
    desc: "ออกแบบเพื่อความเร็ว โหลดไว รองรับมือถือ 100%",
    proof: "วัดผลด้วย PageSpeed",
    icon: Gauge,
    mesh: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0%, transparent 38%), radial-gradient(circle at 72% 74%, #C7D2FE 0%, transparent 58%), radial-gradient(circle at 50% 50%, #BAE6FD 0%, #7DD3FC 80%)",
  },
  {
    title: "SEO & AEO Ready",
    desc: "โครงสร้าง Heading, Schema และ Sitemap ครบตั้งแต่วันแรก",
    proof: "ส่งมอบพร้อม Search Console",
    icon: SearchCheck,
    mesh: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0%, transparent 38%), radial-gradient(circle at 70% 72%, #A7F3D0 0%, transparent 58%), radial-gradient(circle at 50% 50%, #BBF7D0 0%, #6EE7B7 80%)",
  },
  {
    title: "ดูแลฟรี 1 ปี",
    desc: "อัปเดต สำรองข้อมูล และดูแลความปลอดภัยหลังส่งมอบ",
    proof: "ไม่มีสัญญาผูกมัด",
    icon: LifeBuoy,
    mesh: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0%, transparent 38%), radial-gradient(circle at 72% 74%, #BAE6FD 0%, transparent 58%), radial-gradient(circle at 50% 50%, #DDD6FE 0%, #C4B5FD 80%)",
  },
  {
    title: `เริ่ม ${siteConfig.pricingMin} โปร่งใส`,
    desc: "แจ้งขอบเขตและราคาก่อนเริ่มงาน ไม่มีค่าใช้จ่ายซ่อนเร้น",
    proof: "ราคาชัดก่อนเริ่มงาน",
    icon: ReceiptText,
    mesh: "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.9) 0%, transparent 38%), radial-gradient(circle at 72% 74%, #FECDD3 0%, transparent 58%), radial-gradient(circle at 50% 50%, #FED7AA 0%, #FDBA74 80%)",
  },
];

const N = features.length;
/** Shortest signed distance on the ring: -2..2 for 5 items. */
const ringOffset = (i: number, active: number) => {
  let d = (i - active + N) % N;
  if (d > N / 2) d -= N;
  return d;
};
const SCALE = [1, 0.72, 0.5];
const OPACITY = [1, 0.7, 0.38];
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function FeatureOrbCarousel() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = useCallback((i: number) => setActive(((i % N) + N) % N), []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
  };

  const onTabKey = (e: React.KeyboardEvent) => {
    const next = e.key === "ArrowRight" ? active + 1 : e.key === "ArrowLeft" ? active - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const i = ((next % N) + N) % N;
    go(i);
    tabRefs.current[i]?.focus();
  };

  const prev = features[(active - 1 + N) % N];
  const current = features[active];
  const next = features[(active + 1) % N];

  const arrowBtn =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-white text-[#0F172A] shadow-xs transition-transform duration-200 hover:scale-105 active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]";

  return (
    <section aria-labelledby="kimx-strengths-heading" className="kimx-type-reset relative z-20 pb-10 pt-10 sm:pb-14 sm:pt-12">
      <Container>
        {/* Header — outside the card */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="kimx-strengths-heading" className="text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl">
              ส่งงานไวกว่า{" "}
              <span className="bg-gradient-to-r from-[#0F766E] to-[#0EA5E9] bg-clip-text text-transparent">คุ้มค่ากว่าทุกแพ็กเกจ</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">ทีมพัฒนาเว็บไซต์กรุงเทพฯ และปริมณฑล ที่เขียนโค้ดจริงทุกบรรทัด</p>
          </div>
          <Link
            href="/#services"
            className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50"
          >
            บริการทั้งหมด <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* Card */}
        <div className="mt-8 rounded-[28px] border border-slate-200/70 bg-[#F4F5F7] p-4 sm:p-6">
          {/* Orb stage — fixed height = zero CLS */}
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="จุดเด่นของ KIMX Web"
            tabIndex={0}
            onKeyDown={onKey}
            onPointerDown={(e) => { startX.current = e.clientX; }}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 40) go(active + (dx < 0 ? 1 : -1));
            }}
            className="relative h-[210px] touch-pan-y select-none overflow-hidden rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] sm:h-[270px] [--gap:118px] sm:[--gap:200px] lg:[--gap:250px]"
          >
            {features.map((f, i) => {
              const off = ringOffset(i, active);
              const dist = Math.abs(off);
              const Icon = f.icon;
              return (
                <button
                  key={f.title}
                  type="button"
                  onClick={() => go(i)}
                  tabIndex={-1}
                  aria-hidden={off !== 0}
                  aria-label={f.title}
                  className="absolute left-1/2 top-1/2 h-[160px] w-[160px] rounded-full will-change-transform motion-reduce:transition-none sm:h-[220px] sm:w-[220px]"
                  style={{
                    transform: `translate(-50%, -50%) translateX(calc(var(--gap) * ${off})) scale(${SCALE[dist]})`,
                    opacity: OPACITY[dist],
                    zIndex: 10 - dist,
                    transition: `transform 600ms ${EASE}, opacity 600ms ${EASE}`,
                    cursor: off === 0 ? "default" : "pointer",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full shadow-[inset_0_-10px_28px_rgba(15,23,42,0.08),inset_0_2px_6px_rgba(255,255,255,0.8),0_20px_40px_-22px_rgba(15,23,42,0.35)]"
                    style={{ background: f.mesh }}
                  />
                  <span
                    className={`absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-8px_rgba(15,23,42,0.3)] transition-opacity duration-300 sm:h-[72px] sm:w-[72px] ${off !== 0 ? "max-sm:opacity-0" : ""}`}
                  >
                    <Icon className="h-6 w-6 text-[#0F172A] sm:h-7 sm:w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* 3-column captions, flanked by arrows. Fixed min-height = no shift. */}
          <div className="mx-auto mt-2 flex max-w-4xl items-start gap-2 sm:gap-4">
            <button type="button" onClick={() => go(active - 1)} aria-label="จุดเด่นก่อนหน้า" className={`mt-1 ${arrowBtn}`}>
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <div className="grid min-h-[112px] grow grid-cols-1 gap-4 text-center sm:grid-cols-3">
              <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => go(active - 1)} className="hidden self-start px-2 sm:block">
                <span className="block text-[15px] font-semibold text-[#475569]">{prev.title}</span>
                <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-[#5B6779]">{prev.desc}</span>
              </button>
              <div id="kimx-strength-panel" role="tabpanel" aria-live="polite" className="flex flex-col items-center px-1">
                <h3 className="text-lg font-bold text-[#0F172A]">{current.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#475569]">{current.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F172A] shadow-xs">
                  <Check size={13} className="text-[#0F766E]" aria-hidden="true" />
                  {current.proof}
                </span>
              </div>
              <button type="button" tabIndex={-1} aria-hidden="true" onClick={() => go(active + 1)} className="hidden self-start px-2 sm:block">
                <span className="block text-[15px] font-semibold text-[#475569]">{next.title}</span>
                <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-[#5B6779]">{next.desc}</span>
              </button>
            </div>
            <button type="button" onClick={() => go(active + 1)} aria-label="จุดเด่นถัดไป" className={`mt-1 ${arrowBtn}`}>
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>

          {/* Bottom bar: tabs + LINE CTA */}
          <div className="mt-5 flex flex-col gap-3 border-t border-slate-200/70 pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div role="tablist" aria-label="เลือกจุดเด่น" className="-mx-1 flex gap-1 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]">
              {features.map((f, i) => (
                <button
                  key={f.title}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  aria-controls="kimx-strength-panel"
                  aria-selected={i === active}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => go(i)}
                  onKeyDown={onTabKey}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-[background-color,color,box-shadow] duration-200 ${
                    i === active ? "bg-white font-semibold text-[#0F172A] shadow-xs" : "font-medium text-[#5B6779] hover:text-[#0F172A]"
                  }`}
                >
                  {f.title}
                </button>
              ))}
            </div>
            <a
              href={siteConfig.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none sm:w-auto"
            >
              เริ่มโปรเจกต์ <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
