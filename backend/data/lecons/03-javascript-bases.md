# Jour 16
## Objectif
Écrire un script, le voir s'exécuter ligne après ligne et lire une première erreur JavaScript.
## Cours : Ce que fait JavaScript
JavaScript donne un comportement à la page : calculer, réagir à un clic, modifier le contenu. Le navigateur exécute les instructions **de haut en bas**. Chaque instruction se termine de préférence par `;`.

```js
console.log("Un");
console.log("Deux");
console.log(2 + 3);
```
## Cours : Texte ou calcul ?
Entre guillemets, c'est un **texte** : `"2 + 3"` affiche `2 + 3`. Sans guillemets, c'est un **calcul** : `2 + 3` affiche `5`.
## Cours : Lire une erreur en trois temps
```
Ligne 9 : Uncaught SyntaxError: missing ) after argument list
```

1. **Le type** : `SyntaxError` = le code est mal écrit et rien du script ne s'exécute. `ReferenceError` = un nom inconnu. `TypeError` = une valeur utilisée de la mauvaise façon.
2. **Le message** : ici, il manque une parenthèse.
3. **La ligne** : 9. Regarde-la, puis celle d'avant.
## Pratique
1. Affiche ton prénom.
2. Affiche le résultat de `7 * 8`.
3. Retire un guillemet, clique sur Exécuter et lis l'erreur.
4. Répare, puis écris `Console.log` avec une majuscule et lis la nouvelle erreur.
## Erreur : SyntaxError: Invalid or unexpected token
Un texte est ouvert avec `"` mais jamais fermé.
=> Ajoute le guillemet fermant avant la parenthèse.
## Erreur : ReferenceError: Console is not defined
JavaScript distingue les majuscules : `Console` n'est pas `console`.
=> Écris `console.log` tout en minuscules.
## Exercice
Affiche trois messages dans la console : ton prénom, ta ville, et le **résultat** d'une multiplication.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Script</title></head>
<body>
  <h1>Regarde la console</h1>
  <script>
    console.log("Bonjour");
  </script>
</body>
</html>
```
## Contrôles
- écris au moins trois console.log :: console\.log\s*\( :: 3
- affiche le résultat d'une multiplication (sans guillemets) :: console\.log\s*\(\s*\d+\s*\*\s*\d+
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Script</title></head>
<body>
  <h1>Regarde la console</h1>
  <script>
    console.log("Awa");
    console.log("Cotonou");
    console.log(12 * 30);
  </script>
</body>
</html>
```
## Quiz
? Qu'affiche console.log("4 + 1") ?
+ 4 + 1
- 5
- Une erreur
? Quel type d'erreur pour une parenthèse oubliée ?
- TypeError
+ SyntaxError
- NetworkError
? Dans quel ordre s'exécutent les instructions ?
- De bas en haut
- Au hasard
+ De haut en bas

# Jour 17
## Objectif
Ranger des valeurs dans des variables et savoir quand utiliser const ou let.
## Cours : Une variable est une boîte nommée
```js
const prenom = "Awa";
let points = 0;
points = points + 10;
console.log(prenom, points);
```

- `const` : la variable ne sera pas réaffectée. C'est le choix par défaut.
- `let` : la valeur va changer.
- `var` : ancienne forme, à éviter.

Le signe `=` ne veut pas dire « est égal » : il **range** la valeur de droite dans le nom de gauche.
## Cours : Bien nommer
Des noms qui disent le contenu, en camelCase : `prixTotal`, `nombreEleves`. Pas d'espace, pas d'accent de préférence, et jamais un chiffre au début.
## Cours : Insérer une variable dans un texte
```js
console.log(`Bravo ${prenom}, tu as ${points} points.`);
```

