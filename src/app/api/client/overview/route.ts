import { NextResponse } from 'next/server';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '@/db';
import { inquiries, invoices, licenses } from '@/db/schema';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  }

  const db = getDb();
  const [clientInvoices, clientInquiries, clientLicenses] = await Promise.all([
    db
      .select()
      .from(invoices)
      .where(eq(invoices.clientEmail, user.email))
      .orderBy(desc(invoices.createdAt)),
    db
      .select()
      .from(inquiries)
      .where(eq(inquiries.email, user.email))
      .orderBy(desc(inquiries.createdAt)),
    db
      .select()
      .from(licenses)
      .where(eq(licenses.clientEmail, user.email))
      .orderBy(desc(licenses.createdAt)),
  ]);

  return NextResponse.json({
    user,
    invoices: clientInvoices,
    inquiries: clientInquiries,
    licenses: clientLicenses,
  });
}
