// Vérifie chaque cours : format complet, départ non validé, corrigé validé et sans faute.
const lessons = require('../data/lecons');
const atelier = require('../data/atelier');
const { passes } = require('../public/verifications');
const fs = require('fs'), path = require('path'), vm = require('vm');
const sandbox = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../public/diagnostic.js'), 'utf8'), sandbox);

const problems = [];
for (const [day, l] of Object.entries(lessons)) {
  const say = m => problems.push(`Jour ${day} : ${m}`);
  for (const key of ['goal', 'exercise', 'code', 'solution']) if (!l[key]) say('rubrique manquante : ' + key);
  if (!l.sections.length || !l.errors.length || !l.steps?.length) say('cours, pratique ou erreurs manquants');
  if (l.errors.some(e => !e[2])) say('erreur sans ligne "=> correction"');
  if (!l.questions?.length || l.questions.some(([, c, good]) => c.length < 3 || good < 0)) say('quiz incomplet');
  if (!l.checks?.length) { say('aucun contrôle'); continue; }
  if (l.checks.every(c => passes(c, l.code))) say('le code de départ valide déjà l’exercice');
  for (const c of l.checks) if (!passes(c, l.solution)) say('le corrigé échoue sur : ' + c[0]);
  for (const [line, m] of sandbox.diagnose(l.solution)) say(`corrigé, ligne ${line} : ${m}`);
}
const reference = fs.readFileSync(path.join(__dirname, 'carte-reference.html'), 'utf8');
atelier.steps.forEach((s, i) => s.checks.forEach(c => {
  if (!passes(c, reference)) problems.push(`Atelier étape ${i + 1} : la référence échoue sur ${c[0]}`);
}));
console.log(Object.keys(lessons).length + ' cours détaillés vérifiés.');
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('Tout est correct.');
