// Vérification de l'exercice : node run.js chemin/vers/reponse.js
// Attention : n'exécute jamais le code d'un élève dans le processus du serveur, il faut un bac à sable isolé.
const fs = require('fs');
const code = fs.readFileSync(process.argv[2], 'utf8');
const f = new Function(code + '\nreturn fraisDeLivraison;')();
const cas = [...require('./apprenant/cas_visibles'), ...require('./serveur/cas_caches')];
const echecs = cas.filter(c => { try { return !Object.is(f(...c.args), c.attendu); } catch { return true; } });
console.log(JSON.stringify({ total: cas.length, reussis: cas.length - echecs.length, echecs: echecs.map(c => c.nom) }));
process.exit(echecs.length ? 1 : 0);
