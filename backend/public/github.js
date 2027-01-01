/* Cours pratique : créer son profil GitHub et mettre son site en ligne. */
// Au retour de GitHub, on met le code de côté et on nettoie l'adresse.
(() => {
  const p = new URLSearchParams(location.search);
  if (!p.get('gh')) return;
  const nonce = sessionStorage.getItem('gh-connexion');
  sessionStorage.removeItem('gh-connexion');
  if (p.get('code')) sessionStorage.setItem(nonce ? 'gh-retour' : 'gh', JSON.stringify({ code: p.get('code'), state: p.get('state'), nonce: nonce || undefined }));
  history.replaceState(null, '', location.pathname + (nonce ? '' : '#github'));
})();

async function envoiGitHub(zone) {
  try {
    const attente = sessionStorage.getItem('gh');
    if (attente) { sessionStorage.removeItem('gh'); await api('github/connecter', JSON.parse(attente)); toast('Ton compte GitHub est lié.'); }
  } catch (e) { fail(e); }
  let g;
  try { g = await api('github/etat'); } catch (e) { zone.innerHTML = `<p>${esc(e.message)}</p>`; return; }
  zone.innerHTML = `<h2>Envoyer mes projets sur GitHub</h2>
    ${!g.pret ? '<p class="doux">Cette fonction n’est pas encore activée par l’équipe.</p>'
    : !g.login ? `<p>1. Pas encore de compte ? <a href="https://github.com/signup" target="_blank" rel="noopener">Crée-le sur GitHub</a>, confirme ton e-mail, puis reviens ici.</p>
        <p>2. Lie ton compte à la plateforme.</p><p class="rangee"><button type="button" data-lier>Lier mon compte GitHub</button></p>`
    : `<p>Compte lié : <b>${esc(g.login)}</b></p>
        ${g.projets.map(p => `<p class="rangee"><b>${esc(p.titre)}</b> ${p.valide ? `<button type="button" data-envoyer="${p.slug}">Envoyer sur GitHub</button>` : '<span class="etat">À terminer d’abord</span>'} <span data-lien="${p.slug}"></span></p>`).join('')}
        <p class="doux petit">Chaque projet va dans un dépôt public : n’y mets aucun mot de passe ni donnée privée.</p>
        <p class="rangee"><button type="button" class="sec" data-delier>Délier mon compte</button></p>`}`;
  const lier = $('[data-lier]', zone), delier = $('[data-delier]', zone);
  if (lier) lier.onclick = async () => { try { sessionStorage.removeItem('gh-connexion'); location.href = (await api('github/depart', {})).url; } catch (e) { fail(e); } };
  if (delier) delier.onclick = async () => { try { await api('github/deconnecter', {}); await envoiGitHub(zone); } catch (e) { fail(e); } };
  $$('[data-envoyer]', zone).forEach(b => {
    b.onclick = async () => {
      b.disabled = true;
      try {
        const r = await api('github/envoyer/' + b.dataset.envoyer, {});
        const lien = (url, texte) => `<a href="${esc(url)}" target="_blank" rel="noopener">${texte}</a>`;
        $(`[data-lien="${b.dataset.envoyer}"]`, zone).innerHTML = lien(r.depot, 'Voir le dépôt') + (r.site ? ' · ' + lien(r.site, 'Voir le site (en ligne dans quelques minutes)') : '');
        toast('Projet envoyé sur GitHub.');
      } catch (e) { fail(e); }
      b.disabled = false;
    };
  });
}

