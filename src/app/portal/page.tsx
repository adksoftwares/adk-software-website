'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CreditCard,
  FileText,
  KeyRound,
  LogOut,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from 'lucide-react';

interface UserInfo {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'client';
  companyName: string | null;
}

interface Invoice {
  id: number;
  invoiceNumber: string;
  title: string;
  description: string | null;
  amount: string;
  currency: string;
  status: string;
  webxpayRef: string | null;
  createdAt: string;
}

interface License {
  id: number;
  productName: string;
  licenseKey: string;
  terminalLimit: number;
  status: string;
  expiresAt: string | null;
}

interface Inquiry {
  id: number;
  referenceCode: string;
  serviceType: string;
  projectDetails: string;
  status: string;
  adminNotes: string | null;
  createdAt: string;
}

export default function ClientPortalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [licenses, setLicenses] = useState<License[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    fetch('/api/client/overview')
      .then(async (res) => {
        if (res.status === 401) {
          setUser(null);
          return;
        }
        const data = await res.json();
        setUser(data.user || null);
        setInvoices(data.invoices || []);
        setLicenses(data.licenses || []);
        setInquiries(data.inquiries || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={28} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 py-20 flex items-center">
        <div className="max-w-lg mx-auto px-4 w-full">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center shadow-sm space-y-5">
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              ADK Client Portal
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in or create an account with your business email to access active invoices, pay securely via WebXPay, view SmartPOS licenses, and track project requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link
                href="/login"
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
              Client Portal
            </p>
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Welcome, {user.name}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {user.email}
              {user.companyName ? ` • ${user.companyName}` : ''}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold hover:bg-blue-100"
              >
                <ShieldCheck size={16} />
                <span>Admin Console</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium cursor-pointer"
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Invoices & WebXPay Billing */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex items-center gap-2.5 mb-6">
            <CreditCard size={20} className="text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
              Invoices &amp; Payments
            </h2>
          </div>

          {invoices.length === 0 ? (
            <p className="text-sm text-slate-500 py-4">
              No invoices issued to {user.email} yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase">
                    <th className="py-3 pr-4">Invoice #</th>
                    <th className="py-3 pr-4">Description</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-3.5 pr-4 font-mono font-semibold text-slate-900">
                        {inv.invoiceNumber}
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="font-medium text-slate-900">{inv.title}</p>
                        {inv.description && (
                          <p className="text-xs text-slate-500">{inv.description}</p>
                        )}
                      </td>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900">
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                            inv.status === 'paid'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : inv.status === 'pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                          }`}
                        >
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <Link
                          href={`/pay/${encodeURIComponent(inv.invoiceNumber)}`}
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold text-xs"
                        >
                          <span>{inv.status === 'paid' ? 'View Receipt' : 'Pay via WebXPay'}</span>
                          <ArrowRight size={13} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Software Licenses & Inquiries */}
        <div className="grid lg:grid-cols-2 gap-8">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-2.5 mb-6">
              <KeyRound size={20} className="text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
                Software Licenses
              </h2>
            </div>

            {licenses.length === 0 ? (
              <p className="text-sm text-slate-500">
                No active software licenses assigned to {user.email}.
              </p>
            ) : (
              <div className="space-y-4">
                {licenses.map((lic) => (
                  <div
                    key={lic.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{lic.productName}</p>
                      <p className="font-mono text-xs text-blue-700 mt-1">{lic.licenseKey}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        Terminals: {lic.terminalLimit}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase ${
                        lic.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : lic.status === 'trial'
                          ? 'bg-sky-50 text-sky-700 border border-sky-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {lic.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <FileText size={20} className="text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
                  Your Inquiries
                </h2>
              </div>
              <Link
                href="/contact"
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                + New Request
              </Link>
            </div>

            {inquiries.length === 0 ? (
              <p className="text-sm text-slate-500">No inquiries found for {user.email}.</p>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-700">
                        {inq.referenceCode} &bull; {inq.serviceType}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-xs font-semibold uppercase text-slate-700">
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2">{inq.projectDetails}</p>
                    {inq.adminNotes && (
                      <p className="text-xs text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
                        Team Note: {inq.adminNotes}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
