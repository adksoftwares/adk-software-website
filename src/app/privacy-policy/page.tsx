import Link from 'next/link';
import { ArrowLeft, Shield, HardDrive, Camera, Trash2, Lock, Server, Mail } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy explaining how ADK Software Solutions collects, protects, and uses data across our POS systems, mobile apps, and web platforms.',
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'December 5, 2026';

  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-700">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-blue-600 mb-8"
        >
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <div className="border-b border-slate-200 pb-10 mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold mb-4">
            Legal &amp; Compliance
          </span>
          <h1
            className="text-4xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Privacy Policy
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            This Privacy Policy explains how <strong className="text-slate-900">ADK Software Solutions</strong> collects, protects, uses, and respects data across our web platforms, Point-of-Sale (POS) software, and native Android applications.
          </p>
          <p className="text-xs font-medium text-slate-500">
            Entity: ADK Software Solutions &bull; Effective Date: {lastUpdated} &bull; URL: https://adksoftwares.com/privacy-policy
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {[
            { icon: Shield, title: 'Zero Data Selling', desc: 'We never monetize, rent, or sell merchant or personal data to advertising brokers.' },
            { icon: HardDrive, title: 'Offline-First Integrity', desc: 'Daily sales, inventory, and bills remain stored securely on your local device unless cloud sync is enabled.' },
            { icon: Camera, title: 'Hardware Transparency', desc: 'Camera, Bluetooth, and Storage permissions are used strictly for barcode scanning, thermal printers, and exports.' },
            { icon: Trash2, title: 'Right to Erasure', desc: 'Merchants and users can export or request permanent deletion of cloud records anytime.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-10 text-sm sm:text-base leading-relaxed">
          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              01. Scope &amp; Applications Covered
            </h2>
            <p className="mb-3">
              This Privacy Policy applies to all websites, software suites, and mobile apps published by ADK Software Solutions, including SmartPOS Lanka, Nila Cafe POS, QueueFlow Clinic OS, LankaBus Express, and our Client Portal.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              02. Information We Collect
            </h2>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li><strong className="text-slate-900">Account &amp; Inquiry Information:</strong> Name, email, phone number, business name, and project requirements submitted via Contact or Client Portal forms.</li>
              <li><strong className="text-slate-900">Billing &amp; Invoice Records:</strong> Invoice numbers, payment status, and gateway reference IDs processed securely through WebXPay (we do not store full card numbers on our servers).</li>
              <li><strong className="text-slate-900">Merchant POS &amp; App Data:</strong> Store catalogs, receipts, and operational records stored locally on merchant devices or synced securely when cloud sync is enabled.</li>
              <li><strong className="text-slate-900">Technical Diagnostics:</strong> Device model, OS version, and error traces used solely for software reliability and licensing verification.</li>
            </ul>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              03. Device Permissions (Android &amp; POS)
            </h2>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li><strong className="text-slate-900">Camera:</strong> Exclusively for barcode and QR scanning.</li>
              <li><strong className="text-slate-900">Bluetooth &amp; USB:</strong> Direct printing to 58mm/80mm thermal printers and cash drawer triggers.</li>
              <li><strong className="text-slate-900">Storage / Documents:</strong> Saving exported PDF receipts and CSV audit reports.</li>
              <li><strong className="text-slate-900">Internet:</strong> Optional cloud synchronization, licensing checks, and software updates.</li>
            </ul>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              04. Security Safeguards
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Lock size={18} className="text-blue-600 mb-2" />
                <h3 className="font-semibold text-slate-900 text-sm mb-1">Encrypted Transport</h3>
                <p className="text-xs text-slate-600">All web, portal, and payment traffic uses HTTPS / TLS encryption and RSA-signed payment payloads.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Server size={18} className="text-blue-600 mb-2" />
                <h3 className="font-semibold text-slate-900 text-sm mb-1">Hashed Credentials &amp; Sessions</h3>
                <p className="text-xs text-slate-600">Passwords are salted and hashed with bcrypt; sessions use HTTP-only HMAC-verified cookies.</p>
              </div>
            </div>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              05. Data Deletion &amp; Contact
            </h2>
            <p className="mb-4 text-slate-600">
              To request permanent deletion of your account or stored records, email{' '}
              <a href="mailto:contact@adksoftwares.com" className="text-blue-600 font-semibold hover:underline">
                contact@adksoftwares.com
              </a>{' '}
              with the subject <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">[Data Deletion Request]</code>. Requests are confirmed within 48 hours and completed within 14–30 calendar days.
            </p>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900">ADK Software Solutions</p>
                <p className="text-xs text-slate-500">Kandy, Sri Lanka</p>
              </div>
              <div className="text-sm space-y-1">
                <a href="mailto:contact@adksoftwares.com" className="inline-flex items-center gap-1.5 text-blue-600 font-semibold">
                  <Mail size={14} /> contact@adksoftwares.com
                </a>
                <p className="text-xs text-slate-500">Phone: +94 72 344 0137</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
