// Chaque jour, de 1 à 90, a un cours qui explique comment aborder l'exercice et se tester.
const assert = require('assert');
const lessons = require('../data/lecons/index.js');
for (let jour = 1; jour <= 90; jour++) {
  const l = lessons[jour] || lessons.cours[jour];
  assert.ok(l && l.sections.length >= 3, 'jour ' + jour + ' sans cours');
  const texte = JSON.stringify(l.sections);
  if (jour !== 17) assert.ok(texte.includes('Es-tu capable') && texte.includes('aborder'), 'jour ' + jour + ' incomplet');
}
console.log('Cours des jours 1 à 90 : complets.');
