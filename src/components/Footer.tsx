import Link from 'next/link';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/logo.png?v=3"
                alt="AK Software Solutions Logo"
                className="h-8 w-auto object-contain"
              />
              <div className="flex flex-col">
                <span
                  className="font-bold text-slate-900 text-lg leading-none"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  AK
                </span>
                <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-sky-600 mt-0.5">
                  Software Solutions
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              We design and build practical business software, SmartPOS retail systems, native Android applications, and full-stack web platforms.
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin size={15} className="text-blue-600 shrink-0" />
                <span>Batticaloa, Sri Lanka</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-blue-600 shrink-0" />
                <a
                  href="mailto:contact@adksoftwares.com"
                  className="text-slate-700 hover:text-blue-600 transition-colors"
                >
                  contact@adksoftwares.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-blue-600 shrink-0" />
                <a
                  href="tel:+94757561740"
                  className="text-slate-700 hover:text-blue-600 transition-colors"
                >
                  +94 75 756 1740
                </a>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-blue-600 transition-colors">Portfolio</Link></li>
              <li><Link href="/process" className="hover:text-blue-600 transition-colors">Process</Link></li>
              <li><Link href="/technology" className="hover:text-blue-600 transition-colors">Technology</Link></li>
            </ul>
          </div>

          {/* Products & Portals */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Products &amp; Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/products" className="hover:text-blue-600 transition-colors">Software Products</Link></li>
              <li><Link href="/smartpos" className="hover:text-blue-600 transition-colors">SmartPOS Lanka</Link></li>
              <li><Link href="/portal" className="hover:text-blue-600 transition-colors">Client Portal &amp; Billing</Link></li>
              <li><Link href="/admin" className="hover:text-blue-600 transition-colors">Admin Studio</Link></li>
              <li><Link href="/faq" className="hover:text-blue-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-4">
              Legal &amp; Support
            </h4>
            <ul className="space-y-2.5 text-sm mb-6">
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-blue-600 transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-blue-600 transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>

            <div className="flex items-center gap-4 text-sm">
              <a
                href="https://github.com/adksoftwares"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 font-medium transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href="https://calendly.com/adksoftwares/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 font-medium transition-colors"
              >
                <span>Calendly</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 pr-0 sm:pr-16">
          <p>&copy; {new Date().getFullYear()} AK Software Solutions. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-900 transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-slate-900 transition-colors">
              Refund Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-900 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
