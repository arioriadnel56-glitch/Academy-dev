# Jour 11
## Objectif
Écrire des règles CSS et viser précisément les éléments avec des sélecteurs.
## Cours : Anatomie d'une règle
```css
h1 {
  color: navy;
  font-size: 32px;
}
```

`h1` est le **sélecteur** (qui ?), `color` la **propriété** (quoi ?), `navy` la **valeur** (comment ?). Chaque déclaration finit par `;` et le bloc est entouré d'accolades.
## Cours : Les trois sélecteurs de base
- `p` : tous les paragraphes.
- `.alerte` : tous les éléments avec `class="alerte"`. Réutilisable.
- `#titre` : l'élément avec `id="titre"`. Unique dans la page.

On peut combiner : `nav a` vise les liens **à l'intérieur** de `nav`.
## Cours : Quand deux règles se contredisent
La plus précise l'emporte : `#id` bat `.classe`, qui bat le nom de balise. À précision égale, la dernière écrite gagne. C'est la **cascade**.
## Pratique
1. Donne une couleur à tous les paragraphes.
2. Ajoute `class="important"` à l'un d'eux et style `.important`.
3. Donne `id="titre"` au `<h1>` et style-le avec `#titre`.
4. Écris deux règles contradictoires pour `p` et observe laquelle gagne.
## Erreur : Ma classe ne s'applique pas
Le point manque dans le CSS, ou il a été écrit dans le HTML.
=> Dans le CSS : `.important`. Dans le HTML : `class="important"`, sans point.
## Erreur : CSS : point-virgule « ; » oublié
Sans `;`, le navigateur fusionne deux lignes et ignore les deux.
=> Termine chaque déclaration par `;`.
## Exercice
Style la page avec les trois sélecteurs : un de balise, un de classe et un d'identifiant.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Premiers styles</title>
  <style>

  </style>
</head>
<body>
  <h1>Ma recette</h1>
  <p>Ingrédients faciles à trouver.</p>
  <p>Attention, l'huile est chaude.</p>
</body>
</html>
```
## Contrôles
- utilise un sélecteur de balise, par exemple p { … } :: (^|[\s}>])(p|h1|body)\s*\{
- crée une classe dans le CSS (.nom { … }) :: \.[a-z][\w-]*\s*\{
- applique-la dans le HTML avec class="…" :: class="[a-z]
- vise un élément unique avec #nom { … } :: #[a-z][\w-]*\s*\{
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Premiers styles</title>
  <style>
    p { color: #333; }
    .alerte { color: crimson; font-weight: bold; }
    #titre { color: darkgreen; }
  </style>
</head>
<body>
  <h1 id="titre">Ma recette</h1>
  <p>Ingrédients faciles à trouver.</p>
  <p class="alerte">Attention, l'huile est chaude.</p>
</body>
</html>
```
## Quiz
? Que vise le sélecteur .carte ?
+ Les éléments avec class="carte"
- L'élément avec id="carte"
- Les balises <carte>
? Entre p { color: red; } et .x { color: blue; } sur <p class="x">, qui gagne ?
- Rouge
+ Bleu
- Aucune
? Combien d'éléments peuvent porter le même id ?
- Autant que voulu
- Deux
+ Un seul

# Jour 12
## Objectif
Choisir des couleurs lisibles, des polices et les bonnes unités.
## Cours : Écrire une couleur
- Nom : `tomato`.
- Hexadécimal : `#2f4be0` (rouge, vert, bleu de 00 à ff).
- Avec transparence : `#2f4be080`, les deux derniers chiffres donnent l'opacité.
- `rgb(47 75 224)`.
## Cours : Le contraste
Un texte gris clair sur fond blanc est illisible au soleil, sur un téléphone. Vise un texte très sombre sur fond clair, ou l'inverse. Les outils du navigateur (F12, inspecteur de couleur) affichent le rapport de contraste : au moins **4,5** pour le texte courant.
## Cours : Polices et unités
```css
body {
  font-family: system-ui, Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
}
h1 { font-size: 2rem; }
```

- `px` : taille fixe.
- `rem` : multiple de la taille de base (souvent 16px). Respecte les réglages de la personne.
- `%` : proportion du parent.

