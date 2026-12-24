import crypto from 'node:crypto';

export function isWebXPayConfigured(): boolean {
  return Boolean(
    process.env.WEBXPAY_SECRET_KEY?.trim() &&
      process.env.WEBXPAY_PUBLIC_KEY?.trim()
  );
}

export function getWebXPayEndpoint(): string {
  const mode = (process.env.WEBXPAY_MODE || 'sandbox').toLowerCase();
  if (mode === 'production' || mode === 'live') {
    return 'https://webxpay.com/index.php?route=checkout/billing';
  }
  return 'https://stagingxpay.info/index.php?route=checkout/billing';
}

function normalizePublicKey(rawKey: string): string {
  const cleaned = rawKey.replace(/\\n/g, '\n').trim();
  if (cleaned.includes('BEGIN PUBLIC KEY')) {
    return cleaned;
  }
  const wrapped = cleaned.match(/.{1,64}/g)?.join('\n') || cleaned;
  return `-----BEGIN PUBLIC KEY-----\n${wrapped}\n-----END PUBLIC KEY-----`;
}

export interface WebXPayCheckoutPayload {
  actionUrl: string;
  mode: string;
  fields: Record<string, string>;
}

export function buildWebXPayCheckoutPayload(params: {
  orderId: string;
  amount: string;
  currency: string;
  invoiceNumber: string;
  clientName: string;
  clientEmail: string;
  clientPhone?: string | null;
  origin: string;
}): WebXPayCheckoutPayload {
  const secretKey = process.env.WEBXPAY_SECRET_KEY?.trim();
  const publicKeyRaw = process.env.WEBXPAY_PUBLIC_KEY?.trim();

  if (!secretKey || !publicKeyRaw) {
    throw new Error('WebXPay merchant keys (WEBXPAY_SECRET_KEY / WEBXPAY_PUBLIC_KEY) are not configured.');
  }

  const publicKeyPem = normalizePublicKey(publicKeyRaw);
  const plaintext = `${params.orderId}|${params.amount}`;
  const encryptedBuffer = crypto.publicEncrypt(
    {
      key: publicKeyPem,
      padding: crypto.constants.RSA_PKCS1_PADDING,
    },
    Buffer.from(plaintext, 'utf8')
  );

  const nameParts = params.clientName.trim().split(/\s+/);
  const firstName = nameParts[0] || 'Client';
  const lastName = nameParts.slice(1).join(' ') || 'AK';

  const customFields = Buffer.from(
    JSON.stringify({ invoiceNumber: params.invoiceNumber }),
    'utf8'
  ).toString('base64');

  return {
    actionUrl: getWebXPayEndpoint(),
    mode: (process.env.WEBXPAY_MODE || 'sandbox').toLowerCase(),
    fields: {
      secret_key: secretKey,
      payment: encryptedBuffer.toString('base64'),
      cms: 'Custom-NextJS',
      custom_fields: customFields,
      process_currency: params.currency,
      first_name: firstName,
      last_name: lastName,
      email: params.clientEmail,
      contact_number: params.clientPhone || '0757561740',
      address_line_one: 'Batticaloa',
      city: 'Batticaloa',
      state: 'Eastern',
      postal_code: '30000',
      country: 'Sri Lanka',
      redirect_url: `${params.origin}/api/payments/webxpay/callback`,
      cancel_url: `${params.origin}/pay/${encodeURIComponent(params.invoiceNumber)}?status=cancelled`,
    },
  };
}

export function verifyWebXPayCallback(params: {
  paymentBase64: string;
  signatureBase64: string;
}): {
  verified: boolean;
  orderId: string;
  orderReference: string;
  statusCode: string;
  comment: string;
  gatewayUsed: string;
  rawDecrypted: string;
} {
  const publicKeyRaw = process.env.WEBXPAY_PUBLIC_KEY?.trim();
  if (!publicKeyRaw) {
    throw new Error('WEBXPAY_PUBLIC_KEY is not configured.');
  }

  const publicKeyPem = normalizePublicKey(publicKeyRaw);
  const paymentDecoded = Buffer.from(params.paymentBase64, 'base64').toString('utf8');
  const signatureDecrypted = crypto
    .publicDecrypt(
      {
        key: publicKeyPem,
        padding: crypto.constants.RSA_PKCS1_PADDING,
      },
      Buffer.from(params.signatureBase64, 'base64')
    )
    .toString('utf8');

  const verified = paymentDecoded === signatureDecrypted;
  const parts = paymentDecoded.split('|');

  return {
    verified,
    orderId: parts[0] || '',
    orderReference: parts[1] || '',
    statusCode: parts[3] || '',
    comment: parts[4] || '',
    gatewayUsed: parts[5] || '',
    rawDecrypted: paymentDecoded,
  };
}
