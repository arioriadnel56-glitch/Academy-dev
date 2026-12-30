// Paiements Systeme.io : frais d'inscription et abonnements premium par niveau.
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const anatomies = require('../data/anatomies');
module.exports = ({ app, q, h, bad, auth, admin }) => {
  const lire = async c => (await q('SELECT valeur FROM reglages WHERE cle=$1', [c]))[0]?.valeur;
  const ecrire = (c, v) => q('INSERT INTO reglages(cle,valeur) VALUES($1,$2) ON CONFLICT(cle) DO UPDATE SET valeur=$2', [c, v]);
  const cle = async () => (await lire('cle_webhook')) || (await ecrire('cle_webhook', crypto.randomBytes(24).toString('hex')), lire('cle_webhook'));
  const offres = async () => JSON.parse(await lire('offres') || '[]');
  async function droits(id) {
    const [u] = await q('SELECT email,is_admin,created_at FROM users WHERE id=$1', [id]);
    if (!u) return { types: [], offres: [] };
    const types = (await q('SELECT type FROM abonnements WHERE email=$1 AND actif', [u.email.toLowerCase()])).map(r => r.type);
    const liste = await offres(), inscription = liste.find(o => o.type === 'inscription');
    const depuis = await lire('inscription_depuis');
    return { admin: u.is_admin, types, offres: liste, inscription,
      doitPayer: !!inscription && !u.is_admin && !types.includes('inscription') && u.created_at > new Date(depuis) };
  }
  app.use('/api/days', (req, res, next) => {
    let id;
    try { id = jwt.verify((req.headers.authorization || '').slice(7), process.env.JWT_SECRET).id; } catch { return next(); }
    droits(id).then(d => d.doitPayer ? bad(res, 'Paie les frais d’inscription avec la même adresse e-mail pour ouvrir les leçons : ' + d.inscription.lien, 402) : next()).catch(next);
  });
  app.post('/api/webhooks/systeme', h(async (req, res) => {
    if (req.query.cle !== await cle()) return bad(res, 'Clé invalide.', 401);
    const b = req.body || {}, d = b.data || b;
    const email = String(d.customer?.email || d.contact?.email || '').toLowerCase();
    const plan = String(d.offer_price_plan?.id ?? d.price_plan?.id ?? d.pricePlan?.id ?? '');
    const offre = (await offres()).find(o => o.plan === plan);
    const annule = /cancel|refund/i.test(String(b.type || req.headers['x-webhook-event'] || ''));
    await q('INSERT INTO evenements(recu) VALUES($1)', [`${b.type || '?'} · ${email || 'sans e-mail'} · offre ${plan || '?'} · ${offre ? offre.type : 'non reconnue'}`]);
    if (email && offre) await q('INSERT INTO abonnements(email,type,actif) VALUES($1,$2,$3) ON CONFLICT(email,type) DO UPDATE SET actif=$3', [email, offre.type, !annule]);
    res.json({ ok: true });
  }));
  app.get('/api/admin/systeme', admin(async (req, res) => res.json({
    url: `${process.env.APP_URL || ''}/api/webhooks/systeme?cle=${await cle()}`,
    offres: (await offres()).map(o => `${o.type} | ${o.plan} | ${o.lien}`).join('\n'),
    evenements: await q("SELECT to_char(at,'DD/MM HH24:MI') AS quand, recu FROM evenements ORDER BY at DESC LIMIT 15") })));
  app.post('/api/admin/systeme', admin(async (req, res) => {
    const liste = String(req.body.offres || '').split('\n').map(l => l.split('|').map(x => x.trim()))
      .filter(([type, plan, lien]) => /^(inscription|premium[1-6])$/.test(type) && plan && /^https:\/\//.test(lien || '')).map(([type, plan, lien]) => ({ type, plan, lien }));
    await ecrire('offres', JSON.stringify(liste));
    if (liste.some(o => o.type === 'inscription') && !await lire('inscription_depuis')) await ecrire('inscription_depuis', new Date().toISOString());
    res.json({ message: `${liste.length} offre(s) enregistrée(s).` });
  }));
  app.get('/api/anatomies', auth(async (req, res) => {
    const d = await droits(req.user.id);
    res.json(anatomies.map(a => d.admin || d.types.includes('premium' + a.niveau) ? { ...a, ouvert: true }
      : { id: a.id, niveau: a.niveau, titre: a.titre, lien: d.offres.find(o => o.type === 'premium' + a.niveau)?.lien }));
  }));
};
