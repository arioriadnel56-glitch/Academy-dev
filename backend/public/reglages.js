/* Page « Réglages », réservée à l'administrateur. Le serveur vérifie le droit à chaque action. */
const ETATS_FONCTION = { tous: 'Pour tous', premium: 'Premium seulement', ferme: 'Désactivée' };
const jourCourt = d => new Date(d).toLocaleDateString('fr');

const interrupteur = (nom, titre, aide, coche) => `<label class="interrupteur"><span><b>${titre}</b><small>${aide}</small></span>
  <input type="checkbox" role="switch" data-reglage="${nom}" ${coche ? 'checked' : ''}></label>`;

const choixDuree = '<select data-duree aria-label="Durée du premium"><option value="1">1 mois</option><option value="3">3 mois</option><option value="12">1 an</option><option value="0" selected>Sans limite</option></select>';

const identite = m => `<b>${esc(m.name)}</b> ${m.premium ? '<span class="etat premium">Premium</span>' : ''} ${m.admin ? '<span class="etat">Admin</span>' : ''}
  <small>${esc(m.numero)} · ${esc(m.email)}${m.premium && m.premium_fin ? ' · premium jusqu’au ' + jourCourt(m.premium_fin) : ''}</small>`;

const ligneMembre = m => `<div class="membre" data-id="${m.id}"><div>${identite(m)}</div>
  <div class="rangee">${m.premium ? '<button type="button" class="sec danger" data-action="retirer">Retirer le premium</button>' : choixDuree + '<button type="button" data-action="activer">Activer le premium</button>'}
    <button type="button" class="sec" data-action="code">Code mot de passe</button></div></div>`;

const ligneDemande = m => [
  m.premium_demande ? `<div class="membre" data-id="${m.id}"><div>${identite(m)}<small>Demande le premium (${jourCourt(m.premium_demande)})</small></div>
    <div class="rangee">${choixDuree}<button type="button" data-action="activer">Activer</button><button type="button" class="sec" data-action="ignorer-premium">Ignorer</button></div></div>` : '',
  m.mdp_demande ? `<div class="membre" data-id="${m.id}"><div>${identite(m)}<small>Mot de passe perdu (${jourCourt(m.mdp_demande)})</small></div>
    <div class="rangee"><button type="button" data-action="code">Préparer un code</button><button type="button" class="sec" data-action="ignorer-mdp">Ignorer</button></div></div>` : '',
].join('');

