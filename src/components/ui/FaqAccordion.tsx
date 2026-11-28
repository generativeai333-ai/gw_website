"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#EAF0F4] border border-[#EAF0F4] rounded-2xl bg-white overflow-hidden shadow-2xs">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F5F7F9]/70 transition-colors cursor-pointer"
            >
              <span className="text-base font-semibold text-[#2E475D]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-[#516F90] transition-transform duration-200 ease-out ${
                  isOpen ? "rotate-180 text-[#FF7A59]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 pt-0.5 text-sm sm:text-base text-[#516F90] leading-relaxed">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
