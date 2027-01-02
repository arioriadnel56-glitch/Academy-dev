/* ---------- accueil : inscription, connexion et présentation de la plateforme ---------- */
// Les chiffres affichés viennent de data/curriculum_90_days.json et de src/server.js : à mettre à jour ensemble.
const NIVEAUX_VITRINE = [
  ['1 – 15', 'Fondations du web', 'HTML, CSS, structure des pages'],
  ['16 – 30', 'JavaScript et logique', 'Variables, conditions, boucles, fonctions, DOM'],
  ['31 – 45', 'Python et algorithmique', 'Types, fonctions, collections, fichiers'],
  ['46 – 58', 'Données et SQL', 'Tables, requêtes, relations, sécurité'],
  ['59 – 75', 'Applications complètes', 'Architecture, formulaires, API, tests'],
  ['76 – 90', 'Projet final et portfolio', 'Concevoir, développer, tester, présenter'],
];

const blocVitrine = (surtitre, titre, texte) => `<article class="v-bloc"><span>${surtitre}</span><h3>${titre}</h3><p>${texte}</p></article>`;

function sectionsVitrine() {
  return `
  <section class="v-section v-methode" id="methode">
    <p class="v-invite">$ cma methode</p>
    <h2>Comment vous faites vos preuves</h2>
    <p class="v-chapeau">Chaque journée se gagne en trois étapes, dans l’ordre. Aucune ne se saute.</p>
    <div class="v-trio">
      ${blocVitrine('01', 'Le cours', 'Vous lisez la leçon partie par partie, puis vous répondez au quiz.')}
      ${blocVitrine('02', 'La pratique', 'Vous écrivez votre code dans l’éditeur intégré, avec aperçu, terminal et lecture des erreurs.')}
      ${blocVitrine('03', 'La vérification', 'Votre travail est contrôlé automatiquement : ce qui passe, ce qui manque et comment corriger.')}
    </div>
    <div class="v-regles">
      <p><b>2 h chrono</b>Le temps démarre au premier clic dans l’éditeur. À la fin, il se verrouille.</p>
      <p><b>Pas de copier-coller</b>Le collage est bloqué : le code que vous validez, c’est vous qui l’écrivez.</p>
      <p><b>100 % des leçons précédentes</b>Un niveau s’ouvre uniquement lorsque toutes les leçons précédentes sont validées. Le paiement et le premium ne permettent pas de sauter une étape.</p>
    </div>
  </section>

  <section class="v-section" id="parcours">
    <p class="v-invite">$ cma parcours --jours 90</p>
    <h2>Six niveaux, des bases au projet final</h2>
    <p class="v-chapeau">Chaque niveau se débloque après la validation complète de toutes les leçons précédentes. Aucun niveau ne peut être sauté.</p>
    <ol class="v-niveaux">
      ${NIVEAUX_VITRINE.map(([jours, nom, contenu]) => `<li><span>Jours ${jours}<em>Gratuit</em></span><h3>${nom}</h3><p>${contenu}</p></li>`).join('')}
    </ol>
  </section>

  <section class="v-section">
    <p class="v-invite">$ cma recompenses</p>
    <h2>Ce que vos preuves vous ouvrent</h2>
    <div class="v-quatre">
      ${blocVitrine('Badges', 'Un par réussite', 'Chaque leçon et chaque projet validés ajoutent un badge à votre profil.')}
      ${blocVitrine('Carte', 'Carte de développeur', 'Vous la codez vous-même, ligne par ligne. Elle s’ouvre après 15 jours validés.')}
      ${blocVitrine('Certificats', 'Vérifiables en ligne', 'Chacun possède son code : n’importe qui peut contrôler qu’il est authentique.')}
      ${blocVitrine('Les meilleurs', 'Après les 90 jours', 'Affichez votre profil parmi les diplômés et, si vous l’acceptez, soyez contacté pour collaborer.')}
    </div>
  </section>

  <section class="v-section v-appel">
    <h2>Prêt à faire vos preuves ?</h2>
    <p>Le jour 1 vous attend.</p>
    <button type="button" data-rejoindre>Créer mon compte →</button>
  </section>

  <footer class="v-pied">
    <p>LEARN. BUILD. PROVE. EARN.</p>
    <small>Les certificats sont délivrés par Code Master Academy (certification privée).</small>
    <nav class="v-liens" aria-label="Pages légales"><a href="licence.html">Conditions d’utilisation</a><a href="confidentialite.html">Confidentialité</a><a href="cookies.html">Cookies</a></nav>
  </footer>`;
}

