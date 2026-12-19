import React from "react";
import { CheckCircle2, Smartphone, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import HeroButtons from "./HeroButtons";
import HeroVideoShowcase from "./HeroVideoShowcase";
import { siteConfig } from "@/data/site";

export default function HeroSection() {

  return (
    <section className="relative overflow-hidden min-h-[85vh] flex pt-8 lg:pt-12 pb-16 lg:py-0 bg-transparent">
      {/* Background Decorative Grids & Orbs */}
      <div className="absolute inset-0 kimx-soft-grid opacity-80 z-0 pointer-events-none" />
      <div className="noise-overlay" />
      
      {/* Glow Orbs */}
      <div 
      className="section-orb w-[300px] h-[300px] bg-blue-glow/10 top-1/4 left-10" 
        style={{ filter: "blur(120px)" }}
      />
      <div 
      className="section-orb w-[350px] h-[350px] bg-purple-glow/5 bottom-1/4 right-10" 
        style={{ filter: "blur(140px)" }}
      />

      <Container className="relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-4 lg:pt-8 pb-12 lg:pb-16">
          
          {/* Left Column: Local SEO Copywriting & Action */}
          <div className="lg:col-span-5 space-y-6 text-left">

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.2] sm:leading-[1.2]">
              รับทำเว็บไซต์ที่ <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#14B8A6] to-[#0ea5e9]">สวย, เร็ว</span> และพร้อมโตบน{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#14B8A6] to-[#0ea5e9]">
                Google
              </span>
            </h1>

            <p className="text-sm sm:text-base text-text-main font-light leading-relaxed mb-6 border-l-2 border-secondary-glow pl-4 sm:pl-6 max-w-xl">
              <strong>KIMX Web Agency</strong> ออกแบบและพัฒนาเว็บไซต์ธุรกิจ สำหรับผู้ประกอบการในกรุงเทพฯ และปริมณฑล (พร้อมให้บริการออนไลน์ทั่วประเทศ) เราผสานงานดีไซน์เฉพาะแบรนด์เข้ากับโค้ดประสิทธิภาพสูง เพื่อให้เว็บของคุณน่าเชื่อถือ โหลดไวระดับ A+ และพร้อมติดอันดับ Google ตั้งแต่วันแรก
            </p>

            {/* Split CTA buttons component */}
            <div>
              <HeroButtons />
            </div>

            {/* Premium Trust Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md border border-slate-200/50 rounded-full shadow-sm hover:shadow-md hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium text-slate-700">
                <CheckCircle2 className="text-teal-500 shrink-0" size={16} />
                <span>เริ่มต้น {siteConfig.pricingMin}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md border border-slate-200/50 rounded-full shadow-sm hover:shadow-md hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium text-slate-700">
                <Smartphone className="text-teal-500 shrink-0" size={16} />
                <span>รองรับมือถือ 100%</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md border border-slate-200/50 rounded-full shadow-sm hover:shadow-md hover:bg-white/80 hover:-translate-y-0.5 transition-all duration-300 text-sm font-medium text-slate-700">
                <ShieldCheck className="text-teal-500 shrink-0" size={16} />
                <span>ดูแลระบบฟรี 1 ปี</span>
              </div>
            </div>


          </div>

          {/* Right Column: Hero Motion Showcase (4:3 zero-CLS, zero-lag playback) */}
          <div className="lg:col-span-7 flex justify-center z-10 relative">
            <HeroVideoShowcase />
          </div>

        </div>
      </Container>
    </section>
  );
}

