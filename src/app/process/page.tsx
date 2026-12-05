import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { processSteps } from '@/data/site';

export const metadata = {
  title: 'Engineering Process',
  description: 'How ADK Software Solutions discovers requirements, architects databases, builds software, and supports production systems.',
};

export default function ProcessPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Our Process
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            From business bottleneck to reliable production software.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            We keep our engineering process transparent and practical — focused on shipping dependable software around real operational constraints.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {processSteps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-7"
            >
              <span className="inline-block text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-md mb-4">
                Phase {step.num}
              </span>
              <h2
                className="text-xl font-bold text-slate-900 mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {step.name}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-blue-600 text-white p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3
              className="text-2xl font-bold mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Have a project scope to discuss?
            </h3>
            <p className="text-blue-100 text-sm">
              Share your requirements and we will outline the architecture and timeline.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-blue-700 font-semibold text-sm hover:bg-blue-50 shrink-0 transition-colors"
          >
            <span>Start Discovery</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
