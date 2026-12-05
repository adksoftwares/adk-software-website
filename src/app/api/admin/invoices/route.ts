import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { invoices } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';

const createInvoiceSchema = z.object({
  clientName: z.string().trim().min(2).max(120),
  clientEmail: z.string().trim().email().max(150),
  clientPhone: z.string().trim().max(40).optional().or(z.literal('')),
  title: z.string().trim().min(3).max(160),
  description: z.string().trim().max(1000).optional().or(z.literal('')),
  amount: z.coerce.number().positive('Amount must be greater than zero').max(10000000),
  currency: z.enum(['LKR', 'USD']).default('LKR'),
});

const patchInvoiceSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(['pending', 'paid', 'failed', 'cancelled']),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = createInvoiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid invoice data' }, { status: 400 });
  }

  const year = new Date().getFullYear();
  const invoiceNumber = `INV-${year}-${crypto.randomInt(1000, 9999)}`;
  const db = getDb();

  const [created] = await db
    .insert(invoices)
    .values({
      invoiceNumber,
      clientName: parsed.data.clientName,
      clientEmail: parsed.data.clientEmail.toLowerCase(),
      clientPhone: parsed.data.clientPhone || null,
      title: parsed.data.title,
      description: parsed.data.description || null,
      amount: parsed.data.amount.toFixed(2),
      currency: parsed.data.currency,
      status: 'pending',
    })
    .returning();

  return NextResponse.json({ ok: true, invoice: created });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = patchInvoiceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid payload' }, { status: 400 });
  }

  const db = getDb();
  const [updated] = await db
    .update(invoices)
    .set({
      status: parsed.data.status,
      paidAt: parsed.data.status === 'paid' ? new Date() : null,
    })
    .where(eq(invoices.id, parsed.data.id))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: 'Invoice not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, invoice: updated });
}
