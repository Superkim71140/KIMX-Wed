import React from "react";
import type { Metadata } from "next";
import { getHomepageSchema, safeJsonLd } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

// Component Imports
import HeroSection from "@/components/home/HeroSection";
import TechStackStrip from "@/components/TechStackStrip";
import FeatureOrbCarousel from "@/components/home/FeatureOrbCarousel";
import PromoBanner from "@/components/home/PromoBanner";
import SecurityPartners from "@/components/home/SecurityPartners";
import ServicesSection from "@/components/home/ServicesSection";
import WhyNeedWebsite from "@/components/home/WhyNeedWebsite";
import WebsiteShowcase from "@/components/home/WebsiteShowcase";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ProcessSection from "@/components/home/ProcessSection";
import LocalSEOSection from "@/components/home/LocalSEOSection";
import PricingSection from "@/components/home/PricingSection";
import ArticlesPreview from "@/components/home/ArticlesPreview";
import FAQSection from "@/components/home/FAQSection";
import ContactSection from "@/components/home/ContactSection";

// Specific SEO Metadata for Homepage
export const metadata: Metadata = buildMetadata({
  title: "รับทำเว็บไซต์ กรุงเทพฯ และปริมณฑล | ออกแบบเว็บไซต์ SEO พร้อมระบบธุรกิจ - KIMX Web",
  description: "KIMX Web รับทำเว็บไซต์กรุงเทพฯ และปริมณฑล (นนทบุรี ปทุมธานี สมุทรปราการ และออนไลน์ทั่วประเทศ) ออกแบบเว็บไซต์บริษัท เว็บธุรกิจ E-commerce วางโครงสร้าง SEO ดูแลครบวงจร โทร 092-837-1926",
  path: "",
});

export const revalidate = 86400;

export default function HomePage() {
  const homeSchema = getHomepageSchema();

  return (
    <>
      {/* Schema Markup Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeSchema) }}
      />

      {/* 1. Hero Section Presentation */}
      <HeroSection />

      {/* 2. Interactive strengths carousel (replaces TrustMetrics strip) */}
      <TechStackStrip />
      <PromoBanner />
      <FeatureOrbCarousel />

      {/* 3. Security partners logo slider */}
      <SecurityPartners />

      {/* 4. Services presentation */}
      <ServicesSection />

      {/* 5. Custom website showcase mockup styles */}
      <WebsiteShowcase />

      {/* 6. Why Need a Website presentation */}
      <WhyNeedWebsite />

      {/* 7. Why Choose Us comparisons */}
      <WhyChooseUs />

      {/* Testimonials Slider Carousel */}
      <TestimonialsSection />

      {/* Pricing packages — directly after social proof */}
      <PricingSection />

      {/* 8. Working Process timeline */}
      <ProcessSection />

      {/* 9. Local SEO target area focus */}
      <LocalSEOSection />


      {/* 11. Articles/Knowledge updates */}
      <ArticlesPreview />

      {/* 12. Expandable FAQs */}
      <FAQSection />

      {/* 13. Contact details and form */}
      <ContactSection />
    </>
  );
}

