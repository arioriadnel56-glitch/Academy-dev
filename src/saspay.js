// Paiement SasPay (https://docs.saspay.me)
const crypto = require('crypto');

const KEY = process.env.SASPAY_SECRET_KEY || '';
// L'adresse dépend de la clé : les clés sk_test_ passent par le bac à sable.
const BASE = process.env.SASPAY_API_URL || (KEY.startsWith('sk_live_')
  ? 'https://api.saspay.me/api/v1/'
  : 'https://sandbox-api.saspay.me/api/v1/');

async function call(path, body) {
  const r = await fetch(BASE + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(12000),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error('SasPay ' + r.status + ' ' + JSON.stringify(j.error || j));
  return j.data || j;
}

module.exports = {
  configured: () => Boolean(KEY),

  createCheckout: ({ amount, description, email, name, returnUrl }) => call('checkout-sessions/', {
    amount: amount.toFixed(2), // SasPay attend un texte décimal : "1000.00"
    currency: 'XOF',
    description,
    customer_email: email,
    customer_name: name,
    return_url: returnUrl,
  }),

  status: id => call('checkout-sessions/' + encodeURIComponent(id) + '/status/'),

  // Signature du webhook : HMAC-SHA256 de "horodatage.corps_brut", valable 5 minutes.
  validSignature(rawBody, timestamp, signature, secret) {
    if (!secret || !signature || !/^\d+$/.test(timestamp || '')) return false;
    if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
    const expected = Buffer.from(crypto.createHmac('sha256', secret)
      .update(timestamp + '.').update(rawBody).digest('hex'));
    const received = Buffer.from(signature);
    return received.length === expected.length && crypto.timingSafeEqual(received, expected);
  },
};
