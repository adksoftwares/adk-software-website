import { NextResponse } from 'next/server';
import { desc } from 'drizzle-orm';
import { getDb } from '@/db';
import { inquiries, invoices, licenses, paymentLogs, users } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';
import { isWebXPayConfigured } from '@/lib/webxpay';

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Administrator access required' }, { status: 403 });
  }

  const db = getDb();
  const [allInquiries, allInvoices, allLicenses, allPaymentLogs, allUsers] = await Promise.all([
    db.select().from(inquiries).orderBy(desc(inquiries.createdAt)),
    db.select().from(invoices).orderBy(desc(invoices.createdAt)),
    db.select().from(licenses).orderBy(desc(licenses.createdAt)),
    db.select().from(paymentLogs).orderBy(desc(paymentLogs.createdAt)).limit(50),
    db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        role: users.role,
        companyName: users.companyName,
        phone: users.phone,
        createdAt: users.createdAt,
      })
      .from(users)
      .orderBy(desc(users.createdAt)),
  ]);

  return NextResponse.json({
    user,
    webxpayConfigured: isWebXPayConfigured(),
    webxpayMode: process.env.WEBXPAY_MODE || 'sandbox',
    inquiries: allInquiries,
    invoices: allInvoices,
    licenses: allLicenses,
    paymentLogs: allPaymentLogs,
    users: allUsers,
  });
}
