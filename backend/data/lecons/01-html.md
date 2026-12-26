# Jour 1
## Objectif
Comprendre ce qu'est un programme, écrire ta première page, la casser exprès et la réparer.
## Cours : Ce qu'est un programme
Un programme est une suite d'instructions écrites dans un langage que la machine comprend. L'ordinateur ne devine rien : il fait exactement ce qui est écrit, dans l'ordre, même si ce n'est pas ce que tu voulais.

Développer, c'est répéter toujours la même boucle :

1. Comprendre ce qu'on veut obtenir.
2. Écrire un petit morceau de code.
3. Regarder le résultat.
4. Corriger, puis recommencer.
## Cours : Ta première page
Une page web est un fichier texte dont le nom finit par `.html`. Le navigateur (Chrome, Firefox…) le lit et l'affiche.

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma page</title>
</head>
<body>
  <h1>Bonjour</h1>
  <p>Je débute.</p>
</body>
</html>
```

- `<!doctype html>` annonce une page moderne.
- `<head>` contient les réglages : ils ne s'affichent pas dans la page.
- `<meta charset="utf-8">` permet d'écrire les accents correctement.
- `<title>` est le nom de l'onglet.
- `<body>` contient tout ce que la personne voit.
## Cours : Les balises
Presque tout élément s'écrit avec une balise qui ouvre `<h1>` et une balise qui ferme `</h1>`. Le texte se place entre les deux. La barre `/` marque la fermeture.

Les balises s'emboîtent comme des boîtes : la dernière ouverte est la première fermée.
## Cours : Lire le code ligne par ligne
Dans l'éditeur, les **couleurs** t'aident : les balises sont en bleu, le texte entre guillemets en orange, ton texte en gris clair. Si une grande partie change brusquement de couleur, il manque souvent un guillemet ou un `>`.

Prends la ligne `<h1>Bonjour</h1>` :

- `<h1>` : « ici commence un grand titre » ;
- `Bonjour` : le texte que la personne lira ;
- `</h1>` : « le titre est terminé ».

Pour taper `<` et `>` sur téléphone, ouvre le clavier des symboles.
## Pratique
1. **Trouve le titre.** Dans l'éditeur, cherche la ligne qui commence par `<h1>`. Tu dois voir le même mot en grand dans le téléphone.
2. **Change un mot.** Clique juste après `<h1>`, efface l'ancien texte et écris `Salut, moi c'est` suivi de ton prénom. Ne touche pas aux signes `<` `>`. Résultat attendu : le grand titre change.
3. **Casse exprès.** Dans `</h1>`, efface seulement le `/`. Résultat attendu : le texte du dessous devient grand, lui aussi.
4. **Répare.** Remets le `/`. Le titre redevient seul en grand.
5. **Ajoute un paragraphe.** Va à la fin de la ligne du `<p>`, appuie sur Entrée et écris `<p>J'apprends à coder.</p>`. Résultat attendu : une nouvelle ligne de texte apparaît.

Bloqué ? Compare ta ligne avec l'exemple, caractère par caractère : `<`, le nom, `>`, le texte, `</`, le nom, `>`.
## Erreur : Tout le texte devient un grand titre
La balise `</h1>` est absente ou mal écrite. Le navigateur pense que tu es toujours dans le titre.
=> Cherche la première ligne où l'affichage devient bizarre, puis ajoute `</h1>`.
## Erreur : Les accents s'affichent comme Ã©
La page ne précise pas l'encodage des caractères.
=> Ajoute `<meta charset="utf-8">` au début du `<head>`.
## Exercice
Fais de cette page ta présentation : un titre avec ton prénom et **deux** paragraphes (qui tu es, pourquoi tu apprends).
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma page</title>
</head>
<body>
  <h1>Bonjour</h1>
  <p>Je débute.</p>
</body>
</html>
```
## Contrôles
- remplace « Bonjour » par un titre qui te présente :: <h1>(?!\s*Bonjour\s*</h1>)[^<]{3,}</h1>
- écris au moins deux paragraphes complets :: <p>[^<]{15,}</p> :: 2
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma page</title>
</head>
<body>
  <h1>Je m'appelle Awa</h1>
  <p>J'habite à Cotonou et je débute en programmation.</p>
  <p>J'apprends pour créer des applications utiles autour de moi.</p>
</body>
</html>
```
## Quiz
? Que fait l'ordinateur d'une instruction mal formulée ?
- Il devine ce que tu voulais dire
+ Il applique ce qui est écrit, ou signale une erreur
- Il attend que tu la corriges avant d'allumer
? Où écrit-on ce que la personne doit voir ?
+ Dans <body>
- Dans <head>
- Avant <!doctype html>
? Quelle balise ferme un paragraphe ?
- <p/>
- <end p>
+ </p>

