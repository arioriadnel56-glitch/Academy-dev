# Jour 1
## Cours : Comprendre avec une image simple
Imagine que tu dictes une recette à quelqu'un qui obéit **à la lettre**. Si tu dis « mets le sel » sans dire combien, il est bloqué. L'ordinateur est cette personne : il est rapide, mais il ne devine jamais.

- **Toi**, tu décides ce qu'on veut obtenir.
- **Le code** est la recette, écrite dans un langage précis.
- **Le navigateur** est le cuisinier : il lit la recette et sert le résultat à l'écran.

Quand le résultat est faux, ce n'est pas que « ça ne marche pas » : la machine a suivi exactement une instruction qui ne disait pas ce que tu pensais.
## Cours : Anatomie d'un élément, morceau par morceau
```html
<p>Je débute.</p>
```
- `<` ouvre une balise.
- `p` est son **nom** : ici, paragraphe.
- `>` ferme la balise d'ouverture.
- `Je débute.` est le **contenu**, ce que la personne lit.
- `</p>` est la balise de fermeture : même nom, précédé de `/`.

L'ensemble (ouverture, contenu, fermeture) s'appelle un **élément**.

Vérifie que tu as compris : dans `<h1>Salut</h1>`, quel est le nom, quel est le contenu ? Réponse : le nom est `h1`, le contenu est `Salut`.
# Jour 2
## Cours : Ce qui se passe quand tu ouvres un site
Tu tapes une adresse, par exemple `exemple.com`, puis Entrée.

1. Ton navigateur (le **client**) demande la page.
2. Un annuaire, le **DNS**, transforme le nom en adresse numérique de la machine.
3. Cette machine (le **serveur**) reçoit la demande.
4. Elle renvoie des fichiers : HTML, CSS, JavaScript, images.
5. Le navigateur les lit et dessine la page.

C'est comme un restaurant : tu commandes (demande), la cuisine prépare (serveur), le plat arrive (réponse).
## Cours : Les trois langages sur un même exemple
```html
<h1 id="titre">Bonjour</h1>
<style> h1 { color: green; } </style>
<script> console.log(document.getElementById("titre").textContent); </script>
```
- **HTML** dit ce qui existe : un titre qui contient « Bonjour ».
- **CSS** dit à quoi il ressemble : `h1` vise le titre, `color` est le réglage, `green` la valeur.
- **JavaScript** dit ce qu'il fait : il trouve l'élément nommé `titre` et écrit son texte dans la **console**.

La console est un carnet de messages pour le développeur. La personne qui visite le site ne la voit pas.
## Cours : Les codes de réponse à connaître
- `200` : tout va bien.
- `404` : l'adresse demandée n'existe pas. Vérifie l'orthographe.
- `500` : le serveur a eu un problème. La cause est de son côté, regarde ses journaux.
# Jour 3
## Cours : Fichiers et dossiers, sans se perdre
Un **dossier** est un tiroir, un **fichier** est une feuille dans le tiroir. Le nom du fichier finit par une **extension** qui dit son type : `.html` (page), `.css` (style), `.js` (comportement), `.png` (image).

```
mon-site/
  index.html
  style.css
  images/
    photo.png
```
- `mon-site` est le dossier du projet : tout y est rangé.
- `index.html` est la page ouverte en premier.
- `images/photo.png` est le **chemin** : « entre dans images, puis prends photo.png ».

Évite les espaces, les accents et les majuscules dans les noms : `ma photo.PNG` et `ma-photo.png` ne sont pas le même fichier pour un serveur.
## Cours : Ta méthode dans l'éditeur
1. Ouvre le **dossier** entier, pas un fichier seul.
2. Crée le fichier avec son extension.
3. Écris peu, enregistre avec `Ctrl+S`, regarde le résultat.
4. Rien ne change ? Vérifie trois choses : as-tu enregistré, modifies-tu le bon fichier, as-tu actualisé le navigateur (`F5`) ?
# Jour 4
## Cours : Le squelette, ligne par ligne
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ma page</title>
</head>
<body>
  <h1>Titre</h1>
</body>
</html>
```
- `<!doctype html>` : « lis ceci comme une page moderne ». Toujours en première ligne.
- `<html lang="fr">` : la boîte de toute la page, écrite en français.
- `<head>` : les réglages. Rien ici ne s'affiche dans la page.
- `charset="utf-8"` : les accents s'affichent correctement.
- `viewport` : sur téléphone, la page prend la largeur de l'écran au lieu d'apparaître minuscule.
- `<title>` : le texte de l'onglet.
- `<body>` : tout ce que la personne voit.
## Cours : Les boîtes dans les boîtes
Un élément placé dans un autre est son **enfant**. On ferme dans l'ordre inverse de l'ouverture.

```html
<p>Un mot <strong>important</strong>.</p>
```
Juste : `strong` s'ouvre et se ferme **à l'intérieur** de `p`.

Faux : `<p><strong>important</p></strong>`. Les boîtes se croisent.

L'indentation (le décalage de deux espaces) ne change pas l'affichage, mais elle te montre d'un coup d'œil qui contient qui.
# Jour 5
## Cours : Choisir le bon niveau de titre
Les titres vont de `h1` à `h6`. Pense à un livre : `h1` est le titre du livre (un seul par page), `h2` les chapitres, `h3` les sous-chapitres.

```html
<h1>Mon métier</h1>
<h2>Ce que j'apprends</h2>
<h3>HTML</h3>
```
On choisit le niveau pour le **sens**, pas pour la taille. La taille se règle plus tard en CSS.
## Cours : Anatomie d'un lien
```html
<a href="https://developer.mozilla.org" target="_blank" rel="noopener">Lire la documentation</a>
```
- `a` : l'élément lien.
- `href` : la destination. Sans lui, rien ne se passe au clic.
- `target="_blank"` : ouvre dans un nouvel onglet (facultatif).
- `rel="noopener"` : protège ta page quand tu ouvres un nouvel onglet.
- `Lire la documentation` : le texte cliquable. Il doit dire où l'on va ; évite « cliquez ici ».

Un **attribut** s'écrit dans la balise d'ouverture, sous la forme `nom="valeur"`.
# Jour 6
## Cours : Anatomie d'une image
```html
<img src="images/photo.png" alt="Portrait d'Awa souriante" width="200">
```
- `img` n'a pas de balise de fermeture : elle ne contient pas de texte.
- `src` : le chemin du fichier à afficher.
- `alt` : la description, lue à voix haute pour les personnes aveugles et affichée si l'image manque.
- `width` : la largeur en pixels. La hauteur suit toute seule.
## Cours : Les chemins, la cause n°1 des images cassées
On part **du dossier où se trouve la page**.

- `photo.png` : même dossier que la page.
- `images/photo.png` : dans le sous-dossier `images`.
- `../photo.png` : `..` veut dire « remonte d'un dossier ».

Image cassée ? Compare lettre par lettre le nom du fichier et celui écrit dans `src`, y compris `.jpg` ou `.png` et les majuscules.
