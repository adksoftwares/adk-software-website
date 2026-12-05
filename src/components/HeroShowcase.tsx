'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { portfolioProjects } from '@/data/site';

const heroTabs = portfolioProjects.slice(0, 5);

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = heroTabs[activeIndex];

  return (
    <div className="w-full max-w-full min-w-0 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Browser Frame Bar */}
      <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="flex-1 min-w-0 bg-white border border-slate-200 rounded-md px-3 py-1 text-xs text-slate-500 font-medium truncate flex items-center gap-2">
          <Monitor size={12} className="text-blue-600 shrink-0" />
          <span className="truncate">{current.title} — {current.category}</span>
        </div>
        <Link
          href="/portfolio"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-0.5 shrink-0"
        >
          <span>All</span>
          <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* Screenshot Viewport */}
      <div className="relative bg-slate-50 aspect-[16/10] overflow-hidden">
        <img
          src={current.image}
          alt={current.title}
          className="w-full h-full object-contain object-center transition-opacity duration-200"
        />
      </div>

      {/* App Switcher Tabs */}
      <div className="p-3 bg-white border-t border-slate-200 flex flex-wrap gap-1.5">
        {heroTabs.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {item.title.replace('ADK ', '').replace(' Clinic OS', '').replace(' Express Booking', '').replace(' AI Studio', '').replace(' Marketplace', '')}
            </button>
          );
        })}
      </div>
    </div>
  );
}
