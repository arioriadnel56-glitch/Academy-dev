// Paiements Systeme.io : frais d'inscription et abonnement premium (anatomies) par niveau.
// Systeme.io prévient le site par un webhook signé ; rien n'est ouvert sur la parole du navigateur.
const crypto = require('crypto');
const express = require('express');

module.exports = ({ q, secretSession, appUrl, niveaux }) => {
  const CODES = ['inscription', ...niveaux.map((_, i) => 'premium-' + (i + 1))];
  const absent = e => e.code === '42P01' || e.code === '42703';
  const norm = s => String(s ?? '').trim().toLowerCase();

  /* ---------- réglages ---------- */
  const reglage = async cle => (await q('SELECT valeur FROM reglages WHERE cle=$1', [cle]))[0]?.valeur;
  const regler = (cle, valeur) => valeur === null
    ? q('DELETE FROM reglages WHERE cle=$1', [cle])
    : q('INSERT INTO reglages(cle,valeur) VALUES($1,$2) ON CONFLICT(cle) DO UPDATE SET valeur=$2', [cle, valeur]);

  // La clé du webhook est chiffrée dans la base ; une variable d'environnement passe devant si elle existe.
  const cleBase = crypto.createHash('sha256').update('reglages:' + secretSession).digest();
  const chiffrer = texte => {
    const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', cleBase, iv);
    const d = Buffer.concat([c.update(texte, 'utf8'), c.final()]);
    return Buffer.concat([iv, c.getAuthTag(), d]).toString('base64');
  };
  const dechiffrer = b64 => {
    try {
      const b = Buffer.from(b64, 'base64'), c = crypto.createDecipheriv('aes-256-gcm', cleBase, b.subarray(0, 12));
      c.setAuthTag(b.subarray(12, 28));
      return Buffer.concat([c.update(b.subarray(28)), c.final()]).toString('utf8');
    } catch { return ''; }
  };
  const secretWebhook = async () => process.env.SYSTEMEIO_WEBHOOK_SECRET || dechiffrer(await reglage('systemeio_secret') || '');

  /* ---------- droits d'accès ---------- */
  const offresActives = async email => new Set((await q(
    `SELECT DISTINCT offre FROM ventes WHERE email=$1 AND statut='active' AND offre IS NOT NULL AND (expire IS NULL OR expire > now())`,
    [norm(email)])).map(r => r.offre));

  // Les niveaux premium ouverts à ce compte (1, 2, …). L'équipe les voit tous.
  async function premium(u) {
    if (u.is_admin) return niveaux.map((_, i) => i + 1);
    try {
      const actives = await offresActives(u.email);
      return niveaux.map((_, i) => i + 1).filter(n => actives.has('premium-' + n));
    } catch (e) { if (absent(e)) return []; throw e; }
  }

  // Ce compte doit-il payer les frais d'inscription ? Les comptes créés avant leur mise en place en sont dispensés.
  async function bloque(u) {
    if (u.is_admin) return false;
    try {
      if (await reglage('inscription_active') !== 'oui') return false;
      const depuis = await reglage('inscription_depuis');
      if (!depuis || new Date(u.created_at) < new Date(depuis)) return false;
      return !(await offresActives(u.email)).has('inscription');
    } catch (e) { if (absent(e)) return false; throw e; }
  }

  // Liens et prix des offres, tels que l'élève les voit.
  async function offres() {
    try {
      const lignes = await q('SELECT code,lien,prix FROM offres');
      const de = code => { const o = lignes.find(x => x.code === code); return o?.lien ? { lien: o.lien, prix: o.prix } : null; };
      return { inscription: de('inscription'), premium: niveaux.map((nom, i) => ({ niveau: i + 1, nom, ...de('premium-' + (i + 1)) })) };
    } catch (e) { if (absent(e)) return { inscription: null, premium: niveaux.map((nom, i) => ({ niveau: i + 1, nom })) }; throw e; }
  }

  /* ---------- webhook ---------- */
  // Systeme.io signe le corps « à la PHP » (\/ et \uXXXX) : on accepte cette écriture ou le corps brut.
  const commePhp = v => JSON.stringify(v).replace(/\//g, '\\/').replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  function signatureValide(corps, signature, secret) {
    const recue = String(signature || '').trim().toLowerCase();
    if (!secret || !/^[0-9a-f]{64}$/.test(recue)) return false;
    const candidats = [];
    let objet = corps;
    if (Buffer.isBuffer(corps) || typeof corps === 'string') {
      candidats.push(corps);
      try { objet = JSON.parse(corps.toString('utf8')); } catch { objet = null; }
    }
    if (objet && typeof objet === 'object') candidats.push(commePhp(objet), JSON.stringify(objet));
    return candidats.some(c => crypto.timingSafeEqual(crypto.createHmac('sha256', secret).update(c).digest(), Buffer.from(recue, 'hex')));
  }

  // Ce qui nous intéresse dans une vente, quel que soit l'emballage.
  function lireVente(corps) {
    const v = corps?.sale || corps?.data || corps || {};
    const plan = v.pricePlan || v.orderItem?.pricePlan || v.offerPricePlan || {};
    const email = norm(v.customer?.email || v.contact?.email || v.contact?.contact?.email || v.email);
    const planId = plan.id != null ? String(plan.id) : null;
    const ref = v.orderItem?.id != null ? 'article:' + v.orderItem.id
      : v.order?.id != null ? `commande:${v.order.id}:${planId}`
        : 'empreinte:' + crypto.createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 32);
    return {
      ref, email, planId,
      planNom: String(plan.innerName || plan.name || '').slice(0, 200) || null,
      etapeId: v.funnelStep?.id != null ? String(v.funnelStep.id) : null,
    };
  }

  // Chaque offre peut lister plusieurs identifiants (mensuel, annuel…), séparés par des virgules.
  const identifiants = plan => String(plan || '').split(',').map(norm).filter(Boolean);
  async function offreDe(v) {
    const lignes = await q("SELECT code,plan,jours FROM offres WHERE plan<>''");
    for (const champ of [v.planId, v.planNom, v.etapeId]) {
      const o = champ && lignes.find(x => identifiants(x.plan).includes(norm(champ)));
      if (o) return o;
    }
    return null;
  }

  async function enregistrerVente(v, messageId) {
    const o = await offreDe(v);
    await q(`INSERT INTO ventes(ref,email,email_achat,offre,plan_id,plan_nom,etape_id,message_id,expire)
      VALUES($1,$2,$2,$3,$4,$5,$6,$7, CASE WHEN $8::int > 0 THEN now() + make_interval(days => $8::int) END)
      ON CONFLICT(ref) DO UPDATE SET offre=COALESCE(ventes.offre,EXCLUDED.offre), message_id=EXCLUDED.message_id,
        expire=CASE WHEN ventes.statut='annulee' THEN ventes.expire ELSE EXCLUDED.expire END`,
    [v.ref, v.email, o?.code || null, v.planId, v.planNom, v.etapeId, messageId, o?.jours || 0]);
    return o ? `vente enregistrée (${o.code})` : 'vente reçue, offre à associer';
  }

  async function annulerVente(v, messageId) {
    const touchees = await q("UPDATE ventes SET statut='annulee' WHERE ref=$1 RETURNING ref", [v.ref]);
    if (touchees.length) return 'vente annulée';
    // Pas de vente à cette référence : on ferme celles du même acheteur pour le même plan,
    // et on garde une trace pour qu'un envoi en retard de la vente ne rouvre rien.
    if (v.planId) await q("UPDATE ventes SET statut='annulee' WHERE email_achat=$1 AND plan_id=$2", [v.email, v.planId]);
    await q(`INSERT INTO ventes(ref,email,email_achat,plan_id,plan_nom,message_id,statut) VALUES($1,$2,$2,$3,$4,$5,'annulee') ON CONFLICT DO NOTHING`,
      [v.ref, v.email, v.planId, v.planNom, messageId]);
    return 'annulation enregistrée';
  }

  const noterAppel = (resultat, evenement) => regler('dernier_appel', JSON.stringify({ quand: new Date().toISOString(), evenement: String(evenement || '').slice(0, 60), resultat })).catch(e => console.error(e.message));

  // À déclarer AVANT express.json() : la signature porte sur le corps brut.
  function webhook(app, { h, bad }) {
    app.post('/api/webhooks/systemeio', express.raw({ type: '*/*', limit: '200kb' }), h(async (req, res) => {
      const evenement = String(req.get('x-webhook-event') || '').toUpperCase().replace(/[^A-Z]+/g, '_').replace('CANCELLED', 'CANCELED');
      const secret = await secretWebhook();
      if (!secret) return bad(res, 'Webhook non configuré.', 503);
      if (!signatureValide(req.body, req.get('x-webhook-signature'), secret)) {
        await noterAppel('refusé : signature invalide (la clé diffère entre Systeme.io et la plateforme)', evenement);
        return bad(res, 'Signature invalide.', 401);
      }
      let corps = req.body;
      if (Buffer.isBuffer(corps) || typeof corps === 'string') {
        try { corps = JSON.parse(corps.toString('utf8')); } catch { return bad(res, 'Corps illisible.'); }
      }
      if (evenement !== 'SALE_NEW' && evenement !== 'SALE_CANCELED') {
        await noterAppel('ignoré : seuls « nouvelle vente » et « vente annulée » sont utiles', evenement);
        return res.json({ ok: true, ignore: true });
      }
      const messageId = String(req.get('x-webhook-message-id') || '').slice(0, 100) || null;
      if (messageId && (await q('SELECT 1 FROM webhook_messages WHERE id=$1', [messageId])).length) return res.json({ ok: true, doublon: true });
      const v = lireVente(corps);
      if (!v.email) {
        await noterAppel('ignoré : aucune adresse e-mail dans la vente', evenement);
        return res.json({ ok: true, ignore: true });
      }
      const resultat = evenement === 'SALE_NEW' ? await enregistrerVente(v, messageId) : await annulerVente(v, messageId);
      // Noté en dernier : si l'enregistrement échoue, Systeme.io renverra le message.
      if (messageId) await q('INSERT INTO webhook_messages(id) VALUES($1) ON CONFLICT DO NOTHING', [messageId]);
      await noterAppel(resultat, evenement);
      res.json({ ok: true });
    }));
  }

  /* ---------- pages : élève et administration ---------- */
  function routes(app, { h, bad, admin }) {
    // Public : la page d'accueil annonce les frais d'inscription quand ils sont demandés.
    app.get('/api/offre', h(async (req, res) => {
      try {
        const actif = await reglage('inscription_active') === 'oui';
        res.json({ inscription: actif ? { prix: (await offres()).inscription?.prix || '' } : null });
      } catch (e) { if (!absent(e)) throw e; res.json({ inscription: null }); }
    }));

    const base = req => (appUrl || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');

    app.get('/api/admin/paiements', admin(async (req, res) => {
      const lignes = await q('SELECT code,lien,prix,plan,jours FROM offres');
      const dernier = await reglage('dernier_appel');
      res.json({
        webhook: base(req) + '/api/webhooks/systemeio',
        secret: process.env.SYSTEMEIO_WEBHOOK_SECRET ? 'environnement' : (await secretWebhook()) ? 'enregistre' : 'absent',
        inscriptionActive: await reglage('inscription_active') === 'oui',
        inscriptionDepuis: await reglage('inscription_depuis') || null,
        dernierAppel: dernier ? JSON.parse(dernier) : null,
        offres: CODES.map(code => ({
          code, nom: code === 'inscription' ? 'Frais d’inscription' : `Premium niveau ${code.split('-')[1]} : ${niveaux[code.split('-')[1] - 1]}`,
          lien: '', prix: '', plan: '', jours: 0, ...lignes.find(x => x.code === code),
        })),
        ventes: await q(`SELECT v.ref,v.email,v.email_achat,v.offre,v.plan_id,v.plan_nom,v.statut,v.source,v.cree,v.expire,
          (SELECT name FROM users u WHERE u.email=v.email) AS compte FROM ventes v ORDER BY v.cree DESC LIMIT 100`),
      });
    }));

    app.post('/api/admin/paiements/secret', admin(async (req, res) => {
      const genere = req.body.generer === true;
      const secret = genere ? crypto.randomBytes(32).toString('hex') : String(req.body.secret || '').trim();
      if (secret.length < 16 || secret.length > 200) return bad(res, 'La clé doit avoir entre 16 et 200 caractères.');
      await regler('systemeio_secret', chiffrer(secret));
      // Montrée une seule fois, quand le site vient de la créer.
      res.json(genere ? { secret } : { ok: true });
    }));

    // Les ventes reçues avant que l'offre soit renseignée la rejoignent.
    const rattacher = async (code, plan, jours) => {
      const ids = identifiants(plan);
      if (!ids.length) return;
      await q(`UPDATE ventes SET offre=$1, expire=CASE WHEN $3::int > 0 THEN cree + make_interval(days => $3::int) END
        WHERE offre IS NULL AND (lower(plan_id)=ANY($2) OR lower(plan_nom)=ANY($2) OR lower(etape_id)=ANY($2))`, [code, ids, jours]);
    };

    app.post('/api/admin/paiements/offre', admin(async (req, res) => {
      const code = String(req.body.code || '');
      if (!CODES.includes(code)) return bad(res, 'Offre inconnue.');
      const lien = String(req.body.lien || '').trim().slice(0, 500);
      if (lien && !/^https:\/\/[^\s"'<>]+$/.test(lien)) return bad(res, 'Le lien doit commencer par https://');
      const prix = String(req.body.prix || '').trim().slice(0, 60);
      const plan = String(req.body.plan || '').trim().slice(0, 300);
      const jours = Math.max(0, Math.min(3660, Math.floor(Number(req.body.jours) || 0)));
      const autres = await q('SELECT code,plan FROM offres WHERE code<>$1', [code]);
      const pris = autres.find(o => identifiants(o.plan).some(x => identifiants(plan).includes(x)));
      if (pris) return bad(res, `Cet identifiant est déjà utilisé par l’offre « ${pris.code} ».`);
      await q(`INSERT INTO offres(code,lien,prix,plan,jours) VALUES($1,$2,$3,$4,$5)
        ON CONFLICT(code) DO UPDATE SET lien=$2, prix=$3, plan=$4, jours=$5`, [code, lien, prix, plan, jours]);
      await rattacher(code, plan, jours);
      res.json({ ok: true });
    }));

    app.post('/api/admin/paiements/inscription', admin(async (req, res) => {
      if (req.body.active !== true) { await regler('inscription_active', 'non'); return res.json({ ok: true }); }
      const [o] = await q("SELECT lien,plan FROM offres WHERE code='inscription'");
      if (!await secretWebhook() || !o?.lien || !o.plan) return bad(res, 'Renseigne d’abord la clé du webhook, puis le lien et l’identifiant des frais d’inscription.');
      await regler('inscription_active', 'oui');
      // La date de la première mise en place est conservée : les membres inscrits avant restent dispensés.
      if (!await reglage('inscription_depuis')) await regler('inscription_depuis', new Date().toISOString());
      res.json({ ok: true });
    }));

    app.post('/api/admin/paiements/vente', admin(async (req, res) => {
      const [v] = await q('SELECT ref,plan_id,plan_nom,etape_id FROM ventes WHERE ref=$1', [String(req.body.ref || '')]);
      if (!v) return bad(res, 'Vente introuvable.', 404);
      const { action } = req.body;
      if (action === 'annuler') await q("UPDATE ventes SET statut='annulee' WHERE ref=$1", [v.ref]);
      else if (action === 'retablir') await q("UPDATE ventes SET statut='active' WHERE ref=$1", [v.ref]);
      else if (action === 'attribuer') {
        const [u] = await q('SELECT email FROM users WHERE email=$1', [norm(req.body.email)]);
        if (!u) return bad(res, 'Aucun compte avec cet e-mail.');
        await q('UPDATE ventes SET email=$1 WHERE ref=$2', [u.email, v.ref]);
      } else if (action === 'associer') {
        // Associe ce plan à l'offre : les prochaines ventes seront reconnues toutes seules.
        const code = String(req.body.code || '');
        const id = v.plan_id || v.plan_nom || v.etape_id;
        if (!CODES.includes(code) || !id) return bad(res, 'Choisis une offre.');
        const [o] = await q('SELECT plan,jours FROM offres WHERE code=$1', [code]);
        const plan = [...identifiants(o?.plan).filter(x => x !== norm(id)), id].join(',');
        await q('INSERT INTO offres(code,plan) VALUES($1,$2) ON CONFLICT(code) DO UPDATE SET plan=$2', [code, plan]);
        await q('UPDATE ventes SET offre=NULL WHERE ref=$1', [v.ref]);
        // Un identifiant ne désigne qu'une seule offre : on le retire des autres.
        for (const autre of await q('SELECT code,plan FROM offres WHERE code<>$1', [code])) {
          const reste = identifiants(autre.plan).filter(x => x !== norm(id));
          if (reste.length !== identifiants(autre.plan).length) await q('UPDATE offres SET plan=$1 WHERE code=$2', [reste.join(','), autre.code]);
        }
        await rattacher(code, plan, o?.jours || 0);
      } else return bad(res, 'Action inconnue.');
      res.json({ ok: true });
    }));

    app.post('/api/admin/paiements/accorder', admin(async (req, res) => {
      const code = String(req.body.code || ''), email = norm(req.body.email);
      const jours = Math.max(0, Math.min(3660, Math.floor(Number(req.body.jours) || 0)));
      if (!CODES.includes(code) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'Indique un e-mail et une offre.');
      await q(`INSERT INTO ventes(ref,email,email_achat,offre,source,expire) VALUES($1,$2,$2,$3,'manuel', CASE WHEN $4::int > 0 THEN now() + make_interval(days => $4::int) END)`,
        ['manuel:' + crypto.randomUUID(), email, code, jours]);
      res.json({ ok: true });
    }));
  }

  return { webhook, routes, bloque, premium, offres, signatureValide };
};