# Jour 2
## Objectif
Distinguer HTML, CSS et JavaScript, et ouvrir la console pour voir ce que fait ton code.
## Cours : Trois langages, trois rôles
- **HTML** décrit le contenu : titres, textes, images, boutons.
- **CSS** décrit l'apparence : couleurs, tailles, placement.
- **JavaScript** décrit le comportement : ce qui se passe quand on clique, calcule ou envoie.

Pense à une maison : HTML est la maçonnerie, CSS la peinture, JavaScript l'électricité.
## Cours : Où les écrire
Pour débuter, tout peut tenir dans un fichier :

```html
<style>
  h1 { color: royalblue; }
</style>
<h1>Mon site</h1>
<script>
  console.log("La page est chargée");
</script>
```

Dans une règle CSS, `h1` choisit les éléments, `color` est la propriété et `royalblue` la valeur. Chaque ligne se termine par `;`.
## Cours : La console, ton meilleur outil
`console.log("...")` écrit un message qui n'est pas affiché dans la page. Ici il apparaît sous l'aperçu. Dans un vrai navigateur, appuie sur **F12** puis ouvre l'onglet « Console ».

C'est là que les erreurs JavaScript s'affichent, avec un type, un message et un numéro de ligne.
## Pratique
1. **Change la couleur.** Dans la partie `<style>`, remplace le mot `royalblue` par `tomato`. Résultat attendu : le titre devient rouge orangé.
2. **Change le message.** Dans `<script>`, modifie seulement le texte entre les guillemets de `console.log`. Clique sur Exécuter : ton message apparaît sous l'éditeur.
3. **Ajoute un message.** Sous cette ligne, écris `console.log("Je m'appelle Awa");` avec ton prénom. Tu dois voir deux messages.
4. **Provoque une erreur.** Écris `consol.log` sans le e, puis Exécuter. Une ligne rouge indique le numéro de la ligne fautive.
5. **Répare.** Va à cette ligne, remets le e et exécute de nouveau : le rouge disparaît.
## Erreur : ReferenceError: consol is not defined
Le nom `consol` n'existe pas. JavaScript ne corrige pas les fautes de frappe.
=> Écris `console.log`, avec le e.
## Erreur : La couleur ne change pas
Il manque une accolade, les deux-points ou le point-virgule dans la règle CSS. CSS ignore en silence ce qu'il ne comprend pas.
=> Vérifie la forme `selecteur { propriété: valeur; }`.
## Exercice
Colore le titre avec une couleur de ton choix, colore aussi les paragraphes, et affiche **deux** messages dans la console.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Trois rôles</title>
  <style>
    h1 { color: royalblue; }
  </style>
</head>
<body>
  <h1>Mon site</h1>
  <p>Bienvenue !</p>
  <script>
    console.log("La page est chargée");
  </script>
</body>
</html>
```
## Contrôles
- ajoute une règle CSS pour les paragraphes (p { … }) :: (^|[\s}])p\s*\{[^}]*color\s*:
- affiche deux messages avec console.log :: console\.log\s*\( :: 2
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Trois rôles</title>
  <style>
    h1 { color: tomato; }
    p { color: darkslateblue; }
  </style>
</head>
<body>
  <h1>Mon site</h1>
  <p>Bienvenue !</p>
  <script>
    console.log("La page est chargée");
    console.log("Awa est là");
  </script>
</body>
</html>
```
## Quiz
? Quel langage choisit la couleur d'un titre ?
- HTML
+ CSS
- SQL
? Où s'affiche le message d'un console.log ?
+ Dans la console
- Au milieu de la page
- Dans le titre de l'onglet
? Que signifie « ReferenceError: x is not defined » ?
- La page n'a pas de connexion
- x vaut zéro
+ Le nom x n'existe pas à cet endroit

# Jour 3
## Objectif
Organiser un projet en dossiers et fichiers, et relier un fichier CSS et un fichier JavaScript à une page.
## Cours : Un projet est un dossier
Crée un dossier par projet. Nomme tout en minuscules, sans espace ni accent : `mon-premier-site`, pas `Mon Premier Site été`.

