import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getDb } from '@/db';
import { inquiries } from '@/db/schema';

const contactSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  email: z.string().trim().email('Valid email address is required').max(150),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  serviceType: z.string().trim().max(100).optional().default('Custom Software'),
  projectDetails: z.string().trim().min(10, 'Please share a few details about your project').max(4000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid form input' },
        { status: 400 }
      );
    }

    const referenceCode = `REQ-${crypto.randomInt(100000, 999999)}`;
    const db = getDb();

    const [created] = await db
      .insert(inquiries)
      .values({
        referenceCode,
        firstName: parsed.data.firstName,
        lastName: parsed.data.lastName,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone || null,
        company: parsed.data.company || null,
        serviceType: parsed.data.serviceType || 'Custom Software',
        projectDetails: parsed.data.projectDetails,
        status: 'new',
      })
      .returning({ id: inquiries.id, referenceCode: inquiries.referenceCode });

    return NextResponse.json({
      ok: true,
      id: created.id,
      referenceCode: created.referenceCode,
      message: 'Your request has been received. Our engineering team will review and respond shortly.',
    });
  } catch (err) {
    console.error('POST /api/contact failed:', err);
    return NextResponse.json(
      { error: 'Unable to submit request right now. Please try email or WhatsApp.' },
      { status: 500 }
    );
  }
}
