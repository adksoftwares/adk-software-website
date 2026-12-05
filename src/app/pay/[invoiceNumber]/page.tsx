'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ArrowLeft,
} from 'lucide-react';

interface PublicInvoice {
  invoiceNumber: string;
  clientName: string;
  title: string;
  description: string | null;
  amount: string;
  currency: string;
  status: string;
  webxpayRef: string | null;
  paidAt: string | null;
  createdAt: string;
}

function InvoiceCheckoutContent() {
  const params = useParams<{ invoiceNumber: string }>();
  const searchParams = useSearchParams();
  const statusQuery = searchParams.get('status');

  const [loading, setLoading] = useState(true);
  const [invoice, setInvoice] = useState<PublicInvoice | null>(null);
  const [webxpayConfigured, setWebxpayConfigured] = useState(false);
  const [webxpayMode, setWebxpayMode] = useState('sandbox');
  const [error, setError] = useState('');
  const [paying, setPaying] = useState(false);

  const [gatewayPayload, setGatewayPayload] = useState<{
    actionUrl: string;
    fields: Record<string, string>;
  } | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const num = params?.invoiceNumber;
    if (!num) return;

    fetch(`/api/invoices/${encodeURIComponent(num)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Invoice not found.');
        } else {
          setInvoice(data.invoice);
          setWebxpayConfigured(Boolean(data.webxpayConfigured));
          setWebxpayMode(data.webxpayMode || 'sandbox');
        }
      })
      .catch(() => setError('Unable to load invoice details.'))
      .finally(() => setLoading(false));
  }, [params?.invoiceNumber]);

  useEffect(() => {
    if (gatewayPayload && formRef.current) {
      formRef.current.submit();
    }
  }, [gatewayPayload]);

  const handlePayWithWebXPay = async () => {
    if (!invoice) return;
    setPaying(true);
    setError('');

    try {
      const res = await fetch('/api/payments/webxpay/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoiceNumber: invoice.invoiceNumber }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to launch WebXPay checkout.');
        setPaying(false);
      } else {
        setGatewayPayload(data.payload);
      }
    } catch {
      setError('Network error initializing checkout.');
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={28} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-xl mx-auto px-4">
        <Link
          href="/portal"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={14} /> Back to Client Portal
        </Link>

        {statusQuery === 'success' && (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-3">
            <CheckCircle2 size={20} className="shrink-0" />
            <span>Payment verified and recorded successfully.</span>
          </div>
        )}
        {statusQuery === 'failed' && (
          <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-3">
            <AlertCircle size={20} className="shrink-0" />
            <span>Payment was not completed or failed verification. You can try again below.</span>
          </div>
        )}
        {statusQuery === 'cancelled' && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm flex items-center gap-3">
            <AlertCircle size={20} className="shrink-0" />
            <span>Checkout was cancelled before payment.</span>
          </div>
        )}

        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
          {!invoice ? (
            <div className="text-center py-6 space-y-3">
              <AlertCircle size={28} className="text-red-500 mx-auto" />
              <h1 className="text-xl font-bold text-slate-900">Invoice Not Found</h1>
              <p className="text-sm text-slate-600">{error}</p>
            </div>
          ) : (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
                <div>
                  <p className="text-xs font-mono font-semibold text-blue-600 mb-1">
                    {invoice.invoiceNumber}
                  </p>
                  <h1
                    className="text-2xl font-bold text-slate-900"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {invoice.title}
                  </h1>
                  <p className="text-sm text-slate-500 mt-1">Billed to {invoice.clientName}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                    invoice.status === 'paid'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {invoice.status}
                </span>
              </div>

              {invoice.description && (
                <p className="text-sm text-slate-600 leading-relaxed">{invoice.description}</p>
              )}

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">Total Due</span>
                <span
                  className="text-2xl font-bold text-slate-900"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {invoice.currency} {Number(invoice.amount).toLocaleString()}
                </span>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {invoice.status === 'paid' ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm space-y-1">
                  <p className="font-semibold flex items-center gap-2">
                    <CheckCircle2 size={17} /> Paid in Full
                  </p>
                  {invoice.webxpayRef && (
                    <p className="text-xs font-mono">WebXPay Reference: {invoice.webxpayRef}</p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {!webxpayConfigured && (
                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs leading-relaxed">
                      <strong>WebXPay Keys Pending:</strong> Add{' '}
                      <code>WEBXPAY_SECRET_KEY</code> and <code>WEBXPAY_PUBLIC_KEY</code> in Vercel Environment Variables to enable live WebXPay redirection ({webxpayMode} mode).
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handlePayWithWebXPay}
                    disabled={paying || !webxpayConfigured}
                    className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    {paying ? <Loader2 size={16} className="animate-spin" /> : <CreditCard size={16} />}
                    <span>
                      {paying ? 'Connecting to WebXPay...' : `Pay ${invoice.currency} ${Number(invoice.amount).toLocaleString()} via WebXPay`}
                    </span>
                  </button>

                  <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5">
                    <Lock size={12} /> RSA-encrypted checkout &bull; Governed by our{' '}
                    <Link href="/refund-policy" className="text-blue-600 hover:underline">
                      Refund Policy
                    </Link>
                  </p>
                </div>
              )}

              {/* Auto-submitted WebXPay Redirect Form */}
              {gatewayPayload && (
                <form
                  ref={formRef}
                  method="POST"
                  action={gatewayPayload.actionUrl}
                  className="hidden"
                >
                  {Object.entries(gatewayPayload.fields).map(([key, val]) => (
                    <input key={key} type="hidden" name={key} value={val} />
                  ))}
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InvoiceCheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <Loader2 className="animate-spin text-blue-600" size={28} />
        </div>
      }
    >
      <InvoiceCheckoutContent />
    </Suspense>
  );
}