```
mon-premier-site/
  index.html
  style.css
  script.js
  images/
    photo.jpg
```

`index.html` est la page d'accueil : c'est le fichier qu'un serveur ouvre par défaut.
## Cours : L'éditeur de code
Installe **Visual Studio Code** (gratuit). Ensuite : Fichier, puis Ouvrir le dossier. Trois réflexes :

- `Ctrl + S` enregistre. Un fichier non enregistré n'a pas changé pour le navigateur.
- `Ctrl + Z` annule.
- `F5` recharge la page dans le navigateur.

Affiche aussi les extensions de fichiers dans Windows, sinon tu risques de créer `index.html.txt`.
## Cours : Relier les fichiers
```html
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  ...
  <script src="script.js"></script>
</body>
```

Le CSS se relie dans le `<head>`. Le script se place à la fin du `<body>`, pour que la page existe déjà quand il s'exécute.
## Pratique
Cette séance se fait sur un ordinateur.

1. **Crée le dossier.** Sur le Bureau : clic droit, Nouveau dossier, nomme-le `mon-premier-site`.
2. **Ouvre-le.** Dans Visual Studio Code : menu Fichier, Ouvrir le dossier.
3. **Crée trois fichiers** avec l'icône « Nouveau fichier » : `index.html`, `style.css`, `script.js`.
4. **Écris le squelette.** Dans `index.html`, tape `!` puis la touche Tab.
5. **Relie les fichiers.** Dans le `<head>` : `<link rel="stylesheet" href="style.css">`. Juste avant `</body>` : `<script src="script.js"></script>`.
6. **Teste.** Dans `style.css` écris `body { background: lightyellow; }`, enregistre (Ctrl + S) et double-clique sur `index.html`. Le fond doit être jaune pâle.
## Erreur : Mon CSS n'a aucun effet
Le chemin de `href` ne correspond pas au fichier, ou tu n'as pas enregistré.
=> Compare le nom lettre par lettre (`style.css` n'est pas `styles.css`), puis `Ctrl + S` et `F5`.
## Erreur : Le navigateur affiche le code au lieu de la page
Le fichier s'appelle en réalité `index.html.txt`.
=> Active l'affichage des extensions et renomme le fichier.
## Exercice
Écris le `<head>` et le `<body>` d'une page qui relie `style.css` et `script.js` aux bons endroits.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mon premier site</title>
  <!-- relie style.css ici -->
</head>
<body>
  <h1>Mon premier site</h1>
  <!-- relie script.js ici -->
</body>
</html>
```
## Contrôles
- relie style.css avec <link rel="stylesheet"> :: <link[^>]*href="style\.css"
- relie script.js avec <script src> juste avant </body> :: <script[^>]*src="script\.js"[^>]*>\s*</script>\s*</body>
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mon premier site</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Mon premier site</h1>
  <script src="script.js"></script>
</body>
</html>
```
## Quiz
? Quel nom de dossier est le meilleur ?
- Mon Site Été
+ mon-site
- MONSITE (1)
? Où place-t-on de préférence <script src="script.js"> ?
+ À la fin du <body>
- Avant <!doctype html>
- Dans le titre
? Tu as modifié le code mais rien ne change. Que vérifier d'abord ?
- La couleur de l'écran
- La version de Windows
+ Que le fichier est enregistré et la page rechargée

# Jour 4
## Objectif
Construire la structure complète d'une page et indenter son code pour le relire facilement.
## Cours : L'arbre de la page
Les éléments s'emboîtent et forment un arbre :

```
html
├── head
│   └── title
└── body
    ├── h1
    ├── p
    └── h2
```

Un élément contenu dans un autre est son **enfant**. `body` est le parent de `h1`.
## Cours : L'indentation
À chaque fois que tu ouvres un élément qui en contient d'autres, décale de 2 espaces. La fermeture revient au niveau de l'ouverture.

```html
<body>
  <main>
    <h2>Mes loisirs</h2>
    <p>Le football.</p>
  </main>
</body>
```

Le navigateur s'en moque. Toi, non : un oubli de fermeture devient visible.
## Cours : Attributs et commentaires
Un **attribut** précise un élément. Il s'écrit dans la balise ouvrante : `nom="valeur"`.

```html
<html lang="fr">
<!-- Ceci est un commentaire : le navigateur l'ignore -->
```
## Pratique
1. Ajoute un `<h2>` sous le premier paragraphe, puis un paragraphe sous ce `<h2>`.
2. Ajoute un commentaire qui explique ce que contient la section.
3. Entoure le tout avec `<main> … </main>` et indente.
4. Supprime volontairement `</main>` et lis le message du panneau.
## Erreur : <main> n'est jamais fermée
Une balise ouvrante n'a pas sa balise fermante.
=> Ajoute `</main>` après le dernier élément de la section, au même niveau d'indentation que `<main>`.
## Erreur : Une partie de la page a disparu
Un commentaire `<!--` n'a pas été refermé : tout ce qui suit est ignoré.
=> Ajoute `-->` à la fin du commentaire.
## Exercice
Organise la page : un `<main>` qui contient le titre, un sous-titre `<h2>` et au moins deux paragraphes. Ajoute un commentaire.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Structure</title>
</head>
<body>
  <h1>Mon carnet</h1>
  <p>Ce que j'apprends.</p>
</body>
</html>
```
## Contrôles
- entoure le contenu avec <main> … </main> :: <main[\s>][\s\S]*</main>
- ajoute un sous-titre <h2> :: <h2[\s>][\s\S]*?</h2>
- écris au moins deux paragraphes :: <p[\s>][\s\S]*?</p> :: 2
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Structure</title>
</head>
<body>
  <main>
    <!-- présentation -->
    <h1>Mon carnet</h1>
    <p>Ce que j'apprends.</p>
    <h2>Cette semaine</h2>
    <p>La structure d'une page HTML.</p>
  </main>
</body>
</html>
```
## Quiz
? À quoi sert l'indentation ?
- À rendre la page plus rapide
+ À voir comment les éléments sont emboîtés
- À créer des marges à l'écran
? Comment écrit-on un commentaire HTML ?
- // texte
- # texte
+ <!-- texte -->
? Dans <html lang="fr">, qu'est-ce que lang ?
+ Un attribut
- Une balise
- Un fichier

# Jour 5
## Objectif
Hiérarchiser les titres et créer des liens vers une page externe et vers une partie de la même page.
## Cours : Les niveaux de titres
De `<h1>` à `<h6>`. Il y a **un seul** `<h1>` par page : le sujet. Les `<h2>` sont les grandes parties, les `<h3>` leurs sous-parties. Ne saute pas de niveau, et ne choisis jamais un titre pour sa taille : la taille se règle en CSS.
## Cours : Le texte
- `<p>` un paragraphe.
- `<strong>` un texte important (en gras).
- `<em>` une insistance (en italique).
- `<br>` un retour à la ligne, sans balise fermante.

Plusieurs espaces ou retours à la ligne dans le code ne comptent que pour un seul espace à l'écran.
## Cours : Les liens
```html
<a href="https://developer.mozilla.org/fr/">La documentation MDN</a>
<a href="contact.html">Ma page contact</a>
<a href="#projets">Aller à mes projets</a>
...
<h2 id="projets">Mes projets</h2>
```

`href` est la destination. Une adresse externe commence par `https://`. `#projets` vise l'élément qui porte `id="projets"`. Le texte du lien doit dire où il mène : évite « clique ici ».
## Pratique
1. Ajoute deux parties avec des `<h2>`.
2. Crée un lien vers MDN.
3. Donne `id="projets"` à un `<h2>`, puis crée en haut de page un lien `href="#projets"`.
4. Mets un mot en `<strong>`.
## Erreur : Le lien externe ouvre une page introuvable
Sans `https://`, `www.exemple.com` est lu comme le nom d'un fichier de ton dossier.
=> Écris `href="https://www.exemple.com"`.
## Erreur : Tout le reste de la page est devenu un lien
La balise `</a>` manque.
=> Ferme le lien juste après son texte.
## Exercice
Crée une mini-page avec deux `<h2>`, un lien externe en `https://` et un lien interne qui mène à l'une de tes parties.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mes liens</title>
</head>
<body>
  <h1>Mon guide</h1>
  <p>Mes ressources pour apprendre.</p>
</body>
</html>
```
## Contrôles
- ajoute deux sous-titres <h2> :: <h2[\s>] :: 2
- crée un lien externe qui commence par https:// :: <a[^>]*href="https://
- crée un lien interne href="#…" :: <a[^>]*href="#[a-z]
- donne l'id correspondant à une partie :: <h2[^>]*id="[a-z]
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mes liens</title>
</head>
<body>
  <h1>Mon guide</h1>
  <p><a href="#projets">Voir mes projets</a></p>
  <h2>Ressources</h2>
  <p><a href="https://developer.mozilla.org/fr/">La documentation MDN</a></p>
  <h2 id="projets">Mes projets</h2>
  <p>Ma <strong>carte de développeur</strong>.</p>
</body>
</html>
```
## Quiz
? Combien de <h1> dans une page ?
+ Un seul
- Autant qu'on veut pour écrire gros
- Au moins trois
? Que vise href="#contact" ?
- Un fichier contact.html
+ L'élément qui a id="contact"
- Une adresse e-mail
? Quel texte de lien est le meilleur ?
- Clique ici
- Lien
+ Télécharger le programme de la formation

# Jour 6
## Objectif
Afficher une image et comprendre les chemins vers les fichiers.
## Cours : La balise img
```html
<img src="images/marche.jpg" alt="Étals de fruits au marché Dantokpa" width="400">
```

- `src` : où se trouve l'image.
- `alt` : ce qu'elle montre, en une phrase. Lu par les lecteurs d'écran, affiché si l'image ne charge pas.
- `width` : largeur en pixels ; la hauteur suit toute seule.

`<img>` n'a pas de balise fermante.
## Cours : Les chemins
Le chemin part du dossier où se trouve ta page.

```
site/
  index.html
  logo.png
  images/
    photo.jpg
```

- `logo.png` : même dossier que la page.
- `images/photo.jpg` : entrer dans `images`.
- `../logo.png` : remonter d'un dossier.
- `https://…` : une adresse sur internet.

N'écris jamais `C:\Users\…` : ce chemin n'existe que sur ton ordinateur.
## Cours : Formats et poids
JPEG pour les photos, PNG pour la transparence, SVG pour les logos, WebP pour des fichiers légers. Une photo de 5 Mo est très lente en connexion mobile : réduis-la avant de la publier.
## Pratique
1. Affiche l'image `modele-carte.png` (elle est à côté de ta page).
2. Écris un `alt` précis.
3. Règle `width="320"`.
4. Change `src` en `modele.png` et observe ce qui s'affiche. Répare.
## Erreur : Une icône d'image cassée s'affiche
Le fichier demandé n'existe pas à cet endroit.
=> Vérifie le nom, l'extension (`.jpg` n'est pas `.jpeg`), les majuscules et le dossier.
## Erreur : L'image marche chez moi mais pas en ligne
Le chemin contient `C:\…`, ou les majuscules diffèrent (le serveur les distingue).
=> Utilise un chemin relatif et des noms en minuscules.
## Exercice
Affiche `modele-carte.png` avec un texte `alt` utile et une largeur, puis ajoute une légende avec `<figure>` et `<figcaption>`.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Images</title>
</head>
<body>
  <h1>Mon objectif</h1>
