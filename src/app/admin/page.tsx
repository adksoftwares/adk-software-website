'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  CreditCard,
  FileText,
  KeyRound,
  Loader2,
  LogOut,
  Shield,
} from 'lucide-react';

interface AdminOverview {
  user: { id: number; name: string; email: string; role: string };
  webxpayConfigured: boolean;
  webxpayMode: string;
  inquiries: Array<{
    id: number;
    referenceCode: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string | null;
    company: string | null;
    serviceType: string;
    projectDetails: string;
    status: 'new' | 'reviewing' | 'quoted' | 'closed';
    adminNotes: string | null;
    createdAt: string;
  }>;
  invoices: Array<{
    id: number;
    invoiceNumber: string;
    clientName: string;
    clientEmail: string;
    title: string;
    amount: string;
    currency: string;
    status: 'pending' | 'paid' | 'failed' | 'cancelled';
    webxpayRef: string | null;
    createdAt: string;
  }>;
  licenses: Array<{
    id: number;
    clientEmail: string;
    productName: string;
    licenseKey: string;
    terminalLimit: number;
    status: 'trial' | 'active' | 'suspended';
  }>;
  paymentLogs: Array<{
    id: number;
    invoiceId: number | null;
    gateway: string;
    statusCode: string | null;
    signatureVerified: boolean;
    rawSummary: string | null;
    createdAt: string;
  }>;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<AdminOverview | null>(null);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const [authError, setAuthError] = useState('');
  const [copiedInv, setCopiedInv] = useState('');

  const [setupForm, setSetupForm] = useState({
    name: 'S. Arikarran',
    email: 'contact@adksoftwares.com',
    password: '',
    setupToken: '',
  });

