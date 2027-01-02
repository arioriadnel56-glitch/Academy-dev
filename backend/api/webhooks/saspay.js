import crypto from 'crypto';

export default async function handler(req, res) {
  // Répond 200 aux vérifications de disponibilité (GET, HEAD, OPTIONS)
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return res.status(200).json({ status: 'ok' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const secret = process.env.SASPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-webhook-signature'];
    const payload = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

    // Vérification HMAC si le secret est configuré dans Vercel
    if (secret && signature) {
      const expected = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');

      if (signature !== expected) {
        return res.status(401).json({ error: 'Signature invalide' });
      }
    }

    const event = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    // Traitement de l'événement de paiement réussi
    if (event?.event === 'transaction.success' || event?.type === 'transaction.success') {
      console.log('Paiement SasPay validé :', event.data || event);
      // TODO: Mettre à jour ta base de données (inscription ou premium) ici
    }

    // Toujours renvoyer 200 pour confirmer la réception à SasPay
    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Erreur webhook SasPay :', error);
    return res.status(500).json({ error: 'Erreur interne' });
  }
}
