'use strict';
const assert = require('node:assert/strict');
const { construireNiveaux, peutOuvrirJour } = require('../src/progression');

const days = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  phase: i < 15 ? 'Niveau 1' : 'Niveau 2',
}));
const phases = ['Niveau 1', 'Niveau 2'];

assert.equal(peutOuvrirJour(days[0], days, []), true, 'Le jour 1 doit être accessible.');
assert.equal(peutOuvrirJour(days[1], days, []), false, 'Le jour 2 doit rester verrouillé avant le jour 1.');

const jours1a14 = Array.from({ length: 14 }, (_, i) => i + 1);
assert.equal(peutOuvrirJour(days[14], days, jours1a14), true, 'Le jour 15 s’ouvre après les jours 1 à 14.');
assert.equal(peutOuvrirJour(days[15], days, jours1a14), false, 'Le niveau 2 reste verrouillé avant validation du jour 15.');

const trou = Array.from({ length: 15 }, (_, i) => i + 1).filter(day => day !== 7);
assert.equal(peutOuvrirJour(days[15], days, trou), false, 'Un jour manquant doit bloquer toute la suite.');

let levels = construireNiveaux(days, phases, new Set(jours1a14));
assert.deepEqual(levels[1], { name: 'Niveau 2', need: 15, earned: 14, open: false });
levels = construireNiveaux(days, phases, new Set([...jours1a14, 15]));
assert.deepEqual(levels[1], { name: 'Niveau 2', need: 15, earned: 15, open: true });

console.log('✓ Progression séquentielle stricte : tous les tests sont réussis.');