  const [invForm, setInvForm] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    title: '',
    description: '',
    amount: '',
    currency: 'LKR' as 'LKR' | 'USD',
  });

  const [licForm, setLicForm] = useState({
    clientEmail: '',
    productName: 'SmartPOS Lanka',
    terminalLimit: 1,
    status: 'active' as 'trial' | 'active' | 'suspended',
  });

  const loadData = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/overview');
      if (res.status === 403 || res.status === 401) {
        const bootRes = await fetch('/api/auth/bootstrap-admin');
        const bootData = await bootRes.json();
        setNeedsSetup(Boolean(bootData.needsAdminSetup));
        setHasToken(Boolean(bootData.hasSetupTokenConfigured));
        setData(null);
        return;
      }
      const json = await res.json();
      setData(json);
    } catch {
      setAuthError('Failed to load admin console.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/overview')
      .then(async (res) => {
        if (!active) return;
        if (res.status === 403 || res.status === 401) {
          const bootRes = await fetch('/api/auth/bootstrap-admin');
          const bootData = await bootRes.json();
          if (!active) return;
          setNeedsSetup(Boolean(bootData.needsAdminSetup));
          setHasToken(Boolean(bootData.hasSetupTokenConfigured));
          setData(null);
          return;
        }
        const json = await res.json();
        if (active) setData(json);
      })
      .catch(() => {
        if (active) setAuthError('Failed to load admin console.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/auth/bootstrap-admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(setupForm),
    });
    const json = await res.json();
    if (!res.ok) {
      setAuthError(json.error || 'Setup failed');
    } else {
      await loadData();
    }
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/invoices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invForm),
    });
    if (res.ok) {
      setInvForm({
        clientName: '',
        clientEmail: '',
        clientPhone: '',
        title: '',
        description: '',
        amount: '',
        currency: 'LKR',
      });
      await loadData();
    }
  };

  const handleCreateLicense = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/licenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(licForm),
    });
    if (res.ok) {
      setLicForm({
        clientEmail: '',
        productName: 'SmartPOS Lanka',
        terminalLimit: 1,
        status: 'active',
      });
      await loadData();
    }
  };

  const handleInquiryStatus = async (
    id: number,
    status: 'new' | 'reviewing' | 'quoted' | 'closed',
    adminNotes: string | null
  ) => {
    await fetch('/api/admin/inquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, adminNotes }),
    });
    await loadData();
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  const copyPayLink = (invoiceNumber: string) => {
    const link = `${window.location.origin}/pay/${invoiceNumber}`;
    navigator.clipboard.writeText(link);
    setCopiedInv(invoiceNumber);
    setTimeout(() => setCopiedInv(''), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={28} />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-50 py-16 flex items-center">
        <div className="max-w-md w-full mx-auto px-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-5">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Shield size={22} />
            </div>
            <h1
              className="text-2xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {needsSetup ? 'Initialize Admin Account' : 'Administrator Sign In Required'}
            </h1>

            {authError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            {needsSetup ? (
              hasToken ? (
                <form onSubmit={handleBootstrap} className="space-y-4">
                  <p className="text-xs text-slate-600">
                    No administrator exists yet. Enter your <code className="bg-slate-100 px-1">ADMIN_SETUP_TOKEN</code> to create the primary admin account.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Admin Name"
                    value={setupForm.name}
                    onChange={(e) => setSetupForm({ ...setupForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Admin Email"
                    value={setupForm.email}
                    onChange={(e) => setSetupForm({ ...setupForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="password"
                    required
                    minLength={10}
                    placeholder="Password (10+ characters)"
                    value={setupForm.password}
                    onChange={(e) => setSetupForm({ ...setupForm, password: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <input
                    type="password"
                    required
                    placeholder="ADMIN_SETUP_TOKEN"
                    value={setupForm.setupToken}
                    onChange={(e) => setSetupForm({ ...setupForm, setupToken: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
                  >
                    Create Admin Account
                  </button>
                </form>
              ) : (
                <div className="space-y-3 text-sm text-slate-600">
                  <p>
                    No administrator account has been seeded yet. To initialize one securely, run{' '}
                    <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">
                      ADMIN_SEED_PASSWORD=... npm run db:seed
                    </code>{' '}
                    or set <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">ADMIN_SETUP_TOKEN</code> in your Vercel environment variables.
                  </p>
                  <Link
                    href="/login"
                    className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-sm"
                  >
                    Go to Sign In
                  </Link>
                </div>
              )
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">
                  Please sign in with an administrator account to manage inquiries, issue WebXPay invoices, and control software licenses.
                </p>
                <Link
                  href="/login"
                  className="inline-block px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Header */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-1">
              ADK Operations Console
            </p>
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Admin Studio
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Signed in as {data.user.email} &bull; WebXPay Mode:{' '}
              <span className="font-semibold uppercase text-slate-800">{data.webxpayMode}</span> (
              {data.webxpayConfigured ? 'Keys Configured' : 'Keys Pending in Env'})
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/portal"
              className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium"
            >
              Client View
            </Link>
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

        {/* Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Inquiries', value: data.inquiries.length },
            { label: 'Pending Invoices', value: data.invoices.filter((i) => i.status === 'pending').length },
            { label: 'Paid Invoices', value: data.invoices.filter((i) => i.status === 'paid').length },
            { label: 'Issued Licenses', value: data.licenses.length },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Issue Invoice & Issue License Forms */}
        <div className="grid lg:grid-cols-2 gap-8">
          <form
            onSubmit={handleCreateInvoice}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <CreditCard size={19} className="text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Create WebXPay Invoice</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Client Name"
                value={invForm.clientName}
                onChange={(e) => setInvForm({ ...invForm, clientName: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="email"
                required
                placeholder="Client Email"
                value={invForm.clientEmail}
                onChange={(e) => setInvForm({ ...invForm, clientEmail: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Invoice Title (e.g. SmartPOS Annual License)"
              value={invForm.title}
              onChange={(e) => setInvForm({ ...invForm, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                required
                min="1"
                step="0.01"
                placeholder="Amount"
                value={invForm.amount}
                onChange={(e) => setInvForm({ ...invForm, amount: e.target.value })}
                className="col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <select
                value={invForm.currency}
                onChange={(e) => setInvForm({ ...invForm, currency: e.target.value as 'LKR' | 'USD' })}
                className="px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="LKR">LKR</option>
                <option value="USD">USD</option>
              </select>
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
            >
              Generate Invoice &amp; Payment Link
            </button>
          </form>

          <form
            onSubmit={handleCreateLicense}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <KeyRound size={19} className="text-blue-600" />
              <h2 className="text-lg font-bold text-slate-900">Issue Software License</h2>
            </div>
            <input
              type="email"
              required
              placeholder="Client Email"
              value={licForm.clientEmail}
              onChange={(e) => setLicForm({ ...licForm, clientEmail: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                placeholder="Product Name"
                value={licForm.productName}
                onChange={(e) => setLicForm({ ...licForm, productName: e.target.value })}
                className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="number"
                min={1}
                value={licForm.terminalLimit}
                onChange={(e) => setLicForm({ ...licForm, terminalLimit: Number(e.target.value) })}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <select
              value={licForm.status}
              onChange={(e) =>
                setLicForm({ ...licForm, status: e.target.value as 'trial' | 'active' | 'suspended' })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="active">Active</option>
              <option value="trial">Trial (7-Day)</option>
              <option value="suspended">Suspended</option>
            </select>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
            >
              Issue License Key
            </button>
          </form>
        </div>

        {/* Invoices Table */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Issued Invoices</h2>
          {data.invoices.length === 0 ? (
            <p className="text-sm text-slate-500">No invoices created yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-3 pr-4">Invoice</th>
                    <th className="py-3 pr-4">Client</th>
                    <th className="py-3 pr-4">Amount</th>
                    <th className="py-3 pr-4">Status</th>
                    <th className="py-3 text-right">Payment Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="py-3 pr-4 font-mono font-semibold text-slate-900">
                        {inv.invoiceNumber}
                      </td>
                      <td className="py-3 pr-4">
                        <p className="font-medium text-slate-900">{inv.clientName}</p>
                        <p className="text-xs text-slate-500">{inv.clientEmail} &bull; {inv.title}</p>
                      </td>
                      <td className="py-3 pr-4 font-semibold">
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </td>
                      <td className="py-3 pr-4">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase bg-slate-100 text-slate-800">
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => copyPayLink(inv.invoiceNumber)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                        >
                          {copiedInv === inv.invoiceNumber ? (
                            <>
                              <CheckCircle2 size={13} /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy size={13} /> Copy /pay/{inv.invoiceNumber}
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Project Inquiries */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={19} className="text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">Customer Inquiries</h2>
          </div>
          {data.inquiries.length === 0 ? (
            <p className="text-sm text-slate-500">No inquiries yet.</p>
          ) : (
            <div className="space-y-4">
              {data.inquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">
                        {inq.referenceCode}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {inq.firstName} {inq.lastName}
                      </span>
                      <span className="text-xs text-slate-500">
                        ({inq.email}{inq.phone ? ` • ${inq.phone}` : ''})
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700">{inq.serviceType}</p>
                    <p className="text-sm text-slate-600">{inq.projectDetails}</p>
                  </div>
                  <div className="shrink-0">
                    <select
                      value={inq.status}
                      onChange={(e) =>
                        handleInquiryStatus(
                          inq.id,
                          e.target.value as 'new' | 'reviewing' | 'quoted' | 'closed',
                          inq.adminNotes
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold uppercase"
                    >
                      <option value="new">New</option>
                      <option value="reviewing">Reviewing</option>
                      <option value="quoted">Quoted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
