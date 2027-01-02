const compte = require('./compte');
const vocabulaire = require('./vocabulaire');
const { verifier } = require('./verifier');
const DOSSIERS = { 3: ['index.html', 'style.css', 'script.js'] };

// Décompte de 2 heures par jour (heure du Bénin). Il ne démarre qu'au clic dans l'éditeur ;
// « Annuler » le remet à zéro (arrêté). Une fois les 2 heures écoulées, c'est fini pour la journée.
const DUREE = 7200;
async function chrono(uid, action) {
  const jour = "(now() AT TIME ZONE 'Africa/Porto-Novo')::date";
  const ligne = `user_id=$1 AND jour=${jour}`;
  await q(`INSERT INTO seances(user_id,jour,restant,reprise) VALUES($1,${jour},${DUREE},NULL) ON CONFLICT DO NOTHING`, [uid]);
  const reste = 'GREATEST(0, restant - COALESCE(EXTRACT(EPOCH FROM now()-reprise),0))::int';
  if (action === 'pause') await q(`UPDATE seances SET restant=${reste}, reprise=NULL WHERE ${ligne} AND reprise IS NOT NULL`, [uid]);
  if (action === 'demarrer') await q(`UPDATE seances SET reprise=now() WHERE ${ligne} AND reprise IS NULL AND restant>0`, [uid]);
  if (action === 'annuler') await q(`UPDATE seances SET restant=${DUREE}, reprise=NULL WHERE ${ligne} AND ${reste}>0`, [uid]);
  const [c] = await q(`SELECT ${reste} AS reste, reprise IS NULL AS pause, (reprise IS NULL AND restant=${DUREE}) AS arret FROM seances WHERE ${ligne}`, [uid]);
  return c;
}
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');

const saspay = require('./saspay');
const liens = require('./liens-saspay');
// « lecons/index.js » est nommé en entier : sinon Node charge un fichier lecons.json à la place du dossier.
const lessons = require('../data/lecons/index.js');
const atelier = require('../data/atelier');
const { jours: exercices, projets: criteresProjets } = require('../data/exercices');
const { verifierProjet } = require('./projets');
const { construireNiveaux, peutOuvrirJour } = require('./progression');
const creerMemoire = require('./memoire');
const { creerAcces, premiumActif, droits } = require('./acces');

const { DATABASE_URL, JWT_SECRET, APP_URL, SASPAY_WEBHOOK_SECRET, PORT = 4310 } = process.env;
if (!DATABASE_URL || !JWT_SECRET) throw new Error('DATABASE_URL et JWT_SECRET requis (.env)');
// Le secret d'exemple est public : avec lui, n'importe qui pourrait fabriquer une session administrateur.
if (JWT_SECRET === 'remplacer-par-une-longue-chaine-aleatoire') throw new Error('Change JWT_SECRET : mets une longue chaîne aléatoire.');
if (JWT_SECRET.length < 32) console.warn('Sécurité : JWT_SECRET est court. Mets au moins 32 caractères aléatoires.');
const PRICE = Number(process.env.LEVEL_PRICE_XOF || 1000);

const db = new Pool({ connectionString: DATABASE_URL, max: 3 });
const q = async (sql, params) => (await db.query(sql, params)).rows;

// Un jour = le programme des 90 jours + son cours détaillé quand il existe.
const rawDays = Array.isArray(require('../data/curriculum_90_days.json')?.days)
  ? require('../data/curriculum_90_days.json').days
  : [];

const days = rawDays.map(d => {
  const lesson = lessons[d.day];
  if (lesson) return { ...d, ...lesson, lang: 'html', detailed: true };
  const [lang, exercise, code, checks, options = {}] = exercices[d.day];
  const cours = lessons.cours[d.day];
  return { ...d, lang, exercise, code, checks, ...options, ...(cours && { goal: cours.goal, sections: cours.sections, errors: cours.errors, detailed: true }), questions: d.quiz ? [[d.quiz, d.answers, d.correct]] : [] };
});
// Parties du cours à lire dans l'ordre avant le quiz.
const nbParties = d => d.detailed ? d.sections.length + (d.errors?.length ? 1 : 0) : 1;
const memoire = creerMemoire({ q, days });
const acces = creerAcces({ db });

const phases = [...new Set(days.map(d => d.phase).filter(Boolean))];
const PROJECTS = {
  'carte-membre': 'Ma carte de développeur',
  portfolio: 'Mon portfolio',
  application: 'Mon application finale',
};
// Un projet s'ouvre après ce nombre de jours validés (à ajuster ici).
const PREREQUIS = { 'carte-membre': 15, portfolio: 15, application: 30 };

