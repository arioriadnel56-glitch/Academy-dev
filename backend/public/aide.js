/* Dictionnaire du développeur connecté aux leçons (panneau latéral + Vocabulary to Master)
   et lecture du cours à voix haute. */
const MOTS_SECOURS = {
 'programme':'Une suite d’instructions que l’ordinateur exécute dans l’ordre.',
 'HTML':'Le langage qui décrit le contenu d’une page : titres, textes, images.',
 'CSS':'Le langage qui décrit l’apparence : couleurs, tailles, placement.',
 'JavaScript':'Le langage qui fait réagir la page : clics, calculs, changements.',
 'balise':'Un mot entre < et > qui annonce un élément. Exemple : <p> pour un paragraphe.',
 'élément':'Une balise ouvrante, son contenu et sa balise fermante.',
 'attribut':'Une information ajoutée dans une balise. Exemple : lang="fr".',
 'variable':'Une boîte qui porte un nom et garde une valeur.',
 'fonction':'Un bloc d’instructions nommé, que l’on peut relancer quand on veut.',
 'condition':'Une instruction qui s’exécute seulement si quelque chose est vrai.',
 'boucle':'Une instruction qui répète des actions.',
 'tableau':'Une liste de valeurs rangées dans l’ordre.',
 'objet':'Un groupe d’informations nommées qui décrivent une même chose.',
 'serveur':'Un ordinateur qui répond aux demandes des navigateurs.',
 'API':'Une porte d’entrée qui permet à deux programmes de se parler.',
 'JSON':'Format léger d’échange de données structurées.',
 'endpoint':'URL précise combinée à une méthode HTTP exposée par une API.',
 'middleware':'Fonction relais dans le traitement d’une requête serveur.'
};

const boiteSecours = document.createElement('dialog');
boiteSecours.innerHTML = `<h2>Dictionnaire</h2><input class="champ" type="search" placeholder="Chercher un mot" aria-label="Chercher un mot"><dl></dl><form method="dialog"><button>Fermer</button></form>`;
const champSecours = boiteSecours.querySelector('input'), listeSecours = boiteSecours.querySelector('dl');
const simpleAide = t => String(t || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
function montrerSecours() {
  listeSecours.textContent = '';
  for (const [mot, sens] of Object.entries(MOTS_SECOURS).filter(([m]) => simpleAide(m).includes(simpleAide(champSecours.value))).sort((a, b) => a[0].localeCompare(b[0], 'fr'))) {
    const t = document.createElement('dt'), d = document.createElement('dd');
    t.textContent = mot; d.textContent = sens; listeSecours.append(t, d);
  }
  if (!listeSecours.children.length) listeSecours.textContent = 'Ce mot n’est pas encore dans le dictionnaire.';
}
champSecours.oninput = montrerSecours;
document.body.append(boiteSecours);

const ouvrirTerme = (mot = '') => {
  if (typeof window.ouvrirFicheTerme === 'function' && token) {
    window.ouvrirFicheTerme(mot, { source: 'lesson' });
  } else {
    champSecours.value = mot; montrerSecours(); boiteSecours.showModal();
  }
};

const boutonDico = document.createElement('button');
boutonDico.type = 'button';
boutonDico.className = 'dico';
boutonDico.textContent = 'Dictionnaire';
boutonDico.onclick = () => ouvrirTerme('');
document.getElementById('outils').append(boutonDico);

/* ---------- lecture à voix haute (inchangée) ---------- */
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
  copie.querySelectorAll('button, pre, input, .vtm-box').forEach(e => e.remove());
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

/* ---------- surlignage contextuel connecté au Developer Dictionary ---------- */
const escRe = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let compiledCache = { key: 0, entries: [], regex: null };

async function getMatchTable() {
  let idx = [];
  if (typeof Dico !== 'undefined' && token) idx = await Dico.loadIndex();
  const key = idx.length;
  if (compiledCache.regex && compiledCache.key === key) return compiledCache;

  const map = new Map();
  if (idx.length) {
    for (const item of idx) {
      map.set(item.term.toLowerCase(), item.slug);
      for (const alias of (item.aliases || [])) {
        if (alias && alias.length >= 3 && !map.has(alias.toLowerCase())) {
          map.set(alias.toLowerCase(), item.slug);
        }
      }
    }
  } else {
    for (const word of Object.keys(MOTS_SECOURS)) map.set(word.toLowerCase(), word);
  }
  const labels = [...map.keys()].filter(k => k.length >= 3).sort((a, b) => b.length - a.length).slice(0, 180);
  const regex = labels.length
    ? new RegExp('(?<![\\p{L}<\\/])(' + labels.map(escRe).join('|') + ')(?![\\p{L}>])', 'iu')
    : null;
  compiledCache = { key, map, regex };
  return compiledCache;
}

async function souligner(section) {
  const { map, regex } = await getMatchTable();
  if (!regex || !section.isConnected) return;
  const vus = new Set(), noeuds = [], marche = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
  while (marche.nextNode()) {
    const parent = marche.currentNode.parentElement;
    if (parent && parent.closest('p, li') && !parent.closest('code, pre, label, button, a, .mot, .vtm-box')) {
      noeuds.push(marche.currentNode);
    }
  }
  for (const n of noeuds) {
    if (!n.isConnected || !n.textContent) continue;
    const m = regex.exec(n.textContent);
    if (!m) continue;
    const slug = map.get(m[1].toLowerCase());
    if (!slug || vus.has(slug)) continue;
    vus.add(slug);
    const suite = n.splitText(m.index);
    suite.splitText(m[0].length);
    const mot = document.createElement('span');
    mot.className = 'mot';
    mot.tabIndex = 0;
    mot.setAttribute('role', 'button');
    mot.title = 'Ouvrir la fiche du dictionnaire';
    mot.textContent = suite.textContent;
    mot.onclick = () => ouvrirTerme(slug);
    mot.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ouvrirTerme(slug); } };
    suite.replaceWith(mot);
  }
}