</body>
</html>
```
## Contrôles
- affiche l'image modele-carte.png :: <img[^>]*src="modele-carte\.png"
- écris un alt d'au moins 10 caractères :: <img[^>]*alt="[^"]{10,}"
- règle la largeur avec width :: <img[^>]*width="\d+"
- ajoute une légende <figure> + <figcaption> :: <figure[\s>][\s\S]*?<figcaption[\s>][\s\S]*?</figcaption>[\s\S]*?</figure>
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Images</title>
</head>
<body>
  <h1>Mon objectif</h1>
  <figure>
    <img src="modele-carte.png" alt="Carte de développeur, recto et verso" width="320">
    <figcaption>La carte que je vais coder.</figcaption>
  </figure>
</body>
</html>
```
## Quiz
? À quoi sert l'attribut alt ?
- À agrandir l'image
+ À décrire l'image quand on ne la voit pas
- À choisir son format
? Depuis index.html, comment atteindre photo.jpg dans le dossier images ?
+ images/photo.jpg
- /photo/images.jpg
- C:\images\photo.jpg
? Que signifie ../ dans un chemin ?
- Entrer dans un dossier
- Télécharger
+ Remonter d'un dossier

# Jour 7
## Objectif
Présenter des informations avec des listes et des tableaux, au bon endroit.
## Cours : Les listes
```html
<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>

<ol>
  <li>Écrire</li>
  <li>Tester</li>
</ol>
```

