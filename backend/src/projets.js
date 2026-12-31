const ALLOWED_STATUSES = new Set(['draft', 'submitted', 'approved', 'rejected']);

function getPool(req) {
  return req && req.app && typeof req.app.get === 'function'
    ? req.app.get('pool')
    : null;
}

function isNonEmptyString(val, maxLen = 255) {
  return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= maxLen;
}

function sanitizeInput(raw = {}) {
  const userId = typeof raw.user_id === 'string' ? raw.user_id.trim() : '';
  const slug = typeof raw.slug === 'string' ? raw.slug.trim() : '';
  const code = typeof raw.code === 'string' ? raw.code : '';
  const note = raw.note === undefined || raw.note === null ? null : String(raw.note).slice(0, 2000);
  const rawStatus = typeof raw.status === 'string' ? raw.status.trim() : 'submitted';
  const status = ALLOWED_STATUSES.has(rawStatus) ? rawStatus : 'submitted';

  if (!isNonEmptyString(userId, 128)) {
    throw new Error('Champ user_id invalide ou manquant.');
  }
  if (!/^[a-zA-Z0-9_-]{1,120}$/.test(slug)) {
    throw new Error('Champ slug invalide.');
  }
  if (typeof code !== 'string' || code.length === 0 || code.length > 200000) {
    throw new Error('Champ code invalide ou trop volumineux.');
  }

  return {
    user_id: userId,
    slug,
    code,
    note,
    status,
  };
}

async function persistProject(pool, data) {
  if (!pool || typeof pool.query !== 'function') {
    return { ...data };
  }

  const { rows } = await pool.query(
    `INSERT INTO projects (user_id, slug, code, status, note)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (user_id, slug)
     DO UPDATE SET
       code = EXCLUDED.code,
       status = EXCLUDED.status,
       note = EXCLUDED.note
     RETURNING user_id, slug, code, status, note`,
    [data.user_id, data.slug, data.code, data.status, data.note]
  );

  return rows[0];
}

async function creerMemoire(arg1, arg2, arg3) {
  // Appel via Express (req, res, next)
  if (arg1 && arg1.body !== undefined && arg2 && typeof arg2.status === 'function') {
    const req = arg1;
    const res = arg2;
    const next = arg3;

    try {
      const safeData = sanitizeInput(req.body || {});
      const pool = getPool(req);
      const projet = await persistProject(pool, safeData);
      return res.status(201).json({ projet });
    } catch (err) {
      const isValidationError =
        err &&
        typeof err.message === 'string' &&
        (err.message.includes('invalide') || err.message.includes('manquant'));

      if (isValidationError) {
        return res.status(400).json({ error: err.message });
      }
      if (typeof next === 'function') {
        return next(err);
      }
      return res.status(500).json({ error: 'Erreur interne du serveur.' });
    }
  }

  // Appel direct en fonction JS (payload, pool)
  const safeData = sanitizeInput(arg1 || {});
  const pool = arg2 || null;
  return persistProject(pool, safeData);
}

module.exports = creerMemoire;
module.exports.creerMemoire = creerMemoire;
