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
const anatomies = require('./anatomies');
// « lecons/index.js » est nommé en entier : sinon Node charge un fichier lecons.json à la place du dossier.
const lessons = require('../data/lecons/index.js');
const atelier = require('../data/atelier');
const { jours: exercices, projets: criteresProjets } = require('../data/exercices');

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
  return { ...d, lang, exercise, code, checks, ...options, questions: d.quiz ? [[d.quiz, d.answers, d.correct]] : [] };
});
// Parties du cours à lire dans l'ordre avant le quiz.
const nbParties = d => d.detailed ? d.sections.length + (d.errors?.length ? 1 : 0) : 1;

const phases = [...new Set(days.map(d => d.phase).filter(Boolean))];
const PROJECTS = {
  'carte-membre': 'Ma carte de développeur',
  portfolio: 'Mon portfolio',
  application: 'Mon application finale',
};
// Un projet s'ouvre après ce nombre de jours validés (à ajuster ici).
const PREREQUIS = { 'carte-membre': 15, portfolio: 15, application: 30 };

const paiements = require('./systemeio')({ q, secretSession: JWT_SECRET, appUrl: APP_URL, niveaux: phases });
const memoire = require('./memoire')({ q, days });

/* ---------- outils ---------- */
const h = f => (req, res) => f(req, res).catch(e => {
  if (['42P01', '42703'].includes(e.code)) {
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
  const [u] = await q('SELECT id,name,email,is_admin,photo,created_at,password_hash FROM users WHERE id=$1', [id]);
  if (!u) return bad(res, 'Compte introuvable.', 401);
  // Les sessions ouvertes avant cette mise à jour n'ont pas de marque : elles expirent d'elles-mêmes en 7 jours.
  if (v && v !== marque(u.password_hash)) return bad(res, 'Le mot de passe a changé. Connecte-toi à nouveau.', 401);
  delete u.password_hash;
  req.user = u;
  // Frais d'inscription non payés : seul l'écran de paiement reste accessible.
  if (!['/api/me', '/api/pay-check'].includes(req.path) && await paiements.bloque(u)) {
    return bad(res, 'Règle d’abord les frais d’inscription pour accéder à la plateforme.', 402);
  }
  await f(req, res);
});
const admin = f => auth(async (req, res) => req.user.is_admin ? f(req, res) : bad(res, 'Accès réservé à l’équipe.', 403));

async function state(uid) {
  const done = (await q('SELECT day FROM progress WHERE user_id=$1', [uid])).map(r => r.day);
  const [{ n }] = await q("SELECT count(*)::int n FROM projects WHERE user_id=$1 AND status='valide' AND slug NOT LIKE 'jour-%'", [uid]);
  const paid = (await q('SELECT level FROM payments WHERE user_id=$1 AND paid', [uid])).map(r => r.level);
  const badges = done.length + n;
  // Un niveau s'ouvre avec 80 % des badges des leçons précédentes, ou par paiement.
  const levels = phases.map((name, i) => {
    const need = Math.ceil(days.filter(d => phases.indexOf(d.phase) < i).length * 0.8);
    return { name, need, open: badges >= need || paid.includes(i) };
  });
  return { done, badges, levels };
}

function canOpen(d, st) {
  if (st.done.includes(d.day)) return true;
  const phaseIdx = phases.indexOf(d.phase);
  if (phaseIdx >= 0 && st.levels[phaseIdx] && !st.levels[phaseIdx].open) return false;
  const prev = days.find(x => x.day === d.day - 1);
  return !prev || prev.phase !== d.phase || st.done.includes(prev.day);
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

/* ---------- application ---------- */
const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
    'Content-Security-Policy': "frame-ancestors 'none'", 'Referrer-Policy': 'strict-origin-when-cross-origin' });
  if (req.path.startsWith('/api/')) res.set('Cache-Control', 'no-store');
  next();
});

// Le webhook doit lire le corps brut : il est déclaré avant express.json().
app.post('/api/webhooks/saspay', express.raw({ type: '*/*', limit: '100kb' }), h(async (req, res) => {
  const ok = Buffer.isBuffer(req.body) && saspay.validSignature(req.body,
    req.get('x-webhook-timestamp'), req.get('x-webhook-signature'), SASPAY_WEBHOOK_SECRET);
  if (!ok) return bad(res, 'Signature invalide.', 401);
  if (req.get('x-webhook-event') === 'transaction.success') {
    await settle(await q(`SELECT tx_id FROM payments WHERE ${PENDING} ORDER BY created_at DESC LIMIT 20`));
  }
  res.json({ ok: true });
}));

paiements.webhook(app, { h, bad });

app.use(express.json({ limit: '250kb' }), express.static(path.join(__dirname, '../public')));

