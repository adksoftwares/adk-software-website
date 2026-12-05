import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Printer,
  WifiOff,
  BarChart3,
  PackageCheck,
  MessageCircle,
} from 'lucide-react';

export const metadata = {
  title: 'SmartPOS Lanka',
  description:
    'Mobile-first retail POS system with offline SQLite storage, thermal receipt printing, real-time inventory, and WhatsApp integration.',
};

const capabilities = [
  {
    icon: WifiOff,
    title: 'Offline-First Billing',
    desc: 'Process checkouts smoothly even if internet drops; data persists locally in SQLite and syncs safely.',
  },
  {
    icon: Printer,
    title: 'Bluetooth & USB Printing',
    desc: 'Direct ESC/POS integration for 58mm and 80mm thermal receipt printers and cash drawers.',
  },
  {
    icon: PackageCheck,
    title: 'Batch & Expiry Inventory',
    desc: 'Track SKUs, barcode scans, purchase orders (GRN), low-stock thresholds, and batch expiry dates.',
  },
  {
    icon: BarChart3,
    title: 'Shift & Profit Analytics',
    desc: 'Instant daily revenue totals, margin summaries, cashier shift logs, and PDF/CSV audit exports.',
  },
];

export default function SmartPOSPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
              Flagship Retail Product
            </span>
            <h1
              className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SmartPOS Lanka: Fast retail billing without bulky hardware.
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Run your supermarket, retail shop, pharmacy, or cafe counter on modern Android tablets or web terminals with complete control over stock, receipts, and daily profits.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/94723440137"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle size={16} />
                <span>Request 7-Day Free Trial</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors"
              >
                <span>Talk to Sales</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-3 shadow-lg">
              <video
                src="/pos-video.mp4"
                poster="/pos_banner.png"
                autoPlay
                loop
                muted
                playsInline
                controls
                className="w-full h-auto rounded-xl border border-slate-200"
              />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="bg-slate-50 rounded-2xl border border-slate-200 p-6"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3
                  className="text-base font-bold text-slate-900 mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {cap.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cap.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2
              className="text-2xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Evaluate SmartPOS Lanka on your actual shop floor.
            </h2>
            <p className="text-sm text-slate-600">
              Test barcode scanning, thermal printer connection, and stock entry during your 7-day free trial before purchasing a license.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-medium text-slate-700">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-blue-600" />
                No credit card needed for trial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-blue-600" />
                Local setup assistance in Sri Lanka
              </span>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shrink-0 transition-colors"
          >
            <span>Book Setup &amp; Trial</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