`<ul>` : l'ordre ne compte pas. `<ol>` : l'ordre compte. Dans les deux, seuls des `<li>` sont des enfants directs.
## Cours : Les tableaux
Un tableau sert à des données à deux dimensions : des lignes et des colonnes.

```html
<table>
  <caption>Mon emploi du temps</caption>
  <thead>
    <tr><th>Jour</th><th>Sujet</th></tr>
  </thead>
  <tbody>
    <tr><td>Lundi</td><td>HTML</td></tr>
  </tbody>
</table>
```

`<tr>` est une ligne, `<th>` un en-tête, `<td>` une donnée. N'utilise jamais un tableau pour placer des éléments sur la page : c'est le rôle du CSS.
## Pratique
1. Écris la liste de trois langages que tu veux apprendre.
2. Écris les étapes d'une recette dans un `<ol>`.
3. Crée un tableau de ton planning avec deux colonnes et trois lignes.
4. Ajoute `border="1"` temporairement pour voir les cellules.
## Erreur : Mes puces sont mal alignées ou le texte sort de la liste
Du texte a été écrit directement dans `<ul>`, hors d'un `<li>`.
=> Chaque élément va dans son propre `<li>…</li>`.
## Erreur : Les colonnes sont décalées
Une ligne a moins ou plus de cellules que les autres.
=> Compte les `<td>` de chaque `<tr>`.
## Exercice
Crée une liste ordonnée de trois étapes et un tableau avec un titre `<caption>`, des en-têtes `<th>` et au moins deux lignes de données.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Planning</title>
</head>
<body>
  <h1>Mon planning</h1>
