/* Dictionnaire du développeur et lecture du cours à voix haute. */
const MOTS = {
 'programme':'Une suite d’instructions que l’ordinateur exécute dans l’ordre.',
 'code':'Le texte que tu écris pour donner des instructions à la machine.',
 'navigateur':'Le logiciel qui affiche les sites : Chrome, Firefox, Safari.',
 'HTML':'Le langage qui décrit le contenu d’une page : titres, textes, images.',
 'CSS':'Le langage qui décrit l’apparence : couleurs, tailles, placement.',
 'JavaScript':'Le langage qui fait réagir la page : clics, calculs, changements.',
 'balise':'Un mot entre < et > qui annonce un élément. Exemple : <p> pour un paragraphe.',
 'élément':'Une balise ouvrante, son contenu et sa balise fermante.',
 'attribut':'Une information ajoutée dans une balise. Exemple : lang="fr".',
 'fichier':'Un document enregistré, avec un nom et une extension comme .html.',
 'dossier':'Une boîte qui range des fichiers.',
 'éditeur':'La zone ou le logiciel où tu écris ton code.',
 'aperçu':'Le résultat de ton code, tel que la personne le verra.',
 'console':'La zone où le programme écrit ses messages et ses erreurs.',
 'erreur':'Un message qui indique ce que la machine n’a pas compris, souvent avec la ligne.',
 'encodage':'La façon d’enregistrer les caractères. UTF-8 gère les accents.',
 'variable':'Une boîte qui porte un nom et garde une valeur.',
 'fonction':'Un bloc d’instructions nommé, que l’on peut relancer quand on veut.',
 'condition':'Une instruction qui s’exécute seulement si quelque chose est vrai.',
 'boucle':'Une instruction qui répète des actions.',
 'tableau':'Une liste de valeurs rangées dans l’ordre.',
 'objet':'Un groupe d’informations nommées qui décrivent une même chose.',
 'sélecteur':'En CSS, ce qui désigne les éléments à mettre en forme.',
 'propriété':'En CSS, ce que l’on veut régler. Exemple : color.',
 'serveur':'Un ordinateur qui répond aux demandes des navigateurs.',
 'base de données':'Un rangement organisé des informations, par exemple les comptes.',
 'API':'Une porte d’entrée qui permet à deux programmes de se parler.',
 'responsive':'Une page qui s’adapte au téléphone comme à l’ordinateur.',
 'déployer':'Mettre son site en ligne pour que d’autres puissent l’utiliser.'};

const boite = document.createElement('dialog');
boite.innerHTML = `<h2>Dictionnaire</h2><input class="champ" type="search" placeholder="Chercher un mot" aria-label="Chercher un mot"><dl></dl><form method="dialog"><button>Fermer</button></form>`;
const champ = boite.querySelector('input'), liste = boite.querySelector('dl');
const simple = t => t.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
function montrer() {
  liste.textContent = '';
  for (const [mot, sens] of Object.entries(MOTS).filter(([m]) => simple(m).includes(simple(champ.value))).sort((a, b) => a[0].localeCompare(b[0], 'fr'))) {
    const t = document.createElement('dt'), d = document.createElement('dd');
    t.textContent = mot; d.textContent = sens; liste.append(t, d);
  }
  if (!liste.children.length) liste.textContent = 'Ce mot n’est pas encore dans le dictionnaire.';
}
champ.oninput = montrer;
const ouvrir = (mot = '') => { champ.value = mot; montrer(); boite.showModal(); };
const bouton = document.createElement('button');
bouton.type = 'button'; bouton.className = 'dico'; bouton.textContent = 'Dictionnaire';
bouton.onclick = () => ouvrir();
document.body.append(boite);
document.getElementById('menu').before(bouton);

const voix = window.speechSynthesis;
let lecture;
function arreter() {
  voix?.cancel();
  if (lecture) lecture.textContent = '▶ Écouter';
  lecture = null;
}
function ecouter(section, b) {
  const encours = lecture === b;
  arreter();
  if (encours) return;
  const copie = section.cloneNode(true);
  copie.querySelectorAll('button, pre, input').forEach(e => e.remove());
  copie.querySelectorAll('h2, p, li').forEach(e => e.append('. '));
  lecture = b; b.textContent = '■ Arrêter';
  const phrases = (copie.textContent.match(/[^.!?]+[.!?]*/g) || []).filter(p => /\p{L}/u.test(p));
  phrases.forEach((p, i) => {
    const u = new SpeechSynthesisUtterance(p);
    u.lang = 'fr-FR'; u.rate = 0.9;
    if (i === phrases.length - 1) u.onend = arreter;
    voix.speak(u);
  });
}
addEventListener('hashchange', arreter);

