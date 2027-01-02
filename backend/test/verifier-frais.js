// Frais d'inscription : aucun compte n'entre sans paiement, même ancien.
const assert = require('assert');
const source = require('fs').readFileSync(require('path').join(__dirname, '../src/server.js'), 'utf8');
const bloc = source.slice(source.indexOf('async function fraisParLien'), source.indexOf('/* ---------- application'));

(async () => {
  let payes = [];
  const reglages = { lienInscription: 'https://pay.saspay.me/x', prixInscription: 5000, fraisDepuis: '2027-01-01' };
  const doitPayer = new Function('acces', 'paiements', 'q', bloc + 'return doitPayer;')(
    { lire: async () => reglages }, { bloque: async () => false }, async (sql, [email]) => payes.filter(e => e === email));
  const ancien = { email: 'a@ex.com', created_at: '2020-01-01' };
  assert.strictEqual(await doitPayer(ancien), true, 'un ancien compte non payé est bloqué');
  assert.strictEqual(await doitPayer({ ...ancien, is_admin: true }), false);
  payes = ['a@ex.com'];
  assert.strictEqual(await doitPayer(ancien), false);
  console.log('Frais d’inscription : accès réservé aux comptes payés.');
})().catch(e => { console.error(e); process.exit(1); });