/* ---------- section "Vocabulary to Master" dans chaque leçon ---------- */
let currentVtmDay = null;
async function injectVocabularyToMaster(coursContainer) {
  if (!token || !location.hash.startsWith('#cours/')) return;
  const day = Number(location.hash.split('/')[1]);
  if (!Number.isInteger(day) || day < 1 || day > 90) return;
  currentVtmDay = day;

  let box = coursContainer.querySelector('.vtm-box');
  if (!box) {
    box = document.createElement('section');
    box.className = 'vtm-box';
    box.dataset.aide = 1;
    coursContainer.append(box);
  }
  try {
    const { terms } = await api(`vocab/lesson/${day}`);
    if (!box.isConnected) return;
    if (!terms.length) {
      box.remove();
      return;
    }
    const mastered = terms.filter(t => t.user_status === 'maitrise').length;
    box.innerHTML = `
      <div class="vtm-head">
        <h3>Vocabulary to Master · Jour ${day}</h3>
        <span class="doux petit">${mastered} / ${terms.length} maîtrisée${mastered > 1 ? 's' : ''} · <a href="#dictionnaire">Dictionnaire</a></span>
      </div>
      <div class="vtm-grid">
        ${terms.map(t => `<button type="button" class="vtm-item" data-vtm="${esc(t.slug)}">
          <b>${esc(t.term)}</b>
          <small>${esc(t.translation_fr)}</small>
          <div class="rangee" style="gap:5px;margin-top:2px">${Dico.badgeStatut(t.user_status)}${Dico.badgeNiveau(t.level)}</div>
        </button>`).join('')}
      </div>`;
    $$('[data-vtm]', box).forEach(b => {
      b.onclick = () => ouvrirTerme(b.dataset.vtm);
    });
  } catch {
    box.remove();
  }
}

window.refreshLessonVocab = () => {
  const coursContainer = document.querySelector('.cours');
  if (coursContainer && currentVtmDay) injectVocabularyToMaster(coursContainer);
};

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
  const coursContainer = document.querySelector('.cours');
  if (coursContainer && !coursContainer.dataset.vtm) {
    coursContainer.dataset.vtm = 1;
    injectVocabularyToMaster(coursContainer);
  }
}).observe(document.getElementById('app'), { childList: true, subtree: true });

// Pas de bouton dictionnaire sur la page de connexion.
function cacher() { boutonDico.hidden = !!document.querySelector('#app .entree'); }
new MutationObserver(cacher).observe(document.getElementById('app'), { childList: true, subtree: true });
cacher();
