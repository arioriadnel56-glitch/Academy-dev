// Vérifie le webhook Systeme.io (signature, ventes, annulations) et les droits qui en découlent.
const assert = require('assert');
const crypto = require('crypto');

const SECRET = 'cle-de-test-0123456789abcdef';
process.env.SYSTEMEIO_WEBHOOK_SECRET = SECRET;
const creer = require('../src/systemeio');

const niveaux = ['Un', 'Deux', 'Trois'];
let ventes = [], reglages = {}, appels = [];
const q = async (sql, p = []) => {
  appels.push([sql, p]);
  if (sql.startsWith('SELECT valeur FROM reglages')) return reglages[p[0]] === undefined ? [] : [{ valeur: reglages[p[0]] }];
  if (sql.startsWith('SELECT DISTINCT offre FROM ventes')) return ventes.filter(v => v.email === p[0]).map(v => ({ offre: v.offre }));
  if (sql.startsWith('SELECT code,plan,jours FROM offres')) return [{ code: 'premium-2', plan: '4242, Mensuel niveau 2', jours: 0 }];
  return [];
};
const paiements = creer({ q, secretSession: 'x'.repeat(32), niveaux });

const signer = corps => crypto.createHmac('sha256', SECRET).update(corps).digest('hex');
const vente = { customer: { email: 'Ami@Exemple.com' }, order: { id: 7 }, orderItem: { id: 9 }, pricePlan: { id: 4242, name: 'Mensuel niveau 2' } };

(async () => {
  /* ---------- signature ---------- */
  const brut = Buffer.from(JSON.stringify(vente));
  assert.ok(paiements.signatureValide(brut, signer(brut), SECRET), 'corps brut');
  const accents = { a: 'https://exemple.com/é' };
  const php = '{"a":"https:\\/\\/exemple.com\\/\\u00e9"}';
  assert.ok(paiements.signatureValide(Buffer.from(JSON.stringify(accents)), signer(php), SECRET), 'écriture PHP');
  assert.ok(!paiements.signatureValide(brut, signer(brut), 'autre-cle'), 'mauvaise clé');
  assert.ok(!paiements.signatureValide(brut, signer('autre corps'), SECRET), 'corps modifié');
  assert.ok(!paiements.signatureValide(brut, '', SECRET), 'sans signature');

  /* ---------- webhook ---------- */
  let route;
  paiements.webhook({ post: (chemin, lecteur, f) => { route = f; } }, {
    h: f => f, bad: (res, error, code = 400) => res.status(code).json({ error }),
  });
  const appeler = async (corps, entetes) => {
    appels = [];
    const reponse = { code: 200 };
    const res = { status(c) { reponse.code = c; return this; }, json(j) { reponse.corps = j; return this; } };
    await route({ body: corps, get: nom => entetes[nom.toLowerCase()] }, res);
    return reponse;
  };
  const inseree = () => appels.find(([sql]) => sql.startsWith('INSERT INTO ventes'));

  let r = await appeler(brut, { 'x-webhook-event': 'SALE_NEW', 'x-webhook-signature': 'f'.repeat(64) });
  assert.strictEqual(r.code, 401);
  assert.ok(!inseree(), 'une signature fausse n’ouvre rien');

  r = await appeler(brut, { 'x-webhook-event': 'SALE_NEW', 'x-webhook-signature': signer(brut), 'x-webhook-message-id': 'm1' });
  assert.strictEqual(r.code, 200);
  const [, p] = inseree();
  assert.deepStrictEqual(p.slice(0, 3), ['article:9', 'ami@exemple.com', 'premium-2']);

  r = await appeler(brut, { 'x-webhook-event': 'SALE_CANCELED', 'x-webhook-signature': signer(brut) });
  assert.ok(appels.some(([sql]) => sql.startsWith("UPDATE ventes SET statut='annulee'")), 'annulation');

  r = await appeler(brut, { 'x-webhook-event': 'CONTACT_CREATED', 'x-webhook-signature': signer(brut) });
  assert.ok(r.corps.ignore && !inseree(), 'les autres événements sont ignorés');

  /* ---------- droits ---------- */
  const eleve = { email: 'ami@exemple.com', created_at: '2027-01-10T00:00:00Z' };
  ventes = [];
  assert.strictEqual(await paiements.bloque(eleve), false, 'sans frais activés, tout le monde entre');
  reglages = { inscription_active: 'oui', inscription_depuis: '2027-01-01T00:00:00Z' };
  assert.strictEqual(await paiements.bloque(eleve), true, 'nouvel inscrit sans paiement');
  assert.strictEqual(await paiements.bloque({ ...eleve, created_at: '2026-12-01T00:00:00Z' }), false, 'ancien membre dispensé');
  assert.strictEqual(await paiements.bloque({ ...eleve, is_admin: true }), false, 'équipe dispensée');
  ventes = [{ email: eleve.email, offre: 'inscription' }, { email: eleve.email, offre: 'premium-2' }];
  assert.strictEqual(await paiements.bloque(eleve), false, 'a payé');
  assert.deepStrictEqual(await paiements.premium(eleve), [2]);
  assert.deepStrictEqual(await paiements.premium({ is_admin: true }), [1, 2, 3]);

  console.log('Systeme.io : signature, ventes, annulations et droits d’accès vérifiés.');
})().catch(e => { console.error(e); process.exit(1); });
