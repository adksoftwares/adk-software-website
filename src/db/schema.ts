import {
  pgTable,
  serial,
  text,
  integer,
  numeric,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').notNull().default('client'), // 'admin' | 'client'
  companyName: text('company_name'),
  phone: text('phone'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const sessions = pgTable('sessions', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  referenceCode: text('reference_code').notNull().unique(),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  company: text('company'),
  serviceType: text('service_type').notNull().default('Custom Software'),
  projectDetails: text('project_details').notNull(),
  status: text('status').notNull().default('new'), // 'new' | 'reviewing' | 'quoted' | 'closed'
  adminNotes: text('admin_notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const invoices = pgTable('invoices', {
  id: serial('id').primaryKey(),
  invoiceNumber: text('invoice_number').notNull().unique(),
  clientName: text('client_name').notNull(),
  clientEmail: text('client_email').notNull(),
  clientPhone: text('client_phone'),
  title: text('title').notNull(),
  description: text('description'),
  amount: numeric('amount', { precision: 12, scale: 2 }).notNull(),
  currency: text('currency').notNull().default('LKR'), // 'LKR' | 'USD'
  status: text('status').notNull().default('pending'), // 'pending' | 'paid' | 'failed' | 'cancelled'
  webxpayOrderId: text('webxpay_order_id'),
  webxpayRef: text('webxpay_ref'),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const licenses = pgTable('licenses', {
  id: serial('id').primaryKey(),
  clientEmail: text('client_email').notNull(),
  productName: text('product_name').notNull(),
  licenseKey: text('license_key').notNull().unique(),
  terminalLimit: integer('terminal_limit').notNull().default(1),
  status: text('status').notNull().default('active'), // 'trial' | 'active' | 'suspended'
  notes: text('notes'),
  expiresAt: timestamp('expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const paymentLogs = pgTable('payment_logs', {
  id: serial('id').primaryKey(),
  invoiceId: integer('invoice_id').references(() => invoices.id, {
    onDelete: 'set null',
  }),
  gateway: text('gateway').notNull().default('webxpay'),
  statusCode: text('status_code'),
  signatureVerified: boolean('signature_verified').notNull().default(false),
  rawSummary: text('raw_summary'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
