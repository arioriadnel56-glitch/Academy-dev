// Vérification automatique : chaque critère est expliqué, avec une correction proposée.
// La correction secrète (si elle existe) ne quitte jamais le serveur.
const vm = require('vm');
const { passes, stripComments } = require('../public/verifications');
const { diagnose, explainJs } = require('../public/diagnostic');
const { corriger, sansCommentaires } = require('./correction');
const executeur = require('./executer');

const lignes = code => code.split('\n');
const ligneDe = (code, i) => code.slice(0, i).split('\n').length;
const effacer = s => s.replace(/[^\n]/g, ' ');

// Distance d'édition : sert à proposer « vouliez-vous écrire … ? ».
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
const proche = (mot, liste) => {
  let meilleur = null, score = mot.length < 4 ? 2 : 3;
  for (const x of liste) { const s = distance(mot, x); if (s < score) { meilleur = x; score = s; } }
  return meilleur;
};

const BALISES = ('a abbr address area article aside audio b base blockquote body br button canvas caption cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hr html i iframe img input ins kbd label legend li link main map mark menu meta meter nav noscript object ol optgroup option output p picture pre progress q s samp script search section select slot small source span strong style sub summary sup svg table tbody td template textarea tfoot th thead time title tr track u ul var video wbr path circle rect line polyline polygon g text defs use').split(' ');
const PROPRIETES = ('align-content align-items align-self animation appearance aspect-ratio background background-color background-image background-position background-repeat background-size border border-bottom border-collapse border-color border-left border-radius border-right border-style border-top border-width bottom box-shadow box-sizing caret-color color column-gap columns content cursor display filter flex flex-basis flex-direction flex-grow flex-shrink flex-wrap float font font-family font-size font-style font-weight gap grid grid-area grid-column grid-row grid-template grid-template-areas grid-template-columns grid-template-rows height inset justify-content justify-items justify-self left letter-spacing line-height list-style margin margin-bottom margin-left margin-right margin-top max-height max-width min-height min-width object-fit opacity order outline overflow overflow-x overflow-y padding padding-bottom padding-left padding-right padding-top perspective place-content place-items position right row-gap scroll-behavior size table-layout text-align text-decoration text-overflow text-shadow text-transform top transform transform-style transition vertical-align visibility white-space width word-break z-index backface-visibility break-inside accent-color').split(' ');
const FAUTES_JS = [
  [/\bconsol\.log\b|\bconsole\.lo\b|\bconsole\.lg\b|\bConsole\.log\b/, 'console.log'],
  [/\bgetElementByID\b|\bgetElementbyId\b|\bgetelementbyid\b|\bgetElementsById\b/, 'getElementById'],
  [/\baddEventListner\b|\baddEventlistener\b|\baddeventlistener\b|\baddEventListenner\b/, 'addEventListener'],
  [/\bdocumnet\.|\bdocment\.|\bDocument\.(get|query)/, 'document.'],
  [/\.textcontent\b|\.TextContent\b/, '.textContent'],
  [/\.lenght\b|\.legnth\b/, '.length'],
  [/\bqueryselector\b|\bquerrySelector\b/, 'querySelector'],
  [/\binnerHtml\b|\binnerhtml\b/, 'innerHTML'],
];

