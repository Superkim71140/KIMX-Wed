import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/editorial";
import { cn } from "@/lib/utils";

const techStack = [
  { logo: "/images/tech/nextjs.webp", label: "Next.js" },
  { logo: "/images/tech/react.webp", label: "React" },
  { logo: "/images/tech/typescript.webp", label: "TypeScript" },
  { logo: "/images/tech/tailwind.webp", label: "Tailwind CSS" },
  { logo: "/images/tech/cloudflare.webp", label: "Vercel / Cloudflare" },
  { logo: "/images/tech/google.webp", label: "Google Search Console" },
] as const;

interface TechStackStripProps {
  className?: string;
}

export default function TechStackStrip({
  className = "py-8 md:py-10",
}: TechStackStripProps) {
  return (
    <section className={cn("kimx-type-reset", className)}>
      <Container>
        <SectionHead title="เทคโนโลยีที่เราใช้" />
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3">
          {techStack.map(({ logo, label }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl bg-[#F4F5F7] px-4 py-3 text-sm font-semibold text-[#0F172A]"
            >
              <Image
                src={logo}
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px] shrink-0 object-contain"
              />
              {label}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
