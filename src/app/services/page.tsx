import Link from 'next/link';
import {
  ArrowRight,
  Check,
  MonitorSmartphone,
  Smartphone,
  Code2,
  Workflow,
  Layers,
  CreditCard,
} from 'lucide-react';
import { serviceOfferings } from '@/data/site';

const iconMap: Record<string, typeof MonitorSmartphone> = {
  'smart-pos': MonitorSmartphone,
  'android-apps': Smartphone,
  'web-platforms': Code2,
  'business-automation': Workflow,
  'custom-software': Layers,
  'system-integration': CreditCard,
};

export const metadata = {
  title: 'Services',
  description:
    'Custom software engineering, Smart POS systems, native Android apps, full-stack web apps, and payment integration.',
};

export default function ServicesPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Capabilities &amp; Services
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Engineering services built around business operations.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            We design, develop, and support software systems that eliminate manual bottlenecks across retail, healthcare, transport, education, and public administration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceOfferings.map((service, index) => {
            const Icon = iconMap[service.id] || Code2;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 p-7 shadow-xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h2
                  className="text-xl font-bold text-slate-900 mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {service.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-8 flex-1">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                      <Check size={14} className="text-blue-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 mt-auto"
                >
                  <span>Discuss project</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
