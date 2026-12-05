import { Layers, Monitor, Server, Database } from 'lucide-react';
import { techGroups } from '@/data/site';

const icons: Record<string, typeof Layers> = {
  'Frontend & Web': Monitor,
  'Backend & APIs': Server,
  'Mobile & Edge': Layers,
  'Databases & Cloud': Database,
};

export const metadata = {
  title: 'Technology Stack',
  description: 'Modern, dependable technologies powering ADK Software Solutions applications.',
};

export default function TechnologyPage() {
  return (
    <div className="bg-slate-50 py-16 lg:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Technology Stack
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Proven technologies chosen for longevity.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            We choose maintainable, production-tested frameworks and databases that keep performance predictable and total cost of ownership low.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {techGroups.map((group) => {
            const Icon = icons[group.category] || Layers;
            return (
              <div
                key={group.category}
                className="bg-white rounded-2xl border border-slate-200 p-8 shadow-xs"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2
                      className="text-xl font-bold text-slate-900"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {group.category}
                    </h2>
                    <p className="text-sm text-slate-500">{group.summary}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
