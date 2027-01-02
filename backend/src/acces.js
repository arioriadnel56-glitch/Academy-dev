// Réglages de l'administrateur : inscriptions, premium, fonctionnalités et paiement en ligne.
const compte = require('./compte');

const FONCTIONS = {
  atelier: 'Atelier carte', projets: 'Projets', erreurs: 'Erreurs', memoire: 'Mémoire',
  certificats: 'Certificats', github: 'Atelier GitHub', meilleurs: 'Meilleurs', dictionnaire: 'Dictionnaire',
};
const ETATS = ['tous', 'premium', 'ferme'];
const DUREES = [0, 1, 3, 12]; // en mois ; 0 = sans date de fin
const DEFAUT = { inscriptions: true, paiement: false, contact: '', groupe: '', fraisDepuis: '', lienInscription: '', prixInscription: 0, lienPremium: '', prixPremium: 0, joursPremium: 30 };

// La base se met à jour toute seule au premier appel (rien à exécuter dans Neon).
const MIGRATION = [
  'CREATE TABLE IF NOT EXISTS reglages(cle TEXT PRIMARY KEY, valeur TEXT NOT NULL)',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS premium BOOLEAN NOT NULL DEFAULT false',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_fin TIMESTAMPTZ',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS premium_demande TIMESTAMPTZ',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS secours_hash TEXT',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS mdp_demande TIMESTAMPTZ',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS mdp_code_hash TEXT',
  'ALTER TABLE users ADD COLUMN IF NOT EXISTS mdp_code_fin TIMESTAMPTZ',
  'CREATE TABLE IF NOT EXISTS erreurs(user_id INT REFERENCES users(id) ON DELETE CASCADE, source TEXT NOT NULL, cle TEXT NOT NULL, cause TEXT NOT NULL, langue TEXT, titre TEXT, avant TEXT, apres TEXT, conseil TEXT, fois INT NOT NULL DEFAULT 1, derniere TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY(user_id,source,cle))',
  'CREATE TABLE IF NOT EXISTS essais(user_id INT REFERENCES users(id) ON DELETE CASCADE, source TEXT NOT NULL, n INT NOT NULL DEFAULT 0, PRIMARY KEY(user_id,source))',
  'CREATE TABLE IF NOT EXISTS revisions(user_id INT REFERENCES users(id) ON DELETE CASCADE, cle TEXT NOT NULL, palier INT NOT NULL DEFAULT 0, revoir TIMESTAMPTZ NOT NULL DEFAULT now(), note TEXT, PRIMARY KEY(user_id,cle))',
  'CREATE TABLE IF NOT EXISTS github_comptes(user_id INT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, login TEXT NOT NULL, jeton TEXT NOT NULL)',
  'CREATE TABLE IF NOT EXISTS missions(user_id INT REFERENCES users(id) ON DELETE CASCADE, jour INT NOT NULL, contenu TEXT NOT NULL, fait_le TIMESTAMPTZ NOT NULL DEFAULT now(), PRIMARY KEY(user_id,jour))',
  'ALTER TABLE github_comptes ADD COLUMN IF NOT EXISTS github_id BIGINT',
  "CREATE TABLE IF NOT EXISTS offres(code TEXT PRIMARY KEY, lien TEXT NOT NULL DEFAULT '', prix TEXT NOT NULL DEFAULT '', plan TEXT NOT NULL DEFAULT '', jours INT NOT NULL DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS ventes(ref TEXT PRIMARY KEY, email TEXT NOT NULL, email_achat TEXT NOT NULL, offre TEXT, plan_id TEXT, plan_nom TEXT, etape_id TEXT, message_id TEXT, statut TEXT NOT NULL DEFAULT 'active', source TEXT NOT NULL DEFAULT 'systemeio', cree TIMESTAMPTZ NOT NULL DEFAULT now(), expire TIMESTAMPTZ)",
  "CREATE TABLE IF NOT EXISTS webhook_messages(id TEXT PRIMARY KEY, cree TIMESTAMPTZ NOT NULL DEFAULT now())",
];

const premiumActif = u => !!u?.premium && (!u.premium_fin || new Date(u.premium_fin) > new Date());