// Dans chaque leçon : un bouton d'écoute par bloc, et les mots du dictionnaire soulignés.
const motif = new RegExp('(?<![\\p{L}<])(' + Object.keys(MOTS).join('|') + ')s?(?![\\p{L}>])', 'iu');
function souligner(section) {
  const vus = new Set(), noeuds = [], marche = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
  while (marche.nextNode()) if (marche.currentNode.parentElement.closest('p, li') && !marche.currentNode.parentElement.closest('code, pre, label, button')) noeuds.push(marche.currentNode);
  for (const n of noeuds) {
    const m = motif.exec(n.textContent);
    if (!m) continue;
    const cle = Object.keys(MOTS).find(k => k.toLowerCase() === m[1].toLowerCase());
    if (vus.has(cle)) continue;
    vus.add(cle);
    const suite = n.splitText(m.index);
    suite.splitText(m[0].length);
    const mot = document.createElement('span');
    mot.className = 'mot'; mot.tabIndex = 0; mot.textContent = suite.textContent;
    mot.onclick = () => ouvrir(cle);
    mot.onkeydown = e => { if (e.key === 'Enter') ouvrir(cle); };
    suite.replaceWith(mot);
  }
}
new MutationObserver(() => {
  for (const s of document.querySelectorAll('.cours > section:not([data-aide])')) {
    s.dataset.aide = 1;
    if (s.querySelector('form')) continue;
    souligner(s);
    if (!voix) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sec'; b.textContent = '▶ Écouter';
    b.onclick = () => ecouter(s, b);
    s.prepend(b);
  }
}).observe(document.getElementById('app'), { childList: true, subtree: true });

// Pas de bouton dictionnaire sur la page de connexion.
function cacher() { bouton.hidden = !!document.querySelector('#app .entree'); }
new MutationObserver(cacher).observe(document.getElementById('app'), { childList: true, subtree: true });
cacher();

// Les étapes cochées sont gardées sur l'appareil.
const cle = () => `pas-${S?.user?.id}-${document.querySelector('#app h1')?.textContent}`;
const cases = () => [...document.querySelectorAll('.pas input')];
document.getElementById('app').addEventListener('change', e => {
  if (e.target.closest('.pas')) try { localStorage.setItem(cle(), JSON.stringify(cases().map(c => c.checked))); } catch {}
});
new MutationObserver(() => {
  const liste = document.querySelector('.pas:not([data-lu])');
  if (!liste) return;
  liste.dataset.lu = 1;
  try { const vu = JSON.parse(localStorage.getItem(cle()) || '[]'); cases().forEach((c, i) => { c.checked = !!vu[i]; }); } catch {}
}).observe(document.getElementById('app'), { childList: true, subtree: true });

// Petit écran : un bouton « Menu » montre toutes les pages.
const menuEl = document.getElementById('menu');
const burger = document.createElement('button');
burger.type = 'button'; burger.id = 'burger'; burger.textContent = '☰ Menu';
const basculer = ouvert => { menuEl.classList.toggle('ouvert', ouvert); burger.setAttribute('aria-expanded', ouvert); };
burger.onclick = () => basculer(!menuEl.classList.contains('ouvert'));
menuEl.before(burger);
menuEl.addEventListener('click', () => basculer(false));
addEventListener('hashchange', () => basculer(false));
const afficher = () => { burger.hidden = !menuEl.children.length; };
new MutationObserver(afficher).observe(menuEl, { childList: true });
afficher();

// Chrono de 2 h, résumé à garder et fichiers du dossier.
let fichiers = [], minuteur;
const apiBase = api;
api = (u, b) => apiBase(u, b && u.startsWith('days/') ? { ...b, fichiers } : b);
function resume(titre) {
  const t = [titre, '', ...[...document.querySelectorAll('.cours > section')].filter(s => s.querySelector('h2') && !s.querySelector('form'))
    .map(s => '■ ' + s.querySelector('h2').textContent + '\n' + [...s.querySelectorAll(':scope p, :scope li')].slice(0, 4).map(p => '- ' + p.textContent.trim()).join('\n') + '\n')].join('\n');
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([t], { type: 'text/plain' })), download: 'resume.txt' });
  a.click();
}
new MutationObserver(async () => {
  const cours = document.querySelector('.cours:not([data-plus])');
  if (!cours) return;
  cours.dataset.plus = 1;
  const titre = document.querySelector('#app h1').textContent, zone = document.createElement('div');
  zone.innerHTML = '<p class="avis" id="chrono"></p><button type="button" class="sec">Garder le résumé</button>';
  zone.querySelector('button').onclick = () => resume(titre);
  if (/^#cours\/3$/.test(location.hash)) {
    zone.insertAdjacentHTML('beforeend', '<label>Fichiers de ton dossier<input type="file" multiple></label>');
    zone.querySelector('input').onchange = e => { fichiers = [...e.target.files].map(f => f.name); };
  }
  cours.prepend(zone);
  const bouton = document.createElement('button');
  bouton.type = 'button'; bouton.id = 'pause';
  zone.querySelector('#chrono').after(bouton);
  let etat, fin;
  const tic = () => {
    const sec = etat.pause ? etat.reste : Math.max(0, Math.round((fin - Date.now()) / 1000));
    zone.querySelector('#chrono').textContent = sec ? `⏱ ${etat.pause ? 'En pause' : 'Temps restant'} : ${new Date(sec * 1000).toISOString().slice(11, 19)}` : 'Temps écoulé. À demain !';
    bouton.textContent = etat.pause ? '▶ Reprendre' : '⏸ Pause';
    bouton.hidden = !sec;
  };
  const maj = async action => { etat = await apiBase('chrono', action && { action }); fin = Date.now() + etat.reste * 1000; tic(); };
  bouton.onclick = () => maj(etat.pause ? 'reprendre' : 'pause');
  await maj();
  minuteur = setInterval(tic, 1000);
}).observe(document.getElementById('app'), { childList: true, subtree: true });
