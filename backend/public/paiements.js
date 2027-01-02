// Paiements Systeme.io : frais d'inscription, abonnement premium et page d'administration.
// Le navigateur n'ouvre jamais rien tout seul : il relit /api/me, mis à jour par le webhook.

const pmCopier = (texte, quoi) => (navigator.clipboard?.writeText(texte) || Promise.reject())
  .then(() => toast(quoi + ' copiée.'), () => toast('Copie impossible : sélectionne le texte à la main.', true));

const pmEmail = () => `<div class="avis pm-email"><b>Important :</b> sur la page de paiement, saisis exactement cette adresse e-mail. C’est elle qui ouvre ton accès.
  <p class="rangee"><code>${esc(S.user.email)}</code><button type="button" class="sec" data-copier>Copier</button></p></div>`;
const pmBrancherCopie = racine => { const b = $('[data-copier]', racine); if (b) b.onclick = () => pmCopier(S.user.email, 'Adresse'); };

async function pmVerifier(bouton, ouvert, message, apres) {
  bouton.disabled = true;
  try {
    S = await api('me');
    if (ouvert(S)) { toast(message); apres?.(); render(); return; }
    toast('Paiement pas encore reçu. Patiente une minute puis réessaie. As-tu payé avec la même adresse e-mail ?', true);
  } catch (e) { fail(e); }
  bouton.disabled = false;
}

/* ---------- frais d'inscription ---------- */
function ecranPaiement() {
  menu.innerHTML = '';
  $('#bas').innerHTML = ''; $('#membre').innerHTML = ''; $('#plus').hidden = true;
  const o = S.offre;
  app.innerHTML = `<div class="entree"><div class="bloc pm-mur">
    <p class="an-sur">Dernière étape</p>
    <h1>Frais d’inscription</h1>
    <p>Ton compte est créé, ${esc(S.user.name.split(' ')[0])}. Pour commencer le parcours, règle les frais d’inscription${o?.prix ? ` : <b>${esc(o.prix)}</b>` : ''}.</p>
    ${o?.lien ? `${pmEmail()}
      <p><a class="btn grand-bouton" href="${esc(o.lien)}" target="_blank" rel="noopener">Payer les frais d’inscription →</a></p>
      <p><button type="button" class="sec" data-verifier>J’ai payé : vérifier</button></p>`
    : '<div class="avis">Le lien de paiement n’est pas encore disponible. Contacte l’équipe de l’académie.</div>'}
    <p class="petit doux">Paiement sécurisé. L’accès s’ouvre dès que le paiement est confirmé.</p>
    <p><button type="button" class="sec" data-sortir>Se déconnecter</button></p>
  </div></div>`;
  pmBrancherCopie(app);
  $('[data-sortir]', app).onclick = deconnexion;
  const v = $('[data-verifier]', app);
  if (v) v.onclick = async () => {
    await api('pay-check', {}).catch(() => null);
    pmVerifier(v, s => !s.bloque, 'Paiement reçu. Bienvenue !');
  };
}
// De retour sur l'onglet après avoir payé : on regarde si l'accès est ouvert.
document.addEventListener('visibilitychange', async () => {
  if (document.hidden || !token || !S?.bloque) return;
  const neuf = await api('me').catch(() => null);
  if (neuf && !neuf.bloque) { S = neuf; toast('Paiement reçu. Bienvenue !'); render(); }
});