const SKILLS = { HTML: ['E34F26', 'html5'], CSS: ['663399', 'css'], JavaScript: ['F7DF1E', 'javascript'], Python: ['3776AB', 'python'], Git: ['F05032', 'git'], PostgreSQL: ['4169E1', 'postgresql'] };
const GH = [
  ['Créer ton compte', ['Va sur github.com et clique sur « Sign up ».', 'Choisis un nom d’utilisateur simple et sérieux, par exemple prenom-nom : les recruteurs le verront.', 'Confirme ton adresse e-mail avec le code reçu. L’offre gratuite suffit.', 'Dans Settings, « Password and authentication », active la double authentification et garde les codes de secours.'], 'tu arrives sur ta page d’accueil GitHub.'],
  ['Photo et présentation', ['Clique sur ton avatar, puis « Settings », « Public profile ».', 'Ajoute une photo nette de ton visage ou un logo à toi.', 'Remplis le nom, une bio d’une phrase (« J’apprends le développement web »), la ville et ton lien.', 'Enregistre avec « Update profile ». Ne publie ni numéro de téléphone ni adresse précise.'], 'ta photo et ta bio apparaissent sur github.com/tonpseudo.'],
  ['Créer la page de profil', ['Clique sur « + », « New repository ».', 'Nom du dépôt : exactement ton nom d’utilisateur.', 'Choisis « Public », active « Add README », puis « Create repository ».', 'Ouvre README.md, clique sur le crayon, colle le texte du générateur ci-dessous, puis « Commit changes ».'], 'ton texte s’affiche en haut de ton profil.'],
  ['Comprendre le Markdown et le décor', ['# fait un grand titre, ## un sous-titre.', '- commence une liste ; **mot** met en gras ; [texte](adresse) crée un lien.', '![description](adresse) affiche une image, par exemple une bannière que tu as créée et ajoutée au dépôt.', 'Important : sur la page de profil, le JavaScript ne s’exécute pas et ton CSS n’est pas appliqué. Les badges sont des images.'], 'l’onglet « Preview » montre le rendu avant d’enregistrer.'],
  ['Activer HTML, CSS et JavaScript avec GitHub Pages', ['Crée un dépôt public nommé tonpseudo.github.io.', 'Ajoute index.html, style.css et script.js (bouton « Add file »).', 'Dans le dépôt, « Settings », « Pages » : publie depuis la branche main.', 'Attends quelques minutes puis ouvre https://tonpseudo.github.io.'], 'ton site est en ligne, avec tes styles et ton JavaScript.'],
  ['Montrer tes projets et tes succès', ['Mets chaque projet dans son dépôt avec un README : but, capture d’écran, comment l’essayer.', 'Sur ton profil, « Customize your pins » épingle tes meilleurs dépôts.', 'Les « Achievements » de GitHub s’obtiennent par une vraie activité ; n’envoie pas de fausses contributions.', 'Ne publie jamais un mot de passe, une clé ou un fichier .env.'], 'un visiteur comprend en une minute ce que tu sais faire.'],
];
function readme(nom, phrase, skills) {
  return `# Salut, moi c’est ${nom || 'Ton Nom'} 👋\n\n${phrase || 'J’apprends le développement avec Code Master Academy.'}\n\n## Mes compétences\n\n`
    + skills.map(k => `![${k}](https://img.shields.io/badge/${k}-${SKILLS[k][0]}?style=for-the-badge&logo=${SKILLS[k][1]}&logoColor=white)`).join('\n')
    + '\n\n## Mes projets\n\n- [Mon premier site](https://tonpseudo.github.io)\n';
}
function atelierGitHub() {
  app.innerHTML = `<h1>Atelier GitHub</h1><p class="doux">Construis ton profil et mets ton premier site en ligne.</p>
  <section class="bloc" id="envoi"><p class="doux">Chargement…</p></section>
  ${GH.map(([t, pas, res], i) => `<section class="bloc"><h2>${i + 1}. ${t}</h2><ol>${pas.map(p => `<li>${esc(p)}</li>`).join('')}</ol><p><b>Résultat attendu :</b> ${res}</p></section>`).join('')}
  <form class="bloc" id="gen"><h2>Générateur de profil</h2>
    <label>Ton nom<input name="nom"></label><label>Ta phrase de présentation<input name="phrase"></label>
    <p>Coche seulement ce que tu as vraiment appris :</p>${Object.keys(SKILLS).map(k => `<label><input type="checkbox" value="${k}"> ${k}</label>`).join('')}
    <textarea readonly rows="10" aria-label="README à copier"></textarea><button type="button" id="copier">Copier</button></form>
  <form class="bloc" id="verif"><h2>Vérifier mon profil</h2><label>Ton nom d’utilisateur GitHub<input name="user" required pattern="[A-Za-z0-9-]{1,39}"></label><button>Vérifier</button><ul></ul></form>`;
  envoiGitHub(document.getElementById('envoi'));
  const gen = document.getElementById('gen'), verif = document.getElementById('verif');
  const maj = () => { gen.querySelector('textarea').value = readme(gen.elements.nom.value, gen.elements.phrase.value, [...gen.querySelectorAll(':checked')].map(c => c.value)); };
  gen.oninput = maj; maj();
  gen.querySelector('#copier').onclick = e => navigator.clipboard.writeText(gen.querySelector('textarea').value).then(() => { e.target.textContent = 'Copié'; });
  verif.onsubmit = async e => {
    e.preventDefault();
    const u = verif.elements.user.value.trim(), liste = verif.querySelector('ul');
    const lire = async chemin => { const r = await fetch('https://api.github.com/' + chemin); if (r.status === 404) return null; if (!r.ok) throw new Error(); return r.json(); };
    liste.textContent = 'Vérification…';
    try {
      const compte = await lire('users/' + u);
      if (!compte) { liste.textContent = 'Ce compte n’existe pas. Vérifie l’orthographe.'; return; }
      const page = await lire(`repos/${u}/${u}/readme`), site = await lire(`repos/${u}/${u}.github.io`);
      const texte = page ? atob(page.content.replace(/\n/g, '')) : '';
      liste.innerHTML = [['Compte créé', true], ['Nom affiché', !!compte.name], ['Bio remplie', !!compte.bio], ['Page de profil (README)', !!texte.trim()], ['Badges dans le README', texte.includes('img.shields.io')], ['Dépôt du site (GitHub Pages)', !!site]]
        .map(([t, ok]) => `<li>${ok ? '✅' : '⬜'} ${t}</li>`).join('') + '<li>Vérifie toi-même que ta photo est bien la tienne.</li>';
    } catch { liste.textContent = 'GitHub ne répond pas ou la limite de vérifications est atteinte. Réessaie dans une heure.'; }
  };
}
