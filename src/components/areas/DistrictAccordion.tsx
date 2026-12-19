"use client";

import React, { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { DistrictGroup } from "@/data/service-areas";

interface DistrictAccordionProps {
  districts: DistrictGroup[];
  districtLabel: string;
  subDistrictLabel: string;
}

export default function DistrictAccordion({
  districts,
  districtLabel,
  subDistrictLabel,
}: DistrictAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {districts.map((district, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={district.name}
            className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden transition-colors duration-200"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <MapPin size={18} className="text-teal-600 shrink-0" />
                <span className="font-bold text-slate-900 text-base truncate">
                  {districtLabel}
                  {district.name}
                </span>
                <span className="text-xs font-medium text-teal-700 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-full shrink-0">
                  {district.subDistricts.length} {subDistrictLabel}
                </span>
              </div>
              <ChevronDown
                size={18}
                className={`text-slate-500 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-teal-600" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/50">
                <div className="flex flex-wrap gap-2">
                  {district.subDistricts.map((sub) => (
                    <span
                      key={`${district.name}-${sub}`}
                      className="inline-block px-3 py-1.5 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700"
                    >
                      {subDistrictLabel}
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
