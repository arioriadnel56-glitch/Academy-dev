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
      <p><b>100 % des leçons précédentes</b>Un niveau s’ouvre uniquement après validation complète de toutes les leçons précédentes. Aucun saut par paiement ou premium.</p>
    </div>
  </section>

  <section class="v-section" id="parcours">
    <p class="v-invite">$ cma parcours --jours 90</p>
    <h2>Six niveaux, des bases au projet final</h2>
    <ol class="v-niveaux">
      ${NIVEAUX_VITRINE.map(([jours, nom, contenu], i) => `<li><span>Jours ${jours}${i ? '' : '<em>Gratuit</em>'}</span><h3>${nom}</h3><p>${contenu}</p></li>`).join('')}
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
  </footer>`;
}

function accueil(mode = 'register') {
  menu.innerHTML = '';
  const signup = mode === 'register';
  app.innerHTML = `
  <div class="entree vitrine ${signup ? '' : 'v-connexion'}">
    <div class="v-hero">
      <header class="v-barre">
        <span class="brand"><span class="mark">&lt;/&gt;</span><span>Code Master<small>Academy</small></span></span>
        <button type="button" class="sec" data-mode="${signup ? 'login' : 'register'}">${signup ? 'Se connecter' : 'Créer un compte'}</button>
      </header>
      <div class="v-grille">
        <div class="v-texte">
          <p class="v-invite">$ cma ${signup ? 'rejoindre --fondation' : 'reprendre'}</p>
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
            ${signup ? '<p class="doux petit">Le premier niveau, soit 15 jours, est gratuit.</p>' : ''}
            <form id="acces">
              ${signup ? '<label>Nom complet<input name="name" autocomplete="name" required></label>' : ''}
              <label>E-mail<input name="email" type="email" autocomplete="email" required></label>
              <label>Mot de passe ${signup ? '(8 caractères minimum)' : ''}<input name="password" type="password" minlength="${signup ? 8 : 1}" autocomplete="${signup ? 'new-password' : 'current-password'}" required></label>
              <p class="avis ko" role="alert" hidden></p>
              <button>${signup ? 'Créer mon compte →' : 'Se connecter →'}</button>
            </form>
            <p><a href="#" data-mode="${signup ? 'login' : 'register'}">${signup ? 'J’ai déjà un compte' : 'Créer un nouveau compte'}</a></p>
            ${signup ? '' : '<p><a href="#" id="oubli">Mot de passe oublié ?</a></p>'}
            <details><summary>Vérifier une carte</summary>
              <form method="get" action="/"><label>Code de vérification<input name="verifier" required></label><button class="sec">Vérifier</button></form>
            </details>
          </div>
        </div>

        ${signup ? `<ul class="v-chiffres">
          <li><b>90</b>jours de parcours</li>
          <li><b>2 h</b>par jour</li>
          <li><b>6</b>niveaux</li>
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
  if ($('#oubli')) $('#oubli').onclick = e => { e.preventDefault(); motDePasseOublie(); };

  $('#acces').onsubmit = async e => {
    e.preventDefault();
    const button = $('#acces button'), info = $('#acces .avis');
    button.disabled = true;
    try {
      const r = await api(mode, Object.fromEntries(new FormData(e.target)));
      if (!r.token) { info.textContent = r.message; info.className = 'avis ok'; info.hidden = false; return; }
      token = r.token;
      store.set('t', token);
      S = null;
      scrollTo(0, 0);
      location.hash === '#tableau' ? render() : (location.hash = '#tableau');
    } catch (err) {
      info.textContent = err.message;
      info.className = 'avis ko';
      info.hidden = false;
      button.disabled = false;
    }
  };
}