// « ok » si ce membre peut s'en servir, sinon pourquoi : « premium » ou « ferme ».
function etatPour(reglages, user, nom) {
  const etat = reglages.fonctions[nom] || 'tous';
  if (user.is_admin || etat === 'tous' || (etat === 'premium' && premiumActif(user))) return 'ok';
  return etat;
}
const droits = (reglages, user) => Object.fromEntries(Object.keys(FONCTIONS).map(k => [k, etatPour(reglages, user, k)]));

// Ce que la base doit contenir pour que tout fonctionne.
const COLONNES = {
  users: ['premium', 'premium_fin', 'premium_demande', 'secours_hash', 'mdp_demande', 'mdp_code_hash', 'mdp_code_fin'],
  reglages: ['cle', 'valeur'],
  erreurs: ['user_id', 'source', 'cle', 'cause', 'langue', 'titre', 'avant', 'apres', 'conseil', 'fois', 'derniere'],
  essais: ['user_id', 'source', 'n'],
  revisions: ['user_id', 'cle', 'palier', 'revoir', 'note'],
  github_comptes: ['user_id', 'login', 'jeton', 'github_id'],
  missions: ['user_id', 'jour', 'contenu', 'fait_le'],
  offres: ['code', 'lien', 'prix', 'plan', 'jours'],
  ventes: ['ref', 'email', 'email_achat', 'offre', 'plan_id', 'plan_nom', 'etape_id', 'message_id', 'statut', 'source', 'cree', 'expire'],
  webhook_messages: ['id', 'cree'],
};

