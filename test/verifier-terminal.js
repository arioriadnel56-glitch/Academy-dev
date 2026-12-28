// Vérifie les commandes du terminal et l'assemblage des fichiers de l'élève.
const assert = require('assert');
const F = require('../public/fichiers');

(async () => {
  const etat = { espace: { f: { 'index.html': '<h1>Départ</h1>' }, d: [] }, cwd: '', historique: [] };
  let vu = [], ouvert, valide = 0;
  const io = { ouvrir: p => { ouvert = p; }, effacer: () => { vu = []; }, valider: () => { valide++; }, lancer: async ({ type, chemin, entree }) => ({ out: `${type} ${chemin} ${entree || ''}`.trim() }) };
  const faire = async ligne => { vu = []; await F.executer(etat, ligne, io, (t, c) => vu.push(c === 'err' ? 'ERR ' + t : t)); return vu.join('\n'); };
  const E = etat.espace;

  await faire('mkdir mon-site && cd mon-site && touch index.html style.css script.js');
  assert.strictEqual(etat.cwd, 'mon-site');
  assert.strictEqual(await faire('pwd'), '~/mon-site');
  assert.strictEqual(await faire('ls'), 'index.html  script.js  style.css');
  await faire('echo "body { color: red; }" > style.css');
  await faire("echo 'a { x: y }' >> style.css");
  assert.strictEqual(E.f['mon-site/style.css'], 'body { color: red; }\na { x: y }\n');
  assert.strictEqual(await faire('cat style.css'), 'body { color: red; }\na { x: y }');
  await faire('code notes.txt');
  assert.strictEqual(ouvert, 'mon-site/notes.txt');
  await faire('mkdir images && mv notes.txt images/ && cp -r images photos');
  assert.ok('mon-site/images/notes.txt' in E.f && 'mon-site/photos/notes.txt' in E.f);
  assert.match(await faire('rm images'), /ajoute -r/);
  await faire('rm -r images photos');
  assert.deepStrictEqual(E.d, ['mon-site']);
  await faire('cd ..');
  assert.match(await faire('tree'), /└── index\.html/);
  assert.match(await faire('cd nulle-part'), /aucun dossier/);
  assert.match(await faire('rm -rf /'), /racine/);
  assert.match(await faire('mkdir "a/../../b" && ls'), /n’existe pas|b/);
  assert.match(await faire('mkdir __proto__'), /pas un nom accepté/);
  assert.match(await faire('npm install'), /pas disponible/);
  assert.match(await faire('blabla'), /introuvable/);
  assert.match(await faire('echo "oups'), /guillemet/);
  await faire('touch a.py b.py && rm *.py');
  assert.ok(!('a.py' in E.f) && !('b.py' in E.f));
  await faire('touch m.py');
  assert.strictEqual(await faire('echo Paul | python m.py'), 'python m.py Paul');
  assert.match(await faire('cd nulle && touch jamais.txt'), /aucun dossier/);
  assert.ok(!('jamais.txt' in E.f));
  await faire('valider');
  assert.strictEqual(valide, 1);
  assert.strictEqual(F.completer(E, '', 'cd mon').ligne, 'cd mon-site/');
  assert.strictEqual(F.completer(E, '', 'mkd').ligne, 'mkdir ');

  // Assemblage : le fichier principal est celui du dossier où l'on travaille.
  assert.strictEqual(F.choisirEntree(E, 'html', 'mon-site/style.css'), 'mon-site/index.html');
  assert.strictEqual(F.choisirEntree(E, 'html', ''), 'index.html');
  E.f['mon-site/index.html'] = '<head>\n  <link rel="stylesheet" href="style.css">\n</head>\n<body>\n<!-- <script src="script.js"></script> -->\n  <script src="script.js"></script>\n</body>';
  E.f['mon-site/script.js'] = 'console.log("ok");\nconsole.log("</script>");';
  const b = F.construire(E, 'html', 'mon-site/index.html');
  assert.match(b.code, /<link[^>]*href="style\.css"/);
  assert.match(b.code, /<script[^>]*src="script\.js"[^>]*>\s*<\/script>\s*<\/body>/);
  assert.ok(b.code.includes('body { color: red; }') && b.code.includes('console.log("ok")'));
  assert.ok(!/<link|src=/.test(b.apercu.replace(/<!--[\s\S]*?-->/g, '')), 'l’aperçu ne renvoie vers aucun fichier');
  assert.deepStrictEqual(b.fichiers, ['index.html', 'script.js', 'style.css']);
  const ou = (texte, carte, t) => carte[texte.split('\n').findIndex(x => x.includes(t))];
  assert.deepStrictEqual(ou(b.code, b.carte, 'a { x: y }'), ['mon-site/style.css', 2]);
  assert.deepStrictEqual(ou(b.code, b.carte, 'console.log("<\\/script>")'), ['mon-site/script.js', 2]);
  assert.deepStrictEqual(ou(b.code, b.carte, '</body>'), ['mon-site/index.html', 7]);
  assert.deepStrictEqual(ou(b.apercu, b.carteApercu, '</body>'), ['mon-site/index.html', 7]);
  assert.strictEqual(F.eclater(b.code, 'html').f['index.html'], E.f['mon-site/index.html']);
  assert.strictEqual(F.eclater(b.code, 'html').f['style.css'], E.f['mon-site/style.css']);
  assert.ok(!F.sansRenvois(b.code).includes('href="style.css"'));

  // Un script « defer » passe à la fin de l'aperçu.
  const defer = F.construire({ f: { 'index.html': '<head><script src="a.js" defer></script></head>\n<body>\n<p id="x"></p>\n</body>', 'a.js': 'x()' }, d: [] }, 'html');
  assert.ok(defer.apercu.indexOf('x()') > defer.apercu.indexOf('<p id'));
  assert.deepStrictEqual(ou(defer.apercu, defer.carteApercu, 'x()'), ['a.js', 1]);

  // Python : les modules importés sont vérifiés avec le programme.
  const py = F.construire({ f: { 'main.py': 'import outils\noutils.dire()', 'outils.py': 'def dire():\n    print("oui")' }, d: [] }, 'python');
  assert.ok(py.code.includes('def dire') && py.source === 'import outils\noutils.dire()');
  assert.deepStrictEqual(ou(py.code, py.carte, 'print("oui")'), ['outils.py', 2]);
  assert.strictEqual(F.eclater(py.code, 'python').f['outils.py'], 'def dire():\n    print("oui")');
  console.log('Terminal et fichiers : tout est correct.');
})().catch(e => { console.error(e); process.exit(1); });
