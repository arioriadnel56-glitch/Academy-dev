/* Pages ouvertes depuis les e-mails, et mot de passe oublié. */
function pageCompte(titre, corps) {
  menu.innerHTML = '';
  app.innerHTML = `<div class="entree"><p class="doux">$ cma compte</p><h1>${titre}</h1><div class="bloc">${corps}<p class="avis" id="info" hidden></p><p><a href="/">Aller à la connexion</a></p></div></div>`;
}
async function envoi(chemin, donnees) {
  const info = document.getElementById('info');
  try { info.textContent = (await api(chemin, donnees)).message; } catch (e) { info.textContent = e.message; }
  info.hidden = false;
}
function motDePasseOublie() {
  pageCompte('Mot de passe oublié', '<form id="f"><label>E-mail<input name="email" type="email" required></label><button>Recevoir le lien</button></form>');
  document.getElementById('f').onsubmit = e => { e.preventDefault(); envoi('oubli', { email: e.target.elements.email.value }); };
}
function lienEmail(query) {
  const confirmer = query.get('confirmer'), jeton = confirmer || query.get('reinit');
  history.replaceState(null, '', location.pathname);
  if (confirmer) { pageCompte('Confirmation', ''); return envoi('confirmer', { jeton }); }
  pageCompte('Nouveau mot de passe', '<form id="f"><label>Nouveau mot de passe (8 caractères minimum)<input name="p" type="password" minlength="8" autocomplete="new-password" required></label><button>Enregistrer</button></form>');
  document.getElementById('f').onsubmit = e => { e.preventDefault(); envoi('reinit', { jeton, password: e.target.elements.p.value }); };
}
