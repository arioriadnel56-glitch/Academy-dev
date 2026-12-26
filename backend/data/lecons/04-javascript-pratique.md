# Jour 23
## Objectif
Répéter des actions avec for et while, sans créer de boucle infinie.
## Cours : La boucle for
```js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

Trois parties : **départ** (`let i = 1`), **condition** pour continuer (`i <= 5`), **progression** après chaque tour (`i++` ajoute 1).
## Cours : La boucle while
```js
let solde = 1000;
while (solde >= 300) {
  solde -= 300;
}
console.log(solde); // 100
```

On l'utilise quand on ne connaît pas à l'avance le nombre de tours. Quelque chose doit changer dans le bloc, sinon la condition reste vraie pour toujours.
## Cours : Accumuler
```js
let somme = 0;
for (let i = 1; i <= 100; i++) somme += i;
```

La variable se déclare **avant** la boucle.
## Pratique
1. Affiche les nombres de 1 à 10.
2. Affiche la table de 7.
3. Calcule la somme de 1 à 100.
4. Note : avec une boucle, l'aperçu ne se lance pas seul. Clique sur Exécuter.
## Erreur : La page ne répond plus
Boucle infinie : la condition ne devient jamais fausse (`i--` au lieu de `i++`, ou rien ne change).
=> Ferme l'onglet, rouvre : ton brouillon est gardé. Vérifie la progression avant de relancer.
## Erreur : Il manque un tour (ou il y en a un de trop)
`<` s'arrête avant la borne, `<=` l'inclut.
=> Vérifie la première et la dernière valeur affichées.
## Exercice
Affiche la table de 7 (de 1 à 10) avec un `for`, puis calcule la somme des nombres de 1 à 100.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Boucles</title></head>
<body>
  <script>
    // table de 7, puis somme de 1 à 100
  </script>
</body>
</html>
```
## Contrôles
- écris deux boucles for :: \bfor\s*\( :: 2
- affiche la table de 7 :: 7\s*\*\s*i|i\s*\*\s*7
- va jusqu'à 100 :: <=\s*100|<\s*101
- accumule dans une variable avec += :: \+=
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Boucles</title></head>
<body>
  <script>
    for (let i = 1; i <= 10; i++) {
      console.log(`7 x ${i} = ${7 * i}`);
    }
    let somme = 0;
    for (let n = 1; n <= 100; n++) {
      somme += n;
    }
    console.log(somme);
  </script>
</body>
</html>
```
## Quiz
? Combien de tours fait for (let i = 0; i < 3; i++) ?
+ 3
- 4
- 2
? Qu'est-ce qui cause une boucle infinie ?
- Trop de console.log
+ Une condition qui reste toujours vraie
- L'utilisation de let
? Où déclarer la variable qui accumule une somme ?
- Dans la boucle
- Après la boucle
+ Avant la boucle

# Jour 24
## Objectif
Regrouper des instructions dans des fonctions pour les réutiliser.
## Cours : Déclarer puis appeler
```js
function saluer() {
  console.log("Bonjour !");
}

saluer();
saluer();
```

Déclarer ne fait rien : la fonction s'exécute quand on l'**appelle**, avec des parenthèses.
## Cours : La forme courte
```js
const saluer = () => {
  console.log("Bonjour !");
};
```

Tu la rencontreras partout, surtout avec les événements.
## Cours : Une fonction, un rôle
Un nom qui commence par un verbe (`calculerTotal`, `afficherMenu`). Si tu écris deux fois le même bloc, fais-en une fonction. Les variables déclarées à l'intérieur n'existent que dedans : c'est la **portée**.
## Pratique
1. Écris une fonction `saluer` et appelle-la trois fois.
2. Retire les parenthèses à l'appel et observe.
3. Déclare une variable dans la fonction et essaie de l'afficher dehors.
4. Lis l'erreur et explique-la.
## Erreur : Rien ne s'affiche
La fonction est déclarée mais jamais appelée.
=> Ajoute `saluer();` après la déclaration.
## Erreur : ReferenceError: message is not defined
La variable a été créée à l'intérieur de la fonction.
=> Déclare-la dehors, ou retourne sa valeur (leçon suivante).
## Exercice
Écris une fonction `afficherSeparateur` et une fonction `afficherProfil`, puis appelle-les.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Fonctions</title></head>
<body>
  <script>
    // tes deux fonctions
  </script>
</body>
</html>
```
## Contrôles
- déclare afficherSeparateur :: (function\s+afficherSeparateur\s*\(|afficherSeparateur\s*=)
- déclare afficherProfil :: (function\s+afficherProfil\s*\(|afficherProfil\s*=)
- appelle afficherProfil :: (^|[;{}\n])\s*afficherProfil\s*\(\s*\)
- appelle afficherSeparateur deux fois :: (^|[;{}\n])\s*afficherSeparateur\s*\(\s*\)\s*; :: 2
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Fonctions</title></head>
<body>
  <script>
    function afficherSeparateur() {
      console.log("----------");
    }
    function afficherProfil() {
      console.log("Awa, apprentie développeuse");
    }
    afficherSeparateur();
    afficherProfil();
    afficherSeparateur();
  </script>
</body>
</html>
```
## Quiz
? Quand le code d'une fonction s'exécute-t-il ?
- Dès sa déclaration
+ Quand elle est appelée
- Quand la page est fermée
? Comment appelle-t-on la fonction calculer ?
- calculer
- function calculer
+ calculer()
? Une variable créée dans une fonction est visible…
+ seulement dans cette fonction
- partout
- dans le CSS

# Jour 25
## Objectif
Donner des informations à une fonction et récupérer son résultat.
## Cours : Paramètres et arguments
```js
function aire(largeur, hauteur) {
  return largeur * hauteur;
}

const salon = aire(5, 4); // 20
```

`largeur` et `hauteur` sont les **paramètres**. `5` et `4` sont les **arguments**, donnés à l'appel, dans le même ordre.
## Cours : return
`return` renvoie une valeur à l'endroit de l'appel **et termine la fonction**. `console.log` affiche seulement : il ne renvoie rien.

```js
function double(n) { console.log(n * 2); }
const x = double(4); // affiche 8, mais x vaut undefined
```
## Cours : Valeur par défaut
```js
function saluer(nom = "l'ami") {
  return `Bonjour ${nom}`;
}
```
## Pratique
1. Écris `aire(largeur, hauteur)`.
2. Utilise son résultat dans un second calcul.
3. Remplace `return` par `console.log` et observe `undefined`.
4. Ajoute une valeur par défaut.
## Erreur : Le résultat est undefined
La fonction n'a pas de `return`.
=> Ajoute `return` devant la valeur à renvoyer.
## Erreur : Le résultat est NaN
Un argument manque à l'appel : le paramètre vaut `undefined`.
=> Donne tous les arguments, ou une valeur par défaut.
## Exercice
Écris `calculerTotal(prix, quantite)` qui **retourne** le total, avec une quantité de 1 par défaut.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Return</title></head>
<body>
  <script>
    // calculerTotal(prix, quantite)
  </script>
</body>
</html>
```
## Contrôles
- déclare calculerTotal avec deux paramètres :: calculerTotal\s*=?\s*\(\s*\w+\s*,\s*\w+
- donne 1 comme quantité par défaut :: quantite\s*=\s*1
- retourne le résultat avec return :: \breturn\b[^;\n]*\*
- affiche le résultat d'un appel :: console\.log\s*\([^;]*calculerTotal
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Return</title></head>
<body>
  <script>
    function calculerTotal(prix, quantite = 1) {
      return prix * quantite;
    }
    console.log(calculerTotal(250, 4));
    console.log(calculerTotal(500));
  </script>
</body>
</html>
```
## Quiz
? Que fait return ?
- Il affiche à l'écran
+ Il renvoie une valeur et termine la fonction
- Il recommence la fonction
? Sans return, une fonction renvoie…
+ undefined
- 0
- une erreur
? Dans aire(5, 4), 5 et 4 sont…
- des paramètres par défaut
- des variables globales
+ des arguments

# Jour 26
## Objectif
Ranger une liste de valeurs dans un tableau et la parcourir.
## Cours : Créer et lire
```js
const fruits = ["mangue", "ananas", "orange"];
console.log(fruits[0]);       // "mangue"
console.log(fruits.length);   // 3
```

Le premier élément est à l'**index 0**. Le dernier est à `length - 1`.
## Cours : Modifier
- `fruits.push("papaye")` ajoute à la fin.
- `fruits.pop()` retire le dernier.
- `fruits.includes("ananas")` répond `true` ou `false`.
## Cours : Parcourir et transformer
```js
for (const fruit of fruits) console.log(fruit);

const prix = [100, 250, 500];
const chers = prix.filter(p => p > 200);      // [250, 500]
const doubles = prix.map(p => p * 2);         // [200, 500, 1000]
const total = prix.reduce((s, p) => s + p, 0); // 850
```
## Pratique
1. Crée un tableau de trois plats.
2. Ajoute-en un et affiche la longueur.
3. Parcours-le avec `for…of`.
4. Lis l'index 10 et observe `undefined`.
## Erreur : Le dernier élément vaut undefined
Tu lis `t[t.length]` : cet index est après la fin.
=> Le dernier est `t[t.length - 1]`.
## Erreur : TypeError: t.push is not a function
`t` n'est pas un tableau (souvent un texte, ou le résultat de `push` qui est un nombre).
=> Écris `t.push(x);` sans réaffecter : jamais `t = t.push(x)`.
## Exercice
Crée un tableau de notes, ajoute une note, parcours-le et calcule la moyenne.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Notes</title></head>
<body>
  <script>
    const notes = [12, 15, 9];
    // ajoute une note, affiche chacune, calcule la moyenne
  </script>
</body>
</html>
```
## Contrôles
- ajoute une note avec push :: notes\.push\s*\(
- parcours le tableau (for…of ou forEach) :: for\s*\(\s*(const|let)\s+\w+\s+of\s+notes|notes\.forEach
- additionne les notes (+= ou reduce) :: \+=|\.reduce\s*\(
- divise par notes.length :: /\s*notes\.length
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Notes</title></head>
<body>
  <script>
    const notes = [12, 15, 9];
    notes.push(16);
    let somme = 0;
    for (const note of notes) {
      console.log(note);
      somme += note;
    }
    console.log(`Moyenne : ${somme / notes.length}`);
  </script>
</body>
</html>
```
## Quiz
? Quel est l'index du premier élément ?
+ 0
- 1
- -1
? Que fait push ?
- Il retire le premier
+ Il ajoute à la fin
- Il trie
? Que renvoie [1, 2, 3].map(n => n * 10) ?
- 60
- [1, 2, 3, 10]
+ [10, 20, 30]

# Jour 27
## Objectif
Décrire une chose avec un objet et manipuler une liste d'objets.
## Cours : Clés et valeurs
```js
const eleve = {
  nom: "Awa",
  ville: "Cotonou",
  points: 30,
  presenter() { return `${this.nom} de ${this.ville}`; }
};

console.log(eleve.nom);
eleve.points += 10;
```

Une virgule sépare les propriétés. `this` désigne l'objet lui-même.
## Cours : Listes d'objets
```js
const eleves = [
  { nom: "Awa", points: 40 },
  { nom: "Koffi", points: 25 }
];
const premier = eleves.find(e => e.nom === "Koffi");
```

C'est la forme des données que renvoient la plupart des serveurs.
## Cours : JSON
`JSON.stringify(objet)` transforme en texte, `JSON.parse(texte)` fait l'inverse. C'est le format d'échange sur le web.
## Pratique
1. Crée un objet qui te décrit.
2. Affiche une propriété et modifie-en une.
3. Ajoute une méthode `presenter`.
4. Crée un tableau de deux élèves et cherche-en un.
## Erreur : TypeError: Cannot read properties of undefined
`find` n'a rien trouvé, ou le nom de la propriété est mal écrit un niveau plus haut.
=> Affiche l'objet avec `console.log` avant d'accéder à la propriété.
## Erreur : SyntaxError: Unexpected identifier
Il manque une virgule entre deux propriétés.
=> Ajoute `,` à la fin de la ligne précédente.
## Exercice
Crée un tableau de trois produits (`nom`, `prix`), trouve l'un d'eux avec `find` et calcule la valeur totale.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Objets</title></head>
<body>
  <script>
    // const produits = [ ... ];
  </script>
</body>
</html>
```
## Contrôles
- crée trois objets avec nom et prix :: \{\s*nom\s*:[^}]*prix\s*: :: 3
- cherche un produit avec find :: \.find\s*\(
- additionne les prix (reduce ou +=) :: \.reduce\s*\(|\+=
- affiche un résultat :: console\.log\s*\(
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Objets</title></head>
<body>
  <script>
    const produits = [
      { nom: "Cahier", prix: 500 },
      { nom: "Stylo", prix: 150 },
      { nom: "Clé USB", prix: 3500 }
    ];
    console.log(produits.find(p => p.nom === "Stylo"));
    console.log(produits.reduce((s, p) => s + p.prix, 0));
  </script>
</body>
</html>
```
## Quiz
? Comment lire la propriété ville de l'objet eleve ?
+ eleve.ville
- eleve->ville
- ville(eleve)
? Que fait JSON.parse ?
- Il affiche un objet
+ Il transforme un texte JSON en valeur JavaScript
- Il trie un tableau
? Que renvoie find quand rien ne correspond ?
- Un objet vide
- false
+ undefined

# Jour 28
## Objectif
Créer, modifier et styler des éléments de la page avec le DOM.
## Cours : Le DOM
Le navigateur transforme ton HTML en un arbre d'objets : le **DOM**. JavaScript peut le lire et le modifier.

```js
const titre = document.querySelector("h1");       // le premier
const lignes = document.querySelectorAll("li");   // tous
titre.textContent = "Nouveau titre";
titre.classList.add("actif");
```
## Cours : Créer un élément
```js
const li = document.createElement("li");
li.textContent = "Mangue";
document.querySelector("ul").append(li);
```

Trois temps : **créer**, **remplir**, **placer**.
## Cours : Classes plutôt que styles
Écris l'apparence dans le CSS et ajoute ou retire une classe avec `classList.toggle("fini")`. Ton JavaScript reste court.
## Pratique
1. Change le titre avec `querySelector`.
2. Crée un `<li>` et ajoute-le.
3. Génère toute la liste à partir d'un tableau.
4. Ajoute une classe au premier élément.
## Erreur : TypeError: Cannot set properties of null
Le sélecteur ne trouve rien. `querySelector("titre")` cherche une balise `<titre>`.
=> Écris `"#titre"` pour un id, `".titre"` pour une classe.
## Erreur : L'élément créé n'apparaît pas
Il a été créé mais jamais placé.
=> Ajoute `parent.append(element)`.
## Exercice
Remplis la liste `#courses` à partir du tableau avec `createElement`, et change le titre.
## Départ
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>DOM</title>
  <style>.premier { font-weight: bold; }</style>
</head>
<body>
  <h1>Liste</h1>
  <ul id="courses"></ul>
  <script>
    const articles = ["riz", "tomates", "huile"];
    // génère la liste
  </script>
</body>
</html>
```
## Contrôles
- sélectionne avec querySelector ou getElementById :: (querySelector|getElementById)\s*\(
- crée les éléments avec createElement("li") :: createElement\s*\(\s*["']li["']
- place-les avec append ou appendChild :: \.append(Child)?\s*\(
- parcours le tableau :: for\s*\(\s*(const|let)\s+\w+\s+of\s+articles|articles\.forEach
- change le titre avec textContent :: \.textContent\s*=
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>DOM</title>
  <style>.premier { font-weight: bold; }</style>
</head>
<body>
  <h1>Liste</h1>
  <ul id="courses"></ul>
  <script>
    const articles = ["riz", "tomates", "huile"];
    const liste = document.getElementById("courses");
    for (const article of articles) {
      const li = document.createElement("li");
      li.textContent = article;
      liste.append(li);
    }
    liste.firstElementChild.classList.add("premier");
    document.querySelector("h1").textContent = "Mes courses";
  </script>
</body>
</html>
```
## Quiz
? Que renvoie querySelectorAll("li") ?
+ Tous les éléments li
- Seulement le premier
- Le texte de la page
? Après createElement, que faut-il faire pour voir l'élément ?
- Recharger la page
+ L'ajouter dans la page avec append
- Rien
? Comment viser l'élément id="total" avec querySelector ?
- "total"
- ".total"
+ "#total"

# Jour 29
## Objectif
Réagir aux actions de la personne et traiter un formulaire sans recharger la page.
## Cours : Les événements
```js
element.addEventListener("click", event => { … });
```

Les plus utiles : `click`, `input` (à chaque frappe), `change`, `submit` (envoi d'un formulaire), `keydown`.
## Cours : Intercepter un formulaire
```js
form.addEventListener("submit", event => {
  event.preventDefault(); // empêche le rechargement
  const valeur = champ.value.trim();
  if (!valeur) {
    message.textContent = "Écris une tâche.";
    return;
  }
  …
});
```

Écoute `submit` sur le `<form>` plutôt que `click` sur le bouton : la touche Entrée marche aussi.
## Cours : Un bon message d'erreur
Il dit ce qui manque et comment corriger, près du champ concerné. Après un ajout, vide le champ (`champ.value = ""`) et redonne-lui le curseur (`champ.focus()`).
## Pratique
1. Écoute `submit` et bloque le rechargement.
2. Ajoute la tâche à la liste.
3. Refuse une tâche vide avec un message.
4. Vide le champ après l'ajout.
## Erreur : La page se recharge à chaque envoi
`event.preventDefault()` manque.
=> Ajoute-le à la première ligne de l'écouteur `submit`.
## Erreur : Des tâches vides s'ajoutent
La saisie n'est pas vérifiée, ou des espaces comptent comme du texte.
=> Teste `champ.value.trim()` avant d'ajouter.
## Exercice
Termine la liste de tâches : ajout par le formulaire, refus du vide, champ vidé.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Tâches</title></head>
<body>
  <form id="ajout">
    <label for="tache">Tâche</label>
    <input id="tache">
    <button>Ajouter</button>
  </form>
  <p id="message" role="status"></p>
  <ul id="liste"></ul>
  <script>
    // ton code
  </script>
</body>
</html>
```
## Contrôles
- écoute l'événement submit :: addEventListener\s*\(\s*["']submit["']
- bloque le rechargement avec preventDefault() :: \.preventDefault\s*\(\s*\)
- nettoie la saisie avec trim() :: \.trim\s*\(
- ajoute un élément à la liste :: createElement[\s\S]*\.append
- vide le champ :: \.value\s*=\s*["']["']|\.reset\s*\(
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Tâches</title></head>
<body>
  <form id="ajout">
    <label for="tache">Tâche</label>
    <input id="tache">
    <button>Ajouter</button>
  </form>
  <p id="message" role="status"></p>
  <ul id="liste"></ul>
  <script>
    const champ = document.getElementById("tache");
    const message = document.getElementById("message");
    document.getElementById("ajout").addEventListener("submit", event => {
      event.preventDefault();
      const texte = champ.value.trim();
      if (!texte) {
        message.textContent = "Écris une tâche avant d'ajouter.";
        return;
      }
      const li = document.createElement("li");
      li.textContent = texte;
      document.getElementById("liste").append(li);
      message.textContent = "";
      champ.value = "";
      champ.focus();
    });
  </script>
</body>
</html>
```
## Quiz
? À quoi sert event.preventDefault() ?
+ À empêcher le comportement normal, ici le rechargement
- À effacer la page
- À arrêter tout le script
? Quel événement se produit à chaque frappe ?
- submit
+ input
- load
? Pourquoi écouter submit plutôt que click ?
- C'est plus rapide
- click n'existe pas
+ La touche Entrée envoie aussi le formulaire

# Jour 30
## Objectif
Réunir tout le module dans une calculatrice qui gère aussi les erreurs de saisie.
## Cours : Découper avant de coder
1. L'écran : deux champs, une liste d'opérations, un bouton, une zone résultat.
2. La logique : une fonction `calculer(a, op, b)` qui **retourne** une valeur.
3. Le lien : au `submit`, lire, convertir, appeler, afficher.

La logique séparée de l'affichage se teste seule.
## Cours : Les cas limites
Champ vide, texte à la place d'un nombre, division par zéro. `Number("")` vaut `0` : teste le texte vide **avant** de convertir. `Number.isNaN(n)` détecte une saisie qui n'est pas un nombre.
## Cours : Déboguer avec méthode
1. Reproduis le bug.
2. Lis l'erreur.
3. Affiche les valeurs juste avant la ligne fautive.
4. Change une seule chose.
5. Reteste les cas qui marchaient.
## Pratique
1. Écris et teste `calculer` seule avec `console.log`.
2. Relie le formulaire.
3. Traite la division par zéro.
4. Traite le champ vide.
## Erreur : 2 + 3 affiche 23
Les valeurs des champs n'ont pas été converties.
=> Utilise `Number(champ.value)`.
## Erreur : Le résultat affiche Infinity
Une division par zéro.
=> Teste `b === 0` avant de diviser et affiche un message.
## Exercice
Termine la calculatrice avec les quatre opérations et les messages d'erreur.
## Départ
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Calculatrice</title></head>
<body>
  <form id="calc">
    <input id="a" aria-label="Premier nombre" inputmode="decimal">
    <select id="op" aria-label="Opération">
      <option>+</option><option>-</option><option>×</option><option>÷</option>
    </select>
    <input id="b" aria-label="Deuxième nombre" inputmode="decimal">
    <button>Calculer</button>
  </form>
  <p id="resultat" role="status"></p>
  <script>
    function calculer(a, op, b) {
      // à toi
    }
  </script>
</body>
</html>
```
## Contrôles
- fais retourner le résultat par calculer :: function\s+calculer[\s\S]*?\breturn\b
- écoute le submit et bloque le rechargement :: addEventListener\s*\(\s*["']submit["'][\s\S]*?preventDefault
- convertis les saisies avec Number :: Number\s*\( :: 2
- traite la division par zéro :: ===\s*0
- affiche le résultat avec textContent :: \.textContent\s*=
## Corrigé
```html
<!doctype html>
<html lang="fr">
<head><meta charset="utf-8"><title>Calculatrice</title></head>
<body>
  <form id="calc">
    <input id="a" aria-label="Premier nombre" inputmode="decimal">
    <select id="op" aria-label="Opération">
      <option>+</option><option>-</option><option>×</option><option>÷</option>
    </select>
    <input id="b" aria-label="Deuxième nombre" inputmode="decimal">
    <button>Calculer</button>
  </form>
  <p id="resultat" role="status"></p>
  <script>
    function calculer(a, op, b) {
      if (op === "+") return a + b;
      if (op === "-") return a - b;
      if (op === "×") return a * b;
      if (b === 0) return "Division par zéro impossible.";
      return a / b;
    }
    const champ = id => document.getElementById(id);
    champ("calc").addEventListener("submit", event => {
      event.preventDefault();
      const a = champ("a").value.trim();
      const b = champ("b").value.trim();
      if (!a || !b || Number.isNaN(Number(a)) || Number.isNaN(Number(b))) {
        champ("resultat").textContent = "Écris deux nombres.";
        return;
      }
      champ("resultat").textContent = calculer(Number(a), champ("op").value, Number(b));
    });
  </script>
</body>
</html>
```
## Quiz
? Que vaut Number("") ?
+ 0
- NaN
- undefined
? Pourquoi séparer calculer() de l'affichage ?
- Pour écrire plus de lignes
+ Pour tester la logique seule
- Parce que le navigateur l'exige
? Première chose à faire face à un bug ?
- Tout réécrire
- Changer cinq choses à la fois
+ Le reproduire et lire l'erreur