async function reglages() {
  const vue = renderId;
  app.innerHTML = '<h1>Réglages</h1><p class="doux">Chargement…</p>';
  let d = await api('admin/reglages');
  if (vue !== renderId) return;
  app.innerHTML = `
  <header class="tete"><div><h1>Réglages</h1><p class="doux">${d.comptes.total} compte${d.comptes.total > 1 ? 's' : ''}, dont ${d.comptes.premium} premium.</p></div></header>
  <div id="reglages">
    <section class="bloc"><h2>Demandes en attente</h2><div id="demandes"></div></section>
    <section class="bloc"><h2>Accès</h2>
      ${interrupteur('inscriptions', 'Inscriptions ouvertes', 'Éteint : personne ne peut créer de compte.', d.reglages.inscriptions)}
      ${interrupteur('paiement', 'Paiement en ligne (SasPay)', d.paiementPossible ? 'Allumé : un élève peut payer pour ouvrir un niveau, sans passer par toi.' : 'Les clés SasPay ne sont pas configurées : le bouton de paiement reste caché.', d.reglages.paiement)}
      <form id="contact" style="margin-top:16px"><label>Comment te contacter (affiché aux élèves)<input name="contact" maxlength="200" placeholder="Exemple : WhatsApp +229 …"></label>
        <button class="sec">Enregistrer le contact</button></form>
      <p style="margin-top:16px"><a class="btn" href="#admin-paiements">Liens de paiement et webhook Systeme.io</a></p>
      <form id="groupe" style="margin-top:16px"><label>Lien du groupe WhatsApp de la communauté<input name="groupe" type="url" maxlength="200" placeholder="https://chat.whatsapp.com/…"></label>
        <button class="sec">Enregistrer le groupe</button></form>
    </section>
    <section class="bloc"><h2>Fonctionnalités</h2>
      <p class="doux petit">Pour chacune : ouverte à tous, réservée au premium, ou désactivée. Toi, tu gardes toujours l’accès. Les leçons et le tableau de bord restent ouverts.</p>
      <div class="reglage-fonctions">${Object.entries(d.fonctions).map(([k, nom]) => `<label>${esc(nom)}<select data-fonction="${k}">
        ${Object.entries(ETATS_FONCTION).map(([v, t]) => `<option value="${v}" ${(d.reglages.fonctions[k] || 'tous') === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div>
      <p class="doux petit">« Premium » ouvre aussi tous les niveaux au membre, sans attendre les badges.</p>
    </section>
    <section class="bloc"><h2>Membres</h2>
      <form id="chercher" role="search"><label>Nom ou adresse<input name="q" type="search" autocomplete="off"></label></form>
      <div id="membres"></div>
    </section>
  </div>`;
  const page = $('#reglages'), champ = $('#chercher input');
  $('#contact input').value = d.reglages.contact;
  $('#groupe input').value = d.reglages.groupe || '';
  $('#groupe').onsubmit = async e => {
    e.preventDefault();
    try { await api('admin/reglages', { groupe: e.target.elements.groupe.value }); toast('Lien du groupe enregistré.'); } catch (err) { fail(err); }
  };

  const demandes = () => { $('#demandes', page).innerHTML = d.demandes.map(ligneDemande).join('') || '<p class="doux">Aucune demande.</p>'; };
  let derniere = 0;
  const membres = async () => {
    const n = ++derniere;
    const liste = await api('admin/membres?q=' + encodeURIComponent(champ.value.trim()));
    if (n === derniere && page.isConnected) $('#membres', page).innerHTML = liste.map(ligneMembre).join('') || '<p class="doux">Personne ne correspond.</p>';
  };
  const rafraichir = async () => {
    d = await api('admin/reglages');
    S = await api('me');
    if (!page.isConnected) return;
    demandes();
    coque('reglages');
    await membres();
  };
  demandes();
  await membres();

  let attente;
  champ.oninput = () => { clearTimeout(attente); attente = setTimeout(() => membres().catch(fail), 300); };
  $('#chercher').onsubmit = e => { e.preventDefault(); membres().catch(fail); };
  $('#contact').onsubmit = async e => {
    e.preventDefault();
    try { await api('admin/reglages', { contact: e.target.elements.contact.value }); toast('Contact enregistré.'); } catch (err) { fail(err); }
  };
  page.onchange = async e => {
    const { reglage, fonction } = e.target.dataset;
    if (!reglage && !fonction) return;
    try {
      await api('admin/reglages', reglage ? { [reglage]: e.target.checked } : { fonctions: { [fonction]: e.target.value } });
      toast('Enregistré.');
    } catch (err) {
      if (reglage) e.target.checked = !e.target.checked;
      fail(err);
    }
  };
  page.onclick = async e => {
    const bouton = e.target.closest('[data-action]');
    if (!bouton) return;
    const ligne = bouton.closest('.membre'), user_id = Number(ligne.dataset.id), action = bouton.dataset.action;
    bouton.disabled = true;
    try {
      if (action === 'activer' || action === 'retirer') {
        await api('admin/premium', { user_id, actif: action === 'activer', duree: Number($('[data-duree]', ligne)?.value || 0) });
        toast(action === 'activer' ? 'Premium activé.' : 'Premium retiré.');
      } else if (action === 'code') {
        const r = await api('admin/code', { user_id });
        montrerCode('Code pour ' + r.name, 'Vérifie que c’est bien cette personne. Le code marche une seule fois, pendant 24 heures, avec l’adresse ' + r.email + '.', r.code,
          r.envoiPret && { texte: 'Envoyer à son e-mail', faire: () => api('admin/envoyer-code', { user_id, code: r.code }) });
      } else {
        await api('admin/ignorer', { user_id, type: action === 'ignorer-mdp' ? 'mdp' : 'premium' });
      }
      await rafraichir();
    } catch (err) { bouton.disabled = false; fail(err); }
  };
}
