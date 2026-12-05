import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { licenses } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';

const createLicenseSchema = z.object({
  clientEmail: z.string().trim().email().max(150),
  productName: z.string().trim().min(2).max(120),
  terminalLimit: z.coerce.number().int().min(1).max(500).default(1),
  status: z.enum(['trial', 'active', 'suspended']).default('active'),
  notes: z.string().trim().max(500).optional().or(z.literal('')),
  expiresAt: z.string().optional().or(z.literal('')),
});

const patchLicenseSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(['trial', 'active', 'suspended']),
  terminalLimit: z.coerce.number().int().min(1).max(500).optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = createLicenseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid license data' }, { status: 400 });
  }

  const licenseKey = `ADK-${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  const db = getDb();

  const [created] = await db
    .insert(licenses)
    .values({
      clientEmail: parsed.data.clientEmail.toLowerCase(),
      productName: parsed.data.productName,
      licenseKey,
      terminalLimit: parsed.data.terminalLimit,
      status: parsed.data.status,
      notes: parsed.data.notes || null,
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
    })
    .returning();

  return NextResponse.json({ ok: true, license: created });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = patchLicenseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid license update' }, { status: 400 });
  }

  const db = getDb();
  const updateData: { status: string; terminalLimit?: number } = {
    status: parsed.data.status,
  };
  if (parsed.data.terminalLimit !== undefined) {
    updateData.terminalLimit = parsed.data.terminalLimit;
  }

  const [updated] = await db
    .update(licenses)
    .set(updateData)
    .where(eq(licenses.id, parsed.data.id))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: 'License not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, license: updated });
}
