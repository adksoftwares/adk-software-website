import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  Code2,
  Shield,
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Mail,
  ArrowLeft,
  Ban
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut', delay: i * 0.08 },
  }),
};

const TermsConditions = () => {
  const lastUpdated = "December 4, 2026";

  const keyHighlights = [
    {
      icon: FileText,
      title: "Clear Licensing Terms",
      desc: "Straightforward license terms for our commercial software products, POS applications, and mobile apps."
    },
    {
      icon: Code2,
      title: "Defined Delivery Scope",
      desc: "Custom development projects follow agreed milestones, technical specifications, and delivery timelines."
    },
    {
      icon: Shield,
      title: "Data & IP Ownership",
      desc: "You retain full ownership of your business records, transaction history, and commissioned deliverables upon settlement."
    },
    {
      icon: CreditCard,
      title: "Transparent Billing",
      desc: "Upfront pricing, clear trial periods, and documented billing cycles with zero hidden recurring charges."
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
            Legal & Compliance
          </div>
          <h1
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="text-lg text-neutral-400 max-w-3xl leading-relaxed mb-6 font-normal">
            These Terms and Conditions govern your access to and use of websites, Point-of-Sale (POS) platforms, mobile applications, and custom software engineering services provided by <strong className="text-white">ADK Software Solutions</strong>.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-400">
            <span>Entity: <strong className="text-white">ADK Software Solutions</strong></span>
            <span>•</span>
            <span>Effective Date: <strong className="text-white">{lastUpdated}</strong></span>
            <span>•</span>
            <span>Official URL: <strong className="text-[#ccff00]">https://adksoftwares.com/terms-and-conditions</strong></span>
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
              <span className="text-[#ccff00] font-mono text-lg">01.</span> Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing <strong className="text-white font-mono">https://adksoftwares.com</strong>, installing or operating any software product built by ADK Software Solutions (including SmartPOS Lanka and Nila Cafe POS), or engaging us for custom software development, you agree to be bound by these Terms &amp; Conditions.
            </p>
            <p className="text-sm text-neutral-400">
              If you are entering into these terms on behalf of a company, retail store, or organization, you represent that you have the legal authority to bind that entity to these terms. If you do not agree, please discontinue use of our applications and services.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">02.</span> Products &amp; Services Covered
            </h2>
            <p className="mb-4">
              ADK Software Solutions provides software products and technical services across the following areas:
            </p>
            <ul className="space-y-2.5 ml-4 list-disc list-inside text-neutral-300">
              <li><strong className="text-white">Packaged Software Products:</strong> SmartPOS Lanka, Nila Cafe POS, and related Android, web, or desktop retail tools licensed on a subscription or per-terminal basis.</li>
              <li><strong className="text-white">Custom Software Engineering:</strong> Design, development, and deployment of bespoke web platforms, native Android applications, and business automation systems.</li>
              <li><strong className="text-white">Maintenance &amp; Technical Support:</strong> Ongoing bug fixes, version upgrades, and operational assistance under agreed service terms.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">03.</span> Software Licensing &amp; Intellectual Property
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#ccff00]" /> Packaged Software Licenses
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  For commercial products such as SmartPOS Lanka, we grant you a non-exclusive, non-transferable, revocable license to use the software for your internal business operations. All underlying source code, UI architectures, and brand trademarks remain the exclusive intellectual property of ADK Software Solutions.
                </p>
              </div>

              <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl">
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Code2 size={17} className="text-[#ccff00]" /> Custom Client Projects
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  For bespoke software commissioned under a written project agreement, intellectual property rights to custom deliverables transfer to the client upon full payment of all agreed project invoices, excluding pre-existing ADK reusable libraries, frameworks, and third-party open-source packages.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">04.</span> Merchant &amp; User Responsibilities
            </h2>
            <p className="mb-4">When operating our business applications and POS software, you are responsible for:</p>
            <ul className="space-y-2.5 ml-4 list-disc list-inside text-neutral-300">
              <li>Ensuring accurate entry of product prices, tax rates (such as VAT/SSCL), discounts, and store details.</li>
              <li>Maintaining physical device security, staff PIN/password confidentiality, and regular exports or backups of local device data.</li>
              <li>Verifying hardware compatibility (such as Bluetooth thermal printers or barcode scanners) during the trial period or with our technical team prior to deployment.</li>
              <li>Complying with applicable local tax, invoicing, and commercial regulations in your jurisdiction.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">05.</span> Trials, Payments &amp; Subscriptions
            </h2>
            <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl space-y-3 text-sm text-neutral-300">
              <p>
                <strong className="text-white">• Free Trial Evaluation:</strong> Standard products such as SmartPOS Lanka may offer a 7-day free trial so you can verify functionality on your actual business workflow before purchasing a plan.
              </p>
              <p>
                <strong className="text-white">• Payment Terms:</strong> Fees for software licenses, subscriptions, or custom engineering milestones are communicated upfront in Sri Lankan Rupees (LKR) or US Dollars (USD) as agreed. Payments may be processed via direct bank transfer or authorized third-party payment gateways.
              </p>
              <p>
                <strong className="text-white">• Renewals &amp; Late Payments:</strong> Recurring subscription licenses renew at the end of each billing cycle unless cancelled beforehand. Unpaid overdue accounts or milestones may result in temporary suspension of cloud sync, license validation, or active development work.
              </p>
              <p>
                <strong className="text-white">• Refunds &amp; Cancellations:</strong> All refunds, trial cancellations, and milestone adjustments are governed strictly by our{' '}
                <Link to="/refund-policy" className="text-[#ccff00] hover:underline font-medium">
                  Refund Policy
                </Link>.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">06.</span> Prohibited Uses
            </h2>
            <div className="p-6 bg-[#111111] border border-white/[0.07] rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-white font-semibold text-base">
                <Ban size={18} className="text-red-400" /> You agree not to:
              </div>
              <ul className="space-y-2 text-sm text-neutral-400 ml-2 list-disc list-inside">
                <li>Decompile, reverse-engineer, disassemble, or attempt to extract source code from compiled APKs or proprietary software binaries.</li>
                <li>Bypass license validation checks, share single-terminal activation keys across unauthorized devices, or redistribute pirated builds.</li>
                <li>Use our software platforms or custom systems for unlawful transactions, fraud, or distribution of malicious code.</li>
                <li>Resell or white-label ADK Software Solutions products without an explicit written reseller agreement.</li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">07.</span> Updates, Availability &amp; Third-Party Services
            </h2>
            <p className="mb-4">
              We continuously maintain and improve our software to patch bugs and maintain compatibility with modern Android, web, and cloud standards. However, certain features may rely on third-party infrastructure (such as cloud database providers, payment processors, or OS vendors).
            </p>
            <p className="text-sm text-neutral-400">
              While we engineer our products for high reliability and offline resilience, ADK Software Solutions cannot guarantee uninterrupted access to third-party networks, internet connectivity, or external APIs outside our direct control.
            </p>
          </section>

          {/* Section 8 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">08.</span> Limitation of Liability
            </h2>
            <div className="p-6 bg-[#0e0e0e] border border-white/[0.06] rounded-xl flex items-start gap-4">
              <AlertTriangle size={20} className="text-[#ccff00] shrink-0 mt-0.5" />
              <div className="text-sm text-neutral-400 space-y-2 leading-relaxed">
                <p>
                  To the maximum extent permitted by applicable law, ADK Software Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of revenue, loss of profits, or loss of data resulting from hardware failure, accidental device erasure without backups, or user misconfiguration.
                </p>
                <p>
                  Our total aggregate liability for any claim arising out of or relating to a software product or service shall not exceed the total fees actually paid by you to ADK Software Solutions for that specific product or service during the three (3) months preceding the claim.
                </p>
              </div>
            </div>
          </section>

          {/* Section 9 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">09.</span> Termination
            </h2>
            <p>
              You may stop using our products or cancel your subscription at any time. We reserve the right to suspend or terminate access to licensed software or cloud services if there is a material breach of these Terms (including unauthorized redistribution or payment default). Upon termination, you remain able to export your stored local data prior to uninstalling the application.
            </p>
          </section>

          {/* Section 10 */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">10.</span> Governing Law &amp; Changes to Terms
            </h2>
            <div className="flex items-start gap-3 mb-4">
              <Scale size={18} className="text-[#ccff00] shrink-0 mt-1" />
              <p>
                These Terms &amp; Conditions are governed by and construed in accordance with the laws of the <strong className="text-white">Democratic Socialist Republic of Sri Lanka</strong>. Any disputes arising under these terms shall be subject to the competent courts in Kandy, Sri Lanka.
              </p>
            </div>
            <p className="text-sm text-neutral-400">
              We may revise these Terms periodically to reflect new products, legal requirements, or service updates. Revised terms take effect upon posting at <strong className="text-white font-mono">https://adksoftwares.com/terms-and-conditions</strong>.
            </p>
          </section>

          {/* Section 11 - Contact */}
          <section className="border-t border-white/[0.08] pt-12">
            <h2
              className="text-2xl font-bold text-white mb-6 tracking-tight flex items-center gap-3"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-[#ccff00] font-mono text-lg">11.</span> Contact Information
            </h2>
            <p className="mb-6">
              For questions regarding these Terms &amp; Conditions, software licensing, or service agreements, please contact us directly:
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

export default TermsConditions;