</body>
</html>
```
## Contrôles
- crée une liste ordonnée avec trois étapes :: <ol[\s>]\s*(<li>[\s\S]*?</li>\s*){3}
- ajoute un tableau avec un <caption> :: <table[\s\S]*?<caption[\s\S]*?</table>
- écris au moins deux en-têtes <th> :: <th[\s>] :: 2
- remplis au moins quatre cellules <td> :: <td[\s>] :: 4
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Planning</title>
</head>
<body>
  <h1>Mon planning</h1>
  <ol>
    <li>Lire le cours</li>
    <li>Pratiquer</li>
    <li>Faire le quiz</li>
  </ol>
  <table>
    <caption>Ma semaine</caption>
    <tr><th>Jour</th><th>Sujet</th></tr>
    <tr><td>Lundi</td><td>HTML</td></tr>
    <tr><td>Mardi</td><td>CSS</td></tr>
  </table>
</body>
</html>
```
## Quiz
? Quelle balise pour les étapes d'une recette ?
- <ul>
+ <ol>
- <table>
? Que représente <tr> ?
+ Une ligne du tableau
- Une colonne
- Le titre du tableau
? Quand utiliser un tableau ?
- Pour mettre deux blocs côte à côte
- Pour centrer une image
+ Pour des données en lignes et colonnes

# Jour 8
## Objectif
Construire un formulaire accessible avec les bons types de champs.
## Cours : La structure
```html
<form>
  <label for="nom">Nom</label>
  <input id="nom" name="nom" type="text" required>

  <label for="mail">E-mail</label>
  <input id="mail" name="mail" type="email" required>

  <button type="submit">Envoyer</button>
</form>
```

- `<label for="nom">` est relié au champ `id="nom"` : cliquer sur le texte place le curseur dans le champ.
- `name` est le nom sous lequel la valeur est envoyée.
- `required` empêche d'envoyer un champ vide.
## Cours : Choisir le type
`text`, `email`, `password`, `number`, `date`, `tel`, `checkbox`, `radio`, `file`. Le bon type affiche le bon clavier sur téléphone et vérifie la saisie.

Pour un long texte : `<textarea>`. Pour un choix dans une liste :

```html
<select id="ville" name="ville">
  <option>Cotonou</option>
  <option>Porto-Novo</option>
</select>
```
## Cours : La sécurité
La vérification du navigateur aide l'utilisateur, mais n'est **pas** une protection : n'importe qui peut la contourner. Un serveur doit toujours vérifier à nouveau. Tu le verras au module applications.
## Pratique
1. Ajoute un champ nom et un champ e-mail avec leurs `<label>`.
2. Clique sur un label et vérifie que le curseur va dans le champ.
3. Ajoute un champ date de naissance.
4. Clique sur le bouton avec les champs vides et observe le message du navigateur.
## Erreur : Cliquer sur le label ne fait rien
La valeur de `for` diffère de l'`id` du champ.
=> Mets exactement le même mot dans `for` et dans `id`.
## Erreur : La page se recharge et les valeurs disparaissent
C'est le comportement normal d'un formulaire envoyé.
=> Tu apprendras à l'intercepter en JavaScript au jour 29.
## Exercice
Crée un formulaire d'inscription : nom, e-mail, date de naissance, ville (liste) et bouton. Chaque champ a son label et les deux premiers sont obligatoires.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Inscription</title>
</head>
<body>
  <h1>Inscription</h1>
  <form>
    <!-- écris tes champs ici -->
  </form>
