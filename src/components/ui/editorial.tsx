import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";

/** Shared minimalist editorial UI (services, areas). Use inside a `.kimx-type-reset` scope. */
export const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]";
export const darkPill = `inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0F172A] px-6 text-sm font-semibold leading-none text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transition-none ${focus}`;
export const ghostPill = `inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold leading-none text-[#0F172A] transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 ${focus}`;

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
      <span className="h-[2px] w-5 rounded-full bg-[#0F766E]" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({ num, title, sub }: { num?: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      {num && <Eyebrow>Section {num}</Eyebrow>}
      <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-[#0F172A] sm:text-3xl">{title}</h2>
      {sub && <p className="mt-3 text-[15px] leading-[1.8] text-[#475569]">{sub}</p>}
    </div>
  );
}

export function LineLink({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <a href={siteConfig.lineUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function CtaOrbCard({ className = "" }: { className?: string }) {
  return (
    <div className={`grid items-center gap-10 overflow-hidden rounded-3xl bg-[#F4F5F7] p-8 md:grid-cols-[1.4fr_1fr] md:p-12 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#0F172A] sm:text-3xl">กำลังจะทำเว็บใหม่ หรือรีดีไซน์เว็บเดิม?</h2>
        <p className="mt-3 max-w-lg text-[15px] leading-[1.8] text-[#475569]">
          เล่าธุรกิจของคุณให้เราฟังทาง LINE ทีมงานจะแนะนำโครงสร้างเว็บที่เหมาะ พร้อมราคาที่ชัดเจนก่อนเริ่มงาน ฟรีไม่มีข้อผูกมัด
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <LineLink className={darkPill}>
            ปรึกษาทาง LINE <ArrowRight size={15} aria-hidden="true" />
          </LineLink>
          <Link href="/#services" className={ghostPill}>ดูบริการทั้งหมด</Link>
        </div>
      </div>
      <div className="relative mx-auto aspect-square w-48 sm:w-56" aria-hidden="true">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_32%_26%,rgba(255,255,255,0.95)_0%,transparent_40%),radial-gradient(circle_at_72%_74%,#7DD3FC_0%,transparent_60%),radial-gradient(circle_at_50%_50%,#5EEAD4_0%,#14B8A6_78%)] shadow-[inset_0_-14px_32px_rgba(15,23,42,0.12),0_30px_60px_-30px_rgba(14,165,233,0.55)]" />
        <span className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold italic tracking-tight text-white/90 drop-shadow-sm">KV</span>
      </div>
    </div>
  );
}