/* ---------- comptes ---------- */
app.post('/api/register', h(async (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80);
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2) return bad(res, 'Écris ton nom complet.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'Cette adresse e-mail n’est pas valide.');
  if (password.length < 8) return bad(res, 'Le mot de passe doit avoir au moins 8 caractères.');
  // Frein aux créations de comptes en série (large, pour qu'une salle de classe puisse s'inscrire).
  const cle = 'inscr:' + visiteur(req);
  if (await essais(cle) >= 40) return bad(res, 'Trop d’inscriptions depuis cette connexion. Réessaie dans 15 minutes.', 429);
  await noterEssai(cle);
  const [u] = await q('INSERT INTO users(name,email,password_hash,email_ok) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING RETURNING id,email,password_hash',
    [name, email, await bcrypt.hash(password, 12), !compte.actif]);
  if (!u) return bad(res, 'Un compte existe déjà avec cet e-mail. Connecte-toi.');
  if (!compte.actif) return res.json(token(u));
  const parti = await compte.envoyerLien(q, u, 'confirmer');
  res.json({ message: parti ? 'Compte créé. Ouvre le lien reçu par e-mail pour l’activer (regarde aussi les spams).' : 'Compte créé, mais l’e-mail n’est pas parti. Réessaie de te connecter dans quelques minutes.' });
}));

app.post('/api/login', h(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase().slice(0, 200);
  // En 15 minutes : 8 essais ratés sur un compte, ou 50 depuis la même connexion, et on bloque.
  const ip = 'ip:' + visiteur(req);
  if (await essais(email) >= 8 || await essais(ip) >= 50) return bad(res, 'Trop d’essais. Réessaie dans 15 minutes.', 429);
  const [u] = await q('SELECT id,email,email_ok,password_hash FROM users WHERE email=$1', [email]);
  if (u && await bcrypt.compare(String(req.body.password || ''), u.password_hash)) {
    await q('DELETE FROM login_fails WHERE email=$1', [email]);
    if (!u.email_ok && compte.actif) {
      await compte.envoyerLien(q, u, 'confirmer');
      return bad(res, 'Confirme d’abord ton adresse : ouvre le lien reçu par e-mail (regarde aussi les spams).', 403);
    }
    return res.json(token(u));
  }
  await noterEssai(email);
  await noterEssai(ip);
  bad(res, 'E-mail ou mot de passe incorrect.', 401);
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
  if (await paiements.bloque(req.user)) {
    return res.json({ bloque: true, user: { id, name, email, is_admin }, offre: (await paiements.offres()).inscription });
  }
  await jugerEnAttente(id);
  const st = await state(id);
  res.json({
    user: { id, name, email, is_admin, photo, numero: memberNumber(req.user) },
    price: PRICE,
    ...st,
    premium: await paiements.premium(req.user),
    offresPremium: (await paiements.offres()).premium,
    aReviser: await memoire.aReviser(id),
    days: days.map(d => ({ day: d.day, phase: d.phase, title: d.title, detailed: !!d.detailed, open: canOpen(d, st) })),
    projectsList: PROJECTS,
    prerequis: PREREQUIS,
    criteres: criteresProjets,
    activite: (await q('SELECT done_at FROM progress WHERE user_id=$1', [id])).map(r => r.done_at),
    suite: await suiteDe(id, st),
    projects: await q('SELECT slug,status,code,note FROM projects WHERE user_id=$1', [id]),
    certificates: await q('SELECT id,title,issued_at FROM certificates WHERE user_id=$1 ORDER BY issued_at', [id]),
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
    if (!st.done.includes(d.day)) await memoire.quizRate(req.user.id, d, faux, answers);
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
    rapport.bilan = await memoire.bilan(req.user.id, 'jour-' + d.day);
  } else await memoire.echec(req.user.id, 'jour-' + d.day, d.lang, rapport.criteres);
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
// Le serveur juge seul : il vérifie, enregistre le verdict et délivre le certificat. Personne n'a à relire.
async function juger(uid, slug, code) {
  const carte = slug === 'carte-membre';
  const rapport = await verifier({
    code,
    depart: carte ? atelier.starter : '',
    checks: carte ? atelier.steps.flatMap(s => s.checks) : criteresProjets[slug],
    lang: 'html',
  });
  // Un projet personnel ne peut pas être la copie de celui d'un autre (les cartes suivent toutes le même modèle).
  if (rapport.ok && !carte) {
    const [copie] = await q(`SELECT 1 FROM projects WHERE slug=$1 AND user_id<>$2 AND status='valide'
      AND lower(regexp_replace(code, '\\s+', '', 'g'))=$3 LIMIT 1`, [slug, uid, code.replace(/\s+/g, '').toLowerCase()]);
    if (copie) {
      rapport.ok = false;
      rapport.criteres.push({ titre: 'Ce projet est identique à celui d’un autre membre', ok: false, conseil: 'Écris le tien : ton nom, tes textes, tes couleurs, tes fonctions.' });
    }
  }
  rapport.criteres.sort((a, b) => a.ok - b.ok); // ce qui manque d'abord
  const note = rapport.ok ? null : rapport.criteres.filter(c => !c.ok)
    .map(c => c.conseil && !c.ligne ? `${c.titre} → ${c.conseil}` : c.titre).join('\n').slice(0, 4000);
  await q(`INSERT INTO projects(user_id,slug,code,status,note) VALUES($1,$2,$3,$4,$5)
    ON CONFLICT(user_id,slug) DO UPDATE SET code=$3, status=$4, note=$5`, [uid, slug, code, rapport.ok ? 'valide' : 'a_revoir', note]);
  if (rapport.ok) {
    await certify(uid);
    rapport.bilan = await memoire.bilan(uid, 'projet-' + slug);
  } else await memoire.echec(uid, 'projet-' + slug, 'html', rapport.criteres);
  return rapport;
}
// Projets envoyés avant la validation automatique et restés « en relecture » : jugés à la prochaine visite.
async function jugerEnAttente(uid) {
  for (const p of await q("SELECT slug,code FROM projects WHERE user_id=$1 AND status='soumis'", [uid])) {
    if (Object.hasOwn(PROJECTS, p.slug)) await juger(uid, p.slug, p.code).catch(e => console.error(e));
  }
}
app.post('/api/projects/:slug', auth(async (req, res) => {
  const { slug } = req.params;
  const code = String(req.body.code || '').slice(0, 100000);
  if (!Object.hasOwn(PROJECTS, slug) || code.trim().length < 50) return bad(res, 'Projet inconnu ou code trop court.');
  const { done } = await state(req.user.id);
  if (done.length < PREREQUIS[slug]) return bad(res, `Ce projet s’ouvre après ${PREREQUIS[slug]} jours validés.`, 403);
  const [ancien] = await q('SELECT status FROM projects WHERE user_id=$1 AND slug=$2', [req.user.id, slug]);
  if (ancien?.status === 'valide') return bad(res, 'Ce projet est déjà validé.');
  res.json(await juger(req.user.id, slug, code));
}));

/* ---------- paiement ---------- */
app.post('/api/pay/:level', auth(async (req, res) => {
  const i = Number(req.params.level);
  const st = await state(req.user.id);
  if (!st.levels[i] || st.levels[i].open) return bad(res, 'Ce niveau est déjà ouvert ou n’existe pas.');
  if (!saspay.configured() || !APP_URL) return bad(res, 'Le paiement n’est pas encore activé.', 503);
  const c = await saspay.createCheckout({
    amount: PRICE,
    description: 'Code Master Academy, niveau ' + (i + 1),
    email: req.user.email,
    name: req.user.name,
    returnUrl: APP_URL.replace(/\/$/, '') + '/?paiement=retour',
  });
  const url = new URL(c.checkout_url);
  if (url.protocol !== 'https:' || !url.hostname.endsWith('.saspay.me')) throw new Error('Adresse de paiement inattendue : ' + url);
  await q('INSERT INTO payments(tx_id,user_id,level,amount) VALUES($1,$2,$3,$4)', [c.id, req.user.id, i, PRICE]);
  res.json({ url: url.href });
}));

app.post('/api/pay-check', auth(async (req, res) => {
  if (!saspay.configured()) return res.json({ paid: 0, pending: 0 });
  const paid = await settle(await q(`SELECT tx_id FROM payments WHERE user_id=$1 AND ${PENDING} ORDER BY created_at DESC LIMIT 5`, [req.user.id]));
  const [{ n }] = await q(`SELECT count(*)::int n FROM payments WHERE user_id=$1 AND ${PENDING}`, [req.user.id]);
  res.json({ paid, pending: n });
}));

/* ---------- diplômés ---------- */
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
  res.json(await q(`SELECT u.name,u.email,u.lien FROM users u WHERE u.contact_ok AND ${DIPLOME} ORDER BY u.name`));
}));