/* ---------- outils ---------- */
const h = f => (req, res) => f(req, res).catch(e => {
  if (['42P01', '42703', '42501'].includes(e.code)) {
    console.error(e.message);
    return bad(res, 'La base de données n’est pas à jour : exécutez sql/schema.sql dans Neon.', 500);
  }
  console.error(e);
  res.status(500).json({ error: 'Le serveur a rencontré une erreur. Réessaie dans un instant.' });
});
const bad = (res, message, code = 400) => res.status(code).json({ error: message });
// La session porte une marque du mot de passe : le changer ferme toutes les anciennes sessions.
const marque = hache => crypto.createHmac('sha256', JWT_SECRET).update(String(hache)).digest('hex').slice(0, 16);
const token = u => ({ token: jwt.sign({ id: u.id, v: marque(u.password_hash) }, JWT_SECRET, { expiresIn: '7d' }) });

// Adresse du visiteur (donnée par l'hébergeur), gardée seulement sous forme d'empreinte.
const visiteur = req => {
  const ip = String(req.headers['x-real-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0] || req.socket.remoteAddress || '').trim();
  return marque(ip);
};
const essais = async cle => (await q("SELECT count(*)::int n FROM login_fails WHERE email=$1 AND at > now() - interval '15 minutes'", [cle]))[0].n;
const noterEssai = async cle => {
  await q("DELETE FROM login_fails WHERE at < now() - interval '1 day'");
  await q('INSERT INTO login_fails(email) VALUES($1)', [cle]);
};
const memberNumber = u => 'CMA-' + new Date(u.created_at).getFullYear() + '-' + String(u.id).padStart(4, '0');

const auth = f => h(async (req, res) => {
  let id, v;
  try {
    ({ id, v } = jwt.verify((req.headers.authorization || '').slice(7), JWT_SECRET, { algorithms: ['HS256'] }));
  } catch {
    return bad(res, 'Connecte-toi pour continuer.', 401);
  }
  const [u] = await q('SELECT id,name,email,is_admin,photo,created_at,password_hash,premium,premium_fin,premium_demande,secours_hash IS NOT NULL AS secours FROM users WHERE id=$1', [id]);
  if (!u) return bad(res, 'Compte introuvable.', 401);
  // Les sessions ouvertes avant cette mise à jour n'ont pas de marque : elles expirent d'elles-mêmes en 7 jours.
  if (v && v !== marque(u.password_hash)) return bad(res, 'Le mot de passe a changé. Connecte-toi à nouveau.', 401);
  delete u.password_hash;
  req.user = u;
  // Frais d'inscription non réglés : seules les routes du compte et du paiement restent ouvertes.
  if (!/^\/api\/(me|pay-check|github\/(lier|connexion))(\/|\?|$)/i.test(req.originalUrl || '') && await doitPayer(u)) {
    return bad(res, 'Règle les frais d’inscription pour continuer.', 402);
  }
  await f(req, res);
});
const admin = f => auth(async (req, res) => req.user.is_admin ? f(req, res) : bad(res, 'Accès réservé à l’équipe.', 403));

async function state(uid) {
  const done = (await q('SELECT day FROM progress WHERE user_id=$1', [uid])).map(r => r.day);
  const [{ n }] = await q("SELECT count(*)::int n FROM projects WHERE user_id=$1 AND status='valide' AND slug NOT LIKE 'jour-%'", [uid]);
  // Les badges de projets restent visibles sur le profil, mais seuls les jours
  // de cours validés comptent pour ouvrir le niveau suivant.
  const badges = done.length + n;
  const levels = construireNiveaux(days, phases, new Set(done));
  return { done, badges, levels };
}

function canOpen(d, st) {
  return peutOuvrirJour(d, days, new Set(st.done));
}

async function certify(uid) {
  const done = new Set((await q('SELECT day FROM progress WHERE user_id=$1', [uid])).map(r => r.day));
  const ok = (await q("SELECT slug FROM projects WHERE user_id=$1 AND status='valide' AND slug NOT LIKE 'jour-%'", [uid])).map(r => r.slug);
  const titles = phases.filter(p => days.filter(d => d.phase === p).every(d => done.has(d.day))).map(p => 'Leçons : ' + p);
  ok.forEach(s => titles.push('Projet : ' + PROJECTS[s]));
  if (done.size === 90 && ok.length === Object.keys(PROJECTS).length) titles.push('Parcours complet de 90 jours');
  for (const t of titles) await q('INSERT INTO certificates(user_id,title) VALUES($1,$2) ON CONFLICT DO NOTHING', [uid, t]);
}

// Demande à SasPay l'état réel des paiements en attente (on ne croit jamais le navigateur).
async function settle(rows) {
  let paid = 0;
  for (const p of rows) {
    try {
      const s = await saspay.status(p.tx_id);
      if (s.transaction_status === 'SUCCESS') {
        await q("UPDATE payments SET paid=true, status='PAID' WHERE tx_id=$1", [p.tx_id]);
        paid++;
      } else if (s.status === 'EXPIRED' || s.status === 'CANCELLED') {
        await q('UPDATE payments SET status=$1 WHERE tx_id=$2', [s.status, p.tx_id]);
      }
    } catch (e) { console.error(e.message); }
  }
  return paid;
}
const PENDING = "NOT paid AND status='PENDING'";
const paiementPossible = () => saspay.configured() && !!APP_URL;

// Frais d'inscription : dès qu'un lien et son prix sont réglés, les nouveaux inscrits paient avant d'entrer.
async function fraisParLien() {
  const r = await acces.lire();
  return r.lienInscription && r.prixInscription ? r : null;
}
async function doitPayer(u) {
  const r = await fraisParLien();
  if (!r) return paiements.bloque(u);
  // Aucune dispense d'ancienneté : seuls l'équipe, un paiement reconnu ou une validation manuelle ouvrent l'accès.
  if (u.is_admin) return false;
  return !(await q("SELECT 1 FROM ventes WHERE email=$1 AND offre='inscription' AND statut='active'", [u.email])).length;
}

/* ---------- application ---------- */
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "frame-ancestors 'none'", 'Referrer-Policy': 'strict-origin-when-cross-origin' });
  if (req.path.startsWith('/api/')) res.set('Cache-Control', 'no-store');
  next();
});

