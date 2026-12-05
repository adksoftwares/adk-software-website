import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { portfolioProjects } from '@/data/site';

export const metadata = {
  title: 'Products',
  description: 'Ready-to-deploy software systems including ADK SmartPOS Lanka, QueueFlow Clinic OS, and LankaBus Express Booking.',
};

const productHighlights = [
  {
    id: 'smartpos-lanka',
    category: 'Retail POS',
    title: 'SmartPOS Lanka',
    description:
      'A mobile-first point-of-sale application engineered to handle retail sales, batch/expiry inventory, supplier GRNs, and Bluetooth/USB thermal receipt printing without expensive legacy terminals.',
    features: [
      'Sales, discounts, and ESC/POS receipt printing',
      'Real-time inventory tracking with batch expiry alerts',
      'Daily sales reports and profit analytics',
      'Customer credit ledger & WhatsApp receipt sharing',
      'Offline-first Android & Web sync support',
    ],
    video: '/pos-video.mp4',
    poster: '/pos_banner.png',
    href: '/smartpos',
    cta: 'View SmartPOS Details',
  },
  {
    id: 'queueflow-clinic',
    category: 'Healthcare & Service SaaS',
    title: 'QueueFlow Clinic OS',
    description:
      'Multi-tenant patient queue and waiting-room platform featuring one-click doctor token calling, automated lobby TV voice announcements, and QR mobile passes.',
    features: [
      '1-click reception desk & doctor room calling',
      'Live lobby TV display with audio announcements',
      'Patient QR passes & automated ~30-min push alerts',
      'Multi-branch & Super Admin moderation console',
    ],
    image: '/showcase/queueflow-clinic.png',
    href: '/contact',
    cta: 'Request Clinic Demo',
  },
  {
    id: 'lankabus-booking',
    category: 'Transport & Ticketing',
    title: 'LankaBus Express Booking',
    description:
      'Complete intercity bus ticketing platform with concurrency-safe live seat selection, QR PDF e-tickets, operator fleet portal, and Android driver GPS.',
    features: [
      'Live seat map & atomic reservation locking',
      'Instant QR PDF e-tickets for passengers',
      'Operator schedule & revenue management studio',
      'Trilingual EN / TA / SI passenger booking experience',
    ],
    image: '/showcase/lankabus-booking.png',
    href: '/contact',
    cta: 'Request Transport Solution',
  },
];

export default function ProductsPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            Product Suite
          </p>
          <h1
            className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Production software ready to deploy.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Built for Sri Lankan businesses and international teams seeking dependable retail, healthcare, and operational platforms without bloated SaaS overhead.
          </p>
        </div>

        <div className="space-y-16">
          {productHighlights.map((product, index) => (
            <div
              key={product.id}
              className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 lg:p-12"
            >
              <div
                className={`grid lg:grid-cols-12 gap-10 items-center ${
                  index % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-5 space-y-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold">
                    {product.category}
                  </span>
                  <h2
                    className="text-3xl font-bold text-slate-900 tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {product.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{product.description}</p>

                  <ul className="space-y-2.5 pt-2">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 size={17} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={product.href}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                    >
                      <span>{product.cta}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
                    {product.video ? (
                      <video
                        src={product.video}
                        poster={product.poster}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        className="w-full h-auto block"
                      />
                    ) : (
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-auto block object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            <span>Explore all {portfolioProjects.length} custom &amp; product builds</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
