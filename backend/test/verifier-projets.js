// Vérifie le jugement des projets : un travail complet passe, un travail incomplet est refusé
// et le message dit précisément ce qui manque.
const assert = require('assert');
const fs = require('fs'), path = require('path');
const { verifier } = require('../src/verifier');
const { projets } = require('../data/exercices');
const atelier = require('../data/atelier');
const { manque } = require('../public/verifications');

const portfolio = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portfolio de Sènan</title>
  <style>
    body { margin: 0; font-family: sans-serif; color: #111; background: #fff; }
    header, footer { padding: 16px; background: #eef; }
    main { display: flex; flex-wrap: wrap; gap: 16px; padding: 16px; }
    img { max-width: 100%; border-radius: 8px; }
  </style>
</head>
<body>
  <header><h1>Sènan, développeuse</h1></header>
  <main>
    <section><h2>À propos</h2><p>J’apprends à créer des sites.</p></section>
    <section><h2>Mes projets</h2>
      <article><h3>Calculatrice</h3><p>Elle additionne deux nombres.</p></article>
      <article><h3>Liste de courses</h3><p>Elle retient les achats à faire.</p></article>
    </section>
    <section><h2>Contact</h2><img src="https://exemple.com/moi.jpg" alt="Mon portrait">
      <a href="mailto:moi@exemple.com">M’écrire</a> <a href="https://github.com/moi">GitHub</a></section>
  </main>
  <footer>Fait à Cotonou</footer>
</body>
</html>`;

const application = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Liste de courses</title>
  <style>
    body { margin: 20px; font-family: sans-serif; }
    form { display: flex; gap: 8px; }
    li { padding: 4px; color: #222; }
  </style>
</head>
<body>
  <h1>Mes courses</h1>
  <form id="f"><label for="a">Article</label><input id="a"><button>Ajouter</button></form>
  <ul id="liste"></ul>
  <button id="vider" type="button">Vider</button>
  <script>
    let articles = JSON.parse(localStorage.getItem('courses') || '[]');
    function afficher() {
      const liste = document.getElementById('liste');
      liste.textContent = '';
      for (const a of articles) {
        const li = document.createElement('li');
        li.textContent = a;
        liste.append(li);
      }
    }
    function enregistrer() { localStorage.setItem('courses', JSON.stringify(articles)); }
    document.getElementById('f').addEventListener('submit', event => {
      event.preventDefault();
      const valeur = String(document.getElementById('a').value).trim();
      if (valeur) { articles.push(valeur); enregistrer(); afficher(); }
    });
    document.getElementById('vider').addEventListener('click', () => { articles = []; enregistrer(); afficher(); });
    afficher();
  </script>
</body>
</html>`;

const juger = (slug, code) => verifier({ code, checks: projets[slug], lang: 'html' });
const rates = r => r.criteres.filter(c => !c.ok).map(c => `${c.titre} → ${c.conseil || ''}`);

(async () => {
  for (const [slug, code] of Object.entries({ portfolio, application })) {
    const r = await juger(slug, code);
    assert.deepStrictEqual(rates(r), [], slug + ' complet doit passer');
  }

  // [projet, ce qu'on abîme, par quoi, le message attendu]
  const cas = [
    ['portfolio', '<footer>Fait à Cotonou</footer>', '', 'Il manque : <footer>.'],
    ['portfolio', '<footer>Fait à Cotonou</footer>', '<footer></footer>', '<footer> : c’est vide'],
    ['portfolio', '<h2>Contact</h2>', '', 'Tu en as 2, il en faut au moins 3.'],
    ['portfolio', '<article><h3>Liste de courses</h3><p>Elle retient les achats à faire.</p></article>', '<article></article>', 'tu en as 1.'],
    ['portfolio', '<h1>Sènan, développeuse</h1>', '<!-- <h1>Sènan, développeuse</h1> -->', 'en commentaire ou au mauvais endroit'],
    ['portfolio', 'src="https://exemple.com/moi.jpg" ', '', 'n’a pas d’adresse'],
    ['portfolio', '<a href="https://github.com/moi">GitHub</a>', '<a href="https://github.com/moi"></a>', 'tu en as 1.'],
    ['portfolio', 'display: flex; flex-wrap: wrap;', '', 'Je ne le trouve pas dans ton CSS'],
    ['portfolio', '<title>Portfolio de Sènan</title>', '<title>Mon projet</title>', 'autre chose que « Mon projet »'],
    ['application', "document.getElementById('vider').addEventListener('click'", "document.getElementById('vider').onclick = (", 'Tu en as 1, il en faut au moins 2.'],
    ['application', "localStorage.setItem('courses', JSON.stringify(articles));", '// localStorage.setItem()', 'mauvais endroit'],
  ];
  for (const [slug, avant, apres, attendu] of cas) {
    const source = slug === 'portfolio' ? portfolio : application;
    const code = source.replace(avant, apres);
    assert.notStrictEqual(code, source, 'le cas doit modifier le code : ' + attendu);
    const r = await juger(slug, code);
    assert.strictEqual(r.ok, false, 'doit être refusé : ' + attendu);
    assert.ok(rates(r).some(m => m.includes(attendu)), `message attendu « ${attendu} », reçu :\n${rates(r).join('\n')}`);
  }

  // Deux fonctions vides ne sont pas « écrire deux fonctions ».
  const fonctions = projets.application.find(c => c[0] === 'écris deux fonctions');
  assert.match(manque(fonctions, '<script>function a() {} const b = () => {};</script>'), /un bloc vide ne compte pas/);
  assert.strictEqual(manque(fonctions, '<script>function a() { return 1; } const b = x => x + 1;</script>'), null);

  // Des balises rangées dans un <template> ne s'affichent pas : elles ne comptent pas.
  const cache = portfolio.replace(/<main>[\s\S]*<\/main>/, m => `<main><p>Bientôt.</p><template>${m}</template></main>`);
  assert.strictEqual((await juger('portfolio', cache)).ok, false);

  // La carte : la référence passe, une règle CSS mise hors du CSS ne compte pas.
  const carte = fs.readFileSync(path.join(__dirname, 'carte-reference.html'), 'utf8');
  const checks = atelier.steps.flatMap(s => s.checks);
  const juste = await verifier({ code: carte, depart: atelier.starter, checks, lang: 'html' });
  assert.deepStrictEqual(rates(juste), []);
  const triche = await verifier({ code: carte.replace('object-fit: cover;', '').replace('<footer>', '<footer><!----> object-fit: cover; '), depart: atelier.starter, checks, lang: 'html' });
  assert.ok(rates(triche).some(m => m.includes('il faut le mettre dans ton CSS')), rates(triche).join('\n'));

  console.log('Projets : travaux complets validés, travaux incomplets refusés avec le bon message.');
})().catch(e => { console.error(e.message); process.exit(1); });
