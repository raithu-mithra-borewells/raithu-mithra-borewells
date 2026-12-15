"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FaqItem } from "@/lib/business-data";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-industrial-border rounded-2xl border border-industrial-border bg-white shadow-card">
      {items.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="p-5 sm:p-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span className="text-base sm:text-lg font-bold text-navy">
                {faq.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-borewell transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
