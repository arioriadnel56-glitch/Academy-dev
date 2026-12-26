module.exports = [
  { nom: 'Porto-Novo', args: [100, 'Porto-Novo'], attendu: 1500 },
  { nom: 'Limite exacte : 20000', args: [20000, 'Cotonou'], attendu: 0 },
  { nom: 'Juste en dessous : 19999', args: [19999, 'Cotonou'], attendu: 500 },
  { nom: 'Montant zéro', args: [0, 'Cotonou'], attendu: 500 },
  { nom: 'Montant négatif', args: [-1, 'Cotonou'], attendu: null },
  { nom: 'Montant écrit en texte', args: ['5000', 'Cotonou'], attendu: null },
  { nom: 'NaN', args: [NaN, 'Cotonou'], attendu: null },
  { nom: 'Montant absent', args: [undefined, 'Cotonou'], attendu: null },
  { nom: 'Grand achat, ville inconnue', args: [50000, 'Lagos'], attendu: null },
];