// Noms des champs d'un message (jamais leurs valeurs), pour adapter la lecture si besoin.
const champs = (o, chemin = '') => o && typeof o === 'object'
  ? Object.entries(o).flatMap(([k, v]) => champs(v, chemin ? chemin + '.' + k : k)) : [chemin];

// Les dix derniers messages reçus de SasPay, pour comprendre un blocage depuis la page Paiements.
const JOURNAL = 'journal_saspay';
const lireJournal = async () => {
  try { return JSON.parse((await q('SELECT valeur FROM reglages WHERE cle=$1', [JOURNAL]))[0].valeur); } catch { return []; }
};
async function noterSasPay(resultat) {
  console.log('Webhook SasPay :', resultat);
  const liste = [{ quand: new Date().toISOString(), resultat }, ...await lireJournal()].slice(0, 10);
  await q('INSERT INTO reglages(cle,valeur) VALUES($1,$2) ON CONFLICT(cle) DO UPDATE SET valeur=$2', [JOURNAL, JSON.stringify(liste)]);
}
const secretSasPay = (SASPAY_WEBHOOK_SECRET || '').trim();

// Ouvrir cette adresse dans un navigateur prouve qu'elle existe et que le secret est lu.
app.get('/api/webhooks/saspay', (req, res) => res.json({ webhook: 'en place', secret: secretSasPay ? 'configuré' : 'ABSENT' }));

// Le webhook doit lire le corps brut : il est déclaré avant express.json().
// N'ajoute pas de fichier api/webhooks/saspay.js : Vercel le servirait à la place de cette route.
app.post('/api/webhooks/saspay', express.raw({ type: () => true, limit: '100kb' }), h(async (req, res) => {
  await acces.migrer();
  const horodatage = req.get('x-webhook-timestamp'), signature = req.get('x-webhook-signature');
  // TEMPORAIRE : retirer SASPAY_WEBHOOK_DEBUG dans Vercel une fois le webhook accepté.
  const diag = process.env.SASPAY_WEBHOOK_DEBUG === '1'
    ? saspay.diagnostic(req.body, horodatage, signature, SASPAY_WEBHOOK_SECRET) : null;
  if (diag) console.log('SASPAY_DEBUG', JSON.stringify({ evenement: req.get('x-webhook-event'), typeContenu: req.get('content-type'), ...diag }));
  const refus = !secretSasPay ? 'Refusé : SASPAY_WEBHOOK_SECRET est absent dans Vercel (ou pas de redéploiement depuis son ajout).'
    : !Buffer.isBuffer(req.body) || !req.body.length ? 'Refusé : le message est arrivé vide ou déjà transformé par l’hébergeur.'
    : !signature || !horodatage ? 'Refusé : SasPay n’a pas envoyé les en-têtes de signature.'
    : Math.abs(Date.now() / 1000 - Number(horodatage)) > 300 ? `Refusé : horodatage inattendu (${String(horodatage).slice(0, 20)}).`
    : !saspay.validSignature(req.body, horodatage, signature, secretSasPay) ? 'Refusé : la signature ne correspond pas. Le secret dans Vercel n’est pas celui de ce webhook.' : '';
  if (refus) {
    // Le journal (page Paiements) reste lisible quand les logs Vercel ont expiré.
    await noterSasPay(refus + (diag ? ` [diagnostic : corps ${diag.corpsOctets} octets, écart ${diag.ecartSecondes} s, correspond à : ${diag.correspond.join(' / ') || 'aucune variante'}]` : ''));
    return bad(res, 'Signature invalide.', 401);
  }
  let evenement = req.get('x-webhook-event');
  try { evenement ||= JSON.parse(req.body.toString('utf8')).event; } catch { /* corps non JSON */ }
  if (evenement !== 'transaction.success') await noterSasPay(`Reçu et ignoré : événement « ${String(evenement).slice(0, 40)} ».`);
  if (evenement === 'transaction.success') {
    let corps = null;
    try { corps = JSON.parse(req.body.toString('utf8')); } catch { /* corps illisible : rien à enregistrer */ }
    // Les sessions créées par le site (déblocage d'un niveau) sont traitées plus bas, pas comme un lien.
    const id = corps?.data?.id || '';
    if (corps && !(await q('SELECT 1 FROM payments WHERE tx_id=$1', [String(id)])).length) {
      const r = await liens.recevoir({ q, reglages: await acces.lire() }, corps);
      const p = liens.lirePaiement(corps);
      await noterSasPay(r.reconnu ? `Paiement attribué (${r.offre}, ${p.montant} FCFA).`
        : `Paiement reçu mais non attribué : montant ${p.montant}, ${p.emails.length ? (r.offre ? 'aucun compte avec cet e-mail' : 'le montant ne correspond à aucun prix réglé') : 'aucun e-mail dans le message'}. Champs reçus : ${champs(corps).join(', ').slice(0, 400)}.`);
    }
    // Une panne de cette relecture ne doit pas faire échouer un paiement déjà enregistré.
    await settle(await q(`SELECT tx_id FROM payments WHERE ${PENDING} ORDER BY created_at DESC LIMIT 20`)).catch(e => console.error(e.message));
  }
  res.json({ ok: true });
}));

