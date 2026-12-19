"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { ServiceFAQ } from "@/data/services";

export function ServiceFaqAccordion({
  faqs,
  dark = false,
  accentColor = "#FF681D",
}: {
  faqs: ServiceFAQ[];
  dark?: boolean;
  accentColor?: string;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-current/15 border-y border-current/20">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={faq.question} className="py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex min-h-[60px] w-full items-center justify-between gap-4 py-4 text-left"
            >
              <span className="font-editorial text-lg font-extrabold leading-snug sm:text-xl">
                {faq.question}
              </span>
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-current transition-colors"
                style={
                  isOpen
                    ? { backgroundColor: accentColor, color: "#141311", borderColor: "#141311" }
                    : undefined
                }
                aria-hidden="true"
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {isOpen && (
              <p
                className={`measure-prose pb-5 text-base leading-relaxed ${
                  dark ? "text-ivory/80" : "text-ink-muted"
                }`}
              >
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
