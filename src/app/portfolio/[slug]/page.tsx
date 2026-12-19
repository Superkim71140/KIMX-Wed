import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, MessageSquare, ArrowLeft, Calendar, Layers, Briefcase, Code2, Wrench, Sparkles } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getPortfolioItemSchema, safeJsonLd } from "@/lib/schema";
import { siteConfig } from "@/data/site";
import { portfolioItems } from "@/data/portfolio";
import { getServiceBySlug } from "@/data/services";
import { serviceAreaProvinces } from "@/data/service-areas";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";
import CTAButton from "@/components/ui/CTAButton";
import GlassCard from "@/components/ui/GlassCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Generate Static Params for build pre-rendering
export async function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

// Dynamic SEO Metadata Generator
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((p) => p.slug === slug);

  if (!item) {
    return buildMetadata({
      title: "ไม่พบผลงาน",
      noIndex: true,
      path: `/portfolio/${slug}`,
    });
  }

  return buildMetadata({
    title: `${item.title} | Portfolio Case Study`,
    description: item.description,
    path: `/portfolio/${item.slug}`,
    image: item.image,
  });
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = portfolioItems.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  const schemas = getPortfolioItemSchema(item);
  const isTransport = item.category.some((c) => c === "hire" || c === "moving" || c === "bike");
  const relatedServices = (isTransport
    ? ["transport-website", "website-agency", "website-care-seo"]
    : ["corporate-website", "website-agency", "website-care-seo"]
  )
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schemas) }}
      />
      {/* Detail Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-16 bg-bg-base border-b border-slate-200/80">
        {/* Background grids and glows */}
        <div className="absolute inset-0 section-bg-grid opacity-75 z-0" />
        <div className="noise-overlay" />
        <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-blue-glow/5 rounded-full blur-[130px] pointer-events-none`} />

        <Container className="relative z-10 max-w-4xl mx-auto py-8">
          
          {/* Back button */}
          <div className="mb-6 flex justify-start">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 transition-colors duration-200"
            >
              <ArrowLeft size={14} />
              <span>กลับหน้าผลงานทั้งหมด</span>
            </Link>
          </div>

          <div className="space-y-6 text-left">
            <div className="inline-block">
              <Badge className="text-slate-100">
                <Sparkles className="w-4 h-4 text-blue-glow animate-pulse" />
                <span>CASE STUDY: {item.industry ?? "Web Design"}</span>
              </Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {item.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 font-light leading-relaxed max-w-3xl">
              {item.description}
            </p>

            {/* Grid of stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-white border border-slate-200/80 text-xs sm:text-sm">
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1"><Layers size={14} /><span>ผู้ว่าจ้าง</span></div>
                <div className="font-semibold text-slate-900">{item.clientName || "SME Client"}</div>
              </div>
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1"><Briefcase size={14} /><span>กลุ่มธุรกิจ</span></div>
                <div className="font-semibold text-slate-900">{item.industry || "General Industry"}</div>
              </div>
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1"><Calendar size={14} /><span>ปีส่งมอบ</span></div>
                <div className="font-semibold text-slate-900">{item.year || "2025"}</div>
              </div>
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1"><Code2 size={14} /><span>สถาปัตยกรรม</span></div>
                <div className="font-semibold text-slate-900">Next.js + Custom Code</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Showcase Image Display */}
      <section className="relative py-12 bg-white">
        <Container className="max-w-4xl mx-auto">
          <div className="relative aspect-16/10 w-full overflow-hidden rounded-4xl border border-slate-200/80 bg-[#F8FAFC] shadow-2xl flex items-center justify-center p-2 group">
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </Container>
      </section>

      {/* Project details and Tech Stack */}
      <section className="relative py-16 bg-[#F8FAFC] overflow-hidden">
        <Container className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left: Challenge and details */}
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  จุดประสงค์และขอบเขตงาน
                </h2>
                <p className="text-sm font-light text-slate-600 leading-relaxed">
                  ทาง KIMX Web ได้เข้ามาช่วยเหลือลูกค้าปรับแต่งกระบวนการและทิศทางบนโลกออนไลน์ โดยเน้นวางโครงสร้างความเร็ว ปลดล็อกความเร็วหน้าเว็บให้เป็นมิตรต่อผู้ใช้งาน และออกแบบ UX/UI ที่เป็นระเบียบ เรียบร้อยเพื่อปิดยอดขายง่ายขึ้น
                </p>
              </div>

              <div className="space-y-3 pt-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Wrench size={14} className="text-blue-glow" />
                  <span>บริการที่ให้บริการในโครงการนี้:</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.services?.map((serv, idx) => (
                    <span
                      key={idx}
                      className="text-xs text-slate-600 bg-slate-100 py-1.5 px-3.5 rounded-lg border border-slate-200/80"
                    >
                      {serv}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Technical specifications and features */}
            <div className="md:col-span-5 bg-white border border-slate-200/80 rounded-2xl p-6 space-y-6">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-200/80 pb-3">
                ฟังก์ชันหลักของระบบ
              </h3>
              
              <ul className="space-y-3">
                {item.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-light text-slate-600">
                    <CheckCircle2 size={16} className="text-primary-glow flex-shrink-0 mt-0.5 stroke-[2.5]" />
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 pt-4 border-t border-slate-200/80">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Code2 size={12} />
                  <span>Technology Stack:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.techStack?.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono text-primary-glow bg-primary-glow/5 py-1 px-2.5 rounded-lg border border-primary-glow/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* Internal links: service + areas (3-way linking) */}
      <section className="kimx-type-reset relative bg-white py-12 border-t border-slate-200/80">
        <Container className="max-w-4xl mx-auto">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 m-0">บริการที่เกี่ยวข้อง</h2>
              <ul className="m-0 mt-3 list-none space-y-2 p-0">
                {relatedServices.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}`} className="font-semibold text-slate-900 hover:text-teal-700">
                      {svc.keyword} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 m-0">พื้นที่ให้บริการ</h2>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
                {serviceAreaProvinces.map((prov) => (
                  <li key={prov.slug}>
                    <Link href={`/areas/${prov.slug}`} className="text-sm font-medium text-teal-700 hover:underline">
                      รับทำเว็บไซต์ {prov.provinceName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Detail Case study CTA */}
      <section className="relative py-20 bg-[#F8FAFC] overflow-hidden border-t border-slate-200/80">
        <Container className="max-w-4xl mx-auto">
          <GlassCard
            className="premium-border-pan p-8! sm:p-10! text-center bg-white"
            hoverScale={false}
            hoverGlow={true}
          >
            <div className="max-w-xl mx-auto space-y-5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                ต้องการออกแบบเว็บไซต์แบบโครงการนี้?
              </h3>
              <p className="text-xs sm:text-sm font-light text-slate-600 leading-relaxed">
                บรีฟรายละเอียดโครงการของคุณเพื่อให้ทีมงานช่วยคำนวณสเป็กและวางแผนงบประมาณที่เหมาะสมด่วน
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
                <CTAButton
                  href={siteConfig.lineUrl}
                  external={true}
                  variant="line"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3"
                >
                  <MessageSquare size={16} />
                  <span>พูดคุยกับทีมบรีฟทาง LINE</span>
                </CTAButton>
                <CTAButton
                  href="/#contact"
                  variant="primary"
                  className="w-full sm:w-auto px-8 py-3"
                >
                  <span>ขอใบเสนอราคาโครงการ</span>
                </CTAButton>
              </div>
            </div>
          </GlassCard>
        </Container>
      </section>
    </>
  );
}
