function fraisDeLivraison(montant, ville) {
  if (!Number.isFinite(montant) || montant < 0) {
    return null;
  }
  let tarif = null;
  if (ville === 'Cotonou') tarif = 500;
  if (ville === 'Abomey-Calavi') tarif = 1000;
  if (ville === 'Porto-Novo') tarif = 1500;
  if (tarif === null) {
    return null;
  }
  if (montant >= 20000) {
    return 0;
  }
  return tarif;
}
