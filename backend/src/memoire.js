// Mémoire : chaque erreur est notée, classée, puis expliquée avec ce qu'il faut retenir.
const CAUSES = [
  ['balise', /balise/i, 'Balises HTML', 'Une balise ouverte et mal refermée change tout ce qui la suit.', 'J’écris la balise fermante juste après l’ouvrante, puis je remplis.', '<p>Texte</p>', 'page'],
  ['syntaxe', /syntaxe|unexpected|expecting/i, 'Syntaxe JavaScript', 'Il manque souvent une parenthèse, une accolade ou un guillemet : la machine ne sait plus où s’arrête l’instruction.', 'Tout ce que j’ouvre, je le ferme immédiatement.', 'if (x > 0) { console.log("oui"); }', 'fonction'],
  ['nom', /not defined|n’est pas défini/i, 'Nom inconnu', 'Le nom a une faute de frappe, ou la variable n’existe pas à cet endroit.', 'Je déclare avant d’utiliser et je copie le nom exact.', 'const total = 5;\nconsole.log(total);', 'fonction'],
  ['boucle', /boucle|interrupted/i, 'Boucle sans fin', 'La condition reste toujours vraie.', 'Dans une boucle, quelque chose doit changer à chaque tour.', 'for (let i = 0; i < 3; i++) {}', 'fonction'],
  ['css', /css|couleur|style|propriété/i, 'Mise en forme CSS', 'La règle vise le mauvais élément ou une ligne est mal terminée.', 'sélecteur { propriété: valeur; }', 'h1 { color: green; }', 'boite'],
  ['console', /console|résultat/i, 'Résultats attendus', 'Le calcul est fait mais il n’est pas affiché.', 'Calculer n’est pas afficher : j’utilise console.log.', 'console.log(2 + 3);', 'fonction'],
  ['quiz', /quiz|réponse/i, 'Compréhension du cours', 'Une notion du cours n’est pas encore claire.', 'Je réexplique la notion avec mes mots avant de répondre.', '', null],
  ['consigne', /./, 'Lecture de la consigne', 'Une partie de ce qui était demandé manque.', 'Je relis la consigne et je coche chaque demande une par une.', '', null],
];
exports.collecte = q => (req, res, next) => {
  if (req.method !== 'POST') return next();
  const envoyer = res.json.bind(res);
  res.json = corps => {
    // Trois formes d'échec : une erreur, un quiz avec des réponses fausses, ou un rapport avec des critères ratés.
    const rates = corps?.faux?.length ? ['Quiz : question ' + corps.faux.map(i => i + 1).join(', ')]
      : corps?.criteres ? corps.criteres.filter(c => !c.ok).map(c => `${c.titre}. ${c.conseil || ''}`)
      : res.statusCode === 400 && corps?.error ? [corps.error] : [];
    if (!req.user || !rates.length) return envoyer(corps);
    const [, day, etape] = req.path.split('/');
    Promise.all(rates.slice(0, 3).map(message => q('INSERT INTO erreurs(user_id,day,cause,message) VALUES($1,$2,$3,$4)',
      [req.user.id, Number(day) || 0, CAUSES.find(c => c[1].test(etape === 'quiz' ? 'quiz' : message))[0], String(message).slice(0, 300)])))
      .catch(e => console.error('mémoire', e.message)).finally(() => envoyer(corps));
    return res;
  };
  next();
};
exports.routes = ({ app, q, auth }) => app.get('/api/memoire', auth(async (req, res) => {
  const lignes = await q(`SELECT cause, count(*)::int AS n, array_agg(DISTINCT day) AS jours, (array_agg(message ORDER BY at DESC))[1] AS dernier
    FROM erreurs WHERE user_id=$1 AND ($2::int IS NULL OR day=$2) GROUP BY cause ORDER BY n DESC`, [req.user.id, Number(req.query.day) || null]);
  res.json(lignes.map(l => { const [, , titre, pourquoi, retenir, exemple, anatomie] = CAUSES.find(c => c[0] === l.cause) || CAUSES.at(-1); return { ...l, titre, pourquoi, retenir, exemple, anatomie }; }));
}));
