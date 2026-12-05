import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { invoices } from '@/db/schema';
import { isWebXPayConfigured } from '@/lib/webxpay';

export async function GET(
  _req: Request,
  context: { params: Promise<{ invoiceNumber: string }> }
) {
  const { invoiceNumber } = await context.params;
  const db = getDb();

  const rows = await db
    .select({
      invoiceNumber: invoices.invoiceNumber,
      clientName: invoices.clientName,
      title: invoices.title,
      description: invoices.description,
      amount: invoices.amount,
      currency: invoices.currency,
      status: invoices.status,
      webxpayRef: invoices.webxpayRef,
      paidAt: invoices.paidAt,
      createdAt: invoices.createdAt,
    })
    .from(invoices)
    .where(eq(invoices.invoiceNumber, invoiceNumber))
    .limit(1);

  const invoice = rows[0];
  if (!invoice) {
    return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
  }

  return NextResponse.json({
    invoice,
    webxpayConfigured: isWebXPayConfigured(),
    webxpayMode: process.env.WEBXPAY_MODE || 'sandbox',
  });
}
