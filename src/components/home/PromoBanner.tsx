import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";
import { siteConfig } from "@/data/site";

/** Slim promo pill above the strengths carousel. Price comes from PRICE via siteConfig. */
export default function PromoBanner() {
  return (
    <div className="kimx-type-reset relative z-20 pt-10 sm:pt-14">
      <Container>
        <div className="kimx-dark-section flex flex-col gap-3 rounded-2xl bg-[#0F172A] py-2.5 pl-2.5 pr-2.5 sm:flex-row sm:items-center sm:justify-between sm:pl-3">
          <p className="flex flex-col items-start gap-2 text-sm leading-snug text-slate-100! sm:flex-row sm:items-center sm:gap-3">
            <span className="shrink-0 rounded-full bg-gradient-to-r from-[#14B8A6] to-[#0EA5E9] px-3 py-1 text-xs font-bold text-[#042F2E]! shadow-[0_0_0_1px_rgba(94,234,212,0.35)]">
              โปรโมชั่น
            </span>
            <span className="px-1 text-slate-100! sm:px-0">
              เว็บไซต์ธุรกิจพร้อมโครงสร้าง SEO ครบชุด เริ่มต้นเพียง{" "}
              <strong className="font-bold text-[#5EEAD4]!">{siteConfig.pricingMin}</strong> ดูแลฟรี 1 ปี
            </span>
          </p>
          <Link
            href="/#pricing"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] transition-transform duration-200 hover:-translate-y-px active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
          >
            ดูแพ็กเกจ <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