Entre accents graves (touche **AltGr + 7** sur un clavier français), `${…}` est remplacé par la valeur.
## Pratique
1. Crée une constante avec ton prénom.
2. Crée un compteur avec `let` et ajoute-lui 5.
3. Affiche une phrase avec les deux.
4. Essaie de changer la constante et lis l'erreur.
## Erreur : TypeError: Assignment to constant variable
Tu réaffectes une variable déclarée avec `const`.
=> Déclare-la avec `let`.
## Erreur : SyntaxError: Identifier 'points' has already been declared
`let points` est écrit deux fois.
=> Déclare une fois, puis réaffecte sans `let` : `points = 20;`.
## Exercice
Déclare ton prénom (`const`) et un score (`let`), augmente le score, puis affiche une phrase avec `${…}`.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Variables</title></head>
<body>
  <script>
    // écris ton code ici
  </script>
</body>
</html>
```
## Contrôles
- déclare une constante avec const :: \bconst\s+[a-zA-Z_]
- déclare une variable modifiable avec let :: \blet\s+[a-zA-Z_]
- augmente le score (score = score + … ou +=) :: \+=|\b(\w+)\s*=\s*\1\s*\+
- affiche une phrase avec ${…} :: `[^`]*\$\{[^}]+\}[^`]*`
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Variables</title></head>
<body>
  <script>
    const prenom = "Awa";
    let score = 0;
    score += 15;
    console.log(`${prenom} a ${score} points.`);
  </script>
</body>
</html>
```
## Quiz
? Quand utiliser let ?
+ Quand la valeur doit changer
- Toujours
- Pour les textes seulement
? Que fait points = points + 1 ?
- Il vérifie une égalité impossible
+ Il ajoute 1 à la valeur rangée dans points
- Il crée une deuxième variable
? Quel nom est valide et clair ?
- 2prix
- prix total
+ prixTotal

# Jour 18
## Objectif
Reconnaître les types de données et éviter les mélanges qui surprennent.
## Cours : Les types de base
- **string** (texte) : `"Cotonou"`
- **number** (nombre) : `42`, `3.5` (avec un point)
- **boolean** : `true` ou `false`
- **undefined** : pas encore de valeur
- **null** : vide, volontairement

`typeof valeur` indique le type.
## Cours : Le piège classique
```js
console.log("5" + 3);   // "53" : colle les textes
console.log(5 + 3);     // 8
console.log("5" * 3);   // 15 : conversion automatique, à ne pas utiliser
```

Dès qu'un côté du `+` est un texte, tout devient texte.
## Cours : Convertir
```js
const saisi = "25";
const age = Number(saisi);
console.log(age + 1);      // 26
console.log(Number("abc")); // NaN : « pas un nombre »
console.log(String(12));    // "12"
```
## Pratique
1. Affiche `typeof` d'un texte, d'un nombre et d'un booléen.
2. Observe `"10" + 5`.
3. Convertis avec `Number` et recommence.
4. Convertis le texte `"dix"` et observe `NaN`.
## Erreur : Mon addition affiche 105 au lieu de 15
La valeur `"10"` est un texte, `+` la colle à `5`.
=> Convertis d'abord : `Number(prix) + 5`.
## Erreur : Le résultat est NaN
Un des éléments du calcul n'est pas un nombre.
=> Affiche chaque valeur avec `console.log` et son `typeof` avant de calculer.
## Exercice
Le prix et la quantité arrivent sous forme de texte. Convertis-les, calcule le total et affiche son type.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Types</title></head>
<body>
  <script>
    const prix = "250";
    const quantite = "3";
    console.log(prix + quantite); // à corriger
  </script>
</body>
</html>
```
## Contrôles
- convertis les deux textes avec Number( ) :: Number\s*\( :: 2
- calcule le total avec une multiplication :: \*
- affiche le type avec typeof :: typeof\s
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Types</title></head>
<body>
  <script>
    const prix = "250";
    const quantite = "3";
    const total = Number(prix) * Number(quantite);
    console.log(total, typeof total);
  </script>
</body>
</html>
```
## Quiz
? Qu'affiche "2" + 2 ?
- 4
+ 22
- NaN
? Quel est le type de true ?
+ boolean
- string
- number
? Que signifie NaN ?
- Aucun réseau
- Nouveau nombre
+ Le résultat n'est pas un nombre

