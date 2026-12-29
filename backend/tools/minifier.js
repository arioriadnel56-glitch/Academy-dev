// Lancé par Vercel au déploiement (voir vercel.json) : rend le code envoyé au navigateur difficile à lire.
// Il modifie les fichiers de public/ dans la copie de construction uniquement, jamais dans ton dépôt.
// En local, ne le lance pas sans savoir ce que tu fais : « --sur-place » réécrit tes fichiers.
const fs = require('fs');
const path = require('path');

if (!process.argv.includes('--sur-place')) {
  console.log('Minification ignorée (ajouter --sur-place pour la lancer).');
  process.exit(0);
}
const PUBLIC = path.join(__dirname, '../public');

// Anciens fichiers que plus aucune page n'utilise : ils ne sont pas mis en ligne.
for (const f of ['pratique.js', 'cours.json']) fs.rmSync(path.join(PUBLIC, f), { force: true });

let esbuild;
try {
  esbuild = require('esbuild');
} catch (e) {
  console.warn('esbuild absent : le site est mis en ligne sans minification.', e.message);
  process.exit(0);
}

let n = 0;
for (const nom of fs.readdirSync(PUBLIC)) {
  const loader = nom.endsWith('.js') ? 'js' : nom.endsWith('.css') ? 'css' : null;
  if (!loader) continue;
  const fichier = path.join(PUBLIC, nom);
  try {
    // Sans « format », les noms partagés entre les fichiers ne sont pas renommés.
    const { code } = esbuild.transformSync(fs.readFileSync(fichier, 'utf8'), { loader, minify: true, charset: 'utf8', legalComments: 'none' });
    fs.writeFileSync(fichier, code);
    n++;
  } catch (e) {
    // Un fichier qui résiste reste tel quel : le déploiement ne doit pas échouer pour ça.
    console.warn('Non minifié :', nom, e.message);
  }
}
console.log(n + ' fichiers minifiés.');
