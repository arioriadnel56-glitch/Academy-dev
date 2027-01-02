'use strict';

/**
 * Règles de progression de Code Master Academy.
 * Un jour n'est accessible que lorsque TOUS les jours précédents sont validés.
 * Un niveau n'est accessible que lorsque TOUS les jours des niveaux précédents
 * sont validés. Ni un paiement, ni un statut premium ne remplace une validation.
 */
function construireNiveaux(days, phases, doneDays) {
  const valides = doneDays instanceof Set ? doneDays : new Set(doneDays || []);

  return phases.map((name, index) => {
    const precedents = days.filter(day => phases.indexOf(day.phase) < index);
    const earned = precedents.reduce((total, day) => total + (valides.has(day.day) ? 1 : 0), 0);
    const need = precedents.length;
    return { name, need, earned, open: earned === need };
  });
}

function peutOuvrirJour(day, days, doneDays) {
  const valides = doneDays instanceof Set ? doneDays : new Set(doneDays || []);
  // Une leçon déjà validée reste consultable, même si elle est ancienne.
  if (valides.has(day.day)) return true;
  // Pour une nouvelle leçon, toutes les leçons antérieures doivent être validées.
  return days
    .filter(previous => previous.day < day.day)
    .every(previous => valides.has(previous.day));
}

module.exports = { construireNiveaux, peutOuvrirJour };
