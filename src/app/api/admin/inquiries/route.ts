import { NextResponse } from 'next/server';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { inquiries } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';

const patchSchema = z.object({
  id: z.number().int().positive(),
  status: z.enum(['new', 'reviewing', 'quoted', 'closed']),
  adminNotes: z.string().max(2000).optional().nullable(),
});

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const body = await req.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Invalid payload' }, { status: 400 });
  }

  const db = getDb();
  const [updated] = await db
    .update(inquiries)
    .set({
      status: parsed.data.status,
      adminNotes: parsed.data.adminNotes ?? null,
    })
    .where(eq(inquiries.id, parsed.data.id))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, inquiry: updated });
}
