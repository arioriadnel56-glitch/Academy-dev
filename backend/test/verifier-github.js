// L'envoi sur GitHub, avec un GitHub simulé : liaison, refus, envoi.
const assert = require('assert');
const { routes } = require('../src/envoi-github');

(async () => {
  const r = {}, app = { get: (p, f) => { r['GET ' + p] = f; }, post: (p, f) => { r['POST ' + p] = f; } };
  let compte, valide = false, existant = null, arbre;
  const q = async (sql, p) => {
    if (sql.startsWith('INSERT INTO github')) compte = { login: p[1], jeton: p[2], gid: p[3] };
    if (sql.startsWith('SELECT u.id')) return compte?.gid === p[0] ? [{ id: 1, password_hash: 'h' }] : [];
    if (sql.startsWith('SELECT user_id')) return [];
    if (sql.includes('FROM github_comptes')) return compte ? [compte] : [];
    if (sql.includes('FROM projects')) return valide ? [{ slug: 'portfolio', code: '<p>ok</p>' }] : [];
    if (sql.includes('FROM espaces')) return [{ contenu: JSON.stringify({ f: { 'index.html': 'a', 'style.css': 'b', '.env': 'secret' }, d: [] }) }];
    return [];
  };
  global.fetch = async (url, o = {}) => {
    const ok = j => ({ ok: true, status: 200, json: async () => j });
    if (url.endsWith('access_token')) return ok({ access_token: 'jeton' });
    if (url.endsWith('/user')) return ok({ id: 42, login: 'eleve' });
    if (url.endsWith('/repos/eleve/cma-portfolio')) return existant ? ok(existant) : { ok: false, status: 404, json: async () => ({}) };
    if (url.endsWith('/git/trees')) { arbre = JSON.parse(o.body).tree.map(x => x.path); return ok({ sha: 'n' }); }
    if (url.includes('/git/ref/')) return ok({ object: { sha: 'c' } });
    return ok({ default_branch: 'main', html_url: 'https://github.com/eleve/cma-portfolio', tree: { sha: 't' }, sha: 's' });
  };
  routes(app, { q, h: f => f, session: u => ({ token: 'session-' + u.id }), bad: (res, error, s = 400) => { res.s = s; res.j = { error }; }, auth: f => f, secret: 'x'.repeat(48), appUrl: 'https://ex.app', env: { GITHUB_CLIENT_ID: 'i', GITHUB_CLIENT_SECRET: 's' } });
  const appel = async (nom, req = {}) => { const res = { s: 200, json(j) { this.j = j; } }; await r[nom]({ user: { id: 1 }, body: {}, params: {}, ...req }, res); return res; };

  const state = new URL((await appel('POST /api/github/depart')).j.url).searchParams.get('state');
  assert.strictEqual((await appel('POST /api/github/connecter', { user: { id: 2 }, body: { state, code: 'c' } })).s, 400, 'un autre membre ne peut pas utiliser ce lien');
  assert.strictEqual((await appel('POST /api/github/connecter', { body: { state, code: 'c' } })).j.login, 'eleve');
  assert.ok(!compte.jeton.includes('jeton'), 'jeton chiffré');
  const envoi = { params: { slug: 'portfolio' } };
  assert.strictEqual((await appel('POST /api/github/envoyer/:slug', envoi)).s, 403, 'projet non validé');
  valide = true;
  existant = { description: 'mon dépôt perso' };
  assert.strictEqual((await appel('POST /api/github/envoyer/:slug', envoi)).s, 409, 'ne pas écraser un dépôt personnel');
  existant = null;
  assert.ok((await appel('POST /api/github/envoyer/:slug', envoi)).j.depot);
  assert.deepStrictEqual(arbre, ['index.html', 'style.css'], 'le fichier .env ne part pas');
  // Connexion avec GitHub : nouveau venu, puis membre déjà lié.
  compte = undefined;
  const nonce = 'n'.repeat(36);
  const s2 = new URL((await appel('POST /api/github/connexion/depart', { body: { nonce } })).j.url).searchParams.get('state');
  assert.strictEqual((await appel('POST /api/github/connexion', { body: { state: s2, code: 'c', nonce: 'autre' } })).s, 400, 'lien d’un autre refusé');
  assert.strictEqual((await appel('POST /api/github/connexion', { body: { state, code: 'c', nonce } })).s, 400, 'un state de liaison ne connecte pas');
  const nouveau = (await appel('POST /api/github/connexion', { body: { state: s2, code: 'c', nonce } })).j;
  assert.ok(nouveau.ticket && !nouveau.token);
  await appel('POST /api/github/lier', { body: { ticket: nouveau.ticket } });
  assert.strictEqual((await appel('POST /api/github/connexion', { body: { state: s2, code: 'c', nonce } })).j.token, 'session-1');
  console.log('GitHub : liaison, connexion, refus et envoi vérifiés.');
})().catch(e => { console.error(e); process.exit(1); });
