// Vérification automatique des exercices. Utilisé par le navigateur ET par le serveur.
// Un contrôle = [ce que l'élève doit faire, expression régulière, minimum d'occurrences]
(function (root) {
  // Les commentaires ne comptent pas : on ne valide pas un exercice "en commentaire".
  const stripComments = code => code
    .replace(/<!--[\s\S]*?(-->|$)/g, '')
    .replace(/\/\*[\s\S]*?(\*\/|$)/g, '')
    .replace(/(^|[^:"'\\])\/\/.*$/gm, '$1');
  const passes = ([, pattern, min = 1], code) =>
    (stripComments(String(code)).match(new RegExp(pattern, 'gi')) || []).length >= min;
  const api = { passes, stripComments };
  if (typeof module !== 'undefined') module.exports = api;
  else Object.assign(root, api);
})(this);