// Paiements Systeme.io : le webhook lit lui aussi le corps brut.
const paiements = require('./systemeio')({ q, secretSession: JWT_SECRET, appUrl: APP_URL, niveaux: phases });
paiements.webhook(app, { h, bad });

app.use(express.json({ limit: '250kb' }), express.static(path.join(__dirname, '../public')));

// La base reçoit les colonnes du premium et des codes avant le premier appel.
app.use('/api', (req, res, next) => h(async () => { await acces.migrer(); next(); })(req, res));
acces.garder(app, { bad, auth });

/* ---------- comptes ---------- */
app.post('/api/register', h(async (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80);
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (!(await acces.lire()).inscriptions) return bad(res, 'Les inscriptions sont fermées pour le moment.', 403);
  if (name.length < 2) return bad(res, 'Écris ton nom complet.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'Cette adresse n’est pas valide.');
  if (password.length < 8) return bad(res, 'Le mot de passe doit avoir au moins 8 caractères.');
  // Frein aux créations de comptes en série (large, pour qu'une salle de classe puisse s'inscrire).
  const cle = 'inscr:' + visiteur(req);
  if (await essais(cle) >= 40) return bad(res, 'Trop d’inscriptions depuis cette connexion. Réessaie dans 15 minutes.', 429);
  await noterEssai(cle);
  const secours = compte.nouveauCode(12);
  const [u] = await q('INSERT INTO users(name,email,password_hash,secours_hash) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING RETURNING id,email,password_hash',
    [name, email, await bcrypt.hash(password, 12), await bcrypt.hash(secours, 10)]);
  if (!u) return bad(res, 'Un compte existe déjà avec cette adresse. Connecte-toi.');
  res.json({ ...token(u), secours: compte.formater(secours) });
}));

app.post('/api/login', h(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 200);
  // En 15 minutes : 8 essais ratés sur un compte, ou 50 depuis la même connexion, et on bloque.
  const ip = 'ip:' + visiteur(req);
  // Une adresse ne doit pas pouvoir se faire passer pour une autre clé de blocage (ip:, code:…).
  const cle = email.includes(':') ? 'login ' + email : email;
  if (await essais(cle) >= 8 || await essais(ip) >= 50) return bad(res, 'Trop d’essais. Réessaie dans 15 minutes.', 429);
  const [u] = await q('SELECT id,email,password_hash FROM users WHERE email=$1', [email]);
  if (u && await bcrypt.compare(String(req.body.password || ''), u.password_hash)) {
    await q('DELETE FROM login_fails WHERE email=$1', [cle]);
    return res.json(token(u));
  }
  await noterEssai(cle);
  await noterEssai(ip);
  bad(res, 'Adresse ou mot de passe incorrect.', 401);
}));