# Jour 19
## Objectif
Lire ce que la personne tape et afficher le résultat dans la page.
## Cours : Trouver un élément
```html
<input id="nom">
<button id="ok">Valider</button>
<p id="sortie"></p>
<script>
  const champ = document.getElementById("nom");
  const sortie = document.getElementById("sortie");
</script>
```

`getElementById` cherche l'élément qui porte cet `id`. S'il n'existe pas, il renvoie `null`.
## Cours : Lire et écrire
- `champ.value` : ce qui est tapé (toujours un **texte**).
- `sortie.textContent = "…"` : écrire du texte dans un élément.

```js
document.getElementById("ok").addEventListener("click", () => {
  sortie.textContent = `Bonjour ${champ.value} !`;
});
```

La fonction n'est exécutée qu'au moment du clic.
## Cours : textContent plutôt qu'innerHTML
`innerHTML` interprète les balises : une saisie malveillante pourrait injecter du code. Pour du texte saisi, utilise toujours `textContent`.
## Pratique
1. Récupère le champ et la zone de sortie.
2. Au clic, affiche un message avec la valeur.
3. Si le champ est vide, affiche « Écris ton prénom ».
4. Écris un mauvais `id` et lis l'erreur au clic.
## Erreur : TypeError: Cannot read properties of null
L'`id` n'existe pas, ou le script est placé avant l'élément.
=> Vérifie l'orthographe de l'`id` et place `<script>` à la fin de `<body>`.
## Erreur : La page affiche le message avant tout clic
La fonction est appelée au lieu d'être donnée à `addEventListener`.
=> Écris `addEventListener("click", saluer)`, sans parenthèses après `saluer`.
## Exercice
Quand on clique, affiche « Bonjour » suivi du prénom saisi dans le paragraphe `#sortie`.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Saisie</title></head>
<body>
  <label for="nom">Ton prénom</label>
  <input id="nom">
  <button id="ok">Valider</button>
  <p id="sortie"></p>
  <script>
    // écris ton code ici
  </script>
</body>
</html>
```
## Contrôles
- récupère les éléments avec getElementById ou querySelector :: (getElementById|querySelector)\s*\( :: 2
- écoute le clic avec addEventListener :: addEventListener\s*\(\s*["']click["']
- lis la saisie avec .value :: \.value
- écris le résultat avec textContent :: \.textContent\s*=
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Saisie</title></head>
<body>
  <label for="nom">Ton prénom</label>
  <input id="nom">
  <button id="ok">Valider</button>
  <p id="sortie"></p>
  <script>
    const champ = document.getElementById("nom");
    const sortie = document.getElementById("sortie");
    document.getElementById("ok").addEventListener("click", () => {
      sortie.textContent = `Bonjour ${champ.value} !`;
    });
  </script>
</body>
</html>
```
## Quiz
? Quel est le type de champ.value ?
+ Un texte
- Un nombre
- Un booléen
? Que renvoie getElementById pour un id absent ?
- Une chaîne vide
+ null
- 0
? Comment afficher sans interpréter de balises ?
- innerHTML
- document.write
+ textContent

# Jour 20
## Objectif
Faire des calculs fiables avec les opérateurs et arrondir des montants.
## Cours : Les opérateurs
- `+ - * /` les quatre opérations.
- `%` le reste de la division : `17 % 5` vaut `2`. Utile pour savoir si un nombre est pair : `n % 2 === 0`.
- `**` la puissance : `2 ** 3` vaut `8`.
- `+= -= *=` modifient la variable : `total += 500`.

Les priorités sont celles des mathématiques : `2 + 3 * 4` vaut `14`. Les parenthèses passent d'abord.
## Cours : Les nombres à virgule
```js
console.log(0.1 + 0.2); // 0.30000000000000004
```

