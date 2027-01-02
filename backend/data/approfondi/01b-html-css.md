# Jour 7
## Cours : 1. Les listes
| Balise | Liste |
| ul | Sans ordre (puces) |
| ol | Numérotée |
| li | Un élément de la liste |

```html
<ol>
  <li>Faire bouillir l'eau</li>
  <li>Ajouter le riz</li>
</ol>
```
## Cours : 2. Anatomie d'un tableau
```html
<table>
  <thead><tr><th>Jour</th><th>Cours</th></tr></thead>
  <tbody><tr><td>Lundi</td><td>HTML</td></tr></tbody>
</table>
```
- `tr` : une ligne. `th` : un titre de colonne. `td` : une case.
- Un tableau sert à des **données**, pas à placer des blocs dans la page.
# Jour 8
## Cours : 1. Les champs
| Écriture | Champ obtenu |
| input type="text" | Texte court |
| input type="password" | Caractères masqués |
| input type="checkbox" | Case à cocher |
| input type="radio" | Un choix parmi plusieurs |
| select | Liste déroulante |
| textarea | Texte long |
## Cours : 2. Un formulaire complet
```html
<form>
  <label for="nom">Nom</label>
  <input id="nom" name="nom" required>
  <label for="ville">Ville</label>
  <select id="ville" name="ville"><option>Cotonou</option><option>Parakou</option></select>
  <button>Envoyer</button>
</form>
```
`label for` et `id` identiques : cliquer le texte active le champ. `name` est le nom de la donnée envoyée.
# Jour 9
## Cours : 1. La sémantique
Choisir la balise selon son **sens**.

| Au lieu de | Écris |
| div pour l'en-tête | header |
| div pour le menu | nav |
| div pour le contenu | main |
| div cliquable | button |
## Cours : 2. Pourquoi c'est important
Les lecteurs d'écran, les moteurs de recherche et tes collègues comprennent la page. Un vrai `button` fonctionne au clavier sans code en plus.
# Jour 10
## Cours : 1. La fiche de révision
| Besoin | Balise |
| Titre | h1 à h6 |
| Paragraphe | p |
| Lien | a href |
| Image | img src alt |
| Liste | ul, ol, li |
| Tableau | table, tr, th, td |
| Formulaire | form, label, input, button |
## Cours : 2. Se tester
Ferme le cours et écris de mémoire une page avec un titre, une image, une liste et un lien. Compare ensuite : ce qui manque est à revoir.
# Jour 11
## Cours : 1. Anatomie d'une règle CSS
```text
p { color: navy; font-size: 18px; }
```
| Partie | Nom |
| p | Sélecteur : qui est visé |
| color | Propriété : quoi changer |
| navy | Valeur : comment |
## Cours : 2. Les sélecteurs
| Écriture | Vise |
| p | Tous les paragraphes |
| .note | Les éléments avec class="note" |
| #titre | L'élément avec id="titre" |

```html
<style> .note { background: lemonchiffon; } #titre { color: teal; } </style>
<h1 id="titre">Cours</h1>
<p class="note">À retenir</p>
```
Quand deux règles se contredisent, la plus précise gagne : `#id`, puis `.classe`, puis la balise.
# Jour 12
## Cours : 1. Les couleurs
| Écriture | Exemple |
| Nom | tomato |
| Hexadécimal | #1f8a4c |
| RGB | rgb(31, 138, 76) |

Garde un contraste fort entre le texte et le fond.
## Cours : 2. Les unités
| Unité | Dépend de |
| px | Taille fixe |
| % | L'élément parent |
| rem | La taille de texte de base |
| vw | La largeur de l'écran |

Pour le texte, `rem` respecte le réglage de la personne : `font-size: 1.25rem;`.
## Cours : 3. Les polices
`font-family: Georgia, serif;` : on donne toujours un remplaçant à la fin.
# Jour 13
## Cours : 1. Le modèle de boîte
De l'extérieur vers l'intérieur : **margin**, **border**, **padding**, **contenu**.

| Propriété | Espace |
| margin | Entre la boîte et ses voisines |
| border | Le trait |
| padding | Entre le trait et le contenu |
## Cours : 2. Les raccourcis
```html
<style>
  * { box-sizing: border-box; }
  .carte { width: 300px; margin: 16px auto; padding: 12px 20px; border: 2px solid #14213d; border-radius: 10px; }
</style>
<div class="carte">Ma carte</div>
```
- `16px auto` : 16 en haut et en bas, centré à gauche et à droite.
- `border-box` : la largeur de 300 px comprend le padding et la bordure.
# Jour 14
## Cours : 1. Flexbox
Le **parent** range ses enfants.

| Propriété du parent | Effet |
| display: flex | Active l'alignement |
| flex-direction | En ligne ou en colonne |
| justify-content | Répartit sur l'axe principal |
| align-items | Aligne sur l'autre axe |
| gap | Espace entre les enfants |
| flex-wrap | Passe à la ligne |
## Cours : 2. Centrer
```html
<style> .zone { display: flex; justify-content: center; align-items: center; height: 200px; } </style>
<div class="zone"><p>Au centre</p></div>
```
En `row`, `justify-content` agit à l'horizontale. En `column`, les axes s'inversent.
# Jour 15
## Cours : 1. La méthode
1. Dessine la page sur papier.
2. Écris le HTML, sans style.
3. Ajoute couleurs et polices.
4. Place les blocs avec flex.
5. Vérifie sur téléphone.
## Cours : 2. Ta grille de validation
- Un seul `h1`.
- Des `alt` sur les images.
- Des liens qui fonctionnent.
- Un texte lisible.
- Rien ne dépasse de l'écran.
