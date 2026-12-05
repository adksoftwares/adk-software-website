import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { invoices } from '@/db/schema';
import { buildWebXPayCheckoutPayload, isWebXPayConfigured } from '@/lib/webxpay';

const createPaymentSchema = z.object({
  invoiceNumber: z.string().trim().min(3),
});

export async function POST(req: Request) {
  try {
    if (!isWebXPayConfigured()) {
      return NextResponse.json(
        {
          error:
            'WebXPay merchant keys (WEBXPAY_SECRET_KEY / WEBXPAY_PUBLIC_KEY) are not configured yet on the server.',
          missingConfig: true,
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = createPaymentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid invoice number' }, { status: 400 });
    }

    const db = getDb();
    const rows = await db
      .select()
      .from(invoices)
      .where(eq(invoices.invoiceNumber, parsed.data.invoiceNumber))
      .limit(1);

    const invoice = rows[0];
    if (!invoice) {
      return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
    }

    if (invoice.status === 'paid') {
      return NextResponse.json({ error: 'This invoice has already been paid.' }, { status: 400 });
    }

    if (invoice.status === 'cancelled') {
      return NextResponse.json({ error: 'This invoice has been cancelled.' }, { status: 400 });
    }

    const orderId = `${invoice.invoiceNumber}-${crypto.randomInt(100, 999)}`;
    await db
      .update(invoices)
      .set({ webxpayOrderId: orderId })
      .where(eq(invoices.id, invoice.id));

    const url = new URL(req.url);
    const origin = process.env.NEXT_PUBLIC_SITE_URL || url.origin;

    const payload = buildWebXPayCheckoutPayload({
      orderId,
      amount: Number(invoice.amount).toFixed(2),
      currency: invoice.currency,
      invoiceNumber: invoice.invoiceNumber,
      clientName: invoice.clientName,
      clientEmail: invoice.clientEmail,
      clientPhone: invoice.clientPhone,
      origin,
    });

    return NextResponse.json({ ok: true, payload });
  } catch (err) {
    console.error('POST /api/payments/webxpay/create failed:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to initialize WebXPay checkout' },
      { status: 500 }
    );
  }
}
