# Jour 16
## Cours : 1. Qu'est-ce que JavaScript ?
Le langage qui fait **agir** la page : réagir à un clic, calculer, modifier ce qui est affiché.

| Langage | Image | Rôle |
| HTML | Les murs | Le contenu |
| CSS | La peinture | L'apparence |
| JavaScript | L'électricité | Les actions |

```js
console.log('Bonjour');
console.log(4 * 25);
```
`console.log` écrit dans la console. Résultat : `Bonjour`, puis `100`.
## Cours : 2. Où écrire le code
```html
<p>Ma page</p>
<script>
  console.log("La page est lue");
</script>
```
Place le `script` en bas du `body` : les éléments au-dessus existent déjà quand il s'exécute.
# Jour 17
## Cours : 1. const et let
Une variable est un nom posé sur une valeur.

| Mot | La valeur peut changer ? |
| const | Non |
| let | Oui |

```js
const ville = 'Cotonou';
let score = 10;
score = score + 5;
console.log(ville, score);
```
Prends `const` par défaut, `let` seulement si la valeur doit changer. Évite `var`.
## Cours : 2. Bien nommer
`prixTotal` dit ce qu'il contient ; `p` ne dit rien. JavaScript distingue les majuscules : `score` et `Score` sont différents.
## Erreur : Assignment to constant variable
Tu changes une `const`.
=> Déclare-la avec `let` si elle doit évoluer.
# Jour 18
## Cours : 1. Les types
| Type | Exemple |
| string | 'Salut' |
| number | 12 ou 3.5 |
| boolean | true, false |
| undefined | Pas encore de valeur |
| null | Vide volontaire |
| object | { nom: 'Awa' } |

```js
console.log(typeof 'a', typeof 3, typeof true);
console.log(5 + 5, '5' + '5', '5' + 5);
console.log(Number('5') + 5);
```
Résultat : `10`, `55`, `55` sur la deuxième ligne, puis `10`. Avec un texte, `+` **colle**.
# Jour 19
## Cours : 1. Afficher
```js
const nom = 'Awa';
console.log(`Bonjour ${nom}, 2 + 3 = ${2 + 3}`);
```
Entre apostrophes inversées, `${ }` insère une valeur.
## Cours : 2. Lire et écrire dans la page
```html
<input id="prenom" placeholder="Ton prénom">
<button id="ok">Saluer</button>
<p id="sortie"></p>
<script>
  document.getElementById("ok").addEventListener("click", () => {
    const prenom = document.getElementById("prenom").value;
    document.getElementById("sortie").textContent = "Salut " + prenom;
  });
</script>
```
- `value` : ce qui est tapé, **toujours un texte**.
- `textContent` : le texte affiché.
# Jour 20
## Cours : 1. Les opérateurs
| Signe | Opération | Exemple | Résultat |
| + | Addition | 7 + 2 | 9 |
| - | Soustraction | 7 - 2 | 5 |
| * | Multiplication | 7 * 2 | 14 |
| / | Division | 7 / 2 | 3.5 |
| % | Reste | 7 % 2 | 1 |
| ** | Puissance | 2 ** 3 | 8 |

```js
console.log(2 + 3 * 4, (2 + 3) * 4);
console.log((10 / 3).toFixed(2));
console.log(8 % 2 === 0);
```
Un reste de 0 après `% 2` veut dire que le nombre est pair. `toFixed(2)` rend un **texte** avec deux décimales.
## Erreur : NaN
Un calcul a reçu un texte qui n'est pas un nombre.
=> Vérifie avec `Number(valeur)` et `Number.isFinite`.
# Jour 21
## Cours : 1. Choisir avec if
```js
const solde = 800;
const prix = 1000;
if (solde >= prix) {
  console.log('Achat possible');
} else {
  console.log('Il manque ' + (prix - solde));
}
```
- La condition est entre parenthèses.
- Les accolades entourent ce qui appartient au choix.
## Cours : 2. else if
```js
const heure = 15;
if (heure < 12) console.log('Bonjour');
else if (heure < 18) console.log('Bon après-midi');
else console.log('Bonsoir');
```
Le premier cas vrai gagne ; les suivants sont ignorés.
# Jour 22
## Cours : 1. Comparer
| Signe | Sens |
| === | Égal, même type |
| !== | Différent |
| > < | Plus grand, plus petit |
| >= <= | Avec l'égalité |

```js
console.log('5' == 5, '5' === 5);
```
Résultat : `true`, `false`. Utilise `===`, qui ne transforme pas les types en cachette.
## Cours : 2. Combiner
| Signe | Vrai quand |
| && | Les deux sont vraies |
| Deux barres verticales | Au moins une est vraie |
| ! | On inverse |

