import { eq } from 'drizzle-orm';
import { getDb } from '../src/db';
import { users } from '../src/db/schema';
import { hashPassword } from '../src/lib/auth';

async function main() {
  const email = (process.env.ADMIN_SEED_EMAIL || 'contact@adksoftwares.com').toLowerCase();
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!password || password.length < 10) {
    console.error('Set ADMIN_SEED_PASSWORD (10+ characters) in .env.local before running db:seed.');
    process.exit(1);
  }

  const db = getDb();
  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    console.log(`Admin account already exists for ${email}`);
    process.exit(0);
  }

  const passwordHash = await hashPassword(password);
  await db.insert(users).values({
    name: 'Sriskandarajah Arikarran',
    email,
    passwordHash,
    role: 'admin',
    companyName: 'AK Software Solutions',
    phone: '+94 72 344 0137',
  });

  console.log(`Created initial admin user: ${email}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
