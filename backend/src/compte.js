// Confirmation et mot de passe oublié : les liens partent d'une simple adresse Gmail (mot de passe d'application).
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const { GMAIL_USER, GMAIL_APP_PASSWORD, APP_URL } = process.env;
const actif = !!(GMAIL_USER && GMAIL_APP_PASSWORD && APP_URL);
const hacher = j => crypto.createHash('sha256').update(String(j)).digest('hex');

const GENRES = {
  confirmer: [1440, 'Confirme ton adresse', 'Pour activer ton compte, ouvre ce lien (valable 24 heures) :'],
  reinit: [60, 'Nouveau mot de passe', 'Pour choisir un nouveau mot de passe, ouvre ce lien (valable 1 heure). Si tu n’as rien demandé, ignore ce message.'],
};
// Au plus un e-mail de chaque sorte toutes les 2 minutes par compte.
async function envoyerLien(q, u, genre) {
  const [minutes, sujet, texte] = GENRES[genre];
  const recent = await q("SELECT 1 FROM jetons WHERE user_id=$1 AND genre=$2 AND expire > now() + make_interval(mins => $3) - interval '2 minutes'", [u.id, genre, minutes]);
  if (recent.length) return true;
  const jeton = crypto.randomBytes(32).toString('hex');
  await q('DELETE FROM jetons WHERE user_id=$1 AND genre=$2', [u.id, genre]);
  await q('INSERT INTO jetons(hash,user_id,genre,expire) VALUES($1,$2,$3,now() + make_interval(mins => $4))', [hacher(jeton), u.id, genre, minutes]);
  try {
    const boite = nodemailer.createTransport({ service: 'gmail', auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s/g, '') } });
    await boite.sendMail({ from: `"Code Master Academy" <${GMAIL_USER}>`, to: u.email, subject: sujet + ' · Code Master Academy',
      text: `Bonjour,\n\n${texte}\n${APP_URL}/?${genre}=${jeton}\n` });
    return true;
  } catch (e) {
    console.error('Envoi Gmail impossible :', e.message);
    await q('DELETE FROM jetons WHERE hash=$1', [hacher(jeton)]);
    return false;
  }
}

function routes(app, { q, h, bad, bcrypt }) {
  app.post('/api/oubli', h(async (req, res) => {
    if (!actif) return bad(res, 'La récupération de mot de passe n’est pas encore activée.', 503);
    const [u] = await q('SELECT id,email FROM users WHERE email=$1', [String(req.body.email || '').trim().toLowerCase()]);
    if (u) await envoyerLien(q, u, 'reinit');
    res.json({ message: 'Si un compte existe avec cette adresse, un e-mail vient de partir. Regarde aussi les spams.' });
  }));
  app.post('/api/confirmer', h(async (req, res) => {
    const [j] = await q("DELETE FROM jetons WHERE hash=$1 AND genre='confirmer' AND expire > now() RETURNING user_id", [hacher(req.body.jeton)]);
    if (!j) return bad(res, 'Ce lien n’est plus valable. Connecte-toi pour en recevoir un autre.');
    await q('UPDATE users SET email_ok=true WHERE id=$1', [j.user_id]);
    res.json({ message: 'Adresse confirmée. Tu peux te connecter.' });
  }));
  app.post('/api/reinit', h(async (req, res) => {
    const mdp = String(req.body.password || '');
    if (mdp.length < 8) return bad(res, 'Le mot de passe doit avoir au moins 8 caractères.');
    const [j] = await q("DELETE FROM jetons WHERE hash=$1 AND genre='reinit' AND expire > now() RETURNING user_id", [hacher(req.body.jeton)]);
    if (!j) return bad(res, 'Ce lien n’est plus valable. Demande un nouvel e-mail.');
    const [u] = await q('UPDATE users SET password_hash=$1, email_ok=true WHERE id=$2 RETURNING email', [await bcrypt.hash(mdp, 12), j.user_id]);
    await q('DELETE FROM login_fails WHERE email=$1', [u.email]);
    res.json({ message: 'Mot de passe changé. Tu peux te connecter.' });
  }));
}
module.exports = { actif, envoyerLien, routes };