</body>
</html>
```
## Contrôles
- relie au moins 4 labels à leurs champs avec for :: <label[^>]*for="[a-z] :: 4
- ajoute un champ type="email" obligatoire :: <input(?=[^>]*type="email")(?=[^>]*required)
- ajoute un champ type="date" :: <input[^>]*type="date"
- propose la ville avec <select> et deux <option> :: <select[\s\S]*?(<option[\s\S]*?){2}</select>
- ajoute un bouton d'envoi :: <button[\s>]
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Inscription</title>
</head>
<body>
  <h1>Inscription</h1>
  <form>
    <p><label for="nom">Nom</label> <input id="nom" name="nom" required></p>
    <p><label for="mail">E-mail</label> <input id="mail" name="mail" type="email" required></p>
    <p><label for="naissance">Date de naissance</label> <input id="naissance" name="naissance" type="date"></p>
    <p><label for="ville">Ville</label>
      <select id="ville" name="ville">
        <option>Cotonou</option>
        <option>Porto-Novo</option>
      </select></p>
    <button>Envoyer</button>
  </form>
</body>
</html>
```
## Quiz
? Qu'est-ce qui relie un label à un champ ?
+ for et id identiques
- La même couleur
- Leur position
? Quel type affiche le bon clavier pour une adresse e-mail ?
- text
+ email
- password
? La vérification par le navigateur suffit-elle à protéger un serveur ?
- Oui, toujours
- Oui, avec required
+ Non, le serveur doit vérifier aussi

# Jour 9
## Objectif
Utiliser des balises qui ont du sens et rendre la page utilisable par tout le monde.
## Cours : La sémantique
`<div>` ne veut rien dire. Ces balises disent le rôle de chaque zone :

```html
<header>Logo et titre du site</header>
<nav>Liens principaux</nav>
<main>
  <article>Un contenu autonome</article>
  <section>Une partie avec son titre</section>
  <aside>Un complément</aside>
</main>
<footer>Mentions et contacts</footer>
```

Un seul `<main>` par page.
## Cours : L'accessibilité
Des personnes naviguent au clavier, avec un lecteur d'écran, ou avec une vue faible.

- Chaque image informative a un `alt`. Une image décorative a `alt=""`.
- Chaque champ a un `<label>`.
- Un bouton est un `<button>`, pas un `<div>` cliquable.
- Le texte contraste nettement avec son fond.
- La langue est déclarée : `<html lang="fr">`.
## Cours : Tester sans souris
Appuie plusieurs fois sur **Tab** : tu dois atteindre chaque lien et bouton, et voir lequel est actif. **Entrée** l'active.
## Pratique
1. Remplace chaque `<div>` du code par la balise qui convient.
2. Ajoute un `<nav>` avec deux liens.
3. Appuie sur Tab dans l'aperçu.
4. Ajoute l'attribut `lang` s'il manque.
## Erreur : Le clavier saute mon bouton
C'est un `<div>` avec l'apparence d'un bouton : il n'est pas atteignable au clavier.
=> Utilise `<button type="button">`.
## Erreur : Le lecteur d'écran lit le nom du fichier
L'image n'a pas d'attribut `alt`.
=> Ajoute `alt="description"`, ou `alt=""` si elle est décorative.
## Exercice
Réécris cette page sans aucun `<div>` : `header`, `nav`, `main`, `article`, `footer` et un vrai bouton.
## Départ
```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Sémantique</title>
</head>
<body>
  <div>Mon blog</div>
  <div><a href="#un">Article</a></div>
  <div>
    <div id="un">
      <h2>Mon premier article</h2>
      <p>J'apprends la sémantique.</p>
      <div>J'aime</div>
    </div>
  </div>
  <div>Fait à Cotonou</div>
</body>
</html>
```
## Contrôles
- déclare la langue avec <html lang="fr"> :: <html[^>]*lang="fr"
- utilise <header>, <nav> et <main> :: <(header|nav|main)[\s>] :: 3
- entoure le billet avec <article> :: <article[\s>][\s\S]*?</article>
- termine par un <footer> :: <footer[\s>][\s\S]*?</footer>
- transforme « J'aime » en vrai <button> :: <button[^>]*>\s*J
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Sémantique</title>
</head>
<body>
  <header><h1>Mon blog</h1></header>
  <nav><a href="#un">Article</a></nav>
  <main>
    <article id="un">
      <h2>Mon premier article</h2>
      <p>J'apprends la sémantique.</p>
      <button type="button">J'aime</button>
    </article>
  </main>
  <footer>Fait à Cotonou</footer>