// La prochaine leçon et où l'élève en est dedans.
async function suiteDe(uid, st) {
  const d = days.find(x => !st.done.includes(x.day) && canOpen(x, st));
  if (!d) return null;
  const [e] = await q('SELECT lu,quiz,pratique FROM etapes WHERE user_id=$1 AND day=$2', [uid, d.day]);
  return { day: d.day, title: d.title, phase: d.phase, parties: nbParties(d), lu: 0, quiz: false, pratique: false, ...e };
}

app.get('/api/me', auth(async (req, res) => {
  const { id, name, email, is_admin, photo } = req.user;
  const st = await state(id);
  const reglages = await acces.lire();
  const acquis = droits(reglages, req.user);
  res.json({
    bloque: await doitPayer(req.user), premium: await paiements.premium(req.user), offres: await paiements.offres(), offre: await fraisParLien().then(async r => r ? { lien: r.lienInscription, prix: r.prixInscription + ' FCFA' } : (await paiements.offres()).inscription),
    offrePremium: await acces.lire().then(r => r.lienPremium && r.prixPremium ? { lien: r.lienPremium, prix: r.prixPremium + ' FCFA', jours: r.joursPremium } : null),
    user: {
      id, name, email, is_admin, photo, numero: memberNumber(req.user),
      premium: premiumActif(req.user), premium_fin: req.user.premium_fin, premium_demande: !!req.user.premium_demande, secours: req.user.secours,
    },
    acces: acquis,
    paiement: reglages.paiement && paiementPossible(),
    contact: reglages.contact,
    groupe: reglages.groupe,
    price: PRICE,
    ...st,
    days: days.map(d => ({ day: d.day, phase: d.phase, title: d.title, detailed: !!d.detailed, open: canOpen(d, st) })),
    projectsList: PROJECTS,
    prerequis: PREREQUIS,
    criteres: criteresProjets,
    activite: (await q('SELECT done_at FROM progress WHERE user_id=$1', [id])).map(r => r.done_at),
    suite: await suiteDe(id, st),
    memoire: acquis.memoire === 'ok' ? await memoire.resume(id) : { total: 0, aRevoir: 0 },
    projects: await q('SELECT slug,status,code,note FROM projects WHERE user_id=$1', [id]),
    // Page réservée ou fermée : seul le certificat de la carte part, pour que son QR code reste vérifiable.
    certificates: (await q('SELECT id,title,issued_at FROM certificates WHERE user_id=$1 ORDER BY issued_at', [id]))
      .filter(c => acquis.certificats === 'ok' || c.title === 'Projet : ' + PROJECTS['carte-membre']),
    // Demandes qui attendent une réponse de l'administrateur.
    demandes: is_admin ? (await q('SELECT count(*)::int n FROM users WHERE premium_demande IS NOT NULL OR mdp_demande IS NOT NULL'))[0].n : undefined,
    atelier,
  });
}));

app.post('/api/photo', auth(async (req, res) => {
  const photo = String(req.body.photo || '');
  if (photo && (photo.length > 200000 || !/^data:image\/(jpeg|png);base64,[A-Za-z0-9+/=]+$/.test(photo))) {
    return bad(res, 'Choisis une photo JPEG ou PNG plus légère.');
  }
  await q('UPDATE users SET photo=$1 WHERE id=$2', [photo || null, req.user.id]);
  res.json({ ok: true });
}));

/* ---------- leçons : Cours -> Pratique -> Vérification, dans cet ordre ---------- */
async function etapeDe(uid, d, st) {
  if (st.done.includes(d.day)) return { lu: nbParties(d), quiz: true, pratique: true };
  const [e] = await q('SELECT lu,quiz,pratique FROM etapes WHERE user_id=$1 AND day=$2', [uid, d.day]);
  return e || { lu: 0, quiz: false, pratique: false };
}
const noter = (uid, day, e) => q(`INSERT INTO etapes(user_id,day,lu,quiz,pratique) VALUES($1,$2,$3,$4,$5)
  ON CONFLICT(user_id,day) DO UPDATE SET lu=$3, quiz=$4, pratique=$5`, [uid, day, e.lu, e.quiz, e.pratique]);

// Retrouve le jour demandé et refuse tout jour encore verrouillé.
const jourOuvert = f => auth(async (req, res) => {
  const d = days.find(x => x.day === Number(req.params.day));
  if (!d) return bad(res, 'Ce jour n’existe pas.', 404);
  const st = await state(req.user.id);
  if (!canOpen(d, st)) return bad(res, 'Ce jour est encore verrouillé. Valide le précédent.', 403);
  await f(req, res, d, st, await etapeDe(req.user.id, d, st));
});

// Projet final : on repart du code validé la veille.
async function departDe(uid, d) {
  if (!d.suite) return d.code;
  const [p] = await q('SELECT code FROM progress WHERE user_id=$1 AND day=$2', [uid, d.day - 1]);
  return p?.code || d.code;
}

