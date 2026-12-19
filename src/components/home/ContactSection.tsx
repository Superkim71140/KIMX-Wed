"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, MapPin, Mail, Send, Loader2, CheckCircle2 } from "lucide-react";
import CopyChip from "../ui/CopyChip";
import { siteConfig } from "@/data/site";
import Container from "../ui/Container";

const FacebookIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
  </svg>
);
import CTAButton from "../ui/CTAButton";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      setError("กรุณากรอกชื่อและเบอร์โทรศัพท์ติดต่อ");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Name: name,
          Phone: phone,
          Service: service || "ติดต่อทั่วไป",
          Message: message || "ไม่ได้ระบุรายละเอียดเพิ่มเติม"
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSuccess(true);
        setName("");
        setPhone("");
        setService("");
        setMessage("");
      } else {
        setError(result.error || "เกิดข้อผิดพลาดในการส่งข้อความ กรุณาลองใหม่อีกครั้ง");
      }
    } catch {
      setError("เชื่อมต่อเซิร์ฟเวอร์ขัดข้อง กรุณาลองใหม่อีกครั้ง หรือติดต่อผ่าน LINE / โทรศัพท์");
    } finally {
      setLoading(false);
    }
  };

  const rows: {
    key: string;
    label: string;
    value: string;
    href?: string;
    external?: boolean;
    copy?: string;
    badge: React.ReactNode;
  }[] = [
    {
      key: "phone",
      label: "เบอร์โทรศัพท์",
      value: siteConfig.telephone,
      href: siteConfig.telephoneRaw,
      copy: siteConfig.telephone,
      badge: (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2DD4BF] to-[#0F766E] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_16px_-8px_rgba(20,184,166,0.7)]">
          <Phone size={19} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        </span>
      ),
    },
    {
      key: "line",
      label: "LINE Official",
      value: siteConfig.lineId,
      href: siteConfig.lineUrl,
      external: true,
      copy: siteConfig.lineId,
      badge: (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_8px_16px_-8px_rgba(6,199,85,0.6)]">
          <Image src="/line-ar21.svg" alt="" width={36} height={18} className="h-5 w-auto" />
        </span>
      ),
    },
    {
      key: "area",
      label: "พื้นที่ให้บริการ",
      value: "กรุงเทพฯ และปริมณฑล (ออนไลน์ทั่วประเทศ)",
      href: "/areas",
      badge: (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#0369A1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_16px_-8px_rgba(14,165,233,0.7)]">
          <MapPin size={19} fill="currentColor" fillOpacity={0.25} strokeWidth={2} aria-hidden="true" />
        </span>
      ),
    },
    {
      key: "facebook",
      label: "Facebook Page",
      value: siteConfig.facebookName,
      href: siteConfig.facebookUrl,
      external: true,
      badge: (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_16px_-8px_rgba(24,119,242,0.7)]">
          <FacebookIcon className="h-5 w-5" />
        </span>
      ),
    },
    {
      key: "email",
      label: "อีเมล",
      value: siteConfig.email,
      href: siteConfig.emailRaw,
      copy: siteConfig.email,
      badge: (
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#818CF8] to-[#4338CA] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_16px_-8px_rgba(99,102,241,0.7)]">
          <Mail size={19} strokeWidth={2} aria-hidden="true" />
        </span>
      ),
    },
  ];

  const field =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-[#0F172A] placeholder:text-[#94A3B8] transition-[border-color,box-shadow] duration-200 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20";
  const labelCls = "mb-1.5 block text-sm font-medium text-[#334155]";

  return (
    <section id="contact" className="kimx-type-reset relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight sm:text-4xl">
            ติดต่อ{" "}
            <span className="bg-gradient-to-r from-[#0F766E] to-[#0EA5E9] bg-clip-text text-transparent">ทีมงาน KIMX Web</span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
            พร้อมให้คำปรึกษาและผลักดันธุรกิจของคุณสู่โลกดิจิทัล ติดต่อทีมงานได้ทุกช่องทาง
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: dark contact card */}
          <div className="kimx-dark-section relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] p-6 sm:p-8 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_100%_0%,rgba(20,184,166,0.18),transparent_70%),radial-gradient(50%_40%_at_0%_100%,rgba(14,165,233,0.12),transparent_70%)]"
            />
            <div className="relative">
              <h3 className="text-xl font-bold">ช่องทางติดต่อหลัก</h3>
              <p className="mt-1 text-sm text-slate-300!">ทุกวัน 09:00–18:00 น.</p>
              <ul className="m-0 mt-6 list-none space-y-2 p-0">
                {rows.map((r) => (
                  <li key={r.key} className="flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-colors duration-200 hover:bg-white/5">
                    {r.badge}
                    <div className="min-w-0 grow">
                      <p className="text-xs text-slate-400!">{r.label}</p>
                      {r.href ? (
                        <a
                          href={r.href}
                          {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="block truncate text-base font-semibold text-white! hover:text-[#5EEAD4]! sm:text-[17px]"
                        >
                          {r.value}
                        </a>
                      ) : (
                        <p className="truncate text-base font-semibold text-white!">{r.value}</p>
                      )}
                    </div>
                    {r.copy && <CopyChip value={r.copy} label={r.label} tone="dark" />}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-28px_rgba(15,23,42,0.2)] sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold text-[#0F172A]">ส่งข้อความหาเรา</h3>
            <p className="mt-1 text-sm text-[#64748B]">กรอกข้อมูลสั้น ๆ ทีมงานจะติดต่อกลับโดยเร็ว</p>

            {success ? (
              <div className="flex flex-col items-center justify-center space-y-4 py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-[#14B8A6]" aria-hidden="true" />
                <h4 className="text-xl font-bold text-[#0F172A]">ส่งข้อความสำเร็จแล้ว!</h4>
                <p className="max-w-sm text-sm leading-relaxed text-[#475569]">
                  ทางทีมงาน KIMX Web ได้รับข้อความเรียบร้อยแล้ว เราจะรีบประเมินข้อมูลและติดต่อกลับท่านโดยด่วนที่สุด ขอบคุณครับ
                </p>
                <CTAButton variant="outline" size="sm" onClick={() => setSuccess(false)} className="mt-4">
                  ส่งข้อความใหม่
                </CTAButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {error && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelCls}>
                      ชื่อผู้ติดต่อ <span className="text-[#0F766E]">*</span>
                    </label>
                    <input id="contact-name" type="text" required autoComplete="name" className={field} placeholder="เช่น คุณสมชาย" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className={labelCls}>
                      เบอร์โทรศัพท์ <span className="text-[#0F766E]">*</span>
                    </label>
                    <input id="contact-phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} placeholder="08x-xxx-xxxx" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className={labelCls}>บริการที่สนใจ</label>
                  <input id="contact-service" type="text" className={field} placeholder="เช่น รับทำเว็บไซต์บริษัท + SEO" value={service} onChange={(e) => setService(e.target.value)} />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelCls}>รายละเอียดเพิ่มเติม</label>
                  <textarea id="contact-message" rows={4} className={`${field} resize-y`} placeholder="เล่าธุรกิจของคุณสั้น ๆ หรือสิ่งที่อยากได้จากเว็บไซต์" value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0369A1] px-6 text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(3,105,161,0.7)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(3,105,161,0.8)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] motion-reduce:transition-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      กำลังส่งข้อมูล...
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      ส่งข้อความ
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
