import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Clock,
  CheckCircle2,
  Briefcase,
  RefreshCw,
  AlertCircle,
  Mail,
  ArrowLeft,
  CreditCard,
  XCircle
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.08 },
  }),
};

const RefundPolicy = () => {
  const lastUpdated = "December 4, 2026";

  const keyHighlights = [
    {
      icon: Clock,
      title: "7-Day Free Trial",
      desc: "Evaluate SmartPOS Lanka on your actual store workflow and hardware before committing to a paid plan."
    },
    {
      icon: CheckCircle2,
      title: "Fair Eligibility",
      desc: "Full refunds for verified duplicate charges or unresolved critical software defects within 7 days of purchase."
    },
    {
      icon: Briefcase,
      title: "Milestone Protection",
      desc: "Custom development projects are billed by milestone; unstarted milestone funds remain refundable upon cancellation."
    },
    {
      icon: RefreshCw,
      title: "5–10 Business Days",
      desc: "Approved refunds are processed promptly and returned to your original payment method or bank account."
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#070707] text-neutral-300">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* Breadcrumb / Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-neutral-400 hover:text-[#ccff00] transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </motion.div>

        {/* Hero Header */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="border-b border-white/[0.08] pb-12 mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/20 text-[#ccff00] text-xs font-mono uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse" />
            Billing &amp; Refund Policy
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Refund &amp; Cancellation Policy
          </h1>
          <p className="text-lg text-neutral-400 max-w-3xl leading-relaxed mb-6 font-normal">
            This Refund &amp; Cancellation Policy outlines the conditions under which <strong className="text-white">ADK Software Solutions</strong> provides refunds, exchanges, and subscription cancellations for our software licenses, POS subscriptions, and custom engineering services.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
            <span>Entity: <strong className="text-white">ADK Software Solutions</strong></span>
            <span>•</span>
            <span>Effective Date: <strong className="text-white">{lastUpdated}</strong></span>
            <span>•</span>
            <span>Official URL: <strong className="text-[#ccff00]">https://adksoftwares.com/refund-policy</strong></span>
          </div>
        </motion.div>

        {/* Key Highlights Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          {keyHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#111111] border border-white/[0.07] p-6 rounded-2xl flex items-start gap-4 hover:border-white/[0.15] transition-colors"
              >
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.06] text-[#ccff00] shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {item.title}
                  </h3>
                  <p className="text-neutral-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Detailed Sections */}
        <div className="space-y-16 text-neutral-300 leading-relaxed font-normal">

          {/* Section 1 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">01.</span> Free Trial Before Payment
            </h2>
            <p className="mb-4">
              For packaged retail products such as <strong className="text-white">SmartPOS Lanka</strong>, we offer a <strong className="text-white">7-Day Free Trial</strong> with no upfront payment required. We strongly encourage all merchants to test thermal printer connectivity, barcode scanning, and daily billing workflows during this evaluation window before purchasing a paid license or subscription.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">02.</span> Software Licenses &amp; Subscriptions
            </h2>
            <p className="mb-4">
              Because digital software licenses are activated immediately upon purchase, paid plans are generally non-refundable once the evaluation period has passed. However, you are eligible for a full refund under the following circumstances:
            </p>
            <div className="space-y-4 mt-4">
              <div className="p-5 bg-[#0e0e0e] border border-white/[0.06] rounded-xl">
                <div className="flex items-center gap-2 font-mono text-sm text-[#ccff00] font-semibold mb-2">
                  <CheckCircle2 size={16} />
                  <span>1. Duplicate or Erroneous Billing</span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed pl-6">
                  If you were accidentally charged twice for the same invoice, license key, or billing cycle, we will refund the duplicate transaction in full upon verification.
                </p>
              </div>

              <div className="p-5 bg-[#0e0e0e] border border-white/[0.06] rounded-xl">
                <div className="flex items-center gap-2 font-mono text-sm text-[#ccff00] font-semibold mb-2">
                  <CheckCircle2 size={16} />
                  <span>2. Unresolved Critical Technical Defect (Within 7 Days)</span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed pl-6">
                  If the software fails to perform its core documented functionality on a supported device/operating system due to a verified bug on our side, and our engineering team is unable to provide a working fix or workaround within 5 business days of your support ticket, you may request a full refund within 7 calendar days of purchase.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">03.</span> Custom Software &amp; Development Projects
            </h2>
            <p className="mb-4">
              Custom software engineering, native Android app development, and business automation projects are structured around clear, documented milestones:
            </p>
            <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl space-y-3 text-sm text-neutral-300">
              <p>
                <strong className="text-white">• Initial Deposit / Discovery Phase:</strong> Once architecture design, prototyping, or development work has commenced, initial milestone payments covering active engineering hours are non-refundable.
              </p>
              <p>
                <strong className="text-white">• Project Cancellation Mid-Way:</strong> If a client chooses to cancel an ongoing custom project prior to completion, we will deliver all completed source code and deliverables corresponding to work already paid for. Any advance funds paid for future, unstarted milestones will be refunded after deducting verified completed work.
              </p>
              <p>
                <strong className="text-white">• Non-Delivery by ADK:</strong> If ADK Software Solutions is unable to deliver an agreed milestone within the contracted scope and remediation window, the client is entitled to a refund for that undelivered milestone.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">04.</span> Non-Refundable Items &amp; Exceptions
            </h2>
            <div className="p-6 bg-[#111111] border border-white/[0.07] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-white font-semibold text-base">
                <XCircle size={18} className="text-red-400" /> Refunds do not apply to:
              </div>
              <ul className="space-y-2 text-sm text-neutral-400 ml-2 list-disc list-inside">
                <li>Completed and client-approved custom software milestones or deployed production builds.</li>
                <li>Third-party expenses paid on your behalf (such as domain registrations, cloud hosting fees, SSL certificates, SMS gateway credits, or Google Play / App Store developer fees).</li>
                <li>Issues caused by unsupported hardware, rooted/modified operating systems, or third-party printer hardware failures not compliant with standard ESC/POS protocols.</li>
                <li>Change of mind after actively using a paid software license beyond the 7-day evaluation window.</li>
              </ul>
            </div>
          </section>

          {/* Section 5 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">05.</span> Subscription Cancellation
            </h2>
            <p className="mb-4">
              You can cancel an active recurring software subscription at any time by emailing{' '}
              <a href="mailto:contact@adksoftwares.com" className="text-[#ccff00] hover:underline font-mono">
                contact@adksoftwares.com
              </a>{' '}
              or messaging our support desk at least <strong className="text-white">48 hours before</strong> your next scheduled renewal date.
            </p>
            <p className="text-sm text-neutral-400">
              Upon cancellation, no further recurring charges will be made, and your license will remain active until the end of the current paid billing period. Partial-month or prorated refunds for unused days in an active billing cycle are not issued unless required by applicable law.
            </p>
          </section>

          {/* Section 6 - How to Request a Refund */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">06.</span> How to Request a Refund
            </h2>
            <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl space-y-4">
              <h4 className="text-white font-semibold text-base flex items-center gap-2">
                <CreditCard size={18} className="text-[#ccff00]" /> Official Refund Request Procedure
              </h4>
              <p className="text-sm text-neutral-400 leading-relaxed">
                To submit a refund or cancellation request, please contact our billing desk with your transaction reference:
              </p>
              <div className="p-4 bg-[#141414] rounded-lg border border-white/[0.08] space-y-2 text-sm font-mono">
                <p><span className="text-neutral-500">Email:</span> <a href="mailto:contact@adksoftwares.com" className="text-[#ccff00] hover:underline">contact@adksoftwares.com</a></p>
                <p><span className="text-neutral-500">Subject:</span> [Refund Request] - Invoice / Order Reference</p>
                <p><span className="text-neutral-500">Include:</span> Full name or business name, payment date, transaction ID, and reason for request.</p>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-neutral-400 pt-1">
                <AlertCircle size={15} className="text-[#ccff00] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Processing Timeline:</strong> All requests are acknowledged within 48 business hours. Once approved, refunds are issued back to your original payment method (card, payment gateway, or bank transfer) within <strong className="text-white">5 to 10 business days</strong>, depending on your bank or card issuer.
                </span>
              </div>
            </div>
          </section>

          {/* Section 7 - Contact */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">07.</span> Billing &amp; Support Contact
            </h2>
            <p className="mb-6">
              If you have any questions about an invoice, trial, or refund status, please reach out directly:
            </p>

            <div className="p-6 bg-[#111111] border border-white/[0.08] rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                <h4 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  ADK Software Solutions
                </h4>
                <p className="text-sm text-neutral-400 mb-2">Custom Software, Mobile Apps &amp; Smart POS Systems</p>
                <p className="text-xs font-mono text-neutral-500">Operating Worldwide from Kandy, Sri Lanka</p>
              </div>

              <div className="flex flex-col sm:items-end gap-2 text-sm font-mono">
                <a
                  href="mailto:contact@adksoftwares.com"
                  className="text-white hover:text-[#ccff00] transition-colors inline-flex items-center gap-2"
                >
                  <Mail size={15} /> contact@adksoftwares.com
                </a>
                <span className="text-neutral-500">Direct Desk: +94 72 344 0137</span>
                <span className="text-neutral-500">Web: https://adksoftwares.com</span>
              </div>
            </div>
          </section>

        </div>

      </div>
    </div>
  );
};

export default RefundPolicy;