app.get('/api/days/:day', jourOuvert(async (req, res, d, st, etape) => {
  const [saved] = await q('SELECT code FROM progress WHERE user_id=$1 AND day=$2', [req.user.id, d.day]);
  const { correct, solution, quiz, answers, questions = [], checks = [], ...pub } = d;
  res.json({
    ...pub,
    // Seulement l'intitulé de chaque critère : les motifs de correction restent sur le serveur.
    checks: checks.map(c => [c[0]]),
    code: await departDe(req.user.id, d),
    done: st.done.includes(d.day),
    saved: saved?.code,
    parties: nbParties(d),
    etape,
    fichiersRequis: DOSSIERS[d.day],
    questions: questions.map(([question, choices]) => [question, choices]),
    rappels: await acces.peut(req.user, 'memoire') ? await memoire.rappels(req.user.id, d) : [],
    // Les bonnes réponses ne partent qu'une fois le quiz réussi.
    bonnes: etape.quiz ? questions.map(([, , bonne]) => bonne) : undefined,
  });
}));

app.post('/api/days/:day/lu', jourOuvert(async (req, res, d, st, etape) => {
  const n = Number(req.body.partie);
  if (!Number.isInteger(n) || n < 1 || n > nbParties(d) || n > etape.lu + 1) return bad(res, 'Lis les parties dans l’ordre.', 403);
  if (n > etape.lu) await noter(req.user.id, d.day, { ...etape, lu: n });
  res.json({ ...etape, lu: Math.max(n, etape.lu) });
}));

app.post('/api/days/:day/quiz', jourOuvert(async (req, res, d, st, etape) => {
  if (etape.lu < nbParties(d)) return bad(res, 'Termine d’abord la lecture du cours.', 403);
  // Sans question, rien n'est vérifié : le quiz ne doit pas passer.
  if (!d.questions?.length) return bad(res, 'Le quiz de ce jour est indisponible.', 500);
  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];
  const faux = d.questions.map(([, , good], i) => answers[i] === good ? -1 : i).filter(i => i >= 0);
  if (faux.length) {
    await memoire.quizRate(req.user.id, d, faux, answers);
    return res.json({ ok: false, faux });
  }
  if (!st.done.includes(d.day)) await noter(req.user.id, d.day, { ...etape, quiz: true });
  res.json({ ok: true, faux: [] });
}));

app.post('/api/days/:day/pratique', jourOuvert(async (req, res, d, st, etape) => {
  if (!etape.quiz) return bad(res, 'Termine d’abord le cours et son quiz.', 403);
  const code = String(req.body.code || '').slice(0, 60000);
  if (!code.trim() || code.replace(/\s+/g, '') === String(await departDe(req.user.id, d)).replace(/\s+/g, '')) {
    return bad(res, 'Écris d’abord ton code : il est encore identique au départ.');
  }
  if (!st.done.includes(d.day)) await noter(req.user.id, d.day, { ...etape, pratique: true });
  res.json({ ok: true });
}));

// Vérification automatique : la réponse détaille chaque critère, réussi ou non.
app.post('/api/days/:day', jourOuvert(async (req, res, d, st, etape) => {
  if (!etape.pratique) return bad(res, 'Fais d’abord la pratique.', 403);
  const temps = await chrono(req.user.id);
  if (temps.reste <= 0) return bad(res, 'Les 2 heures d’aujourd’hui sont écoulées. À demain !');
  const code = String(req.body.code || '').slice(0, 60000);
  const rapport = await verifier({ code, depart: await departDe(req.user.id, d), checks: d.checks, lang: d.lang, solution: lessons[d.day]?.solution });
  const dossier = DOSSIERS[d.day];
  if (dossier) {
    const ok = dossier.every(f => [].concat(req.body.fichiers || []).includes(f));
    rapport.criteres.push({ titre: 'Les fichiers de ton dossier : ' + dossier.join(', '), ok, ...(!ok && { conseil: 'Dans la pratique, crée ces fichiers dans le même dossier (bouton « Nouveau fichier » ou commande touch).' }) });
    rapport.ok = rapport.ok && ok;
  }
  if (rapport.ok) {
    await q('INSERT INTO progress(user_id,day,code) VALUES($1,$2,$3) ON CONFLICT(user_id,day) DO UPDATE SET code=$3', [req.user.id, d.day, code]);
    await certify(req.user.id);
  }
  // Ce qui a manqué devient des fiches ; un jour validé renvoie son bilan.
  await memoire.noterRapport(req.user.id, 'jour-' + d.day, d.lang, rapport);
  if (!await acces.peut(req.user, 'memoire')) delete rapport.bilan;
  res.json(rapport);
}));

