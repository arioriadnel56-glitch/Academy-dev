// Atelier « carte de développeur » : l'élève écrit chaque ligne. Le code est montré et expliqué étape par étape ; le collage est bloqué.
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
    todo: ["Écris entre <body> et </body>.", "Ouvre <main class=\"cartes\">, puis <article class=\"carte recto\">, puis <header>.", "Dans <header> : un <strong> avec « </> Code Master Academy » (écris &lt;/&gt; pour les signes) et un <span> avec « Carte d’identité développeur ».", "Ferme dans l’ordre : </header>, </article>, </main>."],
    sample: "<!-- Entre <body> et </body> -->\n<main class=\"cartes\">\n  <article class=\"carte recto\">\n    <header>\n      <strong>&lt;/&gt; Code Master Academy</strong>\n      <span>Carte d’identité développeur</span>\n    </header>\n  </article>\n</main>",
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
    todo: ["Clique sur « Ajouter ma photo ».", "Place le curseur juste après </header>.", "Écris la balise <img> avec class=\"photo\", src=\"{{PHOTO}}\" et un alt avec ton nom."],
    sample: "<!-- Juste APRÈS </header>, AVANT </article> -->\n    <img class=\"photo\" src=\"{{PHOTO}}\" alt=\"Photo de TON NOM\">",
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
    todo: ["Juste après <img>, ouvre <dl>.", "Écris six lignes <div><dt>libellé</dt><dd>valeur</dd></div>, dans le même ordre que l’exemple.", "N° membre : écris {{NUMERO}}, l’académie met le bon.", "Après </dl>, ajoute le <footer> avec « Conçue le {{DATE}} ». La carte n’a pas de date d’expiration."],
    sample: "<!-- Juste APRÈS la balise <img>, AVANT </article> -->\n    <dl>\n      <div><dt>Nom</dt><dd>TON NOM</dd></div>\n      <div><dt>Prénoms</dt><dd>Tes prénoms</dd></div>\n      <div><dt>Né(e) le</dt><dd>JJ/MM/AAAA</dd></div>\n      <div><dt>Lieu de naissance</dt><dd>Ta ville</dd></div>\n      <div><dt>Spécialité</dt><dd>Développement web</dd></div>\n      <div><dt>N° membre</dt><dd>{{NUMERO}}</dd></div>\n    </dl>\n    <footer><span>Carte de membre</span><span>Conçue le {{DATE}}</span></footer>",
    pitfall: 'N’écris jamais ton numéro à la main : il est attribué par l’académie et {{NUMERO}} affiche le bon.',
    checks: [
      ['écris une liste <dl>', '<dl[\\s>]'],
      ['ajoute au moins 6 libellés <dt>', '<dt[\\s>]', 6],
      ['remplis au moins 6 valeurs <dd>', '<dd[^>]*>\\s*[^<\\s.]', 6],
      ['affiche ton numéro avec {{NUMERO}}', '\\{\\{NUMERO\\}\\}'],
      ['ajoute un <footer> avec « Conçue le {{DATE}} »', '<footer[\\s\\S]*?\\{\\{DATE\\}\\}[\\s\\S]*?</footer>'],
    ],
  },
  {
    title: 'Le format réel d’une carte',
    why: 'Une carte d’identité mesure 85,6 × 53,98 mm, le même format qu’une carte bancaire. aspect-ratio garde ces proportions à toutes les tailles.',
    todo: ["Va dans la balise <style>, en haut du fichier.", "Recopie les règles * , body et .carte dans cet ordre."],
    sample: "/* Dans <style>, au tout début */\n* { box-sizing: border-box; }\nbody { margin: 20px; font-family: \"Segoe UI\", Roboto, Arial, sans-serif; }\n.carte {\n  width: min(100%, 428px);\n  aspect-ratio: 85.6 / 53.98;\n  border-radius: 14px;\n  overflow: hidden;\n  container-type: inline-size;\n}",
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
    todo: ["Sous l’étape 4, place le recto en grille.", "Recopie ensuite l’en-tête, la photo, la liste et le pied de carte, avec les mêmes valeurs."],
    sample: "/* Dans <style>, sous le code de l’étape 4 */\n.recto {\n  display: grid;\n  grid-template-columns: 30% 1fr;\n  grid-template-rows: auto 1fr auto;\n  column-gap: 3%;\n}\n.recto header {\n  grid-column: 1 / -1;\n  height: 13.5cqw;\n  padding: 0 4cqw;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.recto header strong { font-size: 4.1cqw; }\n.recto header span { font-size: 2.6cqw; text-align: right; max-width: 42%; line-height: 1.2; }\n.photo {\n  width: calc(100% - 4cqw);\n  margin-left: 4cqw;\n  aspect-ratio: 7 / 9;\n  object-fit: cover;\n  align-self: center;\n  border-radius: 2cqw;\n}\ndl {\n  margin: 0 3cqw 0 0;\n  align-self: center;\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1.7cqw 2cqw;\n}\ndt { font-size: 2.2cqw; }\ndd { margin: 0; font-size: 3.3cqw; font-weight: 700; line-height: 1.2; }\n.recto footer {\n  grid-column: 1 / -1;\n  margin: 0 4cqw;\n  padding: 1.6cqw 0 2.6cqw;\n  display: flex;\n  justify-content: space-between;\n  font-size: 2.3cqw;\n  border-top: 1px solid #14213d33;\n}",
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
    todo: ["Sous l’étape 5, déclare les trois couleurs dans :root.", "Ajoute le fond de la carte, la couleur de l’en-tête, la bordure de la photo."],
    sample: "/* Dans <style>, sous le code de l’étape 5 */\n:root { --encre: #14213d; --accent: #2f4be0; --or: #e8a63a; }\n.carte {\n  color: var(--encre);\n  background:\n    repeating-radial-gradient(circle at 108% -12%, transparent 0 6px, #2f4be016 6px 7px),\n    repeating-radial-gradient(circle at -12% 115%, transparent 0 7px, #e8a63a1f 7px 8px),\n    linear-gradient(150deg, #ffffff, #eef2ff);\n  box-shadow: 0 1px 2px #14213d33, 0 14px 34px #14213d26;\n}\n.recto header { background: var(--encre); color: white; border-bottom: 1.1cqw solid var(--or); }\n.photo { border: .5cqw solid var(--accent); background: #dfe5f5; }\ndt { color: #56648a; }",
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
    todo: ["HTML : ajoute le verso après le </article> du recto.", "La signature officielle est celle de l’académie : src=\"signature-cma.svg\".", "JavaScript : après </main>, écris les deux balises <script> (la bibliothèque d’abord).", "CSS : ajoute les règles du verso dans <style>."],
    sample: "<!-- 1) Après le </article> du recto, AVANT </main> -->\n  <article class=\"carte verso\">\n    <div class=\"bande\"></div>\n    <div class=\"corps\">\n      <p>Carte privée de Code Master Academy. Ce n’est pas une pièce d’identité de l’État.<br>Scanne le code pour voir le parcours de son titulaire.</p>\n      <div id=\"qr\"></div>\n    </div>\n    <div class=\"signature\">\n      <img src=\"signature-cma.svg\" alt=\"Signature officielle CMA\" width=\"140\">\n      <span>Signature officielle</span>\n    </div>\n  </article>\n\n<!-- 2) Après </main>, AVANT </body> -->\n<script src=\"https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js\"></script>\n<script>\n  new QRCode(document.getElementById(\"qr\"), { text: \"{{LIEN}}\", width: 110, height: 110 });\n</script>\n\n/* Dans <style>, sous le code de l’étape 6 */\n.verso { display: grid; grid-template-rows: auto 1fr auto; }\n.bande { height: 11cqw; margin-top: 4cqw; background: var(--encre); }\n.corps { display: flex; gap: 4cqw; align-items: center; padding: 0 5cqw; }\n.corps p { flex: 1; margin: 0; font-size: 3cqw; line-height: 1.45; }\n#qr { background: white; padding: 1.5cqw; border-radius: 1.5cqw; }\n#qr img, #qr canvas { width: 22cqw; height: auto; }\n.signature { margin: 0 5cqw 2.5cqw; font-size: 2.2cqw; }\n.signature img { display: block; width: 30cqw; height: auto; }",
    pitfall: '« QRCode is not defined » : ta balise <script src> est absente, mal écrite ou placée après ton script.',
    checks: [
      ['crée <article class="carte verso">', '<article[^>]*class="carte verso"'],
      ['écris la mention « pas une pièce d’identité de l’État »', 'pas une pi[eè]ce d.identit[eé] de l.[EÉeé]tat'],
      ['ajoute <div id="qr">', 'id="qr"'],
      ['charge la bibliothèque qrcode.min.js', '<script[^>]*src="[^"]*qrcode(\\.min)?\\.js"'],
      ['crée le code avec new QRCode et {{LIEN}}', 'new QRCode[\\s\\S]*?\\{\\{LIEN\\}\\}'],
      ['ajoute la signature officielle signature-cma.svg', '<img[^>]*src="signature-cma\\.svg"'],
    ],
  },
  {
    title: 'Responsive et impression',
    why: 'Sur un grand écran, les deux faces tiennent côte à côte ; sur un téléphone, elles s’empilent. À l’impression, la carte doit faire sa taille réelle.',
    todo: ["À la fin du CSS, place les deux faces avec flex.", "Ajoute les règles pour le téléphone et l’impression.", "Vérifie que « Téléphone : rien ne dépasse » s’affiche."],
    sample: "/* Dans <style>, à la fin, juste AVANT </style> */\n.cartes { display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; }\n@media (max-width: 600px) { body { margin: 10px; } }\n@media print {\n  body { margin: 0; }\n  .carte { width: 85.6mm; box-shadow: none; print-color-adjust: exact; -webkit-print-color-adjust: exact; }\n}",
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

// Anatomie : chaque morceau de code de l'étape, expliqué pour avancer sans aide.
const anatomies = [
  [['<main class="cartes">', 'La grande boîte qui contient les deux faces. class="cartes" sert à les placer côte à côte à l’étape 8.'],
   ['<article class="carte recto">', 'La face avant. Deux classes : « carte » (forme commune aux deux faces) et « recto » (mise en page de l’avant).'],
   ['<header>', 'La bande du haut.'], ['<strong>', 'Le nom de l’académie, mis en valeur.'],
   ['&lt; et &gt;', 'Écrivent les signes < et > à l’écran sans que le navigateur les prenne pour une balise.'],
   ['<span>', 'Un petit texte à droite : le type de carte.'],
   ['</header></article></main>', 'On ferme la dernière boîte ouverte en premier.']],
  [['<img>', 'Affiche une image. Cette balise n’a pas de fermeture.'], ['class="photo"', 'Le nom que le CSS utilisera pour donner sa taille et sa bordure à la photo.'],
   ['src="{{PHOTO}}"', 'L’adresse de l’image. {{PHOTO}} est remplacé automatiquement par ta photo.'], ['alt="Photo de …"', 'La description lue si l’image ne s’affiche pas.']],
  [['<dl>', 'Une liste « libellé : valeur ».'], ['<div>', 'Regroupe un libellé et sa valeur : ce sera une case de la grille.'],
   ['<dt> / <dd>', 'dt = le libellé (Nom), dd = la valeur (ton nom).'], ['ordre des 6 cases', 'Nom, Prénoms, Né(e) le, Lieu, Spécialité, N° membre : elles se rangent 2 par ligne.'],
   ['{{NUMERO}} et {{DATE}}', 'Remplacés automatiquement par ton numéro et la date de conception.'], ['<footer>', 'La ligne du bas : un texte à gauche, la date à droite.']],
  [['* { box-sizing: border-box; }', '* vise tout. La bordure et l’espace intérieur sont comptés dans la largeur.'],
   ['body { margin; font-family }', 'margin : espace autour de la page. font-family : la police, avec des polices de secours.'],
   ['width: min(100%, 428px)', 'Prend la plus petite des deux : la carte ne dépasse jamais l’écran.'], ['aspect-ratio: 85.6 / 53.98', 'Proportions d’une vraie carte bancaire : la hauteur se calcule seule.'],
   ['border-radius: 14px', 'Coins arrondis.'], ['overflow: hidden', 'Coupe ce qui sort des coins.'],
   ['container-type: inline-size', 'Permet d’utiliser cqw : 1cqw = 1 % de la largeur de la carte. Tout grandit et rétrécit ensemble.']],
  [['display: grid', 'Range les éléments en grille.'], ['grid-template-columns: 30% 1fr', 'Deux colonnes : la photo (30 %), les informations (le reste).'],
   ['grid-template-rows: auto 1fr auto', 'Trois lignes : en-tête, milieu qui prend la place libre, pied.'], ['column-gap: 3%', 'Espace entre les colonnes.'],
   ['grid-column: 1 / -1', 'L’élément traverse toutes les colonnes (en-tête et pied).'], ['height / padding / margin', 'height : hauteur. padding : espace dedans. margin : espace dehors.'],
   ['display: flex ; align-items: center ; justify-content: space-between', 'Aligne sur une ligne, centre en hauteur, pousse un élément à gauche et l’autre à droite.'],
   ['font-size ; line-height ; text-align ; max-width', 'Taille du texte, hauteur de ligne, alignement, largeur maximale.'],
   ['width: calc(100% - 4cqw)', 'Calcule la largeur de la photo : sa colonne moins la marge de gauche.'], ['aspect-ratio: 7 / 9 ; object-fit: cover', 'Format photo d’identité ; l’image remplit le cadre sans se déformer.'],
   ['margin-left: 4cqw', 'Décale la photo du bord gauche.'], ['align-self: center', 'Centre cet élément en hauteur dans sa case.'], ['border-radius: 2cqw', 'Coins de la photo.'],
   ['grid-template-columns: 1fr 1fr ; gap', 'Dans dl : deux colonnes égales, gap = espace entre les cases.'], ['font-weight: 700', 'Valeurs en gras.'],
   ['border-top: 1px solid #14213d33', 'Trait fin au-dessus du pied. Les deux derniers chiffres (33) règlent la transparence.']],
  [[':root { --encre; --accent; --or }', 'Tes trois couleurs, rangées dans des variables : bleu nuit, bleu vif, or.'], ['var(--encre)', 'Réutilise une variable. Change-la une fois, tout suit.'],
   ['color', 'Couleur du texte.'], ['background (3 couches)', 'Séparées par des virgules : deux dessins de cercles répétés (les fines lignes de sécurité), puis un dégradé blanc vers bleu clair.'],
   ['repeating-radial-gradient(circle at x y, …)', 'x y = centre des cercles ; « transparent 0 6px, couleur 6px 7px » = 6 px vides puis 1 px de trait.'], ['linear-gradient(150deg, …)', 'Dégradé en diagonale.'],
   ['box-shadow', 'Ombre : décalage, flou, couleur (deux ombres ici).'], ['border-bottom', 'Le trait or sous l’en-tête.'], ['border', 'Le cadre bleu de la photo. background : couleur derrière elle.'], ['dt { color }', 'Libellés en gris bleuté.']],
  [['<article class="carte verso">', 'La face arrière, même forme que le recto.'], ['<div class="bande">', 'La bande foncée.'], ['<div class="corps"> et <p>', 'Le texte à gauche, le QR code à droite. <br> passe à la ligne.'],
   ['<div id="qr">', 'Boîte vide : le script y dessine le QR code. id = nom unique.'], ['<div class="signature">', 'La signature officielle : <img src="signature-cma.svg"> puis son libellé.'],
   ['<script src="…qrcode.min.js">', 'Charge la bibliothèque qui fabrique les QR codes. Elle doit venir AVANT ton script.'],
   ['new QRCode(document.getElementById("qr"), { text, width, height })', 'Crée le code dans la boîte « qr ». text = {{LIEN}}, l’adresse de vérification.'],
   ['.verso { display: grid; grid-template-rows: auto 1fr auto }', 'Bande en haut, corps au milieu, signature en bas.'], ['.bande { height; margin-top; background }', 'Épaisseur, position et couleur de la bande.'],
   ['.corps { display: flex; gap; align-items; padding }', 'Texte et QR sur une ligne.'], ['flex: 1 ; margin: 0 ; font-size ; line-height', 'Le texte prend toute la place libre.'],
   ['#qr …', '# vise un id. Fond blanc et marge pour que le téléphone lise le code ; border-radius arrondit le fond ; width et height: auto fixent la taille.'], ['.signature img { display: block; width; height: auto }', 'La signature sur sa propre ligne, sans déformation.']],
  [['display: flex ; flex-wrap: wrap', 'Les deux faces côte à côte ; la seconde passe en dessous si la place manque.'], ['gap ; justify-content: center', 'Espace entre les faces, ensemble centré.'],
   ['@media (max-width: 600px)', 'Règle appliquée seulement sur petit écran : marge réduite.'], ['@media print', 'Règle pour l’impression : margin 0, largeur réelle de 85.6mm, sans ombre (box-shadow: none).'],
   ['print-color-adjust: exact', 'Oblige l’imprimante à garder les couleurs de fond (-webkit-print-color-adjust fait pareil pour Chrome et Safari).']],
];
anatomies.forEach((a, i) => { steps[i].anatomie = a; });

// La logique d'ensemble, à lire avant de commencer.
const plan = {
  logique: ['Le HTML d’abord (étapes 1 à 3) : ce qu’il y a sur la carte, de haut en bas.', 'La forme ensuite (étape 4) : taille et coins.',
    'La place de chaque chose (étape 5), puis les couleurs (étape 6).', 'Le verso et le QR code (étape 7), enfin le téléphone et l’impression (étape 8).',
    'Après chaque ligne, regarde l’aperçu. Si rien ne change, vérifie l’orthographe, le ; et l’accolade fermante.'],
  couleurs: [['#14213d', 'Bleu nuit : texte, en-tête, bande'], ['#2f4be0', 'Bleu vif : cadre de la photo'], ['#e8a63a', 'Or : trait sous l’en-tête'],
    ['#56648a', 'Gris bleu : libellés'], ['#dfe5f5', 'Bleu pâle : fond de la photo'], ['#eef2ff', 'Bleu très clair : bas du dégradé'], ['#ffffff', 'Blanc : texte de l’en-tête, fond']],
};

module.exports = { plan, starter, steps };
