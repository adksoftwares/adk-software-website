import { NextResponse } from 'next/server';
import { z } from 'zod';
import { eq, sql } from 'drizzle-orm';
import { getDb } from '@/db';
import { users } from '@/db/schema';
import { createSession, hashPassword } from '@/lib/auth';

const bootstrapSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(150),
  password: z.string().min(10, 'Admin password must be at least 10 characters').max(120),
  setupToken: z.string().trim().min(8),
});

export async function GET() {
  try {
    const db = getDb();
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(users)
      .where(eq(users.role, 'admin'));

    return NextResponse.json({
      needsAdminSetup: count === 0,
      hasSetupTokenConfigured: Boolean(process.env.ADMIN_SETUP_TOKEN?.trim()),
    });
  } catch {
    return NextResponse.json({ needsAdminSetup: false, hasSetupTokenConfigured: false });
  }
}

export async function POST(req: Request) {
  try {
    const expectedToken = process.env.ADMIN_SETUP_TOKEN?.trim();
    if (!expectedToken) {
      return NextResponse.json(
        { error: 'ADMIN_SETUP_TOKEN is not configured. Use npm run db:seed or set ADMIN_SETUP_TOKEN in environment variables.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const parsed = bootstrapSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid input' },
        { status: 400 }
      );
    }

    if (parsed.data.setupToken !== expectedToken) {
      return NextResponse.json({ error: 'Invalid setup token.' }, { status: 403 });
    }

    const db = getDb();
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(users)
      .where(eq(users.role, 'admin'));

    if (count > 0) {
      return NextResponse.json(
        { error: 'An administrator account already exists.' },
        { status: 409 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const passwordHash = await hashPassword(parsed.data.password);

    const [admin] = await db
      .insert(users)
      .values({
        name: parsed.data.name,
        email,
        passwordHash,
        role: 'admin',
        companyName: 'ADK Software Solutions',
      })
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
      });

    await createSession(admin.id);
    return NextResponse.json({ ok: true, user: admin });
  } catch (err) {
    console.error('POST /api/auth/bootstrap-admin failed:', err);
    return NextResponse.json({ error: 'Failed to create admin account.' }, { status: 500 });
  }
}