/* ---------- espaces de travail : les dossiers et fichiers de chaque exercice ---------- */
const CLE_ESPACE = /^(jour([1-9]|[1-8]\d|90)|carte|projet-(portfolio|application))$/;
app.get('/api/espaces/:cle', auth(async (req, res) => {
  if (!CLE_ESPACE.test(req.params.cle)) return bad(res, 'Espace inconnu.', 404);
  const [e] = await q('SELECT contenu,maj FROM espaces WHERE user_id=$1 AND cle=$2', [req.user.id, req.params.cle]);
  res.json(e || { contenu: null });
}));
app.post('/api/espaces/:cle', auth(async (req, res) => {
  if (!CLE_ESPACE.test(req.params.cle)) return bad(res, 'Espace inconnu.', 404);
  const contenu = String(req.body.contenu || '');
  let e;
  try { e = JSON.parse(contenu); } catch { /* refusé juste après */ }
  if (contenu.length > 200000 || !e?.f || !Array.isArray(e.d)) return bad(res, 'Espace illisible ou trop gros.');
  const [{ maj }] = await q(`INSERT INTO espaces(user_id,cle,contenu) VALUES($1,$2,$3)
    ON CONFLICT(user_id,cle) DO UPDATE SET contenu=$3, maj=now() RETURNING maj`, [req.user.id, req.params.cle, contenu]);
  res.json({ maj });
}));

/* ---------- projets : validés automatiquement ---------- */
app.post('/api/projects/:slug', auth(async (req, res) => {
  const { slug } = req.params;
  const code = String(req.body.code || '').slice(0, 100000);
  if (!Object.hasOwn(PROJECTS, slug) || code.trim().length < 50) return bad(res, 'Projet inconnu ou code trop court.');
  const { done } = await state(req.user.id);
  if (done.length < PREREQUIS[slug]) return bad(res, `Ce projet s’ouvre après ${PREREQUIS[slug]} jours validés.`, 403);
  const [ancien] = await q('SELECT status FROM projects WHERE user_id=$1 AND slug=$2', [req.user.id, slug]);
  if (ancien?.status === 'valide') return bad(res, 'Ce projet est déjà validé.');
  const carte = slug === 'carte-membre';
  // Le serveur lit la page et s'en sert lui-même : personne n'a besoin de relire.
  const rapport = await verifierProjet({
    slug,
    code,
    depart: carte ? atelier.starter : '',
    checks: carte ? atelier.steps.flatMap(s => s.checks) : criteresProjets[slug],
    nom: req.user.name,
  });
  if (rapport.ok) {
    const [copie] = await q(`SELECT 1 FROM projects WHERE slug=$1 AND user_id<>$2 AND status='valide'
      AND md5(regexp_replace(code,'\\s','','g'))=md5(regexp_replace($3::text,'\\s','','g')) LIMIT 1`, [slug, req.user.id, code]);
    if (copie) {
      rapport.ok = false;
      rapport.criteres.unshift({ titre: 'Ce projet est la copie de celui d’un autre membre', ok: false, conseil: 'Envoie ton propre travail : écris ton code, tes textes et tes couleurs.' });
    }
  }
  const note = rapport.ok ? null : rapport.criteres.filter(c => !c.ok).map(c => (c.conseil ? `${c.titre} : ${c.conseil}` : c.titre)).join('\n').slice(0, 3000);
  await q(`INSERT INTO projects(user_id,slug,code,status,note) VALUES($1,$2,$3,$4,$5)
    ON CONFLICT(user_id,slug) DO UPDATE SET code=$3, status=$4, note=$5`, [req.user.id, slug, code, rapport.ok ? 'valide' : 'a_revoir', note]);
  if (rapport.ok) await certify(req.user.id);
  await memoire.noterRapport(req.user.id, 'projet-' + slug, 'html', rapport);
  if (!await acces.peut(req.user, 'memoire')) delete rapport.bilan;
  res.json(rapport);
}));

/* ---------- paiement ---------- */
app.post('/api/pay/:level', auth(async (req, res) => {
  const i = Number(req.params.level);
  if (!Number.isInteger(i) || i < 0 || i >= phases.length) return bad(res, 'Ce niveau n’existe pas.', 404);
  return bad(res, 'Un niveau se débloque uniquement lorsque toutes les leçons des niveaux précédents sont validées. Le paiement et le premium ne permettent pas de sauter une leçon.', 403);
}));

app.post('/api/pay-check', auth(async (req, res) => {
  if (!saspay.configured()) return res.json({ paid: 0, pending: 0 });
  const paid = await settle(await q(`SELECT tx_id FROM payments WHERE user_id=$1 AND ${PENDING} ORDER BY created_at DESC LIMIT 5`, [req.user.id]));
  const [{ n }] = await q(`SELECT count(*)::int n FROM payments WHERE user_id=$1 AND ${PENDING}`, [req.user.id]);
  res.json({ paid, pending: n });
}));

