"use client";

import React from "react";
import { useQuoteModal } from "@/context/QuoteModalContext";

/** Opens the global quote modal. Styling is passed in so it fits any surface. */
export default function QuoteButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { openModal } = useQuoteModal();
  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  );
}
