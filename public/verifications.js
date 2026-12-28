// Vérification automatique des exercices. Utilisé par le navigateur ET par le serveur.
// Un contrôle = [ce que l'élève doit faire, expression régulière, minimum d'occurrences, options de l'expression]
(function (root) {
  // Les commentaires ne comptent pas : on ne valide pas un exercice "en commentaire".
  const stripComments = (code, lang = 'html') => {
    if (lang === 'texte') return code;
    if (lang === 'python') return code.replace(/("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*$/gm, (m, texte) => texte || '');
    if (lang === 'sql') return code.replace(/('(?:''|[^'])*')|--.*$|\/\*[\s\S]*?(\*\/|$)/gm, (m, texte) => texte || '');
    return code
      .replace(/<!--[\s\S]*?(-->|$)/g, '')
      .replace(/\/\*[\s\S]*?(\*\/|$)/g, '')
      .replace(/(^|[^:"'\\])\/\/.*$/gm, '$1');
  };
  const passes = ([, pattern, min = 1, flags = 'gi'], code, lang) =>
    (stripComments(String(code), lang).match(new RegExp(pattern, flags)) || []).length >= min;
  const api = { passes, stripComments };
  if (typeof module !== 'undefined') module.exports = api;
  else Object.assign(root, api);
})(this);
