// Paiement SasPay (https://docs.saspay.me)
const crypto = require('crypto');

const KEY = process.env.SASPAY_SECRET_KEY || '';
// L'adresse dépend de la clé : les clés sk_test_ passent par le bac à sable.
const BASE = process.env.SASPAY_API_URL || (KEY.startsWith('sk_live_')
  ? 'https://api.saspay.me/api/v1/'
  : 'https://sandbox-api.saspay.me/api/v1/');
// Une clé de test accepte des paiements simulés : elle ne doit jamais ouvrir de niveau sur le site en ligne.
// Elle reste utilisable en local, ou si PAYMENTS_TEST=1 est ajouté volontairement.
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(process.env.APP_URL || '');
const UTILISABLE = KEY.startsWith('sk_live_') || (Boolean(KEY) && (LOCAL || process.env.PAYMENTS_TEST === '1'));
if (KEY && !UTILISABLE) console.warn('Clé SasPay de test : paiements désactivés sur ce site.');

async function call(path, body) {
  if (!UTILISABLE) throw new Error('Paiements désactivés : clé SasPay de test.');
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

const normaliser = signature => String(signature || '').trim().replace(/^sha256=/i, '').toLowerCase();
const sha256 = valeur => crypto.createHash('sha256').update(valeur).digest('hex');
const hmac = (secret, ...parties) => parties
  .reduce((calcul, partie) => calcul.update(partie), crypto.createHmac('sha256', secret)).digest('hex');
// Comparaison en temps constant (timingSafeEqual exige deux tampons de même taille).
const egal = (a, b) => {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

module.exports = {
  configured: () => UTILISABLE,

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
    return egal(normaliser(signature), hmac(secret, timestamp + '.', rawBody));
  },

  // TEMPORAIRE (SASPAY_WEBHOOK_DEBUG=1) : dit pourquoi une signature ne correspond pas.
  // Ne renvoie jamais le secret, le corps, ni une signature complète (sinon les logs
  // permettraient de signer un faux message). N'autorise jamais rien.
  diagnostic(rawBody, timestamp, signature, secretBrut = '') {
    const corps = Buffer.isBuffer(rawBody) ? rawBody : Buffer.alloc(0);
    const secret = secretBrut.trim();
    const recue = normaliser(signature);
    const signe = timestamp + '.';
    const essais = {};
    if (secret) {
      essais['officiel (horodatage.corps)'] = hmac(secret, signe, corps);
      essais['corps seul'] = hmac(secret, corps);
      try { essais['corps re-sérialisé'] = hmac(secret, signe, JSON.stringify(JSON.parse(corps))); } catch { /* pas du JSON */ }
      if (secretBrut !== secret) essais['secret avec ses espaces'] = hmac(secretBrut, signe, corps);
      const nu = secret.replace(/^["']|["']$/g, '');
      if (nu !== secret) essais['secret sans guillemets'] = hmac(nu, signe, corps);
    }
    return {
      corpsEstBuffer: Buffer.isBuffer(rawBody),
      corpsOctets: corps.length,
      corpsEmpreinte: sha256(corps).slice(0, 12),
      horodatage: String(timestamp || '').slice(0, 20),
      ecartSecondes: /^\d+$/.test(timestamp || '') ? Math.round(Date.now() / 1000 - Number(timestamp)) : null,
      signatureRecue: { longueur: recue.length, debut: recue.slice(0, 12), prefixeSha256: /^\s*sha256=/i.test(signature || '') },
      signatureAttendue: { debut: essais['officiel (horodatage.corps)']?.slice(0, 12) ?? null },
      correspond: Object.keys(essais).filter(nom => egal(recue, essais[nom])),
      secret: {
        longueur: secret.length,
        empreinte: secret ? sha256(secret).slice(0, 8) : null,
        espacesAutour: secretBrut !== secret,
        guillemets: /^["']|["']$/.test(secret),
      },
    };
  },
};
