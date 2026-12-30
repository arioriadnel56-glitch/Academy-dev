// Atelier « carte de développeur » : l'élève écrit chaque ligne. Aucune solution n'est envoyée au navigateur.
const starter = `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ma carte de développeur</title>
  <style>
    /* Étapes 4, 5, 6 et 8 : ton CSS va ici */

  </style>
</head>
<body>
  <!-- Étape 1 : écris ta carte ici -->

</body>
</html>`;

const steps = [
  {
    title: 'La structure du recto',
    why: 'Une carte est un objet à part : on lui donne sa propre boîte avec <article>. Le haut de la carte, qui dit qui l’a délivrée, va dans <header>.',
    todo: [
      'Dans <body>, ouvre <main class="cartes"> : il contiendra le recto puis le verso.',
      'À l’intérieur, crée <article class="carte recto">.',
      'Ajoute un <header> avec « Code Master Academy » dans un <strong> et « Carte d’identité développeur » dans un <span>.',
    ],
    sample: '<main class="cartes">\n  <article class="...">\n    <header>\n      <strong>...</strong>\n      <span>...</span>\n    </header>\n  </article>\n</main>',
    pitfall: 'Chaque balise ouverte doit être fermée dans l’ordre inverse : </header> avant </article> avant </main>.',
    checks: [
      ['mets les cartes dans <main class="cartes">', '<main[^>]*class="[^"]*cartes'],
      ['crée <article class="carte recto">', '<article[^>]*class="carte recto"'],
      ['ajoute un <header> qui contient « Code Master Academy »', '<header[\\s\\S]*?Code Master Academy[\\s\\S]*?</header>'],
    ],
  },
  {
    title: 'Ta photo',
    why: 'Une image a toujours un texte de remplacement (alt) : il est lu par les lecteurs d’écran et s’affiche si l’image ne charge pas.',
    todo: [
      'Clique sur « Ajouter ma photo » au-dessus de l’éditeur et choisis un portrait bien éclairé.',
      'Sous le <header>, écris une balise <img> avec class="photo".',
      'Dans src, écris exactement {{PHOTO}} : l’académie le remplace par ta photo.',
      'Écris un alt qui décrit l’image, avec ton nom.',
    ],
    sample: '<img class="photo" src="{{PHOTO}}" alt="Photo de ...">',
    pitfall: 'Une image cassée veut presque toujours dire que src est mal écrit : vérifie les deux accolades de chaque côté.',
    checks: [
      ['ajoute <img class="photo">', '<img[^>]*class="photo"'],
      ['mets src="{{PHOTO}}"', 'src="\\{\\{PHOTO\\}\\}"'],
      ['écris un alt qui décrit la photo', '<img[^>]*alt="[^".]{5,}"'],
    ],
  },
  {
    title: 'Tes informations',
    why: 'Une liste de couples « libellé : valeur » s’écrit avec <dl> (liste), <dt> (libellé) et <dd> (valeur). Le code dit alors ce que le texte signifie.',
    todo: [
      'Après la photo, ouvre un <dl>.',
      'Ajoute au moins cinq couples <dt>/<dd> : Nom, Prénoms, Né(e) le, Lieu de naissance, Spécialité.',
      'Écris tes vraies informations dans les <dd>.',
      'Ajoute « N° membre » avec la valeur {{NUMERO}}.',
      'Après la liste, ajoute un <footer> avec la date de délivrance et la date d’expiration.',
    ],
    sample: '<dl>\n  <div><dt>Nom</dt><dd>...</dd></div>\n  <div><dt>N° membre</dt><dd>{{NUMERO}}</dd></div>\n</dl>\n<footer>Délivrée le ... · Expire le ...</footer>',
    pitfall: 'N’écris jamais ton numéro à la main : il est attribué par l’académie et {{NUMERO}} affiche le bon.',
    checks: [
      ['écris une liste <dl>', '<dl[\\s>]'],
      ['ajoute au moins 6 libellés <dt>', '<dt[\\s>]', 6],
      ['remplis au moins 6 valeurs <dd>', '<dd[^>]*>\\s*[^<\\s.]', 6],
      ['affiche ton numéro avec {{NUMERO}}', '\\{\\{NUMERO\\}\\}'],
      ['ajoute un <footer> avec « Expire le »', '<footer[\\s\\S]*?Expire[\\s\\S]*?</footer>'],
    ],
  },
  {
    title: 'Le format réel d’une carte',
    why: 'Une carte d’identité mesure 85,6 × 53,98 mm, le même format qu’une carte bancaire. aspect-ratio garde ces proportions à toutes les tailles.',
    todo: [
      'Ajoute * { box-sizing: border-box; } au début de ton CSS.',
      'Style .carte : width: min(100%, 428px) et aspect-ratio: 85.6 / 53.98.',
      'Arrondis les coins avec border-radius: 14px et ajoute overflow: hidden.',
      'Ajoute container-type: inline-size : il permet de mesurer le texte par rapport à la carte (étape 5).',
    ],
    sample: '.carte {\n  width: min(100%, 428px);\n  aspect-ratio: 85.6 / 53.98;\n  border-radius: 14px;\n  overflow: hidden;\n  container-type: inline-size;\n}',
    pitfall: 'Rien ne change ? En CSS une erreur est silencieuse. Regarde le panneau « Problèmes » : accolade ou point-virgule oublié.',
    checks: [
      ['règle box-sizing: border-box', 'box-sizing\\s*:\\s*border-box'],
      ['garde les proportions avec aspect-ratio: 85.6 / 53.98', 'aspect-ratio\\s*:\\s*85\\.6\\s*/\\s*53\\.98'],
      ['limite la largeur avec width: min(100%, 428px)', 'width\\s*:\\s*min\\(\\s*100%'],
      ['ajoute container-type: inline-size', 'container-type\\s*:\\s*inline-size'],
    ],
  },
  {
    title: 'La mise en page en grille',
    why: 'Grid place la photo à gauche et les informations à droite. L’unité cqw vaut 1 % de la largeur de la carte : le texte rétrécit avec elle, comme sur une vraie carte.',
    todo: [
      'Sur .recto : display: grid, grid-template-columns: 30% 1fr et grid-template-rows: auto 1fr auto.',
      'Fais occuper toute la largeur au <header> et au <footer> avec grid-column: 1 / -1.',
      'Donne aux textes des tailles en cqw, par exemple font-size: 3cqw sur les <dd>.',
      'Sur .photo : aspect-ratio: 7 / 9 et object-fit: cover, avec un peu de marge à gauche.',
    ],
    sample: '.recto {\n  display: grid;\n  grid-template-columns: 30% 1fr;\n  grid-template-rows: auto 1fr auto;\n  column-gap: 3%;\n}\n.recto header, .recto footer { grid-column: 1 / -1; }\n.recto header { padding: 3cqw 4cqw; font-size: 4cqw; }\n.photo {\n  width: calc(100% - 4cqw);\n  margin-left: 4cqw;\n  aspect-ratio: 7 / 9;\n  object-fit: cover;\n}',
    pitfall: 'cqw écrit sur .recto lui-même se mesure sur la page, pas sur la carte : emploie-le seulement sur les éléments placés à l’intérieur. Photo déformée ? Il manque object-fit: cover.',
    checks: [
      ['place le recto en grille avec display: grid', 'display\\s*:\\s*grid'],
      ['définis les colonnes avec grid-template-columns', 'grid-template-columns'],
      ['fais traverser le header avec grid-column: 1 / -1', 'grid-column\\s*:\\s*1\\s*/\\s*-1'],
      ['utilise l’unité cqw au moins 3 fois', '\\d(\\.\\d+)?cqw', 3],
      ['recadre la photo avec object-fit: cover', 'object-fit\\s*:\\s*cover'],
    ],
  },
  {
    title: 'L’habillage',
    why: 'Les vraies cartes ont des fonds à fines lignes. Un dégradé répété les dessine en CSS pur. Une variable évite de recopier ta couleur partout.',
    todo: [
      'Dans :root, déclare --encre et --accent avec tes couleurs.',
      'Utilise-les avec var(--encre) et var(--accent).',
      'Dessine le fond de la carte avec repeating-radial-gradient ou repeating-linear-gradient.',
      'Vérifie que le texte reste très lisible sur le fond.',
    ],
    sample: ':root { --encre: #14213d; --accent: #2f4be0; }\n.carte {\n  color: var(--encre);\n  background:\n    repeating-radial-gradient(circle at 110% -10%, transparent 0 7px, #2f4be014 7px 8px),\n    #f7f9ff;\n}',
    pitfall: 'var(--Accent) et var(--accent) sont deux variables différentes : les majuscules comptent.',
    checks: [
      ['déclare des variables CSS (--nom: valeur)', '--[a-z-]+\\s*:\\s*[#a-z]', 2],
      ['utilise-les avec var(--…)', 'var\\(--', 2],
      ['ajoute un motif avec repeating-…-gradient', 'repeating-(radial|linear|conic)-gradient'],
    ],
  },
  {
    title: 'Le verso et le QR code',
    why: 'Le verso porte la signature et un QR code qui ouvre la page de vérification : c’est ce qui prouve que la carte vient bien de l’académie.',
    todo: [
      'Après le recto, crée <article class="carte verso">.',
      'Écris la mention : « Carte privée de Code Master Academy. Ce n’est pas une pièce d’identité de l’État. »',
      'Ajoute <div id="qr"></div> : le QR code y sera dessiné. Il contient seulement l’adresse de vérification, garde un fond blanc autour et une taille d’au moins 96 pixels.',
      'Ajoute la signature officielle de l’académie (ce n’est pas la tienne) : <img src="signature-cma.svg" alt="Signature officielle CMA" width="140">, avec la mention « Signature ».',
      'Avant </body>, charge la bibliothèque QRCode puis crée le code avec {{LIEN}}.',
    ],
    sample: '<div id="qr"></div>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>\n<script>\n  new QRCode(document.getElementById("qr"), { text: "{{LIEN}}", width: 110, height: 110 });\n</script>\n\n/* dans le CSS : */\n#qr img, #qr canvas { width: 22cqw; height: auto; }',
    pitfall: '« QRCode is not defined » : ta balise <script src> est absente, mal écrite ou placée après ton script.',
    checks: [
      ['crée <article class="carte verso">', '<article[^>]*class="carte verso"'],
      ['écris la mention « pas une pièce d’identité de l’État »', 'pas une pi[eè]ce d.identit[eé] de l.[EÉeé]tat'],
      ['ajoute <div id="qr">', 'id="qr"'],
      ['charge la bibliothèque qrcode.min.js', '<script[^>]*src="[^"]*qrcode(\\.min)?\\.js"'],
      ['crée le code avec new QRCode et {{LIEN}}', 'new QRCode[\\s\\S]*?\\{\\{LIEN\\}\\}'],
      ['ajoute la ligne « Signature »', 'Signature'],
    ],
  },
  {
    title: 'Responsive et impression',
    why: 'Sur un grand écran, les deux faces tiennent côte à côte ; sur un téléphone, elles s’empilent. À l’impression, la carte doit faire sa taille réelle.',
    todo: [
      'Sur .cartes : display: flex, flex-wrap: wrap et un gap.',
      'Ajoute @media (max-width: 600px) pour réduire les marges de la page.',
      'Ajoute @media print avec .carte { width: 85.6mm; } et print-color-adjust: exact.',
      'Clique sur « Voir en téléphone » : rien ne doit dépasser à 320 px.',
    ],
    sample: '.cartes { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }\n@media (max-width: 600px) { body { margin: 10px; } }\n@media print {\n  .carte { width: 85.6mm; print-color-adjust: exact; -webkit-print-color-adjust: exact; }\n}',
    pitfall: 'Une barre de défilement horizontale sur téléphone vient d’une largeur fixe en px. Remplace-la par min(100%, …).',
    checks: [
      ['laisse les cartes passer à la ligne avec flex-wrap: wrap', 'flex-wrap\\s*:\\s*wrap'],
      ['adapte la page au téléphone avec @media (max-width: …)', '@media[^{]*max-width'],
      ['prépare l’impression avec @media print et 85.6mm', '@media print[\\s\\S]*?85\\.6mm'],
      ['garde les couleurs avec print-color-adjust: exact', 'print-color-adjust\\s*:\\s*exact'],
    ],
  },
];

// Chaque contrôle est cherché là où il doit être : page, CSS ou JavaScript (voir manque() dans public/verifications.js).
const ZONES = ['html', 'html', 'html', 'css', 'css', 'css', 'html', 'css'];
steps.forEach((s, i) => {
  s.checks = s.checks.map(([consigne, motif, min = 1]) => [consigne, motif, min, 'gi', { zone: /new QRCode/.test(motif) ? 'js' : ZONES[i] }]);
});

module.exports = { starter, steps };
