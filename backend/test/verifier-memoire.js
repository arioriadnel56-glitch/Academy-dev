// Vérifie la mémoire des erreurs : les messages du vérificateur tombent dans la bonne fiche,
// chaque fiche est complète, et une vérification ratée est bien notée.
const assert = require('assert');
const { FICHES, classer } = require('../data/causes');
const { verifier } = require('../src/verifier');
const creerMemoire = require('../src/memoire');

(async () => {
  for (const [nom, f] of Object.entries(FICHES)) {
    for (const champ of ['titre', 'pourquoi', 'regle', 'reflexe', 'astuce']) assert.ok(f[champ], `fiche ${nom} : ${champ} manquant`);
  }

  // Le vrai vérificateur sur du code cassé : la famille d'erreur est reconnue.
  const causes = async code => {
    const rapport = await verifier({ code, checks: [['Un paragraphe', '<p>']], lang: 'html' });
    return rapport.criteres.filter(c => !c.ok).map(c => classer(c, 'html')?.cause);
  };
  assert.ok((await causes('<main>\n  <p>Salut</p>\n')).includes('balise_non_fermee'), 'balise non fermée');
  assert.ok((await causes('<style>\n  p { colr: red; }\n</style>\n<p>Salut</p>')).includes('css_propriete'), 'propriété CSS');

  // Chaque critère de consigne (leçons, exercices, projets, atelier) a sa fiche, choisie à la main.
  const { jours, projets } = require('../data/exercices');
  const lecons = require('../data/lecons');
  const notions = require('../data/notions');
  const tous = [
    ...Object.entries(jours).flatMap(([j, e]) => (lecons[j]?.checks || e[3]).map(c => c[0])),
    ...Object.values(projets).flat().map(c => c[0]),
    ...require('../data/atelier').steps.flatMap(s => s.checks).map(c => c[0]),
  ];
  const classes = new Set(Object.values(notions).flat());
  assert.deepStrictEqual(tous.filter(t => !classes.has(t)), [], 'critères à classer dans data/notions.js');
  assert.deepStrictEqual(Object.keys(notions).filter(n => !FICHES[n]), [], 'notions sans fiche dans data/causes.js');
  const notion = titre => classer({ titre, consigne: true }, 'html').cause;
  assert.strictEqual(notion('écris au moins deux paragraphes complets'), 'n_structure');
  assert.strictEqual(notion('relie style.css avec <link rel="stylesheet">'), 'n_fichiers_lies');
  assert.strictEqual(notion('un critère jamais vu'), 'consigne', 'un titre inconnu ne reçoit jamais une explication au hasard');
  assert.strictEqual(classer({ titre: 'Ton code plante à l’exécution : x is not defined' }, 'html').famille, true);

  // Une vérification ratée : un essai compté et les critères manqués enregistrés.
  const appels = [];
  const memoire = creerMemoire({ q: async (sql, p) => { appels.push([sql, p]); return []; }, days: [] });
  await memoire.echec(1, 'jour-1', 'html', [{ ok: true, titre: 'Bon' }, { ok: false, titre: 'Un titre h1', consigne: true }]);
  assert.ok(appels[0][0].includes('INSERT INTO essais'));
  const notes = appels.filter(([sql]) => sql.includes('INSERT INTO erreurs'));
  assert.strictEqual(notes.length, 1, 'seul le critère raté est retenu');
  assert.strictEqual(notes[0][1][1], 'jour-1');

  // Une base pas encore mise à jour ne doit jamais empêcher de travailler.
  const cassee = creerMemoire({ q: async () => { throw new Error('table absente'); }, days: [] });
  const avant = console.error; console.error = () => {};
  await cassee.echec(1, 'jour-1', 'html', []);
  assert.strictEqual(await cassee.aReviser(1), 0);
  assert.strictEqual(await cassee.bilan(1, 'jour-1'), null);
  console.error = avant;

  console.log(`Mémoire des erreurs : ${Object.keys(FICHES).length} fiches complètes, classement et enregistrement vérifiés.`);
})().catch(e => { console.error(e); process.exit(1); });
