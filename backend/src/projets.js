const express = require('express');
const router = express.Router();

// Récupère le pool PostgreSQL s'il est attaché à l'app, sinon renvoie une réponse propre
function getPool(req) {
  return req.app && req.app.get ? req.app.get('pool') : null;
}

// GET /api/projets (ou selon le montage dans server.js)
router.get('/', async (req, res, next) => {
  try {
    const pool = getPool(req);
    if (!pool) {
      return res.status(200).json({ projets: [] });
    }
    const { rows } = await pool.query(
      'SELECT user_id, slug, code, status, note FROM projects ORDER BY slug ASC'
    );
    return res.status(200).json({ projets: rows });
  } catch (err) {
    return next(err);
  }
});

// POST /api/projets : soumettre ou mettre à jour un projet
router.post('/', async (req, res, next) => {
  try {
    const pool = getPool(req);
    const { user_id, slug, code, note } = req.body || {};

    if (!user_id || !slug || !code) {
      return res.status(400).json({
        error: 'Les champs user_id, slug et code sont requis.'
      });
    }

    if (!pool) {
      return res.status(503).json({
        error: 'Base de données non initialisée sur le serveur.'
      });
    }

    const { rows } = await pool.query(
      `INSERT INTO projects (user_id, slug, code, status, note)
       VALUES ($1, $2, $3, 'soumis', $4)
       ON CONFLICT (user_id, slug)
       DO UPDATE SET
         code = EXCLUDED.code,
         note = COALESCE(EXCLUDED.note, projects.note),
         status = 'soumis'
       RETURNING user_id, slug, code, status, note`,
      [user_id, slug, code, note || null]
    );

    return res.status(201).json({ projet: rows[0] });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
