import Link from 'next/link';
import { ArrowLeft, Clock, CheckCircle2, Briefcase, RefreshCw, Mail } from 'lucide-react';

export const metadata = {
  title: 'Refund Policy',
  description:
    'Refund and Cancellation Policy for AK Software Solutions licenses, SmartPOS subscriptions, and custom software milestones.',
};

export default function RefundPolicyPage() {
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
            Billing &amp; Refund Policy
          </span>
          <h1
            className="text-4xl font-bold text-slate-900 tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-4">
            This Refund &amp; Cancellation Policy outlines when <strong className="text-slate-900">AK Software Solutions</strong> issues refunds or cancellations for software licenses, subscriptions, and custom software milestones.
          </p>
          <p className="text-xs font-medium text-slate-500">
            Entity: AK Software Solutions &bull; Effective Date: {lastUpdated} &bull; URL: https://adksoftwares.com/refund-policy
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          {[
            { icon: Clock, title: '7-Day Free Trial', desc: 'Evaluate SmartPOS Lanka on your actual store workflow and hardware before committing to payment.' },
            { icon: CheckCircle2, title: 'Fair Eligibility', desc: 'Full refunds for duplicate charges or unresolved critical software defects within 7 days of purchase.' },
            { icon: Briefcase, title: 'Milestone Protection', desc: 'Custom projects follow approved milestones; unstarted milestone deposits remain refundable upon cancellation.' },
            { icon: RefreshCw, title: '5–10 Business Days', desc: 'Approved refunds are returned promptly to your original payment method or bank account.' },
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
              01. Free Trial Evaluation
            </h2>
            <p>
              For packaged retail products such as <strong>SmartPOS Lanka</strong>, we provide a <strong>7-Day Free Trial</strong> prior to paid activation so you can verify barcode scanning, thermal printer compatibility, and billing workflows risk-free.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              02. Software Licenses &amp; Subscriptions
            </h2>
            <p className="mb-3">
              Digital licenses are activated immediately upon payment. Full refunds are issued in the following cases:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600">
              <li><strong className="text-slate-900">Duplicate or Erroneous Billing:</strong> Accidental double charges are refunded in full after verification.</li>
              <li><strong className="text-slate-900">Unresolved Critical Defect (Within 7 Days):</strong> If core documented software functionality fails on a supported device due to a verified defect we cannot resolve within 5 business days of your support ticket.</li>
            </ul>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              03. Custom Development Projects &amp; Non-Refundable Items
            </h2>
            <p className="mb-3">
              Completed and client-approved custom software milestones, deployed builds, and third-party pass-through expenses (domains, cloud hosting, Play Store fees) are non-refundable once delivered. For mid-project cancellations, completed work is handed over and advance funds for unstarted milestones are refunded.
            </p>
          </section>

          <section className="border-t border-slate-200 pt-8">
            <h2 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>
              04. Subscription Cancellation &amp; Request Procedure
            </h2>
            <p className="mb-4">
              Cancel recurring subscriptions at least 48 hours prior to renewal, or request a refund by emailing{' '}
              <a href="mailto:contact@adksoftwares.com" className="text-blue-600 font-semibold hover:underline">
                contact@adksoftwares.com
              </a>{' '}
              with subject <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">[Refund Request] - Invoice Number</code> and your payment reference. Approved refunds are processed within <strong>5 to 10 business days</strong> back to your original payment method.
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
