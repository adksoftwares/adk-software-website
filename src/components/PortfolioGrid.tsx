'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { portfolioProjects, type SoftwareProject } from '@/data/site';

const categories: Array<'All' | SoftwareProject['category']> = [
  'All',
  'POS & Retail',
  'SaaS & Booking',
  'Marketplace',
  'EdTech & AI',
  'GovTech & Enterprise',
];

export default function PortfolioGrid() {
  const [selected, setSelected] = useState<'All' | SoftwareProject['category']>('All');

  const filtered =
    selected === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selected);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Showcase List */}
      <div className="space-y-10">
        {filtered.map((project, index) => (
          <article
            key={project.id}
            className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow"
          >
            <div
              className={`grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 lg:p-10 ${
                index % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* Real Screenshot Frame */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden shadow-sm aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold">
                  {project.category}
                </span>

                <h2
                  className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.title}
                </h2>
                <p className="text-sm font-medium text-blue-700">{project.tagline}</p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                <ul className="space-y-2 pt-1">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.github && (
                  <div className="pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      <span>View Repository on GitHub</span>
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
