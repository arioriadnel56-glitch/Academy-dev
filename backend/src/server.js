const compte = require('./compte');
const { comparerExecution } = require('./executer');
const DOSSIERS = { 3: ['index.html', 'style.css', 'script.js'] };
// 2 heures par jour (heure du Bénin), avec pause.
async function chrono(uid, action) {
  const ligne = "user_id=$1 AND jour=(now() AT TIME ZONE 'Africa/Porto-Novo')::date";
  await q("INSERT INTO seances(user_id,jour) VALUES($1,(now() AT TIME ZONE 'Africa/Porto-Novo')::date) ON CONFLICT DO NOTHING", [uid]);
  const reste = 'GREATEST(0, restant - COALESCE(EXTRACT(EPOCH FROM now()-reprise),0))::int';
  if (action === 'pause') await q(`UPDATE seances SET restant=${reste}, reprise=NULL WHERE ${ligne} AND reprise IS NOT NULL`, [uid]);
  if (action === 'reprendre') await q(`UPDATE seances SET reprise=now() WHERE ${ligne} AND reprise IS NULL`, [uid]);
  const [c] = await q(`SELECT ${reste} AS reste, reprise IS NULL AS pause FROM seances WHERE ${ligne}`, [uid]);
  return c;
}
const { corriger, sansCommentaires } = require('./correction');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const { Pool } = require('pg');

const saspay = require('./saspay');
const lessons = require('../data/lecons');
const atelier = require('../data/atelier');
const { passes } = require('../public/verifications');

const { DATABASE_URL, JWT_SECRET, APP_URL, SASPAY_WEBHOOK_SECRET, PORT = 4310 } = process.env;
if (!DATABASE_URL || !JWT_SECRET) throw new Error('DATABASE_URL et JWT_SECRET requis (.env)');
const PRICE = Number(process.env.LEVEL_PRICE_XOF || 1000);

const db = new Pool({ connectionString: DATABASE_URL, max: 3 });
const q = async (sql, params) => (await db.query(sql, params)).rows;

// Un jour = le programme des 90 jours + son cours détaillé quand il existe.
const rawDays = Array.isArray(require('../data/curriculum_90_days.json')?.days)
  ? require('../data/curriculum_90_days.json').days
  : [];

const days = rawDays.map(d => {
  const lesson = lessons?.[d.day];
  if (lesson) {
    return {
      ...d,
      ...lesson,
      questions: Array.isArray(lesson.questions) ? lesson.questions : [],
      code: typeof (lesson.code ?? d.code) === 'string'
        ? String(lesson.code ?? d.code).replace(/\\n/g, '\n')
        : '',
      detailed: true,
    };
  }
  const hasQuiz = d && (d.quiz !== undefined || Array.isArray(d.answers) || d.correct !== undefined);
  return {
    ...d,
    questions: hasQuiz ? [[d.quiz, Array.isArray(d.answers) ? d.answers : [], d.correct]] : [],
    code: typeof d.code === 'string' ? d.code.replace(/\\n/g, '\n') : '',
  };
});

const phases = [...new Set(days.map(d => d.phase).filter(Boolean))];
const PROJECTS = {
  'carte-membre': 'Ma carte de développeur',
  portfolio: 'Mon portfolio',
  application: 'Mon application finale',
};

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
const token = id => ({ token: jwt.sign({ id }, JWT_SECRET, { expiresIn: '7d' }) });
const memberNumber = u => 'CMA-' + new Date(u.created_at).getFullYear() + '-' + String(u.id).padStart(4, '0');