/* ---------- relecture ---------- */
// Diplômés : les 90 jours validés. Rien n'est publié ni contacté sans leur accord.
const DIPLOME = '(SELECT count(*) FROM progress p WHERE p.user_id=u.id)=90';
app.get('/api/leaders', auth(async (req, res) => {
  const [me] = await q(`SELECT u.public_profile,u.contact_ok,u.lien,${DIPLOME} AS diplome FROM users u WHERE u.id=$1`, [req.user.id]);
  res.json({ me, leaders: await q(`SELECT u.name,u.photo,u.lien FROM users u WHERE u.public_profile AND ${DIPLOME} ORDER BY u.name LIMIT 100`) });
}));
app.post('/api/leaders', auth(async (req, res) => {
  const lien = String(req.body.lien || '').trim().slice(0, 200);
  if (lien && !/^https:\/\/\S+$/.test(lien)) return bad(res, 'Le lien doit commencer par https://');
  await q('UPDATE users SET public_profile=$1,contact_ok=$2,lien=$3 WHERE id=$4', [req.body.public_profile === true, req.body.contact_ok === true, lien || null, req.user.id]);
  res.json({ ok: true });
}));
app.get('/api/admin/talents', admin(async (req, res) => {
  res.json(await q(`SELECT u.name,u.lien FROM users u WHERE u.contact_ok AND ${DIPLOME} ORDER BY u.name`));
}));

app.get('/api/admin/projects', admin(async (req, res) => {
  const rows = await q(`SELECT p.user_id,p.slug,p.code,u.name,u.photo,u.id,u.created_at
    FROM projects p JOIN users u ON u.id=p.user_id WHERE p.status='soumis'`);
  res.json(rows.map(({ id, created_at, ...r }) => ({ ...r, numero: memberNumber({ id, created_at }), title: PROJECTS[r.slug] })));
}));

app.post('/api/admin/review', admin(async (req, res) => {
  const { user_id, slug, approve, note } = req.body;
  if (!approve && !String(note || '').trim()) return bad(res, 'Explique à l’élève ce qu’il doit corriger.');
  await q('UPDATE projects SET status=$1, note=$2 WHERE user_id=$3 AND slug=$4',
    [approve ? 'valide' : 'a_revoir', approve ? null : String(note).slice(0, 600), user_id, slug]);
  if (approve) await certify(user_id);
  res.json({ ok: true });
}));

/* ---------- vérification publique ---------- */
app.get('/api/verify/:id', h(async (req, res) => {
  if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) return bad(res, 'Ce code de vérification n’est pas valide.');
  const [c] = await q(`SELECT u.id,u.name,u.created_at,c.title,c.issued_at
    FROM certificates c JOIN users u ON u.id=c.user_id WHERE c.id=$1`, [req.params.id]);
  if (!c) return bad(res, 'Aucun certificat ne correspond à ce code.', 404);
  // Le parcours complet du titulaire, sans son code ni ses données personnelles.
  const [{ photo }] = await q('SELECT photo FROM users WHERE id=$1', [c.id]);
  const faits = await q('SELECT day,done_at FROM progress WHERE user_id=$1 ORDER BY day', [c.id]);
  const parcours = faits.map(f => {
    const d = days.find(x => x.day === f.day);
    return { day: f.day, title: d?.title, phase: d?.phase, date: f.done_at };
  });
  const certificats = await q('SELECT title,issued_at FROM certificates WHERE user_id=$1 ORDER BY issued_at', [c.id]);
  res.json({ name: c.name, title: c.title, issued_at: c.issued_at, numero: memberNumber(c), photo, parcours, total: days.length, certificats });
}));

compte.routes(app, { q, h, bad, bcrypt, auth, essais, noterEssai, visiteur, lire: acces.lire });
paiements.routes(app, { h, bad, admin });
app.get('/api/admin/saspay-journal', admin(async (req, res) => res.json(await lireJournal())));
acces.routes(app, { h, bad, auth, admin, bcrypt, numero: memberNumber, paiementPossible: paiementPossible() });
vocabulaire.routes(app, { q, h, bad, auth, admin });
memoire.routes(app, { h, bad, auth, jourOuvert });
require('./missions').routes(app, { q, bad, auth });
require('./envoi-github').routes(app, { q, h, bad, auth, secret: JWT_SECRET, appUrl: APP_URL, session: token });
app.get('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id))));
app.post('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id, req.body.action))));
app.use('/api', (req, res) => bad(res, 'Route inconnue.', 404));
app.use((err, req, res, next) => {
  if (!err.status || err.status >= 500) console.error(err);
  bad(res, err.status && err.status < 500 ? 'Requête illisible.' : 'Erreur serveur', err.status || 500);
});

if (require.main === module) app.listen(PORT, () => console.log('http://localhost:' + PORT));
module.exports = app;
