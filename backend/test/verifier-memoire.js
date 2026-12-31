// Mémoire et anatomies : les erreurs sont bien reconnues, les fiches et les planches sont complètes.
const assert = require('assert/strict');
const fiches = require('../data/fiches');
const explications = require('../data/quiz-explications');
const { days } = require('../data/curriculum_90_days.json');
const lecons = require('../data/lecons/index.js');
const { ANATOMIES, JOURS_ANATOMIES } = require('../public/anatomies');
const { verifier } = require('../src/verifier');
const { classer, signauxDeVerification } = require('../src/memoire');

/* ---------- les planches ---------- */
let planches = 0;
for (const [cle, a] of Object.entries(ANATOMIES)) {
  assert.ok(a.t && a.r && a.p.length, `planche ${cle} incomplète`);
  if (a.g !== 'couches' && a.g !== 'boite') {
    const segments = a.c.match(/⟦[^⟦⟧]+⟧/g) || [];
    assert.equal(segments.length, a.p.length, `planche ${cle} : autant de morceaux que de noms`);
  }
  planches++;
}
for (let jour = 1; jour <= 90; jour++) {
  const liste = JOURS_ANATOMIES[jour];
  assert.ok(liste?.length, `jour ${jour} sans planche`);
  for (const entree of liste) assert.ok(ANATOMIES[entree.replace(/^\d+:/, '')], `jour ${jour} : planche inconnue ${entree}`);
}

/* ---------- les fiches ---------- */
for (const [cle, f] of Object.entries(fiches)) {
  assert.ok(f.titre && f.pourquoi && f.eviter && f.retenir, `fiche ${cle} incomplète`);
  assert.ok(ANATOMIES[f.anatomie], `fiche ${cle} : planche inconnue ${f.anatomie}`);
}
for (let jour = 1; jour <= 30; jour++) {
  assert.equal(explications[jour]?.length, lecons[jour].questions.length, `jour ${jour} : une explication par question`);
}

/* ---------- reconnaître les messages ---------- */
const attendus = [
  ["'x' is not defined", 'js', 'js-non-defini'],
  ["cannot read property 'value' of null", 'js', 'js-null'],
  ["'c' is read-only", 'js', 'js-constante'],
  ['invalid redefinition of lexical identifier', 'js', 'js-redeclare'],
  ['not a function', 'js', 'js-pas-fonction'],
  ['interrupted', 'js', 'js-boucle'],
  ['Maximum call stack size exceeded', 'js', 'js-pile'],
  ["expecting ')'", 'js', 'js-syntaxe'],
  ['Traceback (most recent call last):\n  File "a.py", line 1\nNameError: name \'x\' is not defined', 'python', 'py-nom'],
  ['IndentationError: expected an indented block', 'python', 'py-indentation'],
  ["SyntaxError: expected ':'", 'python', 'py-deux-points'],
  ['TypeError: can only concatenate str (not "int") to str', 'python', 'py-type'],
  ['no such column: nom', 'sql', 'sql-colonne'],
  ['no such table: eleves', 'sql', 'sql-table'],
  ['near "FORM": syntax error', 'sql', 'sql-syntaxe'],
];
for (const [message, lang, notion] of attendus) {
  assert.equal(classer(message, lang), notion, `${lang} : ${message}`);
  assert.ok(fiches[notion], `pas de fiche pour ${notion}`);
}
assert.equal(classer('', 'js', true), null);
assert.equal(classer('n’importe quoi', 'inconnu'), null);

/* ---------- à partir de vraies vérifications ---------- */
(async () => {
  const jour = n => ({ ...days[n - 1], ...lecons[n], lang: 'html' });
  const verif = async (n, code) => {
    const d = jour(n), rapport = await verifier({ code, depart: String(d.code).replace(/\\n/g, '\n'), checks: d.checks, lang: 'html' });
    return { rapport, signaux: signauxDeVerification(d, rapport) };
  };
  const page = corps => `<!doctype html>\n<html lang="fr">\n<head><meta charset="utf-8"><title>Ma page</title></head>\n<body>\n${corps}\n</body>\n</html>`;

  // Une faute d'écriture donne une fiche « notion », avec la ligne fautive.
  const faute = await verif(1, page('<h1>Je m’appelle Adjoa</h1>\n<p>Je viens de Cotonou et j’apprends.\n<p>Je veux créer des sites utiles.</p>'));
  assert.equal(faute.rapport.ok, false);
  assert.ok(faute.signaux.some(s => s.type === 'notion' && s.notion === 'html-non-fermee' && s.detail.ligne), 'balise non fermée reconnue');

  // Un point de consigne oublié donne une fiche « consigne » avec sa planche.
  const oubli = await verif(1, page('<h1>Je m’appelle Adjoa</h1>\n<p>Je viens de Cotonou et j’apprends.</p>'));
  assert.equal(oubli.signaux.length, 1);
  assert.equal(oubli.signaux[0].type, 'consigne');
  assert.ok(ANATOMIES[oubli.signaux[0].detail.planche]);

  // Un script qui plante donne la fiche de l'erreur JavaScript.
  const plante = await verif(16, page('<script>\nconsole.log(2 * 3);\nconsole.log("a");\nconsole.log(total);\n</script>'));
  assert.ok(plante.signaux.some(s => s.notion === 'js-non-defini'), JSON.stringify(plante.rapport.criteres));

  // Un travail juste ne donne rien.
  const bon = await verif(1, page('<h1>Je m’appelle Adjoa</h1>\n<p>Je viens de Cotonou et j’apprends.</p>\n<p>Je veux créer des sites utiles.</p>'));
  assert.ok(bon.rapport.ok, JSON.stringify(bon.rapport.criteres));
  assert.equal(bon.signaux.length, 0);

  console.log(`Mémoire : ${planches} planches, ${Object.keys(fiches).length} fiches et les erreurs réelles vérifiées.`);
})().catch(e => { console.error(e); process.exit(1); });
