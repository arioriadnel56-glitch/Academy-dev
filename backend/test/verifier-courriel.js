// L'administrateur envoie le code en cours, et lui seul (Gmail simulé).
const assert = require('assert');
process.env.GMAIL_USER = 'admin@ex.com'; process.env.GMAIL_APP_PASSWORD = 'abcd efgh';
const envois = [];
require('nodemailer').createTransport = () => ({ sendMail: async m => { envois.push(m); } });
const { creerAcces } = require('../src/acces');

(async () => {
  const r = {}, app = { use: () => {}, get: () => {}, post: (p, f) => { r[p] = f; } };
  const bcrypt = require('bcryptjs');
  const hash = await bcrypt.hash('ABCD2345', 4);
  const db = { query: async () => ({ rows: [{ name: 'Élève', email: 'e@ex.com', mdp_code_hash: hash, valable: true }] }) };
  const acces = creerAcces({ db });
  const passe = f => f;
  acces.routes(app, { h: passe, auth: passe, admin: passe, bcrypt, bad: (res, error, s = 400) => { res.s = s; } });
  const appel = async code => { const res = { s: 200, json() {} }; await r['/api/admin/envoyer-code']({ body: { user_id: 2, code } }, res); return res.s; };
  assert.strictEqual(await appel('ZZZZ-9999'), 400);
  assert.strictEqual(await appel('abcd-2345'), 200);
  assert.strictEqual(envois.length, 1);
  assert.strictEqual(envois[0].to, 'e@ex.com');
  console.log('Envoi du code par l’administrateur : vérifié.');
})().catch(e => { console.error(e); process.exit(1); });
