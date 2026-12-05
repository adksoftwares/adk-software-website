import PortfolioGrid from '@/components/PortfolioGrid';

export const metadata = {
  title: 'Portfolio',
  description:
    'Selected software products and client systems built by ADK Software Solutions, with real application screenshots.',
};

export default function PortfolioPage() {
  return (
    <div className="bg-slate-50 py-16 lg:py-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Portfolio &amp; Case Studies
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Real software built for real workflows.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Explore production applications engineered by ADK Software Solutions across Point-of-Sale, clinic queues, intercity transport, marketplaces, AI education, and municipal governance.
          </p>
        </div>

        <PortfolioGrid />
      </div>
    </div>
  );
}