// Du vrai code qui défile derrière le haut de page : c’est du texte, donc net sur tous les écrans.
const CODE_FOND = `<!doctype html>
<html lang="fr">
<body>
  <main class="carte">
    <h1>Code Master Academy</h1>
  </main>
</body>
</html>

function valider(jour) {
  const tests = verifier(jour.code);
  if (tests.every(ok)) {
    badges.push(jour.numero);
    return "Jour validé";
  }
  return corriger(tests);
}

def moyenne(notes):
    return sum(notes) / len(notes)

SELECT nom, badges
FROM apprenants
WHERE jours_valides = 90
ORDER BY nom;

git add .
git commit -m "Jour 1 terminé"

`;

// Le terminal de démonstration : [genre, texte].
const DEMO = [
  ['cmd', '$ cma verifier jour_01'],
  ['info', 'lecture de index.html…'],
  ['ok', '✓ structure de la page'],
  ['ok', '✓ titre et paragraphes'],
  ['ok', '✓ affichage sur téléphone'],
  ['bilan', 'Jour 1 validé · badge obtenu'],
];

const sansMouvement = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const patienter = ms => new Promise(r => setTimeout(r, ms));

// Écrit un texte lettre par lettre. S’arrête dès que la page change.
async function taper(element, texte, vitesse = 55) {
  element.textContent = '';
  for (const lettre of texte) {
    if (!element.isConnected) return false;
    element.textContent += lettre;
    await patienter(vitesse);
  }
  return true;
}

async function demonstration(boite) {
  const sortie = $('.v-sortie', boite), avance = $('.v-avance i', boite);
  while (boite.isConnected) {
    sortie.textContent = '';
    avance.style.width = '0';
    for (const [i, [genre, texte]] of DEMO.entries()) {
      const ligne = Object.assign(document.createElement('p'), { className: genre });
      sortie.append(ligne);
      if (genre === 'cmd') { if (!await taper(ligne, texte)) return; }
      else ligne.textContent = texte;
      await patienter(560);
      if (!boite.isConnected) return;
      avance.style.width = `${Math.round(100 * (i + 1) / DEMO.length)}%`;
    }
    await patienter(3500);
  }
}

// Les chiffres montent jusqu’à leur valeur.
function compter(element) {
  const fin = Number(element.dataset.compte), unite = element.dataset.unite || '';
  let debut;
  const image = t => {
    debut ??= t;
    const p = Math.min(1, (t - debut) / 1500);
    element.textContent = Math.round(fin * (1 - (1 - p) ** 3)) + unite;
    if (p < 1 && element.isConnected) requestAnimationFrame(image);
  };
  requestAnimationFrame(image);
}

// Les blocs des sections apparaissent quand ils arrivent à l’écran.
function reveler() {
  if (!('IntersectionObserver' in window)) return;
  const guetteur = new IntersectionObserver(entrees => {
    entrees.filter(e => e.isIntersecting).forEach((e, i) => {
      e.target.style.setProperty('--i', i);
      e.target.classList.add('vu');
      guetteur.unobserve(e.target);
    });
  }, { threshold: .12 });
  $$('.v-section :is(.v-invite, h2, .v-chapeau, .v-bloc, .v-regles p, .v-niveaux li, button), .v-appel>p, .v-pied').forEach(e => {
    e.classList.add('v-revele');
    guetteur.observe(e);
  });
}

function animerVitrine() {
  if (sansMouvement()) return; // le réglage « réduire les animations » du téléphone est respecté
  const invite = $('[data-taper]');
  if (invite) taper(invite, invite.textContent);
  $$('[data-compte]').forEach(compter);
  if ($('.v-demo')) demonstration($('.v-demo'));
  reveler();
}

