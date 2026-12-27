// Vérifie chaque cours : format complet, départ non validé, corrigé validé et sans faute.
const lessons = require('../data/lecons/index.js');
const { jours, projets } = require('../data/exercices');
const atelier = require('../data/atelier');
const { passes } = require('../public/verifications');
const fs = require('fs'), path = require('path'), vm = require('vm');
const sandbox = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/diagnostic.js'), 'utf8'), sandbox);

const problems = [];
for (const [day, l] of Object.entries(lessons)) {
  const say = m => problems.push(`Jour ${day} : ${m}`);
  for (const key of ['goal', 'exercise', 'code']) if (!l[key]) say('rubrique manquante : ' + key);
  if (!l.sections.length || !l.errors.length || !l.steps?.length) say('cours, pratique ou erreurs manquants');
  if (l.errors.some(e => !e[2])) say('erreur sans ligne "=> correction"');
  if (!l.questions?.length || l.questions.some(([, c, good]) => c.length < 3 || good < 0)) say('quiz incomplet');
  if (!l.checks?.length) { say('aucun contrôle'); continue; }
  if (l.checks.every(c => passes(c, l.code))) say('le code de départ valide déjà l’exercice');
  if (!l.solution) continue; // sans CORRECTIONS_KEY, la correction secrète n'est pas lisible
  for (const c of l.checks) if (!passes(c, l.solution)) say('le corrigé échoue sur : ' + c[0]);
  for (const [line, m] of sandbox.diagnose(l.solution)) say(`corrigé, ligne ${line} : ${m}`);
}
// Jours 31 à 90 : un exercice par jour, et le code de départ ne doit pas suffire.
for (let jour = 31; jour <= 90; jour++) {
  const [lang, consigne, depart, checks] = jours[jour] || [];
  if (!consigne || !checks?.length) problems.push(`Jour ${jour} : exercice ou contrôles manquants`);
  else if (checks.every(c => passes(c, depart, lang))) problems.push(`Jour ${jour} : le code de départ valide déjà l’exercice`);
}
for (const checks of [...Object.values(jours).map(j => j[3]), ...Object.values(projets)]) for (const c of checks) new RegExp(c[1]);
const reference = fs.readFileSync(path.join(__dirname, 'carte-reference.html'), 'utf8');
atelier.steps.forEach((s, i) => s.checks.forEach(c => {
  if (!passes(c, reference)) problems.push(`Atelier étape ${i + 1} : la référence échoue sur ${c[0]}`);
}));
console.log(Object.keys(lessons).length + ' cours détaillés vérifiés.');
// Avec la clé : la correction secrète doit passer la vérification automatique, sinon les élèves seraient bloqués.
(async () => {
  const avecCorrige = Object.entries(lessons).filter(([, l]) => l.solution);
  if (avecCorrige.length) {
    const { verifier } = require('../src/verifier');
    for (const [day, l] of avecCorrige) {
      const r = await verifier({ code: l.solution, depart: l.code, checks: l.checks, solution: l.solution });
      for (const c of r.criteres) if (!c.ok) problems.push(`Jour ${day} : le corrigé est refusé (${c.titre})`);
    }
    console.log(avecCorrige.length + ' corrigés secrets passés dans la vérification automatique.');
  } else console.log('CORRECTIONS_KEY absente : les corrigés secrets ne sont pas testés.');
  if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
  console.log('Tout est correct.');
})();