La machine écrit les décimales en binaire. Pour l'affichage : `total.toFixed(2)`. Le franc CFA n'a pas de centimes : travaille en nombres entiers et arrondis avec `Math.round`.
## Cours : Décomposer un calcul
```js
const sousTotal = prix * quantite;
const remise = Math.round(sousTotal * 10 / 100);
const total = sousTotal - remise;
```

Des noms intermédiaires rendent le calcul vérifiable.
## Pratique
1. Calcule le prix de 3 articles à 250.
2. Retire 10 % et arrondis.
3. Calcule avec `%` si le nombre d'articles est pair.
4. Affiche chaque étape.
## Erreur : Le résultat diffère de celui de ma calculatrice
La priorité des opérateurs n'est pas celle attendue.
=> Ajoute des parenthèses : `(a + b) / 2`.
## Erreur : SyntaxError: Unexpected token
Un calcul écrit `x` pour multiplier, ou une virgule pour les décimales.
=> Utilise `*` et le point : `2.5 * 4`.
## Exercice
Calcule la facture : sous-total, remise de 10 % arrondie, total. Affiche le total.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Facture</title></head>
<body>
  <script>
    const prix = 1500;
    const quantite = 3;
    // calcule sousTotal, remise et total
  </script>
</body>
</html>
```
## Contrôles
- calcule le sous-total avec prix * quantite :: prix\s*\*\s*quantite
- arrondis avec Math.round :: Math\.round\s*\(
- soustrais la remise :: sousTotal\s*-\s*remise
- affiche le total :: console\.log\s*\([^)]*total
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Facture</title></head>
<body>
  <script>
    const prix = 1500;
    const quantite = 3;
    const sousTotal = prix * quantite;
    const remise = Math.round(sousTotal * 10 / 100);
    const total = sousTotal - remise;
    console.log(`Total : ${total} FCFA`);
  </script>
</body>
</html>
```
## Quiz
? Que vaut 10 % 3 ?
+ 1
- 3
- 30
? Que vaut 2 + 4 * 3 ?
- 18
+ 14
- 9
? Pourquoi 0.1 + 0.2 n'affiche pas exactement 0.3 ?
- JavaScript est en panne
- La console arrondit mal
+ Les décimales sont stockées en binaire

# Jour 21
## Objectif
Faire prendre des décisions au programme avec if, else if et else.
## Cours : La forme
```js
if (note >= 16) {
  console.log("Très bien");
} else if (note >= 10) {
  console.log("Admis");
} else {
  console.log("À revoir");
}
```

La condition est entre parenthèses, le bloc entre accolades. Les conditions sont testées dans l'ordre : **la première vraie gagne**, les autres sont ignorées.
## Cours : L'ordre compte
Si tu testes `note >= 10` avant `note >= 16`, « Très bien » n'apparaîtra jamais. Va du cas le plus restrictif au plus large.
## Cours : Tester les limites
Essaie toujours les valeurs de bord : 9, 10, 16, et une saisie vide. La plupart des bugs sont là.
## Pratique
1. Écris la condition « admis » à partir de 10.
2. Ajoute « Très bien » à partir de 16.
3. Teste 9, 10 et 16.
4. Refuse les notes supérieures à 20.
## Erreur : La condition est toujours vraie
`if (age = 18)` **range** 18 dans `age` au lieu de comparer.
=> Compare avec `===`.
## Erreur : SyntaxError: Unexpected token 'else'
Une accolade manque, ou un `;` suit la parenthèse du `if`.
=> Écris `if (…) { … } else { … }`.
## Exercice
Selon la note, affiche « Note invalide » (moins de 0 ou plus de 20), « Très bien » (16 et plus), « Admis » (10 et plus) ou « À revoir ».
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Mention</title></head>
<body>
  <script>
    const note = 14;
    // écris tes conditions
  </script>