function accueil(mode = 'register') {
  menu.innerHTML = '';
  const signup = mode === 'register';
  app.innerHTML = `
  <div class="entree vitrine ${signup ? '' : 'v-connexion'}">
    <div class="v-hero">
      <div class="v-fond" aria-hidden="true">
        <div class="v-photo"></div>
        <pre class="v-flux">${esc(CODE_FOND + CODE_FOND)}</pre>
        <i class="v-lueur"></i><i class="v-lueur deux"></i>
      </div>
      <header class="v-barre">
        <span class="brand"><span class="mark">&lt;/&gt;</span><span>Code Master<small>Academy</small></span></span>
        <button type="button" class="sec" data-mode="${signup ? 'login' : 'register'}">${signup ? 'Se connecter' : 'Créer un compte'}</button>
      </header>
      <div class="v-grille">
        <div class="v-texte">
          <p class="v-invite">$ <span data-taper>cma ${signup ? 'rejoindre --fondation' : 'reprendre'}</span><i class="v-curseur"></i></p>
          <h1>${signup ? 'Faites vos preuves pour rejoindre la <em>Fondation CMA.</em>' : 'Vos preuves vous <em>attendent.</em>'}</h1>
          <p>${signup
            ? 'Code Master Academy est un parcours de 90 jours pour tout développeur. Vous apprenez, vous codez dans le navigateur et chaque journée est vérifiée. Ici, la place ne se donne pas : <b>elle se&nbsp;gagne</b>.'
            : 'Reprenez votre parcours exactement là où vous l’avez laissé.'}</p>
          ${signup ? '<button type="button" class="sec v-voir" data-voir>Découvrir la plateforme ↓</button>' : ''}
        </div>

        <div class="v-carte" id="inscription">
          <div class="v-fenetre" aria-hidden="true"><i></i><i></i><i></i><span>~/cma/${signup ? 'inscription' : 'connexion'}</span></div>
          <div class="v-corps">
            <h2>${signup ? 'Créez votre compte' : 'Reconnectez-vous'}</h2>
            ${signup ? '<p class="doux petit">C’est gratuit : chaque niveau s’ouvre avec vos réussites.</p>' : ''}
            <div id="par-github" hidden><button type="button" class="sec">Continuer avec GitHub</button><p class="doux petit" style="text-align:center">ou avec ton e-mail</p></div>
            <p class="avis ok" id="gh-note" hidden></p>
            <form id="acces">
              ${signup ? '<label>Nom complet<input name="name" autocomplete="name" required></label>' : ''}
              <label>Adresse e-mail<input name="email" type="email" autocomplete="email" required></label>
              <label>Mot de passe ${signup ? '(8 caractères minimum)' : ''}<input name="password" type="password" minlength="${signup ? 8 : 1}" autocomplete="${signup ? 'new-password' : 'current-password'}" required></label>
              <p class="avis ko" role="alert" hidden></p>
              <button>${signup ? 'Créer mon compte →' : 'Se connecter →'}</button>
            </form>
            ${signup ? '<p class="v-accord">En créant un compte, vous acceptez les <a href="licence.html" target="_blank" rel="noopener">Conditions d’utilisation</a> et reconnaissez avoir lu la <a href="confidentialite.html" target="_blank" rel="noopener">Politique de confidentialité</a>.</p>' : ''}
            <p><a href="#" data-mode="${signup ? 'login' : 'register'}">${signup ? 'J’ai déjà un compte' : 'Créer un nouveau compte'}</a></p>
            ${signup ? '' : '<p><a href="#" id="oubli">Mot de passe oublié ?</a></p>'}
            <details><summary>Vérifier une carte</summary>
              <form method="get" action="/"><label>Code de vérification<input name="verifier" required></label><button class="sec">Vérifier</button></form>
            </details>
          </div>
        </div>

        ${signup ? `<div class="v-demo" aria-hidden="true">
          <div class="v-fenetre"><i></i><i></i><i></i><span>~/cma/verification</span></div>
          <div class="v-sortie">${DEMO.map(([genre, texte]) => `<p class="${genre}">${texte}</p>`).join('')}</div>
          <div class="v-avance"><i></i></div>
        </div>
        <ul class="v-chiffres">
          <li><b data-compte="90">90</b>jours de parcours</li>
          <li><b>2 h</b>par jour</li>
          <li><b data-compte="6">6</b>niveaux</li>
          <li><b data-compte="100" data-unite=" %">100 %</b>gratuit</li>
        </ul>` : ''}
      </div>
    </div>
    ${signup ? sectionsVitrine() : ''}
  </div>`;

  // Pas de liens « #section » ici : changer le hash relancerait render() et viderait le formulaire.
  const doux = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  $$('[data-mode]').forEach(b => { b.onclick = e => { e.preventDefault(); accueil(b.dataset.mode); scrollTo(0, 0); }; });
  if ($('[data-voir]')) $('[data-voir]').onclick = () => $('#methode').scrollIntoView({ behavior: doux });
  if ($('[data-rejoindre]')) $('[data-rejoindre]').onclick = () => {
    $('#inscription').scrollIntoView({ behavior: doux, block: 'center' });
    $('#acces input').focus({ preventScroll: true });
  };
  animerVitrine();
  if ($('#oubli')) $('#oubli').onclick = e => { e.preventDefault(); motDePasseOublie(); };

  // L'administrateur peut fermer les inscriptions : le serveur refuse, et la page le dit.
  if (signup) {
    const carte = $('#inscription');
    api('public').then(r => {
      if (r.inscriptions || !carte.isConnected) return;
      carte.classList.add('v-ferme');
      $('.v-corps h2', carte).textContent = 'Inscriptions fermées';
      $('.v-corps>p.doux', carte).textContent = 'Les nouvelles inscriptions sont suspendues pour le moment.'
        + (r.contact ? ' Contact : ' + r.contact : '');
      $('[data-rejoindre]')?.remove();
      const appel = $('.v-appel>p');
      if (appel) appel.textContent = 'Les inscriptions sont fermées pour le moment.';
    }).catch(() => {});
  }

  suiteGitHub(mode);

  $('#acces').onsubmit = async e => {
    e.preventDefault();
    const button = $('#acces button'), info = $('#acces .avis');
    button.disabled = true;
    try {
      const r = await api(mode, Object.fromEntries(new FormData(e.target)));
      token = r.token;
      store.set('t', token);
      await lierGitHub();
      S = null;
      scrollTo(0, 0);
      location.hash === '#tableau' ? render() : (location.hash = '#tableau');
      if (r.secours) montrerSecours(r.secours);
    } catch (err) {
      info.textContent = err.message;
      info.className = 'avis ko';
      info.hidden = false;
      button.disabled = false;
    }
  };
}