// Fautes d'écriture dans une page HTML/CSS/JS.
function fautesPage(code) {
  const fautes = [], L = lignes(code);
  const ajouter = (ligne, message, apres, conseil) => fautes.push({
    titre: message, ligne, avant: L[ligne - 1], apres: apres === L[ligne - 1] ? undefined : apres, conseil,
  });

  for (const [ligne, message] of diagnose(code)) {
    const texte = L[ligne - 1] || '';
    let apres, m;
    if ((m = message.match(/^<([\w-]+)> n’est jamais fermée/))) {
      const t = m[1];
      if (/^(a|h[1-6]|p|li|em|strong|b|i|span|button|label|title|td|th|option|caption|small|figcaption|legend|summary)$/.test(t)
        && new RegExp(`<${t}\\b[^>]*>[^<]+$`, 'i').test(texte)) apres = texte.trimEnd() + `</${t}>`;
    } else if (/point-virgule/.test(message)) apres = texte.trimEnd() + ';';
    ajouter(ligne, message, apres, apres ? undefined : 'Corrige cette ligne, puis relance la vérification.');
  }

  const sansBlocs = code.replace(/<!--[\s\S]*?(-->|$)/g, effacer)
    .replace(/(<(script|style)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (m, o, t, dedans, f) => o + effacer(dedans) + f);
  for (const m of sansBlocs.matchAll(/<\/?([a-zA-Z][\w-]*)/g)) {
    const t = m[1].toLowerCase();
    if (BALISES.includes(t) || t.includes('-')) continue;
    const bon = proche(t, BALISES), ligne = ligneDe(code, m.index);
    ajouter(ligne, `La balise <${m[1]}> n’existe pas${bon ? ` : voulais-tu écrire <${bon}> ?` : '.'}`,
      bon ? L[ligne - 1].replace(new RegExp(`(</?)${m[1]}\\b`, 'g'), '$1' + bon) : undefined);
  }

  for (const s of code.matchAll(/(<style\b[^>]*>)([\s\S]*?)<\/style>/gi)) {
    const css = s[2].replace(/\/\*[\s\S]*?\*\//g, effacer), debut = s.index + s[1].length;
    for (const m of css.matchAll(/([{;]\s*)([a-z][a-z-]*)(\s*:)(?=[^{}]*(;|\}))/gi)) {
      const p = m[2].toLowerCase();
      if (PROPRIETES.includes(p)) continue;
      const bon = proche(p, PROPRIETES);
      if (!bon) continue;
      const ligne = ligneDe(code, debut + m.index + m[1].length);
      ajouter(ligne, `CSS : la propriété « ${m[2]} » n’existe pas : voulais-tu écrire « ${bon} » ?`, L[ligne - 1].replace(m[2], bon));
    }
  }

  const scripts = [...code.matchAll(/(<script\b([^>]*)>)([\s\S]*?)<\/script>/gi)]
    .filter(s => !/type\s*=\s*["'](module|application)/i.test(s[2]));
  for (const s of scripts) {
    const premiere = ligneDe(code, s.index + s[1].length);
    lignes(s[3]).forEach((texte, i) => {
      for (const [motif, bon] of FAUTES_JS) {
        const m = texte.match(motif);
        if (m) ajouter(premiere + i, `JavaScript : « ${m[0]} » est mal écrit. Écris « ${bon} ».`, L[premiere + i - 1].replace(motif, bon));
      }
    });
    try { new vm.Script(s[3], { filename: 'eleve' }); } catch (e) {
      const n = Number(String(e.stack).match(/eleve:(\d+)/)?.[1] || 1);
      const ligne = Math.min(premiere + n - 1, L.length);
      ajouter(ligne, 'Erreur de syntaxe JavaScript : ' + e.message, undefined, explainJs(e.message));
    }
  }

  if (!fautes.length) {
    const refus = corriger(code, ''); // réutilise le contrôle des balises imbriquées
    const m = refus && refus.match(/La balise <([\w-]+)>/);
    if (m) {
      const i = L.findIndex(x => new RegExp(`<${m[1]}\\b`, 'i').test(x) && !new RegExp(`</${m[1]}>`, 'i').test(x));
      ajouter(Math.max(i, 0) + 1, refus, undefined, `Chaque <${m[1]}> doit avoir son </${m[1]}>, dans l’ordre inverse de l’ouverture.`);
    }
  }
  return fautes;
}

// Parenthèses, crochets et accolades : repère le premier qui ne va pas.
function paires(code, ligneDeDepart = 1) {
  const pile = [], ferme = { ')': '(', ']': '[', '}': '{' };
  let ligne = ligneDeDepart;
  for (const c of code) {
    if (c === '\n') ligne++;
    else if ('([{'.includes(c)) pile.push([c, ligne]);
    else if (ferme[c]) { const x = pile.pop(); if (!x || x[0] !== ferme[c]) return [ligne, `« ${c} » est en trop ou mal placé.`]; }
  }
  return pile.length ? [pile.at(-1)[1], `« ${pile.at(-1)[0]} » n’est jamais refermé.`] : null;
}
const sansChaines = code => code.replace(/("""[\s\S]*?"""|'''[\s\S]*?''')/g, effacer)
  .replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, m => '"' + ' '.repeat(Math.max(0, m.length - 2)) + '"');

function fautesPython(code) {
  const fautes = [], L = lignes(code);
  const nu = stripComments(sansChaines(code), 'python');
  const ajouter = (ligne, titre, apres, conseil) => fautes.push({ titre, ligne, avant: L[ligne - 1], apres, conseil });
  const N = lignes(nu);
  N.forEach((x, i) => { if ((x.match(/["']/g) || []).length % 2) ajouter(i + 1, 'Un guillemet n’est pas refermé.'); });
  const p = paires(nu);
  if (p) ajouter(p[0], p[1]);
  if (fautes.length) return fautes;
  let ouvert = 0;
  N.forEach((x, i) => {
    const debut = ouvert === 0;
    ouvert += (x.match(/[([{]/g) || []).length - (x.match(/[)\]}]/g) || []).length;
    const bloc = debut && /^\s*(if|elif|else|for|while|def|class|try|except|finally|with)\b/.test(x);
    if (bloc && ouvert === 0 && !x.includes(':')) ajouter(i + 1, 'Il manque « : » à la fin de cette ligne.', L[i].trimEnd() + ':');
    if (bloc && x.trimEnd().endsWith(':')) {
      const j = N.findIndex((y, k) => k > i && y.trim());
      if (j < 0 || N[j].match(/^\s*/)[0].length <= x.match(/^\s*/)[0].length) ajouter(Math.max(j, i) + 1, 'Décale de 4 espaces les lignes sous « : ».', j < 0 ? undefined : '    ' + L[j]);
    }
    const m = x.match(/\b(Print|pritn|prnit|pirnt)\s*\(/);
    if (m) ajouter(i + 1, `« ${m[1]} » est mal écrit. Écris « print ».`, L[i].replace(m[1], 'print'));
  });
  return fautes;
}

function fautesSql(code) {
  const fautes = [], L = lignes(code);
  const ajouter = (ligne, titre, apres, conseil) => fautes.push({ titre, ligne, avant: L[ligne - 1], apres, conseil });
  const nu = stripComments(code, 'sql').replace(/'(?:''|[^'\n])*'/g, "''");
  lignes(nu).forEach((x, i) => {
    if ((x.replace(/''/g, '').match(/'/g) || []).length % 2) ajouter(i + 1, 'Une apostrophe n’est pas refermée.');
    for (const [motif, bon] of [[/\bSELCT\b|\bSLECT\b|\bSELEC\b/i, 'SELECT'], [/\bFORM\b/i, 'FROM'], [/\bWERE\b|\bWHER\b/i, 'WHERE'], [/\bINSET\b|\bINSRT\b/i, 'INSERT'], [/\bUPDAT\b/i, 'UPDATE'], [/\bGRUOP\b|\bGOUP\b/i, 'GROUP']]) {
      const m = x.match(motif);
      if (m) ajouter(i + 1, `« ${m[0]} » est mal écrit. Écris « ${bon} ».`, L[i].replace(motif, bon));
    }
  });
  const p = paires(nu);
  if (p) ajouter(p[0], p[1]);
  let precedente = -1;
  lignes(nu).forEach((x, i) => {
    if (/^(INSERT|CREATE|UPDATE|DELETE)\b/i.test(x) && precedente >= 0 && !/;\s*$/.test(lignes(nu)[precedente])) {
      ajouter(precedente + 1, 'Il manque « ; » à la fin de cette requête.', L[precedente].trimEnd() + ';');
    }
    if (x.trim()) precedente = i;
  });
  return fautes;
}

// « La forme à suivre » : montrée seulement quand un critère échoue.
const FORMES = {
  html: [
    [/submit/, "formulaire.addEventListener('submit', event => {\n  event.preventDefault();\n});"],
    [/addEventListener/, "element.addEventListener('click', () => {\n  // …\n});"],
    [/createElement/, "const li = document.createElement('li');\nli.textContent = valeur;\nliste.append(li);"],
    [/querySelector|getElementById/, "const element = document.getElementById('identifiant');"],
    [/Math\\\.round/, 'const arrondi = Math.round(nombre);'],
    [/Number/, 'const nombre = Number(texte);'],
    [/else\\s\+if/, 'if (…) {\n} else if (…) {\n} else {\n}'],
    [/\\bfor\\s/, 'for (let i = 1; i <= 10; i++) {\n}'],
    [/\\breturn\\b/, 'function nom(a, b) {\n  return a * b;\n}'],
    [/localStorage\\\.setItem/, "localStorage.setItem('cle', JSON.stringify(donnees));"],
    [/@media/, '@media (max-width: 600px) {\n  /* … */\n}'],
    [/console\\\./, 'console.log(valeur);'],
  ],
  python: [
    [/except|try/, 'try:\n    …\nexcept ValueError:\n    …'],
    [/elif|else/, 'if condition:\n    …\nelif autre:\n    …\nelse:\n    …'],
    [/open/, 'with open("notes.txt", "w") as f:\n    f.write("texte\\n")'],
    [/\.items/, 'for cle, valeur in dictionnaire.items():\n    print(cle, valeur)'],
    [/def|return/, 'def nom(parametre):\n    return …'],
    [/append/, 'liste.append(valeur)'],
    [/for/, 'for element in liste:\n    …'],
    [/print/, 'print(valeur)'],
  ],
  sql: [
    [/group/, 'SELECT colonne, COUNT(*), SUM(autre)\nFROM table\nGROUP BY colonne;'],
    [/join|\\bon\\b/, 'SELECT a.colonne, b.colonne\nFROM a\nJOIN b ON b.a_id = a.id;'],
    [/create|primary|references/, 'CREATE TABLE nom(\n  id INTEGER PRIMARY KEY,\n  texte TEXT NOT NULL,\n  autre_id INTEGER REFERENCES autre(id)\n);'],
    [/insert/, "INSERT INTO table VALUES(1, 'texte');"],
    [/update/, "UPDATE table SET colonne = 'valeur' WHERE id = 1;"],
    [/delete/, 'DELETE FROM table WHERE colonne < 10;'],
    [/select|order|limit/, 'SELECT colonne FROM table\nWHERE condition\nORDER BY colonne DESC LIMIT 2;'],
  ],
};
function forme([, motif], lang) {
  if (lang === 'html') {
    const balise = motif.match(/^<\(?([a-z][a-z0-9]*)/)?.[1];
    if (balise) return /^(img|input|link|meta)$/.test(balise) ? `<${balise} attribut="valeur">` : `<${balise}>…</${balise}>`;
    const css = motif.match(/^(?:\([^)]*\))?([a-z][a-z-]+)\\s\*:/)?.[1];
    if (css && PROPRIETES.includes(css)) return `${css}: valeur;`;
  }
  return FORMES[lang]?.find(([re]) => re.test(motif))?.[1];
}

const normal = c => String(c || '').replace(/\r/g, '').replace(/\s+/g, ' ').trim();

/**
 * @returns {Promise<{ok:boolean, criteres:object[], sortie:string[]}>}
 */
async function verifier({ code, depart = '', checks = [], lang = 'html', solution, executer = true }) {
  const criteres = [];
  let sortie = [];
  const ecrit = normal(stripComments(code, lang)).length > 0 && normal(stripComments(code, lang)) !== normal(stripComments(depart, lang));
  criteres.push(ecrit ? { titre: 'C’est bien ton travail : le code a été modifié', ok: true }
    : { titre: 'Le code est encore celui du départ', ok: false, conseil: 'Retourne à la pratique et fais l’exercice. Un commentaire seul ne compte pas.' });

  const chercher = { html: fautesPage, python: fautesPython, sql: fautesSql }[lang];
  const fautes = chercher ? chercher(code) : [];
  if (chercher) {
    if (fautes.length) fautes.slice(0, 6).forEach(f => criteres.push({ ...f, ok: false }));
    else criteres.push({ titre: 'Aucune faute d’écriture détectée', ok: true });
  }

  // Les fichiers de l'élève sont déjà recollés dans la page ; seules les bibliothèques en ligne empêchent l'exécution ici.
  // Un bloc à la fois : une seule grande expression figeait le serveur sur une page remplie de <script>.
  const aDuScript = lang === 'html' && [...code.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].some(m => m[1].trim()) && !/<script\b[^>]*\bsrc\s*=\s*["']?(https?:)?\/\//i.test(code);
  if (aDuScript && executer && !fautes.length) {
    try {
      sortie = await executeur.sortie(code);
      criteres.push({ titre: 'Le JavaScript s’exécute sans planter', ok: true });
    } catch (e) {
      // Le moteur ajoute une trace interne quand la pile déborde : seul le premier message intéresse l'élève.
      const message = (e.message || 'boucle sans fin').split('\n')[0];
      criteres.push({ titre: 'Ton code plante à l’exécution : ' + message, ok: false, conseil: explainJs(message) });
    }
  }

  for (const c of checks) {
    const ok = passes(c, code, lang);
    criteres.push({ titre: c[0], ok, ...(!ok && { forme: forme(c, lang) }) });
  }

  // Avec la clé des corrections, on compare aussi la structure à la correction secrète.
  if (solution && lang === 'html' && criteres.every(c => c.ok)) {
    const refus = corriger(code, solution) || (aDuScript && await executeur.comparerExecution(code, solution));
    criteres.push(refus ? { titre: refus, ok: false, conseil: 'Relis la consigne : il manque une partie de ce qui est attendu.' }
      : { titre: 'Conforme à la correction de l’académie', ok: true });
  }
  return { ok: criteres.every(c => c.ok), criteres, sortie: sortie.slice(0, 40) };
}

module.exports = { verifier, sansCommentaires, forme, PROPRIETES };
