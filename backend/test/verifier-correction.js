const assert = require('assert/strict');
const lessons = require('../data/lecons/index.js');
const { days } = require('../data/curriculum_90_days.json');
const { corriger } = require('../src/correction');
let n = 0;
for (const [jour, l] of Object.entries(lessons)) {
  if (!l.solution) continue;
  const depart = days[jour - 1].code.replace(/\\n/g, '\n');
  assert.equal(corriger(l.solution, l.solution), null, `jour ${jour} : la correction est refusée`);
  for (const [nom, code] of [['n’importe quoi', 'azerty qsdfgh'], ['correction en commentaire', `<!-- ${l.solution.replace(/-->/g, '')} -->`], ['code vide', ' ']]) {
    assert.ok(corriger(code, l.solution), `jour ${jour} : ${nom} est accepté`);
  }
  n++;
}
console.log(`${n} corrections vérifiées.`);
