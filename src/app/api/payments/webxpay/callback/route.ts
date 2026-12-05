import { NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { invoices, paymentLogs } from '@/db/schema';
import { verifyWebXPayCallback } from '@/lib/webxpay';

async function handleCallback(paymentParam: string, signatureParam: string, customFieldsParam: string, origin: string) {
  let invoiceNumber = '';
  if (customFieldsParam) {
    try {
      const decoded = JSON.parse(Buffer.from(customFieldsParam, 'base64').toString('utf8'));
      invoiceNumber = decoded.invoiceNumber || '';
    } catch {
      // ignore malformed custom_fields
    }
  }

  if (!paymentParam || !signatureParam) {
    const target = invoiceNumber ? `/pay/${encodeURIComponent(invoiceNumber)}?status=failed` : '/portal';
    return NextResponse.redirect(new URL(target, origin), 303);
  }

  const db = getDb();

  try {
    const result = verifyWebXPayCallback({
      paymentBase64: paymentParam,
      signatureBase64: signatureParam,
    });

    let matchedInvoice = null;
    if (result.orderId) {
      const rows = await db
        .select()
        .from(invoices)
        .where(eq(invoices.webxpayOrderId, result.orderId))
        .limit(1);
      matchedInvoice = rows[0] ?? null;
    }

    if (!matchedInvoice && invoiceNumber) {
      const rows = await db
        .select()
        .from(invoices)
        .where(eq(invoices.invoiceNumber, invoiceNumber))
        .limit(1);
      matchedInvoice = rows[0] ?? null;
    }

    const isSuccess =
      result.verified &&
      (result.statusCode === '0' || result.statusCode === '00' || result.statusCode === '2');

    if (matchedInvoice) {
      await db
        .update(invoices)
        .set({
          status: isSuccess ? 'paid' : 'failed',
          webxpayRef: result.orderReference || null,
          paidAt: isSuccess ? new Date() : null,
        })
        .where(eq(invoices.id, matchedInvoice.id));

      await db.insert(paymentLogs).values({
        invoiceId: matchedInvoice.id,
        gateway: 'webxpay',
        statusCode: result.statusCode,
        signatureVerified: result.verified,
        rawSummary: `order=${result.orderId} ref=${result.orderReference} gw=${result.gatewayUsed} comment=${result.comment}`,
      });

      return NextResponse.redirect(
        new URL(
          `/pay/${encodeURIComponent(matchedInvoice.invoiceNumber)}?status=${isSuccess ? 'success' : 'failed'}`,
          origin
        ),
        303
      );
    }

    await db.insert(paymentLogs).values({
      invoiceId: null,
      gateway: 'webxpay',
      statusCode: result.statusCode,
      signatureVerified: result.verified,
      rawSummary: `unmatched order=${result.orderId} ref=${result.orderReference}`,
    });

    return NextResponse.redirect(new URL('/portal?payment=unmatched', origin), 303);
  } catch (err) {
    console.error('WebXPay callback error:', err);
    const target = invoiceNumber ? `/pay/${encodeURIComponent(invoiceNumber)}?status=failed` : '/portal';
    return NextResponse.redirect(new URL(target, origin), 303);
  }
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const origin = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  const formData = await req.formData();

  return handleCallback(
    String(formData.get('payment') || ''),
    String(formData.get('signature') || ''),
    String(formData.get('custom_fields') || ''),
    origin
  );
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  return handleCallback(
    url.searchParams.get('payment') || '',
    url.searchParams.get('signature') || '',
    url.searchParams.get('custom_fields') || '',
    origin
  );
}