/* ---------- abonnement premium d'un niveau ---------- */
function abonnement(offre) {
  const d = document.createElement('dialog');
  d.innerHTML = `<h2>Premium niveau ${offre.niveau} : ${esc(offre.nom)}</h2>
    <p>${offre.prix ? `<b>${esc(offre.prix)}</b>. ` : ''}L’abonnement ouvre les anatomies de tous les cours de ce niveau.</p>
    ${pmEmail()}
    <div class="rangee"><a class="btn" href="${esc(offre.lien)}" target="_blank" rel="noopener">Payer sur Systeme.io →</a>
      <button type="button" class="sec" data-verifier>J’ai payé : vérifier</button><button type="button" class="sec" data-fermer>Fermer</button></div>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  addEventListener('hashchange', () => d.close(), { once: true });
  pmBrancherCopie(d);
  $('[data-fermer]', d).onclick = () => d.close();
  $('[data-verifier]', d).onclick = e => pmVerifier(e.currentTarget, s => (s.premium || []).includes(offre.niveau), 'Abonnement actif : les anatomies sont ouvertes.', () => d.close());
  d.showModal();
}

/* ---------- administration ---------- */
async function adminPaiements(id) {
  const [p, d] = await Promise.all([api('admin/paiements'), api('admin/reglages')]);
  if (id !== renderId || !location.hash.startsWith('#admin-paiements')) return;
  const r = d.reglages, webhook = p.webhook.replace(/systemeio$/, 'saspay');
  const date = x => new Date(x).toLocaleString('fr', { dateStyle: 'short', timeStyle: 'short' });
  const noms = { inscription: 'Inscription', premium: 'Premium' };
  const champ = (nom, texte, type, extra = '') => `<label>${texte}<input name="${nom}" type="${type}" value="${esc(String(r[nom] || ''))}" ${extra}></label>`;

  app.innerHTML = `<header class="tete"><div><h1>Paiements SasPay</h1><p class="doux">Tes liens de paiement pour l’inscription et le premium.</p></div></header>
  <section class="bloc"><h2>1. Mes liens de paiement</h2>
    <form id="sp-liens">
      ${champ('lienInscription', 'Lien SasPay pour l’inscription (vide = gratuite)', 'url')}
      ${champ('prixInscription', 'Prix exact de ce lien, en FCFA', 'number', 'min="0"')}
      ${champ('lienPremium', 'Lien SasPay pour l’abonnement premium', 'url')}
      ${champ('prixPremium', 'Prix exact de ce lien, en FCFA', 'number', 'min="0"')}
      ${champ('joursPremium', 'Durée du premium, en jours', 'number', 'min="1" max="3660"')}
      <button>Enregistrer</button>
    </form>
  </section>
  <section class="bloc"><h2>2. Brancher le webhook</h2>
    <p>Dans SasPay, crée un webhook avec l’événement <b>transaction.success</b> vers :</p>
    <p class="rangee"><code class="pm-url">${esc(webhook)}</code><button type="button" class="sec" data-url>Copier</button></p>
    <p class="petit">Copie le secret qu’il te donne dans Vercel, sous le nom <code>SASPAY_WEBHOOK_SECRET</code>.</p>
  </section>
  <section class="bloc"><h2>Paiements reçus</h2>
    ${p.ventes.map(v => `<article class="pm-vente" data-ref="${esc(v.ref)}">
      <div><b>${esc(v.compte || v.email || 'Adresse inconnue')}</b> <span class="etat ${v.statut === 'active' && v.offre && v.compte ? 'ok' : 'ko'}">${v.statut !== 'active' ? 'Annulé' : v.offre && v.compte ? 'Attribué' : 'À vérifier'}</span>
        <p class="petit doux">${esc(noms[v.offre] || v.offre || 'Montant non reconnu')}${v.plan_nom ? ' · ' + esc(v.plan_nom) : ''} · ${esc(date(v.cree))}</p></div>
      <div class="rangee">${v.statut === 'active' ? '<button type="button" class="sec danger" data-action="annuler">Annuler</button>' : '<button type="button" class="sec" data-action="retablir">Rétablir</button>'}</div>
    </article>`).join('') || '<p class="doux">Aucun paiement pour le moment.</p>'}
    <p class="petit doux">Premium à vérifier : accorde-le depuis la liste des membres, dans Réglages.</p>
  </section>
  <section class="bloc"><h2>Valider une inscription à la main</h2>
    <form id="sp-accorder"><label>E-mail du compte<input type="email" name="email" required></label><button>Valider l’inscription</button></form>
  </section>`;

  const envoyer = async (chemin, corps, message) => {
    try { await api(chemin, corps); toast(message); await adminPaiements(id); } catch (e) { fail(e); }
  };
  $('[data-url]').onclick = () => pmCopier(webhook, 'Adresse');
  $('#sp-liens').onsubmit = e => {
    e.preventDefault();
    envoyer('admin/reglages', { liens: Object.fromEntries(new FormData(e.target)) }, 'Liens enregistrés.');
  };
  $('#sp-accorder').onsubmit = e => {
    e.preventDefault();
    envoyer('admin/paiements/accorder', { code: 'inscription', email: e.target.elements.email.value, jours: 0 }, 'Inscription validée.');
  };
  $$('.pm-vente [data-action]').forEach(b => {
    b.onclick = () => envoyer('admin/paiements/vente', { ref: b.closest('.pm-vente').dataset.ref, action: b.dataset.action }, 'C’est fait.');
  });
}

/* ---------- premium par le lien SasPay ---------- */
function premiumSasPay() {
  const o = S.offrePremium;
  const d = document.createElement('dialog');
  d.innerHTML = `<h2>Passer premium</h2><p><b>${esc(o.prix)}</b> pour ${o.jours} jours.</p>${pmEmail()}
    <div class="rangee"><a class="btn" href="${esc(o.lien)}" target="_blank" rel="noopener">Payer avec SasPay →</a>
      <button type="button" class="sec" data-verifier>J’ai payé : vérifier</button><button type="button" class="sec" data-fermer>Fermer</button></div>`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  addEventListener('hashchange', () => d.close(), { once: true });
  pmBrancherCopie(d);
  $('[data-fermer]', d).onclick = () => d.close();
  $('[data-verifier]', d).onclick = e => pmVerifier(e.currentTarget, s => s.user.premium, 'Premium actif.', () => d.close());
  d.showModal();
}
