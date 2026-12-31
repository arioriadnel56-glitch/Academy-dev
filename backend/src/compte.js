// Mot de passe perdu, sans aucun e-mail : code de secours personnel, ou code remis par l'administrateur.
// L'adresse seule ne suffit jamais : sinon n'importe qui pourrait prendre le compte d'un autre.
const crypto = require('crypto');

// Sans O/0 ni I/1, pour éviter les confusions en recopiant.
const SIGNES = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const nouveauCode = n => Array.from({ length: n }, () => SIGNES[crypto.randomInt(SIGNES.length)]).join('');
const formater = code => code.match(/.{1,4}/g).join('-');
const normaliser = saisie => String(saisie || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 20);

function routes(app, { q, h, bad, bcrypt, auth, essais, noterEssai, visiteur, lire }) {
  // Comparé quand il n'y a rien à comparer : la réponse met le même temps dans tous les cas.
  let leurre;
  const faux = () => leurre ||= bcrypt.hash(nouveauCode(12), 10);

  // 1. La personne donne son adresse : une demande apparaît chez l'administrateur.
  app.post('/api/oubli', h(async (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase().slice(0, 200);
    const cle = 'oubli:' + visiteur(req);
    if (await essais(cle) >= 10) return bad(res, 'Trop de demandes. Réessaie dans 15 minutes.', 429);
    await noterEssai(cle);
    await q('UPDATE users SET mdp_demande=now() WHERE email=$1', [email]);
    const { contact } = await lire();
    // Même réponse que le compte existe ou non.
    res.json({ contact, message: 'Demande enregistrée. Contacte l’administration pour recevoir ton code, puis saisis-le ci-dessous.' });
  }));

  // 2. Avec un code (le sien, ou celui de l'administrateur), elle choisit un nouveau mot de passe.
  app.post('/api/reinit', h(async (req, res) => {
    const email = String(req.body.email || '').trim().toLowerCase().slice(0, 200);
    const code = normaliser(req.body.code), mdp = String(req.body.password || '');
    if (mdp.length < 8) return bad(res, 'Le mot de passe doit avoir au moins 8 caractères.');
    const cle = 'code:' + email, ip = 'ip:' + visiteur(req);
    if (await essais(cle) >= 6 || await essais(ip) >= 50) return bad(res, 'Trop d’essais. Réessaie dans 15 minutes.', 429);
    const [u] = await q('SELECT id,secours_hash,mdp_code_hash, mdp_code_fin > now() AS valable FROM users WHERE email=$1', [email]);
    const donne = await bcrypt.compare(code, u?.valable && u.mdp_code_hash || await faux());
    const secours = await bcrypt.compare(code, u?.secours_hash || await faux());
    if (!u || !(donne || secours)) {
      await noterEssai(cle);
      await noterEssai(ip);
      return bad(res, 'Adresse ou code incorrect, ou code expiré.');
    }
    // Les deux codes sont usés d'un coup : un nouveau code de secours est donné.
    const suivant = nouveauCode(12);
    await q(`UPDATE users SET password_hash=$2, secours_hash=$3, mdp_code_hash=NULL, mdp_code_fin=NULL, mdp_demande=NULL WHERE id=$1`,
      [u.id, await bcrypt.hash(mdp, 12), await bcrypt.hash(suivant, 10)]);
    await q('DELETE FROM login_fails WHERE email IN ($1,$2)', [email, cle]);
    res.json({ message: 'Mot de passe changé. Tu peux te connecter.', secours: formater(suivant) });
  }));

  // Connecté : créer (ou remplacer) son code de secours, après avoir redonné son mot de passe.
  app.post('/api/secours', auth(async (req, res) => {
    const cle = 'secours:' + req.user.id;
    if (await essais(cle) >= 8) return bad(res, 'Trop d’essais. Réessaie dans 15 minutes.', 429);
    const [u] = await q('SELECT password_hash FROM users WHERE id=$1', [req.user.id]);
    if (!await bcrypt.compare(String(req.body.password || ''), u.password_hash)) {
      await noterEssai(cle);
      return bad(res, 'Mot de passe incorrect.');
    }
    const code = nouveauCode(12);
    await q('UPDATE users SET secours_hash=$2 WHERE id=$1', [req.user.id, await bcrypt.hash(code, 10)]);
    res.json({ secours: formater(code) });
  }));
}

module.exports = { routes, nouveauCode, formater, normaliser };
