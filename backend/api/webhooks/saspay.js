import crypto from 'crypto';
import { Pool } from 'pg';

// 1. OBLIGATOIRE sur Vercel pour lire le flux brut (rawBody) sans que Vercel ne le parse avant
export const config = {
  api: {
    bodyParser: false,
  },
};

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// Fonction utilitaire pour lire le flux brut de manière fiable en Buffer
async function getRawBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

export default async function handler(req, res) {
  if (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') {
    return res.status(200).json({ status: 'ok' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  try {
    // 2. Capture du rawBody exact envoyé par SasPay (sous forme de Buffer)
    const rawBodyBuffer = await getRawBody(req);
    const rawBodyString = rawBodyBuffer.toString('utf8');

    const secret = process.env.SASPAY_WEBHOOK_SECRET?.trim();
    const signatureHeader = req.headers['x-webhook-signature'];

    // 3. Vérification de la signature HMAC-SHA256
    if (secret) {
      if (!signatureHeader || typeof signatureHeader !== 'string') {
        return res.status(401).json({ error: 'Signature manquante' });
      }

      // Retire un éventuel préfixe "sha256=" si présent
      const signature = signatureHeader.replace(/^sha256=/i, '').trim();

      const expected = crypto
        .createHmac('sha256', secret)
        .update(rawBodyBuffer) // Hachage directement sur les octets bruts
        .digest('hex');

      const sigBuf = Buffer.from(signature, 'utf8');
      const expBuf = Buffer.from(expected, 'utf8');

      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        console.error('Échec signature webhook :', {
          receivedLength: sigBuf.length,
          expectedLength: expBuf.length,
        });
        return res.status(401).json({ error: 'Signature invalide' });
      }
    }

    // 4. Parsing JSON sécurisé après validation de la signature
    const event = rawBodyString.trim() ? JSON.parse(rawBodyString) : {};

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
