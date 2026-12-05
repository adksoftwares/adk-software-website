'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqsList } from '@/data/site';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqsList.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.question}
            className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span
                className="font-semibold text-slate-900 text-base"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {faq.question}
              </span>
              <ChevronDown
                size={18}
                className={`text-slate-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-blue-600' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