function creerAcces({ db }) {
  const q = async (sql, params) => (await db.query(sql, params)).rows;

  let pret;
  const migrer = () => pret ||= (async () => {
    const colonnes = await q('SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = current_schema()');
    const de = table => colonnes.filter(c => c.table_name === table).map(c => c.column_name);
    const absentes = table => COLONNES[table].some(c => !de(table).includes(c));
    if (!Object.keys(COLONNES).some(absentes)) return;
    // Une ancienne table d'une autre forme bloquerait la Mémoire : on la met de côté sans rien effacer.
    const anciennes = ['erreurs', 'essais', 'revisions', 'missions', 'github_comptes', 'offres', 'ventes', 'webhook_messages']
      .filter(t => de(t).length && COLONNES[t].some(c => c !== 'github_id' && !de(t).includes(c)));
    const client = await db.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_xact_lock(774411)');
      for (const t of anciennes) await client.query(`ALTER TABLE ${t} RENAME TO ${t}_ancien_${Date.now()}`);
      for (const sql of MIGRATION) await client.query(sql);
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK').catch(() => {});
      throw e;
    } finally { client.release(); }
  })().catch(e => { pret = null; throw e; });

  async function lire() {
    const [r] = await q("SELECT valeur FROM reglages WHERE cle='general'");
    let v = {};
    try { v = JSON.parse(r?.valeur || '{}'); } catch { /* réglage illisible : valeurs par défaut */ }
    return { ...DEFAUT, ...v, fonctions: { ...v.fonctions } };
  }
  const ecrire = reglages => q(`INSERT INTO reglages(cle,valeur) VALUES('general',$1)
    ON CONFLICT(cle) DO UPDATE SET valeur=$1`, [JSON.stringify(reglages)]);

  const peut = async (user, nom) => etatPour(await lire(), user, nom) === 'ok';

  // Le serveur refuse lui-même : cacher un bouton ne suffit pas.
  function garder(app, { bad, auth }) {
    const garde = nom => (req, res, next) => {
      const fonction = typeof nom === 'function' ? nom(req) : nom;
      if (!fonction) return next();
      return auth(async () => {
        const etat = etatPour(await lire(), req.user, fonction);
        if (etat === 'ok') return next();
        bad(res, etat === 'premium' ? 'Cette fonctionnalité est réservée aux membres premium.' : 'Cette fonctionnalité est désactivée pour le moment.', 403);
      })(req, res);
    };
    app.all('/api/projects/:slug', garde(req => req.params.slug === 'carte-membre' ? 'atelier' : 'projets'));
    app.all('/api/espaces/:cle', garde(req => req.params.cle === 'carte' ? 'atelier' : req.params.cle.startsWith('projet-') ? 'projets' : null));
    // Les erreurs continuent d'être notées pendant les leçons, même si la page Mémoire est réservée.
    app.use('/api/memoire', garde(req => req.path.toLowerCase().startsWith('/execution/') ? null : 'memoire'));
    app.use('/api/vocab', garde('dictionnaire'));
    app.use('/api/leaders', garde('meilleurs'));
    app.use('/api/github', garde(req => (/^\/(connexion|lier)/i.test(req.path) ? null : 'github')));
  }

  function routes(app, { h, bad, auth, admin, bcrypt, numero, paiementPossible }) {
    app.get('/api/public', h(async (req, res) => {
      const r = await lire();
      res.json({ inscriptions: r.inscriptions, contact: r.contact, github: !!(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET && process.env.APP_URL) });
    }));

    app.post('/api/premium/demande', auth(async (req, res) => {
      if (!premiumActif(req.user)) await q('UPDATE users SET premium_demande=now() WHERE id=$1', [req.user.id]);
      const { contact } = await lire();
      res.json({ ok: true, contact });
    }));

    /* ---------- réservé à l'administrateur ---------- */
    const CHAMPS = 'id,name,email,is_admin,created_at,premium,premium_fin,premium_demande,mdp_demande';
    const fiche = u => ({
      id: u.id, name: u.name, email: u.email, admin: u.is_admin, numero: numero(u),
      premium: premiumActif(u), premium_fin: u.premium_fin, premium_demande: u.premium_demande, mdp_demande: u.mdp_demande,
    });
    const membre = (req, res) => {
      const id = Number(req.body.user_id);
      if (Number.isInteger(id) && id > 0 && id < 2147483647) return id;
      bad(res, 'Membre inconnu.', 404);
      return null;
    };
    async function tableau(res) {
      const reglages = await lire();
      const demandes = await q(`SELECT ${CHAMPS} FROM users WHERE premium_demande IS NOT NULL OR mdp_demande IS NOT NULL
        ORDER BY LEAST(COALESCE(premium_demande,'infinity'), COALESCE(mdp_demande,'infinity')) LIMIT 100`);
      const [comptes] = await q(`SELECT count(*)::int total,
        count(*) FILTER (WHERE premium AND (premium_fin IS NULL OR premium_fin > now()))::int premium FROM users`);
      res.json({ reglages, fonctions: FONCTIONS, demandes: demandes.map(fiche), comptes, paiementPossible });
    }
    app.get('/api/admin/reglages', admin(async (req, res) => tableau(res)));

    app.post('/api/admin/reglages', admin(async (req, res) => {
      const r = await lire(), c = req.body;
      if (typeof c.inscriptions === 'boolean') r.inscriptions = c.inscriptions;
      if (typeof c.paiement === 'boolean') r.paiement = c.paiement;
      if (typeof c.contact === 'string') r.contact = c.contact.trim().slice(0, 200);
      if (c.liens) {
        const l = c.liens, lien = v => String(v || '').trim().slice(0, 300), entier = v => Math.floor(Number(v) || 0);
        const inscription = lien(l.lienInscription), premium = lien(l.lienPremium);
        const prixI = entier(l.prixInscription), prixP = entier(l.prixPremium), jours = entier(l.joursPremium) || 30;
        if ([inscription, premium].some(x => x && !/^https:\/\/([\w-]+\.)*saspay\.me\/[^\s"'<>]*$/.test(x))) return bad(res, 'Colle un lien de paiement SasPay (https://…saspay.me/…).');
        if ((inscription && prixI < 100) || (premium && prixP < 100)) return bad(res, 'Indique le prix exact de chaque lien, en FCFA.');
        if (inscription && premium && prixI === prixP) return bad(res, 'Les deux prix doivent être différents : c’est ce qui distingue les paiements.');
        if (jours < 1 || jours > 3660) return bad(res, 'La durée du premium va de 1 à 3660 jours.');
        if ((inscription || premium) && !process.env.SASPAY_WEBHOOK_SECRET) return bad(res, 'Ajoute d’abord SASPAY_WEBHOOK_SECRET dans Vercel : sans lui, aucun paiement ne serait reconnu.');
        Object.assign(r, { lienInscription: inscription, prixInscription: prixI, lienPremium: premium, prixPremium: prixP, joursPremium: jours });
        // La date de la première activation reste : les membres inscrits avant sont dispensés.
        if (inscription && !r.fraisDepuis) r.fraisDepuis = new Date().toISOString();
      }
      if (typeof c.groupe === 'string') {
        const lien = c.groupe.trim().slice(0, 200);
        if (lien && !/^https:\/\/chat\.whatsapp\.com\/[\w?=&-]+$/.test(lien)) return bad(res, 'Colle le lien d’invitation WhatsApp : https://chat.whatsapp.com/…');
        r.groupe = lien;
      }
      for (const [nom, etat] of Object.entries(c.fonctions || {})) {
        if (Object.hasOwn(FONCTIONS, nom) && ETATS.includes(etat)) r.fonctions[nom] = etat;
      }
      await ecrire(r);
      await tableau(res);
    }));

    app.get('/api/admin/membres', admin(async (req, res) => {
      const cherche = '%' + String(req.query.q || '').trim().slice(0, 80).replace(/[\\%_]/g, '\\$&') + '%';
      const rows = await q(`SELECT ${CHAMPS} FROM users WHERE name ILIKE $1 OR email ILIKE $1 ORDER BY created_at DESC LIMIT 30`, [cherche]);
      res.json(rows.map(fiche));
    }));

    // Activer, prolonger ou retirer le premium d'un membre.
    app.post('/api/admin/premium', admin(async (req, res) => {
      const id = membre(req, res);
      if (!id) return;
      const actif = req.body.actif === true, mois = Number(req.body.duree || 0);
      if (actif && !DUREES.includes(mois)) return bad(res, 'Choisis une durée.');
      const [u] = await q(`UPDATE users SET premium=$2, premium_demande=NULL,
        premium_fin=CASE WHEN $2 AND $3::int > 0 THEN now() + make_interval(months => $3::int) END WHERE id=$1 RETURNING ${CHAMPS}`, [id, actif, mois]);
      if (!u) return bad(res, 'Membre inconnu.', 404);
      res.json(fiche(u));
    }));

    // Code de mot de passe à remettre en main propre : affiché une seule fois, valable 24 heures.
    app.post('/api/admin/code', admin(async (req, res) => {
      const id = membre(req, res);
      if (!id) return;
      const code = compte.nouveauCode(8);
      const [u] = await q(`UPDATE users SET mdp_code_hash=$2, mdp_code_fin=now() + interval '24 hours', mdp_demande=NULL
        WHERE id=$1 RETURNING name,email`, [id, await bcrypt.hash(code, 10)]);
      if (!u) return bad(res, 'Membre inconnu.', 404);
      res.json({ code: compte.formater(code), name: u.name, email: u.email, envoiPret: require('./courriel').pret() });
    }));

    // Envoi demandé par l'administrateur. Seul le code en cours de ce membre peut partir.
    app.post('/api/admin/envoyer-code', admin(async (req, res) => {
      const id = membre(req, res);
      if (!id) return;
      const courriel = require('./courriel');
      if (!courriel.pret()) return bad(res, 'Ajoute GMAIL_USER et GMAIL_APP_PASSWORD dans Vercel.', 503);
      const [u] = await q('SELECT name,email,mdp_code_hash, mdp_code_fin > now() AS valable FROM users WHERE id=$1', [id]);
      const code = compte.normaliser(req.body.code);
      if (!u?.valable || !await bcrypt.compare(code, u.mdp_code_hash)) return bad(res, 'Ce code n’est plus valable. Génères-en un nouveau.');
      try {
        await courriel.envoyerCode({ email: u.email, nom: u.name, code: compte.formater(code) });
      } catch (e) {
        console.error('E-mail non envoyé :', e.message);
        return bad(res, 'L’e-mail n’est pas parti. Vérifie le mot de passe d’application Gmail, ou copie le code.', 502);
      }
      res.json({ ok: true });
    }));

    app.post('/api/admin/ignorer', admin(async (req, res) => {
      const id = membre(req, res);
      if (!id) return;
      await q(`UPDATE users SET ${req.body.type === 'mdp' ? 'mdp_demande' : 'premium_demande'}=NULL WHERE id=$1`, [id]);
      res.json({ ok: true });
    }));
  }

  return { migrer, lire, peut, garder, routes };
}

module.exports = { creerAcces, premiumActif, etatPour, droits, FONCTIONS };