La liste après `font-family` est une solution de secours : si la première police manque, la suivante est utilisée.
## Cours : Les variables
```css
:root { --accent: #2f4be0; }
h1 { color: var(--accent); }
```

Change la variable une fois, toute la page suit. Tu en auras besoin pour ta carte.
## Pratique
1. Déclare `--accent` dans `:root` et utilise-la pour le titre et les liens.
2. Choisis un fond et un texte très contrastés.
3. Règle la taille du titre en `rem`.
4. Teste une police avec deux solutions de secours.
## Erreur : var(--Accent) ne fait rien
Les noms de variables distinguent les majuscules.
=> Écris exactement le même nom : `--accent` et `var(--accent)`.
## Erreur : La couleur hexadécimale est ignorée
Il manque le `#`, ou le code a 5 ou 7 caractères.
=> Un code a 3, 4, 6 ou 8 chiffres après `#`.
## Exercice
Crée une palette avec au moins deux variables, une police avec secours, un `line-height` et un titre en `rem`.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Couleurs</title>
  <style>

  </style>
</head>
<body>
  <h1>Mon menu du jour</h1>
  <p>Pâte rouge, fromage et aloko.</p>
  <a href="#commander">Commander</a>
</body>
</html>
```
## Contrôles
- déclare deux variables dans :root :: --[a-z-]+\s*:\s*[#a-z] :: 2
- utilise-les avec var(--…) :: var\(--[a-z-]+\) :: 2
- choisis une police avec une solution de secours :: font-family\s*:[^;}]*,
- règle line-height :: line-height\s*:\s*\d
- donne la taille du titre en rem :: font-size\s*:\s*[\d.]+rem
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Couleurs</title>
  <style>
    :root { --encre: #1b1f2a; --accent: #b4461f; }
    body { font-family: Georgia, "Times New Roman", serif; line-height: 1.6; color: var(--encre); }
    h1 { font-size: 2rem; color: var(--accent); }
  </style>
</head>
<body>
  <h1>Mon menu du jour</h1>
  <p>Pâte rouge, fromage et aloko.</p>
  <a href="#commander">Commander</a>
</body>
</html>
```
## Quiz
? Que vaut 2rem si la taille de base est 16px ?
- 18px
+ 32px
- 2px
? Pourquoi écrire plusieurs polices dans font-family ?
+ Pour avoir un secours si la première manque
- Pour les mélanger
- Pour ralentir le chargement
? Comment utiliser la variable --fond ?
- $fond
- --fond()
+ var(--fond)

# Jour 13
## Objectif
Maîtriser le modèle de boîte : contenu, remplissage, bordure et marge.
## Cours : Tout est une boîte
Du centre vers l'extérieur :

1. le **contenu** ;
2. `padding` : l'espace à l'intérieur de la bordure ;
3. `border` : la bordure ;
4. `margin` : l'espace à l'extérieur, entre les boîtes.

```css
.boite {
  padding: 16px;
  border: 2px solid #14213d;
  border-radius: 12px;
  margin: 24px auto;
  max-width: 420px;
}
```

`margin: … auto` avec une largeur limitée centre le bloc.
## Cours : box-sizing
Par défaut, `width: 300px` ne compte que le contenu : avec padding et bordure, la boîte est plus large. Ajoute toujours :

```css
* { box-sizing: border-box; }
```