```js
const age = 20, invite = false;
console.log(age >= 18 && invite);
console.log(age >= 18 || invite);
console.log(!invite);
```
# Jour 23
## Cours : 1. La boucle for
```js
for (let i = 1; i <= 3; i++) {
  console.log('Tour ' + i);
}
```
| Partie | Rôle |
| let i = 1 | Départ, une fois |
| i <= 3 | On continue tant que c'est vrai |
| i++ | Après chaque tour, ajoute 1 |
## Cours : 2. while et for...of
```js
let reserve = 3;
while (reserve > 0) {
  console.log(reserve);
  reserve--;
}
let total = 0;
for (const n of [4, 6, 10]) total += n;
console.log(total);
```
`for...of` parcourt directement les valeurs d'une liste.
## Erreur : La page se fige
La boucle ne finit jamais.
=> Vérifie que la condition devient fausse un jour.
# Jour 24
## Cours : 1. La fonction
Une recette avec un nom : on l'écrit une fois, on l'appelle autant qu'on veut.

```js
function saluer() {
  console.log('Salut !');
}
saluer();
saluer();
```
`function` la définit ; `saluer()` l'exécute. Sans les parenthèses, rien ne se passe.
## Cours : 2. La fonction fléchée
```js
const annoncer = () => console.log('Début du cours');
annoncer();
```
Une écriture plus courte, très utilisée avec les événements.
# Jour 25
## Cours : 1. Paramètres et retour
```js
function prixTotal(prix, quantite = 1) {
  return prix * quantite;
}
const a = prixTotal(500, 3);
console.log(a, prixTotal(200));
```
| Mot | Sens |
| Paramètre | La case : prix |
| Argument | La valeur donnée : 500 |
| return | Rend le résultat et quitte |
## Cours : 2. Afficher n'est pas retourner
`console.log` montre ; `return` **donne** la valeur au reste du programme. Sans `return`, la fonction rend `undefined`.
# Jour 26
## Cours : 1. Le tableau
```js
const fruits = ['mangue', 'banane'];
fruits.push('orange');
console.log(fruits[0], fruits.length, fruits[fruits.length - 1]);
```
Les positions commencent à **0**.
## Cours : 2. Les méthodes utiles
| Méthode | Effet |
| push | Ajoute à la fin |
| pop | Retire le dernier |
| includes | La valeur est-elle là ? |
| map | Transforme chaque élément |
| filter | Garde certains éléments |

```js
const notes = [8, 14, 17];
console.log(notes.map(n => n + 1));
console.log(notes.filter(n => n >= 10));
```
# Jour 27
## Cours : 1. L'objet
Des informations rangées sous des **noms**.

```js
const livre = { titre: 'JS', pages: 90, lu: false };
console.log(livre.titre, livre['pages']);
livre.lu = true;
livre.auteur = 'Awa';
console.log(Object.keys(livre));
```
| Tableau | Objet |
| Positions 0, 1, 2 | Clés nommées |
| Une suite de choses | La fiche d'une chose |
## Cours : 2. Une liste d'objets
```js
const eleves = [{ nom: 'Awa', note: 15 }, { nom: 'Koffi', note: 9 }];
for (const e of eleves) console.log(e.nom, e.note >= 10 ? 'admis' : 'à revoir');
```
`condition ? a : b` est un `if` sur une ligne.
# Jour 28
## Cours : 1. Le DOM
Le navigateur transforme ton HTML en un **arbre d'objets** que JavaScript peut lire et changer.

| Action | Écriture |
| Trouver | document.querySelector("#titre") |
| Changer le texte | element.textContent = "..." |
| Changer une classe | element.classList.toggle("actif") |
| Créer | document.createElement("li") |
| Ajouter | parent.append(element) |
## Cours : 2. Exemple
```html
<ul id="liste"></ul>
<script>
  const li = document.createElement("li");
  li.textContent = "Réviser le DOM";
  document.querySelector("#liste").append(li);
</script>
```
## Erreur : Cannot set properties of null
L'élément n'a pas été trouvé.
=> Vérifie le sélecteur et place le script après l'élément.
# Jour 29
## Cours : 1. Les événements
| Événement | Déclencheur |
| click | Un clic |
| input | La saisie change |
| submit | Un formulaire est envoyé |
| keydown | Une touche est pressée |
## Cours : 2. Écouter un formulaire
```html
<form id="f"><input id="nom" required><button>OK</button></form>
<p id="r"></p>
<script>
  document.querySelector("#f").addEventListener("submit", event => {
    event.preventDefault();
    document.querySelector("#r").textContent = "Reçu : " + document.querySelector("#nom").value;
  });
</script>
```
Écris `addEventListener("click", action)` sans parenthèses après `action` : tu donnes la fonction, le navigateur l'appellera.
# Jour 30
## Cours : 1. Construire un projet pas à pas
1. La structure HTML : champs et boutons.
2. La logique, dans une fonction sans page.
3. Le branchement des événements.
4. Les messages d'erreur.
5. Les essais des cas limites.
## Cours : 2. Exemple : un convertisseur
```js
function convertir(francs, taux) {
  if (!Number.isFinite(francs) || francs < 0) return null;
  return Math.round(francs / taux * 100) / 100;
}
console.log(convertir(6560, 655.957));
console.log(convertir(-1, 655.957));
```
La logique est testée seule, avant de la brancher à la page. Applique la même méthode à ta calculatrice : pense à la division par zéro.
