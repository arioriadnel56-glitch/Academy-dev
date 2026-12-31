function getPool(req) {
  return req && req.app && typeof req.app.get === 'function'
    ? req.app.get('pool')
    : null;
}

/**
 * Crée ou met à jour un projet / une mémoire en base PostgreSQL.
 * Compatible avec un appel direct (data, pool) ou via Express (req, res, next).
 */
async function creerMemoire(arg1, arg2, arg3) {
  // Cas 1 : Appelé comme middleware/handler Express (req, res, next)
  if (arg1 && arg1.body !== undefined && arg2 && typeof arg2.status === 'function') {
    const req = arg1;
    const res = arg2;
    const next = arg3;

    try {
      const pool = getPool(req);
      const { user_id, slug, code, note, status = 'submitted' } = req.body || {};

      if (!user_id || !slug || !code) {
        return res.status(400).json({
          error: 'Les champs user_id, slug et code sont requis.',
        });
      }

      if (!pool) {
        return res.status(200).json({
          projet: { user_id, slug, code, status, note: note ?? null },
        });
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
        [user_id, slug, code, status, note ?? null]
      );

      return res.status(201).json({ projet: rows[0] });
    } catch (err) {
      if (typeof next === 'function') return next(err);
      throw err;
    }
  }

  // Cas 2 : Appelé directement comme fonction JS (payload, pool)
  const payload = arg1 || {};
  const pool = arg2 || null;
  const { user_id, slug, code, note, status = 'submitted' } = payload;

  if (!user_id || !slug || !code) {
    throw new Error('Les champs user_id, slug et code sont requis.');
  }

  if (!pool) {
    return { user_id, slug, code, status, note: note ?? null };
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
    [user_id, slug, code, status, note ?? null]
  );

  return rows[0];
}

module.exports = creerMemoire;
module.exports.creerMemoire = creerMemoire;
