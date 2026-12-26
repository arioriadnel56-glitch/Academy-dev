// Compare le code d'un élève à la correction, côté serveur. La correction ne quitte jamais le serveur.
// On compare la structure (balises, propriétés, instructions), pas les textes ni les noms choisis.
// Le code de l'élève n'est jamais exécuté.
const vm = require('vm');

const sansCommentaires = c => String(c).replace(/<!--[\s\S]*?(-->|$)/g, ' ').replace(/\/\*[\s\S]*?(\*\/|$)/g, ' ')
  .replace(/(^|[\s;{}(),])\/\/[^\n]*/g, '$1');

const blocs = (code, nom) => [...code.matchAll(new RegExp(`<${nom}\\b([^>]*)>([\\s\\S]*?)</${nom}>`, 'gi'))];
const scripts = code => /<[a-z!]/i.test(code)
  ? blocs(code, 'script').filter(m => !/type\s*=\s*["'](module|application)/i.test(m[1])).map(m => m[2])
  : [code];
const sansTextes = js => js.replace(/`(\\.|[^`\\])*`|"(\\.|[^"\\\n])*"|'(\\.|[^'\\\n])*'/g, '""');

function structure(code) {
  const n = {}, plus = k => { n[k] = (n[k] || 0) + 1; };
  const html = code.replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1>/gi, '<$1$2></$1>');
  if (/<[a-z]/i.test(code)) for (const m of html.matchAll(/<([a-z][a-z0-9]*)/gi)) plus('balise ' + m[1].toLowerCase());
  for (const [, , css] of blocs(code, 'style')) for (const m of css.matchAll(/([a-z-]+)\s*:(?=[^{}]*[;}])/gi)) plus('css ' + m[1].toLowerCase());
  for (const js of scripts(code).map(sansTextes)) {
    for (const m of js.matchAll(/\b(function|return|if|else|for|while|const|let|class|async|await|new)\b|=>|\.([A-Za-z]+)\s*\(/g)) {
      const t = m[2] ? '.' + m[2] : m[0].replace(/^(=>)$/, 'function').replace(/^const$/, 'let').replace(/^(for|while)$/, 'boucle');
      plus('js ' + t);
    }
  }
  return n;
}

function balisesOuvertes(code) {
  if (!/<[a-z]/i.test(code)) return null;
  const pile = [], vides = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
  const html = code.replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3');
  for (const [tout, fin, nom] of html.matchAll(/<(\/?)([a-z][a-z0-9-]*)(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    const t = nom.toLowerCase();
    if (vides.test(t) || tout.endsWith('/>')) continue;
    if (!fin) pile.push(t);
    else if (pile.pop() !== t) return t;
  }
  return pile[0] || null;
}

// Renvoie null si le travail est accepté, sinon un message qui n'en dit pas plus que nécessaire.
function corriger(code, solution) {
  const eleve = sansCommentaires(code), modele = sansCommentaires(solution);
  const balise = balisesOuvertes(eleve);
  if (balise) return `La balise <${balise}> n’est pas bien ouverte ou fermée.`;
  for (const js of scripts(eleve)) {
    try { new vm.Script(js); } catch (e) { return 'Erreur de syntaxe JavaScript : ' + e.message; }
  }
  const attendu = structure(modele), obtenu = structure(eleve);
  let total = 0, trouve = 0;
  for (const [k, v] of Object.entries(attendu)) { total += v; trouve += Math.min(v, obtenu[k] || 0); }
  const score = total ? Math.round(100 * trouve / total) : 0;
  return score >= 80 ? null : `Ton travail correspond à ${score} % de ce qui est attendu (80 % requis). Relis la consigne et l’exercice.`;
}

module.exports = { corriger, sansCommentaires };
