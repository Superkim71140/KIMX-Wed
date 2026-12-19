"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Click-to-copy value with a short, polite confirmation. */
export default function CopyChip({ value, label, tone = "light" }: { value: string; label: string; tone?: "light" | "dark" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked (insecure context / permissions): fail silently, value stays visible.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`คัดลอก${label}`}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        tone === "dark"
          ? "border-white/15 bg-white/5 text-slate-300 hover:border-teal-300/60 hover:text-teal-200 focus-visible:outline-teal-300"
          : "border-slate-200 bg-white text-[#64748B] hover:border-[#14B8A6] hover:text-[#0F766E] focus-visible:outline-[#0F766E]"
      }`}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span className="sr-only" aria-live="polite">{copied ? "คัดลอกแล้ว" : ""}</span>
    </button>
  );
}