/* ---------- se connecter avec GitHub ---------- */
const ticketGitHub = () => { try { return JSON.parse(sessionStorage.getItem('gh-ticket')); } catch { return null; } };

function entrer(r) {
  token = r.token;
  store.set('t', token);
  S = null;
  location.hash === '#tableau' ? render() : (location.hash = '#tableau');
}

// Après l'inscription ou la connexion par e-mail, on rattache le compte GitHub confirmé.
async function lierGitHub() {
  const t = ticketGitHub();
  if (!t) return;
  sessionStorage.removeItem('gh-ticket');
  try { await api('github/lier', { ticket: t.ticket }); } catch (e) { fail(e); }
}

async function suiteGitHub(mode) {
  const zone = $('#par-github');
  const retour = sessionStorage.getItem('gh-retour');
  if (retour) {
    sessionStorage.removeItem('gh-retour');
    try {
      const r = await api('github/connexion', JSON.parse(retour));
      if (r.token) return entrer(r);
      sessionStorage.setItem('gh-ticket', JSON.stringify(r));
      return accueil('register');
    } catch (e) { fail(e); }
  }
  const t = ticketGitHub();
  if (t) {
    const note = $('#gh-note');
    note.textContent = mode === 'register' ? `GitHub confirmé (${t.login}). Ajoute maintenant ton adresse e-mail et un mot de passe.`
      : `Connecte-toi pour lier ton compte GitHub (${t.login}).`;
    note.hidden = false;
    const nom = $('#acces [name=name]');
    if (nom && !nom.value) nom.value = t.nom;
    return;
  }
  api('public').then(r => { if (r.github && zone.isConnected) zone.hidden = false; }).catch(() => {});
  $('button', zone).onclick = async () => {
    try {
      const nonce = crypto.randomUUID();
      sessionStorage.setItem('gh-connexion', nonce);
      location.href = (await api('github/connexion/depart', { nonce })).url;
    } catch (e) { fail(e); }
  };
}
