const express = require('express');
const { Pool } = require('pg');
const projetsModule = require('./projets');

const creerMemoire =
  typeof projetsModule === 'function'
    ? projetsModule
    : projetsModule && typeof projetsModule.creerMemoire === 'function'
      ? projetsModule.creerMemoire
      : null;

if (typeof creerMemoire !== 'function') {
  throw new Error('Impossible de charger la fonction creerMemoire depuis ./projets');
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '512kb' }));

const connectionString = process.env.DATABASE_URL;
const pool = connectionString
  ? new Pool({
      connectionString,
      ssl:
        process.env.NODE_ENV === 'production'
          ? { rejectUnauthorized: false }
          : undefined,
    })
  : null;

app.set('pool', pool);

app.get('/api/public', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'academy-dev-api' });
});

app.post('/api/login', (req, res, next) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
    return res.status(400).json({ error: 'Identifiants invalides.' });
  }
  return res.status(200).json({ authenticated: true });
});

// Ligne autour de la gestion mémoire / projet (sécurisée et garantie fonction)
app.post('/api/projets/memoire', (req, res, next) => {
  return creerMemoire(req, res, next);
});

app.use((err, _req, res, _next) => {
  console.error(err);
  const status = Number.isInteger(err && err.status) ? err.status : 500;
  res.status(status).json({
    error: status < 500 ? err.message : 'Erreur interne du serveur.',
  });
});

module.exports = app;
if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

