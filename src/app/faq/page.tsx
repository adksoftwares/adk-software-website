import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata = {
  title: 'FAQ',
  description: 'Answers to common questions about ADK Software Solutions services, SmartPOS Lanka, and payment integration.',
};

export default function FaqPage() {
  return (
    <div className="bg-slate-50 py-16 lg:py-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Frequently Asked Questions
          </p>
          <h1
            className="text-4xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Common questions
          </h1>
          <p className="text-lg text-slate-600">
            Clear answers about our development workflow, SmartPOS Lanka, and client billing.
          </p>
        </div>

        <FaqAccordion />

        <div className="mt-12 p-7 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-slate-900 text-lg">Still have a question?</h2>
            <p className="text-sm text-slate-600">Send us a direct inquiry and our team will reply.</p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors shrink-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