</body>
</html>
```
## Contrôles
- commence par un if ( … ) :: \bif\s*\(
- ajoute deux cas avec else if :: else\s+if\s*\( :: 2
- termine avec else :: \belse\s*\{
- prévois la note invalide (plus de 20) :: >\s*20
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Mention</title></head>
<body>
  <script>
    const note = 14;
    if (note < 0 || note > 20) {
      console.log("Note invalide");
    } else if (note >= 16) {
      console.log("Très bien");
    } else if (note >= 10) {
      console.log("Admis");
    } else {
      console.log("À revoir");
    }
  </script>
</body>
</html>
```
## Quiz
? Que fait un else ?
+ Il s'exécute quand aucune condition précédente n'est vraie
- Il s'exécute toujours
- Il arrête le programme
? Combien de blocs d'une chaîne if / else if / else s'exécutent ?
- Tous les blocs vrais
+ Un seul
- Aucun
? Que fait if (x = 5) ?
- Il compare x à 5
- Il provoque toujours une erreur
+ Il range 5 dans x, et la condition est vraie

# Jour 22
## Objectif
Comparer correctement et combiner des conditions avec ET, OU et NON.
## Cours : Les comparaisons
`===` égal, `!==` différent, `<`, `>`, `<=`, `>=`.

Utilise `===` et non `==` : `==` convertit les types et surprend (`0 == ""` est vrai).

Comparer deux textes : `"Awa" === "awa"` est **faux**. Normalise avec `saisie.trim().toLowerCase()`.
## Cours : Combiner
- `a && b` : ET, les deux doivent être vraies.
- `a || b` : OU, une seule suffit.
- `!a` : NON, inverse.

```js
if (age >= 18 && aPaye) { … }
if (jour === "samedi" || jour === "dimanche") { … }
```
## Cours : Vrai et faux
Sont considérés comme faux : `false`, `0`, `""`, `null`, `undefined`, `NaN`. Tout le reste est vrai.
## Pratique
1. Vérifie qu'une personne est majeure ET inscrite.
2. Teste si le jour est un jour de week-end.
3. Compare un texte saisi avec des espaces et des majuscules.
4. Essaie `0 == ""` et `0 === ""`.
## Erreur : Ma condition OU est toujours vraie
`jour === "samedi" || "dimanche"` : le second morceau est un texte, donc vrai.
=> Répète la comparaison : `jour === "samedi" || jour === "dimanche"`.
## Erreur : Le mot de passe correct est refusé
Des espaces ou des majuscules diffèrent.
=> Affiche les deux valeurs entre crochets pour les voir : `console.log("[" + saisie + "]")`.
## Exercice
Autorise l'entrée si la personne a au moins 18 ans **et** un billet, **ou** si c'est un organisateur.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Entrée</title></head>
<body>
  <script>
    const age = 20;
    const aUnBillet = true;
    const role = "  Invité ";
    // écris la condition
  </script>
</body>
</html>
```
## Contrôles
- combine avec && (ET) :: &&
- ajoute l'exception avec || (OU) :: \|\|
- nettoie le texte avec trim() et toLowerCase() :: \.trim\(\)\.toLowerCase\(\)|\.toLowerCase\(\)\.trim\(\)
- compare avec === :: ===
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Entrée</title></head>
<body>
  <script>
    const age = 20;
    const aUnBillet = true;
    const role = "  Invité ";
    const organisateur = role.trim().toLowerCase() === "organisateur";
    if ((age >= 18 && aUnBillet) || organisateur) {
      console.log("Entrée autorisée");
    } else {
      console.log("Entrée refusée");
    }
  </script>
</body>
</html>
```
## Quiz
? Quand a && b est-il vrai ?
+ Quand a et b sont vrais
- Quand l'un des deux est vrai
- Quand les deux sont faux
? Quelle comparaison faut-il préférer ?
- =
- ==
+ ===
? Laquelle de ces valeurs est considérée comme vraie ?
- ""
+ "0"
- 0