/* ---------- vérification publique ---------- */
app.get('/api/verify/:id', h(async (req, res) => {
  if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) return bad(res, 'Ce code de vérification n’est pas valide.');
  const [c] = await q(`SELECT u.id,u.name,u.created_at,c.title,c.issued_at
    FROM certificates c JOIN users u ON u.id=c.user_id WHERE c.id=$1`, [req.params.id]);
  if (!c) return bad(res, 'Aucun certificat ne correspond à ce code.', 404);
  res.json({ name: c.name, title: c.title, issued_at: c.issued_at, numero: memberNumber(c) });
}));

compte.routes(app, { q, h, bad, bcrypt });
memoire.routes(app, { h, bad, auth, jourOuvert });
anatomies.routes(app, { bad, auth, days, niveaux: phases, paiements });
paiements.routes(app, { h, bad, admin });
vocabulaire.routes(app, { q, h, bad, auth, admin });
app.get('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id))));
app.post('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id, req.body.action))));
app.use('/api', (req, res) => bad(res, 'Route inconnue.', 404));
app.use((err, req, res, next) => {
  if (!err.status || err.status >= 500) console.error(err);
  bad(res, err.status && err.status < 500 ? 'Requête illisible.' : 'Erreur serveur', err.status || 500);
});

if (require.main === module) app.listen(PORT, () => console.log('http://localhost:' + PORT));
module.exports = app;
