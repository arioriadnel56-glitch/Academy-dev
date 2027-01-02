import crypto from 'crypto';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

export default async function handler(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return res.status(200).json({ status: 'ok' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    const secret = process.env.SASPAY_WEBHOOK_SECRET;
    const signature = req.headers['x-webhook-signature'];
    const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

    // Exige la signature si le secret est défini
    if (secret) {
      if (!signature) {
        return res.status(401).json({ error: 'Signature manquante' });
      }
      const expected = crypto
        .createHmac('sha256', secret)
        .update(rawBody)
        .digest('hex');

      const sigBuf = Buffer.from(signature, 'utf8');
      const expBuf = Buffer.from(expected, 'utf8');
      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        return res.status(401).json({ error: 'Signature invalide' });
      }
    }

    const event = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

    if (event?.event === 'transaction.success' || event?.type === 'transaction.success') {
      const data = event.data || event;
      const email = (data?.email || data?.customer?.email || '').trim().toLowerCase();
      const amount = data?.amount ?? null;
      const reference = data?.reference || data?.id || null;

      if (!email) {
        console.warn('Webhook SasPay sans email exploitable :', data);
        return res.status(200).json({ received: true, warning: 'email_missing' });
      }

      // 1. Débloque l'accès de l'utilisateur
      const updateResult = await pool.query(
        `UPDATE users
         SET is_paid = true, updated_at = NOW()
         WHERE LOWER(email) = $1
         RETURNING id, email`,
        [email]
      );

      // 2. Optionnel : enregistre la transaction dans payments si la table existe
      if (updateResult.rowCount > 0) {
        await pool.query(
          `INSERT INTO payments (user_id, email, amount, status, reference, created_at)
           VALUES ($1, $2, $3, 'paid', $4, NOW())`,
          [updateResult.rows[0].id, email, amount, reference]
        );
      }

      console.log('Accès mis à jour pour :', email, 'lignes touchées :', updateResult.rowCount);
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error('Erreur webhook SasPay :', error);
    return res.status(500).json({ error: 'Erreur interne' });
  }
}
