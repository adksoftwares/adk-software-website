import { NextResponse } from 'next/server';
import { sql } from 'drizzle-orm';
import { getDb } from '@/db';
import { isWebXPayConfigured } from '@/lib/webxpay';

export async function GET() {
  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);
    return NextResponse.json({
      ok: true,
      database: 'connected',
      webxpayConfigured: isWebXPayConfigured(),
      webxpayMode: process.env.WEBXPAY_MODE || 'sandbox',
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        database: 'error',
        message: err instanceof Error ? err.message : 'Database check failed',
      },
      { status: 500 }
    );
  }
}