La largeur annoncée inclut alors tout.
## Cours : Les raccourcis
`padding: 10px` (partout), `padding: 10px 20px` (haut-bas, gauche-droite), `padding: 1px 2px 3px 4px` (haut, droite, bas, gauche : sens des aiguilles d'une montre).
## Pratique
1. Ajoute une bordure à `.fiche` pour voir sa taille.
2. Ajoute du `padding`, puis de la `margin`, et compare.
3. Arrondis les coins.
4. Ouvre F12, choisis la boîte et regarde le schéma du modèle de boîte.
## Erreur : Ma boîte dépasse de l'écran
`width: 100%` plus du padding dépasse 100 %.
=> Ajoute `box-sizing: border-box`.
## Erreur : La bordure n'apparaît pas
`border: 2px navy` oublie le style.
=> Écris `border: 2px solid navy;`.
## Exercice
Transforme `.fiche` en une fiche centrée : padding, bordure, coins arrondis, largeur maximale et `box-sizing`.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Boîtes</title>
  <style>

  </style>
</head>
<body>
  <div class="fiche">
    <h1>Awa S.</h1>
    <p>Apprentie développeuse.</p>
  </div>
</body>
</html>
```
## Contrôles
- active box-sizing: border-box :: box-sizing\s*:\s*border-box
- ajoute un padding :: padding\s*:\s*[\d.]
- trace une bordure avec son style (solid, dashed…) :: border\s*:\s*[^;}]*(solid|dashed|double)
- arrondis avec border-radius :: border-radius\s*:
- centre avec max-width et margin auto :: max-width\s*:[\s\S]*auto|auto[\s\S]*max-width\s*:
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Boîtes</title>
  <style>
    * { box-sizing: border-box; }
    .fiche {
      max-width: 320px;
      margin: 30px auto;
      padding: 20px;
      border: 2px solid #14213d;
      border-radius: 14px;
    }
  </style>
</head>
<body>
  <div class="fiche">
    <h1>Awa S.</h1>
    <p>Apprentie développeuse.</p>
  </div>
</body>
</html>
```
## Quiz
? Quel espace est à l'intérieur de la bordure ?
+ padding
- margin
- gap
? Que fait box-sizing: border-box ?
- Il ajoute une bordure
+ Il compte padding et bordure dans la largeur
- Il cache le contenu
? padding: 10px 30px donne…
- 10 à gauche, 30 à droite
- 40 partout
+ 10 en haut et en bas, 30 à gauche et à droite

# Jour 14
## Objectif
Placer des éléments en ligne ou en colonne avec Flexbox, et découvrir Grid.
## Cours : Le conteneur flex
```css
.barre {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
```

On écrit ces propriétés sur le **parent**. Les enfants se placent en ligne.

- `justify-content` : répartition sur l'axe principal.
- `align-items` : alignement sur l'autre axe.
- `gap` : espace entre les enfants.
- `flex-wrap: wrap` : passer à la ligne quand la place manque.

Avec `flex-direction: column`, l'axe principal devient vertical.
## Cours : Et Grid ?
Flex gère une rangée ou une colonne. Grid gère les deux à la fois :

```css
.grille {
  display: grid;
  grid-template-columns: 30% 1fr;
  gap: 12px;
}
```

`1fr` signifie « une part de la place restante ». C'est la mise en page de ta carte.
## Pratique
1. Mets `display: flex` sur `.barre`.
2. Essaie `justify-content: center`, puis `space-between`.
3. Aligne verticalement au centre.
4. Réduis l'aperçu avec « Voir en téléphone » et ajoute `flex-wrap: wrap`.
## Erreur : justify-content ne fait rien
La propriété est écrite sur l'enfant, ou le parent n'a pas `display: flex`.
=> Mets `display: flex` et `justify-content` sur le même élément parent.
## Erreur : Les éléments s'écrasent sur téléphone
Par défaut flex refuse de passer à la ligne.
=> Ajoute `flex-wrap: wrap`.
## Exercice
Fais une barre de navigation : logo à gauche, liens à droite, alignés au centre, avec un `gap` et retour à la ligne autorisé.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Flex</title>
  <style>
    .barre { background: #14213d; color: white; padding: 12px; }
    .barre a { color: white; }
  </style>
</head>
<body>
  <header class="barre">
    <strong>MonSite</strong>
    <nav>
      <a href="#a">Accueil</a>
      <a href="#b">Cours</a>
      <a href="#c">Contact</a>
    </nav>
  </header>
</body>
</html>
```
## Contrôles
- active display: flex :: display\s*:\s*flex
- répartis avec justify-content :: justify-content\s*:
- centre avec align-items :: align-items\s*:\s*center
- espace avec gap :: (^|[\s;{])gap\s*:
- autorise le retour à la ligne :: flex-wrap\s*:\s*wrap
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Flex</title>
  <style>
    .barre {
      background: #14213d;
      color: white;
      padding: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    .barre a { color: white; }
  </style>
</head>
<body>
  <header class="barre">
    <strong>MonSite</strong>
    <nav>
      <a href="#a">Accueil</a>
      <a href="#b">Cours</a>
      <a href="#c">Contact</a>
    </nav>
  </header>
</body>
</html>
```
## Quiz
? Sur quel élément écrit-on display: flex ?
+ Sur le parent des éléments à placer
- Sur chaque enfant
- Sur <head>
? Que signifie 1fr dans une grille ?
- 1 pixel
+ Une part de la place restante
- 1 pour cent
? Comment laisser les éléments passer à la ligne ?
- gap: wrap
- overflow: line
+ flex-wrap: wrap

# Jour 15
## Objectif
Assembler une page de présentation responsive : le même code sur ordinateur et sur téléphone.
## Cours : Penser d'abord au téléphone
La plupart des visiteurs sont sur téléphone. Deux règles évitent presque tous les problèmes :

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

```css
img { max-width: 100%; height: auto; }
```

Évite les largeurs fixes (`width: 900px`). Préfère `max-width`, `%` et `min()`.
## Cours : Les media queries
Elles appliquent des règles seulement à certaines largeurs :

```css
.projets { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

@media (max-width: 600px) {
  .projets { grid-template-columns: 1fr; }
}
```

Sous 600 px de large, les deux colonnes deviennent une.
## Cours : Vérifier
Utilise « Voir en téléphone ». Sur ordinateur, F12 puis l'icône téléphone permet de choisir un appareil. Rien ne doit obliger à faire défiler de gauche à droite.
## Pratique
1. Ajoute la balise `viewport` et regarde le code.
2. Place les deux projets en deux colonnes.
3. Ajoute la media query.
4. Bascule entre grand écran et téléphone.
## Erreur : Sur téléphone tout est minuscule
La balise `viewport` manque : le téléphone simule un grand écran.
=> Ajoute-la dans le `<head>`.
## Erreur : La media query ne s'applique pas
Elle est écrite **avant** la règle normale, qui la remplace ensuite.
=> Place les `@media` à la fin du CSS.
## Exercice
Termine le portfolio : deux colonnes sur grand écran, une sur téléphone, images qui ne dépassent jamais.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Portfolio</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 16px; }
    .projet { border: 1px solid #ccd; border-radius: 10px; padding: 14px; }
  </style>
</head>
<body>
  <h1>Mes projets</h1>
  <div class="projets">
    <article class="projet"><h2>Carte</h2><img src="modele-carte.png" alt="Carte de développeur"></article>
    <article class="projet"><h2>Menu</h2><p>Un menu de restaurant.</p></article>
  </div>
</body>
</html>
```
## Contrôles
- ajoute la balise meta viewport :: <meta[^>]*name="viewport"
- place les projets en grille ou en flex :: display\s*:\s*(grid|flex)
- empêche les images de dépasser avec max-width: 100% :: img\s*\{[^}]*max-width\s*:\s*100%
- adapte avec @media (max-width: …) :: @media[^{]*max-width
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portfolio</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 16px; }
    .projets { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    .projet { border: 1px solid #ccd; border-radius: 10px; padding: 14px; }
    img { max-width: 100%; height: auto; }
    @media (max-width: 600px) {
      .projets { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <h1>Mes projets</h1>
  <div class="projets">
    <article class="projet"><h2>Carte</h2><img src="modele-carte.png" alt="Carte de développeur"></article>
    <article class="projet"><h2>Menu</h2><p>Un menu de restaurant.</p></article>
  </div>
</body>
</html>
```
## Quiz
? À quoi sert la balise viewport ?
+ À utiliser la vraie largeur du téléphone
- À agrandir les images
- À charger le CSS
? @media (max-width: 600px) s'applique quand…
- l'écran fait plus de 600 px
+ l'écran fait 600 px ou moins
- la page a 600 éléments
? Quelle largeur est la plus sûre sur téléphone ?
- width: 900px
- width: 120%
+ max-width: 100%
