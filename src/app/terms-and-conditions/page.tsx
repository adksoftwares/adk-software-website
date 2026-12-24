import Link from 'next/link';
import { ArrowLeft, FileText, Code2, Shield, CreditCard, Mail } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms and Conditions governing software licenses, POS systems, mobile apps, and custom engineering services at AK Software Solutions.',
};

export default function TermsConditionsPage() {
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
            Terms &amp; Conditions
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            These Terms and Conditions govern your access to and use of websites, Point-of-Sale (POS) platforms, mobile applications, and custom software engineering services provided by <strong className="text-slate-900">AK Software Solutions</strong>.
          </p>
          <p className="text-xs font-medium text-slate-500">
            Entity: AK Software Solutions &bull; Effective Date: {lastUpdated} &bull; URL: https://adksoftwares.com/terms-and-conditions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {[
            { icon: FileText, title: 'Clear Licensing Terms', desc: 'Straightforward usage rights for packaged POS, web, and mobile software products.' },
            { icon: Code2, title: 'Defined Delivery Scope', desc: 'Custom projects follow agreed technical specifications, milestones, and acceptance checks.' },
            { icon: Shield, title: 'Data & IP Ownership', desc: 'Clients retain full ownership of their operational data and settled custom deliverables.' },
            { icon: CreditCard, title: 'Transparent Billing', desc: 'Documented invoices in LKR or USD settled securely via WebXPay or agreed bank transfer.' },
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
              01. Acceptance of Terms
            </h2>
            <p>
              By accessing <strong>https://adksoftwares.com</strong>, operating software developed by AK Software Solutions, or settling an invoice through our Client Portal, you agree to be bound by these Terms &amp; Conditions.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              02. Software Licensing &amp; Intellectual Property
            </h2>
            <p className="mb-3">
              <strong className="text-slate-900">Packaged Software Products:</strong> Products such as SmartPOS Lanka are licensed for internal business use on authorized terminals. Source code, UI design, and trademarks remain the intellectual property of AK Software Solutions.
            </p>
            <p>
              <strong className="text-slate-900">Custom Client Development:</strong> Upon full payment of agreed project milestones, intellectual property rights to bespoke custom deliverables transfer to the client, excluding reusable AK base libraries and open-source components.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              03. Merchant &amp; User Responsibilities
            </h2>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li>Ensuring accurate entry of product pricing, applicable tax rates (e.g., VAT/SSCL), and business records.</li>
              <li>Protecting account credentials, terminal access PINs, and maintaining routine backups of local store data.</li>
              <li>Confirming hardware compatibility during evaluation or prior to deployment.</li>
            </ul>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              04. Payments, Trials &amp; Refunds
            </h2>
            <p className="mb-3">
              Standard software products may include a 7-day trial period before paid billing begins. Paid invoices and milestone deposits are displayed in LKR or USD and processed through authorized gateways including WebXPay.
            </p>
            <p>
              All cancellations and refund requests are governed by our{' '}
              <Link href="/refund-policy" className="text-blue-600 font-semibold hover:underline">
                Refund Policy
              </Link>.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              05. Prohibited Uses &amp; Limitation of Liability
            </h2>
            <p className="mb-3">
              Reverse-engineering compiled binaries, bypassing license checks, or redistributing software without written consent is prohibited. To the fullest extent permitted by law, AK Software Solutions is not liable for indirect or consequential damages, and aggregate liability is capped at fees paid in the preceding three (3) months for the specific product or service.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              06. Governing Law &amp; Contact
            </h2>
            <p className="mb-4">
              These Terms &amp; Conditions are governed by the laws of the <strong className="text-slate-900">Democratic Socialist Republic of Sri Lanka</strong>, under the jurisdiction of courts in Batticaloa, Sri Lanka.
            </p>
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900">AK Software Solutions</p>
                <p className="text-xs text-slate-500">Batticaloa, Sri Lanka</p>
              </div>
              <div className="text-sm space-y-1">
                <a href="mailto:contact@adksoftwares.com" className="inline-flex items-center gap-1.5 text-blue-600 font-semibold">
                  <Mail size={14} /> contact@adksoftwares.com
                </a>
                <p className="text-xs text-slate-500">Phone: +94 75 756 1740</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
