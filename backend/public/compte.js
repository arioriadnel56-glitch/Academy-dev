/* Mot de passe perdu et code de secours. */
function pageCompte(titre, corps) {
  menu.innerHTML = '';
  app.innerHTML = `<div class="entree"><p class="doux">$ cma compte</p><h1>${titre}</h1><div class="bloc">${corps}<p class="avis" id="info" role="status" hidden></p><p><a href="/" data-connexion>Aller à la connexion</a></p></div></div>`;
  app.querySelector('[data-connexion]').onclick = e => { e.preventDefault(); accueil('login'); scrollTo(0, 0); };
}
function dire(message, ok) {
  const info = document.getElementById('info');
  info.textContent = message;
  info.className = 'avis ' + (ok ? 'ok' : 'ko');
  info.hidden = false;
}

// Étape 1 : l'adresse. Étape 2 : le code et le nouveau mot de passe.
function motDePasseOublie(email = '') {
  pageCompte('Mot de passe oublié', `
    <p>Donne ton adresse : tu recevras un code par e-mail. Si tu as gardé ton <b>code de secours</b>, tu n’as rien à attendre.</p>
    <form id="f"><label>Adresse de ton compte<input name="email" type="email" autocomplete="username" required></label>
      <button>Demander un code</button>
      <p><button type="button" class="sec" id="jai">J’ai déjà un code</button></p></form>`);
  const f = document.getElementById('f');
  f.elements.email.value = email;
  document.getElementById('jai').onclick = () => saisirCode(f.elements.email.value);
  f.onsubmit = async e => {
    e.preventDefault();
    try {
      const adresse = f.elements.email.value;
      saisirCode(adresse, await api('oubli', { email: adresse }));
    } catch (err) { dire(err.message); }
  };
}

function saisirCode(email, demande) {
  pageCompte('Choisir un nouveau mot de passe', `
    ${demande ? `<div class="avis ok">${esc(demande.message)}${demande.contact ? `<br><b>Contact :</b> ${esc(demande.contact)}` : ''}</div>` : ''}
    <form id="f">
      <label>Adresse de ton compte<input name="email" type="email" autocomplete="username" required></label>
      <label>Code (reçu par e-mail, de secours ou donné par l’administration)<input name="code" class="code-saisie" autocomplete="one-time-code" autocapitalize="characters" spellcheck="false" maxlength="20" required></label>
      <label>Nouveau mot de passe (8 caractères minimum)<input name="password" type="password" minlength="8" autocomplete="new-password" required></label>
      <button>Changer mon mot de passe</button></form>`);
  const f = document.getElementById('f');
  f.elements.email.value = email || '';
  f.onsubmit = async e => {
    e.preventDefault();
    const bouton = f.querySelector('button');
    bouton.disabled = true;
    try {
      const r = await api('reinit', Object.fromEntries(new FormData(f)));
      pageCompte('Mot de passe changé', '<p>Tu peux te connecter avec ton nouveau mot de passe.</p>');
      montrerSecours(r.secours);
    } catch (err) { dire(err.message); bouton.disabled = false; }
  };
}

// Le code n'est affiché qu'une fois : le serveur n'en garde qu'une empreinte.
function montrerCode(titre, explication, code, envoi) {
  const d = document.createElement('dialog');
  d.className = 'code-fenetre';
  d.innerHTML = `<h2></h2><p></p><p class="code-unique"></p>
    <div class="rangee"><button type="button" data-copier>Copier le code</button><button type="button" class="sec" data-ok>J’ai noté le code</button></div>`;
  d.querySelector('h2').textContent = titre;
  d.querySelector('p').textContent = explication;
  d.querySelector('.code-unique').textContent = code;
  if (envoi) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = envoi.texte;
    b.onclick = async () => {
      b.disabled = true;
      try { await envoi.faire(); b.textContent = 'Envoyé ✓'; } catch (e) { b.disabled = false; d.querySelector('p').textContent = e.message; }
    };
    d.querySelector('.rangee').prepend(b);
  }
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('cancel', e => e.preventDefault()); // pas de fermeture par accident
  d.querySelector('[data-ok]').onclick = () => d.close();
  d.querySelector('[data-copier]').onclick = async e => {
    try { await navigator.clipboard.writeText(code); e.target.textContent = 'Copié ✓'; }
    catch { e.target.textContent = 'Recopie-le à la main'; }
  };
  d.showModal();
}
const montrerSecours = code => montrerCode('Ton code de secours',
  'Note-le dans un endroit sûr. Il te permet de choisir un nouveau mot de passe si tu oublies le tien. Il ne sera plus affiché, et il remplace l’ancien.', code);