const auth = f => h(async (req, res) => {
  let id;
  try {
    id = jwt.verify((req.headers.authorization || '').slice(7), JWT_SECRET).id;
  } catch {
    return bad(res, 'Connecte-toi pour continuer.', 401);
  }
  const [u] = await q('SELECT id,name,email,is_admin,photo,created_at FROM users WHERE id=$1', [id]);
  if (!u) return bad(res, 'Compte introuvable.', 401);
  req.user = u;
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

app.use(express.json({ limit: '250kb' }), express.static(path.join(__dirname, '../public')));

/* ---------- comptes ---------- */
app.post('/api/register', h(async (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 80);
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  if (name.length < 2) return bad(res, 'Écris ton nom complet.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'Cette adresse e-mail n’est pas valide.');
  if (password.length < 8) return bad(res, 'Le mot de passe doit avoir au moins 8 caractères.');
  const [u] = await q('INSERT INTO users(name,email,password_hash,email_ok) VALUES($1,$2,$3,$4) ON CONFLICT DO NOTHING RETURNING id,email',
    [name, email, await bcrypt.hash(password, 12), !compte.actif]);
  if (!u) return bad(res, 'Un compte existe déjà avec cet e-mail. Connecte-toi.');
  if (!compte.actif) return res.json(token(u.id));
  const parti = await compte.envoyerLien(q, u, 'confirmer');
  res.json({ message: parti ? 'Compte créé. Ouvre le lien reçu par e-mail pour l’activer (regarde aussi les spams).' : 'Compte créé, mais l’e-mail n’est pas parti. Réessaie de te connecter dans quelques minutes.' });
}));

app.post('/api/login', h(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  // 8 essais ratés en 15 minutes : on bloque.
  const [{ n }] = await q("SELECT count(*)::int n FROM login_fails WHERE email=$1 AND at > now() - interval '15 minutes'", [email]);
  if (n >= 8) return bad(res, 'Trop d’essais. Réessaie dans 15 minutes.', 429);
  const [u] = await q('SELECT id,email,email_ok,password_hash FROM users WHERE email=$1', [email]);
  if (u && await bcrypt.compare(String(req.body.password || ''), u.password_hash)) {
    await q('DELETE FROM login_fails WHERE email=$1', [email]);
    if (!u.email_ok && compte.actif) {
      await compte.envoyerLien(q, u, 'confirmer');
      return bad(res, 'Confirme d’abord ton adresse : ouvre le lien reçu par e-mail (regarde aussi les spams).', 403);
    }
    return res.json(token(u.id));
  }
  await q('INSERT INTO login_fails(email) VALUES($1)', [email]);
  bad(res, 'E-mail ou mot de passe incorrect.', 401);
}));

app.get('/api/me', auth(async (req, res) => {
  const { id, name, email, is_admin, photo } = req.user;
  const st = await state(id);
  res.json({
    user: { id, name, email, is_admin, photo, numero: memberNumber(req.user) },
    price: PRICE,
    ...st,
    days: days.map(d => ({ day: d.day, phase: d.phase, title: d.title, detailed: !!d.detailed, open: canOpen(d, st) })),
    projectsList: PROJECTS,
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

/* ---------- leçons ---------- */
app.get('/api/days/:day', auth(async (req, res) => {
  const d = days.find(x => x.day === Number(req.params.day));
  if (!d) return bad(res, 'Ce jour n’existe pas.', 404);
  const st = await state(req.user.id);
  if (!canOpen(d, st)) return bad(res, 'Ce jour est encore verrouillé. Valide le précédent.', 403);
  const done = st.done.includes(d.day);
  const [saved] = await q('SELECT code FROM progress WHERE user_id=$1 AND day=$2', [req.user.id, d.day]);
  const { correct, solution, quiz, answers, questions = [], ...pub } = d;
  const safeQuestions = Array.isArray(questions)
    ? questions
        .filter(item => Array.isArray(item))
        .map(([question, choices]) => [question ?? '', Array.isArray(choices) ? choices : []])
    : [];

  res.json({
    ...pub,
    done,
    saved: saved?.code,
    questions: safeQuestions,
  });
}));

app.post('/api/days/:day', auth(async (req, res) => {
  const d = days.find(x => x.day === Number(req.params.day));
  if (!d) return bad(res, 'Ce jour n’existe pas.', 404);
  if (!canOpen(d, await state(req.user.id))) return bad(res, 'Ce jour est encore verrouillé.');
  const code = String(req.body.code || '').slice(0, 60000);
  const answers = Array.isArray(req.body.answers) ? req.body.answers : [];

  const qList = Array.isArray(d.questions) ? d.questions.filter(Array.isArray) : [];
  const wrong = qList.findIndex(([, , good], i) => good !== undefined && answers[i] !== good);
  if (wrong >= 0) return bad(res, `Question ${wrong + 1} : ce n’est pas la bonne réponse. Relis le cours.`);

  // Sans correction, rien ne peut être vérifié : le jour n'est pas validable.
  const modele = lessons?.[d.day]?.solution;
  const temps = await chrono(req.user.id);
  if (temps.reste <= 0) return bad(res, 'Les 2 heures d’aujourd’hui sont écoulées. À demain !');
  if (temps.pause) return bad(res, 'Le chrono est en pause : appuie sur Reprendre pour valider.');
  const fichiers = DOSSIERS[d.day];
  if (fichiers && !fichiers.every(f => [].concat(req.body.fichiers || []).includes(f))) {
    return bad(res, 'Ajoute les fichiers de ton dossier : ' + fichiers.join(', '));
  }
  if (!modele) {
    if (String(code).trim().length < 80) return bad(res, 'Travail trop court pour être relu.');
    await q("INSERT INTO projects(user_id,slug,code) VALUES($1,$2,$3) ON CONFLICT(user_id,slug) DO UPDATE SET code=$3,status='soumis'", [req.user.id, 'jour-' + d.day, code]);
    return bad(res, 'Travail envoyé. Ce jour sera validé après la relecture du formateur.');
  }
  const refus = corriger(code, modele);
  if (refus) return bad(res, refus);
  const plantage = await comparerExecution(code, modele);
  if (plantage) return bad(res, plantage);
  if (d.checks) {
    const missing = d.checks.find(c => !passes(c, sansCommentaires(code)));
    if (missing) return bad(res, 'Exercice incomplet : ' + missing[0]);
  } else if (!code.trim() || code.replace(/\r/g, '').trim() === String(d.code || '').trim()) {
    return bad(res, 'Modifie le code pour faire l’exercice.');
  }

  await q('INSERT INTO progress(user_id,day,code) VALUES($1,$2,$3) ON CONFLICT(user_id,day) DO UPDATE SET code=$3',
    [req.user.id, d.day, code]);
  await certify(req.user.id);
  res.json({ ok: true });
}));

/* ---------- projets ---------- */
app.post('/api/projects/:slug', auth(async (req, res) => {
  const { slug } = req.params;
  const code = String(req.body.code || '').slice(0, 100000);
  if (!Object.hasOwn(PROJECTS, slug) || code.trim().length < 50) return bad(res, 'Projet inconnu ou code trop court.');
  if (slug === 'carte-membre') {
    for (const [i, step] of atelier.steps.entries()) {
      const missing = step.checks.find(c => !passes(c, sansCommentaires(code)));
      if (missing) return bad(res, `Étape ${i + 1} à terminer : ${missing[0]}`);
    }
  }
  const saved = await q(`INSERT INTO projects(user_id,slug,code) VALUES($1,$2,$3)
    ON CONFLICT(user_id,slug) DO UPDATE SET code=$3, status='soumis', note=NULL
    WHERE projects.status<>'valide' RETURNING slug`, [req.user.id, slug, code]);
  saved.length ? res.json({ ok: true }) : bad(res, 'Ce projet est déjà validé.');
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
  res.json(await q(`SELECT u.name,u.email,u.lien FROM users u WHERE u.contact_ok AND ${DIPLOME} ORDER BY u.name`));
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
  res.json({ name: c.name, title: c.title, issued_at: c.issued_at, numero: memberNumber(c) });
}));

compte.routes(app, { q, h, bad, bcrypt });
app.get('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id))));
app.post('/api/chrono', auth(async (req, res) => res.json(await chrono(req.user.id, req.body.action))));
app.use('/api', (req, res) => bad(res, 'Route inconnue.', 404));
app.use((err, req, res, next) => {
  if (!err.status || err.status >= 500) console.error(err);
  bad(res, err.status && err.status < 500 ? 'Requête illisible.' : 'Erreur serveur', err.status || 500);
});

if (require.main === module) app.listen(PORT, () => console.log('http://localhost:' + PORT));
module.exports = app;
