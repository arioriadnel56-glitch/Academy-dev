// Envoi d'un projet validé sur le GitHub de l'élève. Le jeton GitHub reste chiffré sur le serveur.
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const DEPOTS = {
  'carte-membre': { nom: 'cma-carte-developpeur', espace: 'carte', titre: 'Ma carte de développeur' },
  portfolio: { nom: 'cma-portfolio', espace: 'projet-portfolio', titre: 'Mon portfolio' },
  application: { nom: 'cma-application', espace: 'projet-application', titre: 'Mon application finale' },
};
const MARQUE = 'Projet réalisé avec Code Master Academy';

function routes(app, { q, h, bad, auth, secret, appUrl, session, env = process.env }) {
  const { GITHUB_CLIENT_ID: id, GITHUB_CLIENT_SECRET: cleApp } = env;
  const pret = !!(id && cleApp && appUrl);
  const retour = () => appUrl.replace(/\/$/, '') + '/?gh=1';
  // Clé distincte de celle des sessions : un « state » ne doit jamais servir à se connecter.
  const cleEtat = secret + ':github';
  const cle = crypto.createHash('sha256').update('github:' + secret).digest();
  const chiffrer = t => {
    const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', cle, iv);
    const d = Buffer.concat([c.update(t, 'utf8'), c.final()]);
    return Buffer.concat([iv, c.getAuthTag(), d]).toString('base64');
  };
  const dechiffrer = s => {
    const b = Buffer.from(s, 'base64'), c = crypto.createDecipheriv('aes-256-gcm', cle, b.subarray(0, 12));
    c.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([c.update(b.subarray(28)), c.final()]).toString('utf8');
  };

  const api = async (jeton, chemin, methode = 'GET', corps) => {
    const r = await fetch('https://api.github.com' + chemin, {
      method: methode,
      headers: { Authorization: 'Bearer ' + jeton, Accept: 'application/vnd.github+json', 'User-Agent': 'code-master-academy' },
      body: corps && JSON.stringify(corps),
      signal: AbortSignal.timeout(15000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(`GitHub ${r.status} ${methode} ${chemin} : ${j.message || ''}`), { github: r.status });
    return j;
  };

  app.get('/api/github/etat', auth(async (req, res) => {
    const [c] = await q('SELECT login FROM github_comptes WHERE user_id=$1', [req.user.id]);
    const faits = (await q("SELECT slug FROM projects WHERE user_id=$1 AND status='valide'", [req.user.id])).map(r => r.slug);
    res.json({ pret, login: c?.login || null, projets: Object.entries(DEPOTS).map(([slug, d]) => ({ slug, titre: d.titre, depot: d.nom, valide: faits.includes(slug) })) });
  }));

  const pageGitHub = state => 'https://github.com/login/oauth/authorize?' + new URLSearchParams({ client_id: id, redirect_uri: retour(), scope: 'public_repo', state });
  const empreinte = texte => crypto.createHash('sha256').update(String(texte || '')).digest('hex');
  const lire = (texte, cleSignature) => {
    try { return jwt.verify(String(texte || ''), cleSignature, { algorithms: ['HS256'] }); } catch { return null; }
  };

  // Échange le code reçu de GitHub contre le jeton et l'identité du compte.
  async function identite(code) {
    const r = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: id, client_secret: cleApp, code: String(code || ''), redirect_uri: retour() }),
      signal: AbortSignal.timeout(15000),
    });
    const { access_token: jeton } = await r.json().catch(() => ({}));
    if (!jeton) return null;
    const u = await api(jeton, '/user');
    return { gid: u.id, login: u.login, nom: u.name || u.login, jeton: chiffrer(jeton) };
  }

  // Un compte GitHub ne sert qu'à un seul compte de la plateforme.
  async function enregistrer(res, uid, c) {
    const [autre] = await q('SELECT user_id FROM github_comptes WHERE github_id=$1 AND user_id<>$2', [c.gid, uid]);
    if (autre) return bad(res, 'Ce compte GitHub est déjà lié à un autre membre.', 409);
    await q('INSERT INTO github_comptes(user_id,login,jeton,github_id) VALUES($1,$2,$3,$4) ON CONFLICT(user_id) DO UPDATE SET login=$2, jeton=$3, github_id=$4', [uid, c.login, c.jeton, c.gid]);
    res.json({ login: c.login });
  }

  app.post('/api/github/depart', auth(async (req, res) => {
    if (!pret) return bad(res, 'La liaison avec GitHub n’est pas encore activée par l’équipe.', 503);
    res.json({ url: pageGitHub(jwt.sign({ uid: req.user.id }, cleEtat, { expiresIn: '10m' })) });
  }));

  app.post('/api/github/connecter', auth(async (req, res) => {
    if (!pret || lire(req.body.state, cleEtat)?.uid !== req.user.id) return bad(res, 'Demande de liaison expirée. Recommence.');
    const c = await identite(req.body.code);
    if (!c) return bad(res, 'GitHub a refusé la liaison. Recommence.');
    await enregistrer(res, req.user.id, c);
  }));

  // Connexion avec GitHub. Le « nonce » reste dans l'onglet : le lien d'un autre ne marche pas.
  app.post('/api/github/connexion/depart', h(async (req, res) => {
    const nonce = String(req.body.nonce || '');
    if (!pret) return bad(res, 'La connexion avec GitHub n’est pas encore activée.', 503);
    if (nonce.length < 20) return bad(res, 'Demande invalide.');
    res.json({ url: pageGitHub(jwt.sign({ n: empreinte(nonce) }, cleEtat + ':connexion', { expiresIn: '10m' })) });
  }));

  app.post('/api/github/connexion', h(async (req, res) => {
    if (!pret || lire(req.body.state, cleEtat + ':connexion')?.n !== empreinte(req.body.nonce)) return bad(res, 'Demande expirée. Recommence.');
    const c = await identite(req.body.code);
    if (!c) return bad(res, 'GitHub a refusé la connexion. Recommence.');
    const [u] = await q('SELECT u.id,u.password_hash FROM github_comptes g JOIN users u ON u.id=g.user_id WHERE g.github_id=$1', [c.gid]);
    if (u) {
      await q('UPDATE github_comptes SET login=$2, jeton=$3 WHERE user_id=$1', [u.id, c.login, c.jeton]);
      return res.json(session(u));
    }
    // Pas encore de membre : il donne son e-mail et un mot de passe, puis le compte GitHub est lié.
    res.json({ ticket: jwt.sign(c, secret + ':ticket', { expiresIn: '30m' }), login: c.login, nom: c.nom });
  }));

  app.post('/api/github/lier', auth(async (req, res) => {
    const c = lire(req.body.ticket, secret + ':ticket');
    if (!c) return bad(res, 'Demande expirée. Lie ton compte depuis l’Atelier GitHub.');
    await enregistrer(res, req.user.id, c);
  }));

  app.post('/api/github/deconnecter', auth(async (req, res) => {
    await q('DELETE FROM github_comptes WHERE user_id=$1', [req.user.id]);
    res.json({ ok: true });
  }));

  // Le dossier de l'exercice, sans les fichiers secrets ; à défaut, la page validée.
  async function fichiers(uid, slug) {
    const [p] = await q("SELECT code FROM projects WHERE user_id=$1 AND slug=$2 AND status='valide'", [uid, slug]);
    if (!p) return null;
    const [e] = await q('SELECT contenu FROM espaces WHERE user_id=$1 AND cle=$2', [uid, DEPOTS[slug].espace]);
    let dossier = {};
    try { dossier = JSON.parse(e.contenu).f; } catch { /* pas d'espace enregistré */ }
    const liste = Object.entries(dossier).filter(([chemin, texte]) => typeof texte === 'string'
      && chemin.split('/').every(m => m && m !== '.' && m !== '..' && !/^\.(env|git|github)($|\.)/i.test(m)));
    if (!liste.some(([chemin]) => chemin.endsWith('index.html'))) liste.push(['index.html', p.code]);
    return liste;
  }

  // Les missions réussies, une par sous-dossier, sans fichiers cachés.
  async function dossiersMissions(uid) {
    const liste = (await q('SELECT jour,contenu FROM missions WHERE user_id=$1 ORDER BY jour', [uid]))
      .flatMap(m => Object.entries(JSON.parse(m.contenu)).filter(([c]) => c.split('/').every(x => x && !x.startsWith('.')))
        .map(([c, texte]) => [`mission-${String(m.jour).padStart(2, '0')}/${c}`, texte]));
    return liste.length ? liste : null;
  }

  app.post('/api/github/envoyer/:slug', auth(async (req, res) => {
    const { slug } = req.params;
    if (!Object.hasOwn(DEPOTS, slug) && slug !== 'missions') return bad(res, 'Projet inconnu.', 404);
    const [c] = await q('SELECT login,jeton FROM github_comptes WHERE user_id=$1', [req.user.id]);
    if (!c) return bad(res, 'Lie d’abord ton compte GitHub.');
    const liste = slug === 'missions' ? await dossiersMissions(req.user.id) : await fichiers(req.user.id, slug);
    if (!liste) return bad(res, 'Termine et fais valider ce projet avant de l’envoyer.', 403);
    const { nom, titre } = DEPOTS[slug] || { nom: 'cma-missions-vscode', titre: 'Mes missions VS Code' };
    try {
      const jeton = dechiffrer(c.jeton), chemin = `/repos/${c.login}/${nom}`;
      let depot;
      try {
        depot = await api(jeton, chemin);
        // On n'écrit jamais dans un dépôt que la plateforme n'a pas créé.
        if (!depot.description?.startsWith(MARQUE)) return bad(res, `Tu as déjà un dépôt « ${nom} ». Renomme-le sur GitHub puis recommence.`, 409);
      } catch (e) {
        if (e.github !== 404) throw e;
        depot = await api(jeton, '/user/repos', 'POST', { name: nom, description: `${MARQUE} : ${titre}`, private: false, auto_init: true });
      }
      const branche = depot.default_branch;
      const { object } = await api(jeton, `${chemin}/git/ref/heads/${branche}`);
      const parent = await api(jeton, `${chemin}/git/commits/${object.sha}`);
      const arbre = await api(jeton, `${chemin}/git/trees`, 'POST', {
        base_tree: parent.tree.sha,
        tree: liste.map(([path, content]) => ({ path, content, mode: '100644', type: 'blob' })),
      });
      if (arbre.sha !== parent.tree.sha) {
        const commit = await api(jeton, `${chemin}/git/commits`, 'POST', { message: 'Envoi depuis Code Master Academy : ' + titre, tree: arbre.sha, parents: [object.sha] });
        await api(jeton, `${chemin}/git/refs/heads/${branche}`, 'PATCH', { sha: commit.sha });
      }
      // La mise en ligne (GitHub Pages) est un bonus : son échec n'annule pas l'envoi.
      await api(jeton, `${chemin}/pages`, 'POST', { source: { branch: branche, path: '/' } }).catch(() => {});
      const page = await api(jeton, `${chemin}/pages`).catch(() => null);
      res.json({ depot: depot.html_url, site: page?.html_url || null });
    } catch (e) {
      console.error(e.message);
      if (e.github === 401) {
        await q('DELETE FROM github_comptes WHERE user_id=$1', [req.user.id]);
        return bad(res, 'La liaison GitHub a expiré. Lie de nouveau ton compte.', 409);
      }
      bad(res, 'GitHub n’a pas accepté l’envoi. Réessaie dans un instant.', 502);
    }
  }));
}

module.exports = { routes };