</body>
</html>
```
## Quiz
? Quelle balise contient le contenu principal, une seule fois ?
- <section>
+ <main>
- <div>
? Pourquoi préférer <button> à un <div> cliquable ?
+ Il fonctionne au clavier et avec les lecteurs d'écran
- Il est toujours plus joli
- Il charge plus vite
? Une image purement décorative doit avoir…
- un alt très long
- aucun attribut alt
+ alt=""

# Jour 10
## Objectif
Réunir tout le HTML du module dans une page complète et la vérifier avec méthode.
## Cours : Construire dans l'ordre
1. Le squelette (`doctype`, `head`, `body`).
2. Les grandes zones (`header`, `main`, `footer`).
3. Les titres de chaque partie.
4. Le contenu.
5. La relecture.

Écrire la structure avant le détail évite de se perdre.
## Cours : La relecture en cinq questions
- Chaque balise ouverte est-elle fermée ?
- Y a-t-il un seul `<h1>` ?
- Chaque image a-t-elle un `alt` ?
- Chaque champ a-t-il un label ?
- Les liens mènent-ils quelque part ?
## Cours : Le validateur
Sur ton ordinateur, colle ta page dans le validateur officiel du W3C (cherche « W3C Markup Validator »). Il donne la ligne et la raison de chaque erreur. Corrige toujours la première, puis relance.
## Pratique
1. Écris le squelette sans regarder les jours précédents.
2. Ajoute les zones principales.
3. Ajoute une liste, une image et un formulaire de contact.
4. Fais la relecture en cinq questions.
## Erreur : </section> ferme une balise qui n'a pas été ouverte
Il y a une fermeture en trop, ou l'ouverture est mal écrite.
=> Regarde au-dessus de la ligne indiquée : retrouve l'ouverture ou supprime la fermeture.
## Erreur : La balise <img> n'est pas terminée
Un guillemet d'attribut n'est pas refermé, et le navigateur avale la suite.
=> Vérifie que chaque `"` a son partenaire sur la ligne.
## Exercice
Sans copier, crée ta page « Mon profil » : en-tête, contenu principal avec image, liste et formulaire de contact, pied de page.
## Départ
```html
<!-- Écris ta page complète, du doctype à </html> -->

```
## Contrôles
- commence par <!doctype html> et déclare la langue :: <!doctype html>\s*<html[^>]*lang="fr"
- structure avec header, main et footer :: <(header|main|footer)[\s>] :: 3
- ajoute un seul grand titre <h1> :: <h1[\s>]
- ajoute une image décrite :: <img[^>]*alt="[^"]{5,}"
- ajoute une liste de trois éléments :: <li[\s>] :: 3
- ajoute un formulaire avec un label :: <form[\s\S]*?<label[\s\S]*?</form>
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mon profil</title>
</head>
<body>
  <header><h1>Awa, apprentie développeuse</h1></header>
  <main>
    <img src="modele-carte.png" alt="Ma future carte de développeur" width="260">
    <h2>Mes objectifs</h2>
    <ul>
      <li>Maîtriser HTML</li>
      <li>Découvrir CSS</li>
      <li>Créer une application</li>
    </ul>
    <h2>Me contacter</h2>
    <form>
      <label for="msg">Message</label>
      <textarea id="msg" name="msg"></textarea>
      <button>Envoyer</button>
    </form>
  </main>
  <footer>Cotonou</footer>
</body>
</html>
```
## Quiz
? Dans quel ordre construire une page ?
+ Le squelette, les zones, puis le contenu
- Les couleurs d'abord
- Au hasard, on range ensuite
? Le validateur signale dix erreurs. Par laquelle commencer ?
- La dernière
+ La première
- La plus courte
? Qu'arrive-t-il avec un guillemet d'attribut oublié ?
- Rien du tout
- Le fichier est supprimé
+ Le navigateur lit la suite comme faisant partie de l'attribut
