import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  CreditCard,
  MonitorSmartphone,
  Smartphone,
  Workflow,
  Calendar,
} from 'lucide-react';
import HeroShowcase from '@/components/HeroShowcase';
import { portfolioProjects, processSteps } from '@/data/site';

export default function HomePage() {
  const featured = portfolioProjects.slice(0, 6);

  return (
    <div className="flex flex-col bg-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-sky-500" />
                Software Engineering &amp; Product Studio · Sri Lanka
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate-900 tracking-tight leading-[1.1]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Practical software built for real business operations.
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                ADK Software Solutions designs and builds SmartPOS systems, native Android apps, multi-tenant web platforms, and custom business automation tailored around how organizations actually work.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold transition-colors"
                >
                  <span>Explore Our Software</span>
                </Link>
              </div>

              <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Retail POS &amp; Mobile Apps
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  Next.js &amp; PostgreSQL Systems
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-blue-600" />
                  WebXPay &amp; PayHere Ready
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <HeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
              What We Build
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Software engineered to replace manual work.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Whether billing takes too long, stock counts fail to reconcile, or teams rely on scattered spreadsheets, we build focused software that fits your daily workflow.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MonitorSmartphone,
                title: 'Smart POS Solutions',
                desc: 'Mobile and desktop billing, barcode checkout, batch stock tracking, and thermal receipt printing.',
              },
              {
                icon: Smartphone,
                title: 'Native Android Apps',
                desc: 'Dependable Kotlin & Java mobile apps with offline SQLite storage and hardware support.',
              },
              {
                icon: Code2,
                title: 'Full-Stack Web Apps',
                desc: 'Multi-tenant portals, booking engines, and admin consoles built with Next.js & PostgreSQL.',
              },
              {
                icon: Workflow,
                title: 'Automation & Payments',
                desc: 'Custom operational pipelines integrated with WebXPay, PayHere, WhatsApp, and automated reports.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-md hover:border-blue-200 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3
                    className="text-lg font-bold text-slate-900 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Software Portfolio Showcase (Real Captured Screenshots) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                Real Software Portfolio
              </p>
              <h2
                className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Built, tested, and running across industries.
              </h2>
              <p className="text-slate-600 text-base">
                Real screenshots from systems developed by ADK Software Solutions across retail POS, healthcare queues, intercity transport, marketplaces, AI photography, and education.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 shrink-0"
            >
              <span>View all {portfolioProjects.length} projects</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featured.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="inline-block w-fit px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-sky-700 text-xs font-semibold mb-3">
                    {project.category}
                  </span>
                  <h3
                    className="text-xl font-bold text-slate-900 mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Product: SmartPOS Lanka */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 min-w-0 space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
                  Flagship Product
                </span>
                <h2
                  className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  SmartPOS Lanka
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Designed for Sri Lankan retail shops, mini-markets, and cafes that want fast billing, accurate inventory counts, and thermal receipt printing without expensive legacy hardware.
                </p>

                <ul className="space-y-3 text-sm text-slate-700">
                  {[
                    'Sales, Discounts & ESC/POS Thermal Receipts',
                    'Real-time Inventory, Batches & Low-Stock Alerts',
                    'Customer Ledger & WhatsApp Receipt Sharing',
                    'Offline-First Reliability & Daily Analytics',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2 size={17} className="text-blue-600 shrink-0 mt-0.5" />
                      <span className="font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/smartpos"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Explore SmartPOS</span>
                    <ArrowRight size={15} />
                  </Link>
                  <a
                    href="https://wa.me/94723440137"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors"
                  >
                    Request 7-Day Free Trial
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 min-w-0">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span>SmartPOS Lanka — Product Walkthrough</span>
                    <span>Android &amp; Web</span>
                  </div>
                  <video
                    src="/pos-video.mp4"
                    poster="/pos_banner.png"
                    className="w-full h-auto block"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                  >
                    Your browser does not support video playback.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Process Strip */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
              How We Deliver
            </p>
            <h2
              className="text-3xl font-bold text-slate-900 tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Structured engineering from discovery to support.
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs"
              >
                <span className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">
                  Step {step.num}
                </span>
                <h3
                  className="text-lg font-bold text-slate-900 mt-4 mb-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {step.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Consultation & Client Portal CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
            <div className="max-w-xl space-y-3">
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Ready to build or modernize your software?
              </h2>
              <p className="text-slate-300 text-base leading-relaxed">
                Submit your requirements for a technical quote, book a 15-minute consultation, or sign in to the Client Portal to pay an active invoice via WebXPay.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
              >
                <span>Submit Project Request</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://calendly.com/adksoftwares/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                <Calendar size={15} />
                <span>Book 15-Min Call</span>
              </a>
              <Link
                href="/portal"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-sm font-semibold transition-colors"
              >
                <CreditCard size={15} />
                <span>Client Billing Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
