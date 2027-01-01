// Missions : une tous les 3 à 4 jours, et la vérification des fichiers.
const assert = require('assert');
const { missions, verifier } = require('../src/missions');

missions.forEach((m, i) => {
  if (i) assert.ok([3, 4].includes(m.jour - missions[i - 1].jour), 'rythme au jour ' + m.jour);
  m.attendus.forEach(([, motif]) => new RegExp(motif));
  assert.ok(verifier(m, {}).every(c => !c.ok), 'un dossier vide ne passe pas');
});
assert.ok(verifier(missions[0], { 'index.html': '<h1>Salut</h1>' }).every(c => c.ok));
console.log(`Missions VS Code : ${missions.length} missions vérifiées.`);
