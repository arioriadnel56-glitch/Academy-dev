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
    <p class="petit doux">L’abonnement premium (anatomies des cours) est séparé et facultatif.</p>
    <p><button type="button" class="sec" data-sortir>Se déconnecter</button></p>
  </div></div>`;
  pmBrancherCopie(app);
  $('[data-sortir]', app).onclick = deconnexion;
  const v = $('[data-verifier]', app);
  if (v) v.onclick = () => pmVerifier(v, s => !s.bloque, 'Paiement reçu. Bienvenue !');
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
async function adminPaiements(id, ouverts = []) {
  const p = await api('admin/paiements');
  if (id !== renderId || !location.hash.startsWith('#admin-paiements')) return;
  const date = d => d ? new Date(d).toLocaleString('fr', { dateStyle: 'short', timeStyle: 'short' }) : '';
  const nomOffre = code => p.offres.find(o => o.code === code)?.nom || code;
  const choix = p.offres.map(o => `<option value="${o.code}">${esc(o.nom)}</option>`).join('');
  const pretes = o => o.lien && o.plan;
  const inscription = p.offres.find(o => o.code === 'inscription');
  const cle = { environnement: ['Définie dans les variables d’environnement de l’hébergeur', 'ok'], enregistre: ['Enregistrée', 'ok'], absent: ['Pas encore de clé', 'ko'] }[p.secret];

  app.innerHTML = `
  <header class="tete"><div><h1>Paiements Systeme.io</h1><p class="doux">Frais d’inscription et abonnements premium.</p></div></header>

  <section class="bloc"><h2>1. Brancher le webhook</h2>
    <p>Adresse à coller dans Systeme.io :</p>
    <p class="rangee"><code class="pm-url">${esc(p.webhook)}</code><button type="button" class="sec" data-url>Copier</button></p>
    <p>Clé de signature : <span class="etat ${cle[1]}">${cle[0]}</span></p>
    ${p.secret === 'environnement' ? '' : `
      <p class="rangee"><button type="button" data-generer>${p.secret === 'absent' ? 'Créer une clé' : 'Créer une nouvelle clé'}</button></p>
      <div id="pm-cle"></div>
      <details><summary>J’ai déjà une clé</summary>
        <form id="pm-secret" class="rangee pm-ligne"><input type="password" name="secret" minlength="16" maxlength="200" autocomplete="off" placeholder="Colle ta clé (16 caractères minimum)" required aria-label="Clé de signature"><button class="sec">Enregistrer</button></form></details>`}
    <ol class="petit">
      <li>Dans Systeme.io, ouvre les réglages de ton compte, rubrique <b>Webhooks</b>, et crée un webhook.</li>
      <li>Colle l’adresse ci-dessus et <b>la même clé</b>.</li>
      <li>Coche les événements <b>Nouvelle vente</b> et <b>Vente annulée</b>.</li>
    </ol>
    <p class="petit doux">Utilise bien les webhooks des réglages : l’action « envoyer un webhook » des règles d’automatisation n’est pas signée et serait refusée.</p>
    <p class="petit">Dernier message reçu : ${p.dernierAppel ? `<b>${esc(date(p.dernierAppel.quand))}</b>, ${esc(p.dernierAppel.resultat)}` : 'aucun pour le moment.'}</p>
  </section>

  <section class="bloc"><h2>2. Les offres</h2>
    <p class="doux petit">Crée chaque produit dans Systeme.io, puis recopie ici le lien de sa page de paiement. L’identifiant est le nom (ou le numéro) de son tarif. Si tu ne le connais pas, laisse-le vide, fais un achat d’essai, puis choisis l’offre dans « Ventes reçues ».</p>
    ${p.offres.map(o => `
    <details class="pm-offre" data-code="${o.code}" ${ouverts.includes(o.code) ? 'open' : ''}>
      <summary><b>${esc(o.nom)}</b><span class="etat ${pretes(o) ? 'ok' : ''}">${pretes(o) ? 'Prête' : 'À compléter'}</span></summary>
      <form>
        <label>Lien de la page de paiement<input type="url" name="lien" value="${esc(o.lien)}" placeholder="https://…" maxlength="500"></label>
        <label>Prix affiché<input name="prix" value="${esc(o.prix)}" placeholder="${o.code === 'inscription' ? '5 000 FCFA' : '3 000 FCFA par mois'}" maxlength="60"></label>
        <label>Identifiant du tarif dans Systeme.io <small class="doux">(plusieurs : sépare par des virgules)</small><input name="plan" value="${esc(o.plan)}" maxlength="300"></label>
        <label>Durée d’accès en jours <small class="doux">(0 = jusqu’à l’annulation de la vente)</small><input type="number" name="jours" min="0" max="3660" value="${o.jours || 0}"></label>
        <button>Enregistrer</button>
      </form>
    </details>`).join('')}
  </section>

  <section class="bloc"><h2>3. Frais d’inscription</h2>
    <p><span class="etat ${p.inscriptionActive ? 'ok' : ''}">${p.inscriptionActive ? 'Demandés aux nouveaux inscrits' : 'Désactivés : l’inscription est libre'}</span></p>
    <p class="petit doux">Les comptes créés avant la première activation${p.inscriptionDepuis ? ` (le ${esc(date(p.inscriptionDepuis))})` : ''} restent dispensés. L’équipe aussi.</p>
    ${!p.inscriptionActive && (p.secret === 'absent' || !pretes(inscription)) ? '<p class="petit">Pour activer : enregistre d’abord la clé, puis le lien et l’identifiant des frais d’inscription.</p>' : ''}
    <button type="button" class="${p.inscriptionActive ? 'sec danger' : ''}" data-inscription>${p.inscriptionActive ? 'Désactiver les frais' : 'Demander les frais d’inscription'}</button>
  </section>

  <section class="bloc"><h2>Ventes reçues</h2>
    ${p.ventes.map(v => `
    <article class="pm-vente" data-ref="${esc(v.ref)}">
      <div><b>${esc(v.compte || v.email)}</b> <span class="etat ${v.statut === 'active' ? 'ok' : 'ko'}">${v.statut === 'active' ? 'Active' : 'Annulée'}</span>
        <p class="petit doux">${esc(v.email)}${v.email_achat !== v.email ? ` (payé avec ${esc(v.email_achat)})` : ''} · ${esc(date(v.cree))}${v.source === 'manuel' ? ' · accordé à la main' : ''}${v.expire ? ` · jusqu’au ${esc(date(v.expire))}` : ''}</p>
        <p class="petit">${v.offre ? esc(nomOffre(v.offre)) : `<b class="pm-alerte">Offre inconnue</b> : tarif « ${esc(v.plan_nom || v.plan_id || '?')} »`}
          ${v.compte ? '' : ' · <b class="pm-alerte">aucun compte avec cet e-mail</b>'}</p></div>
      <div class="rangee">
        ${v.offre ? '' : `<select aria-label="Offre de cette vente">${choix}</select><button type="button" data-action="associer">C’est cette offre</button>`}
        ${v.compte ? '' : '<button type="button" class="sec" data-action="attribuer">Rattacher à un compte</button>'}
        ${v.statut === 'active' ? '<button type="button" class="sec danger" data-action="annuler">Retirer l’accès</button>' : '<button type="button" class="sec" data-action="retablir">Rétablir</button>'}
      </div>
    </article>`).join('') || '<p class="doux">Aucune vente pour le moment.</p>'}
  </section>

  <section class="bloc"><h2>Accorder un accès à la main</h2>
    <p class="doux petit">Pour un paiement reçu autrement, ou un cadeau.</p>
    <form id="pm-accorder">
      <label>E-mail du compte<input type="email" name="email" required></label>
      <label>Offre<select name="code">${choix}</select></label>
      <label>Durée en jours <small class="doux">(0 = sans limite)</small><input type="number" name="jours" min="0" max="3660" value="0"></label>
      <button>Accorder l’accès</button>
    </form>
  </section>`;

  const recharger = () => adminPaiements(id, $$('.pm-offre[open]').map(d => d.dataset.code));
  const envoyer = async (chemin, corps, message) => {
    try { const r = await api('admin/paiements/' + chemin, corps); if (message) toast(message); return r; } catch (e) { fail(e); return null; }
  };
  $('[data-url]').onclick = () => pmCopier(p.webhook, 'Adresse');
  const generer = $('[data-generer]');
  if (generer) generer.onclick = async () => {
    if (p.secret !== 'absent' && !confirm('L’ancienne clé cessera de fonctionner tant que tu n’auras pas collé la nouvelle dans Systeme.io. Continuer ?')) return;
    const r = await envoyer('secret', { generer: true });
    if (!r) return;
    generer.disabled = true;
    $('#pm-cle').innerHTML = `<div class="avis ok"><b>Copie cette clé maintenant :</b> elle ne sera plus affichée.<p class="rangee"><code class="pm-url">${esc(r.secret)}</code><button type="button" class="sec" data-copier-cle>Copier</button></p></div>`;
    $('[data-copier-cle]').onclick = () => pmCopier(r.secret, 'Clé');
  };
  const secret = $('#pm-secret');
  if (secret) secret.onsubmit = async e => {
    e.preventDefault();
    if (await envoyer('secret', { secret: secret.elements.secret.value }, 'Clé enregistrée.')) recharger();
  };
  $$('.pm-offre form').forEach(f => {
    f.onsubmit = async e => {
      e.preventDefault();
      const code = f.closest('.pm-offre').dataset.code;
      if (await envoyer('offre', { code, ...Object.fromEntries(new FormData(f)) }, 'Offre enregistrée.')) recharger();
    };
  });
  $('[data-inscription]').onclick = async () => {
    if (!p.inscriptionActive && !confirm('Les nouveaux inscrits devront payer avant d’accéder à la plateforme. Continuer ?')) return;
    if (await envoyer('inscription', { active: !p.inscriptionActive }, 'Réglage enregistré.')) recharger();
  };
  $$('.pm-vente').forEach(v => {
    $$('[data-action]', v).forEach(b => {
      b.onclick = async () => {
        const action = b.dataset.action, corps = { ref: v.dataset.ref, action };
        if (action === 'associer') corps.code = $('select', v).value;
        if (action === 'attribuer') { corps.email = prompt('E-mail du compte à créditer :'); if (!corps.email) return; }
        if (action === 'annuler' && !confirm('Retirer l’accès ouvert par cette vente ?')) return;
        if (await envoyer('vente', corps, 'C’est fait.')) recharger();
      };
    });
  });
  $('#pm-accorder').onsubmit = async e => {
    e.preventDefault();
    if (await envoyer('accorder', Object.fromEntries(new FormData(e.target)), 'Accès accordé.')) recharger();
  };
}
