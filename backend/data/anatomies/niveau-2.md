# Jour 16 :: Ton premier script
Du JavaScript placé dans la page, et un message pour vérifier qu'il tourne.
~~~html
<p>La page est là.</p>
<script>
  // Un mot pour les humains
  console.log("Le script démarre");
</script>
~~~
- `<script>⋯</script>` :: La zone JavaScript :: Tout ce qui est entre les deux est du code, pas du texte. :: Placé avant les éléments, il ne les trouve pas encore.
- `// Un mot pour les humains` :: Le commentaire :: Ignoré par la machine.
- `console` :: La console :: L'outil du développeur, invisible pour les visiteurs.
- `log` :: La méthode :: « Écris ceci dans la console ».
- `"Le script démarre"` :: Le texte :: Entre guillemets, sinon JavaScript cherche une variable.
- `;` :: La fin de l'instruction :: Comme un point à la fin d'une phrase.
> console.log est ta lampe torche : utilise-la tout le temps.

# Jour 17 :: Variables et constantes
Une boîte avec une étiquette, pour garder une valeur.
~~~js
const prix = 250;
let quantite = 2;
quantite = quantite + 1;
console.log(prix * quantite);
~~~
- `const` :: Une constante :: La valeur ne pourra pas être remplacée. :: La modifier provoque « Assignment to constant variable ».
- `let` :: Une variable :: La valeur pourra changer.
- `prix` :: Le nom :: Choisis un nom qui dit ce qu'il contient.
- `=` :: L'affectation :: « Range la valeur de droite dans le nom de gauche ».
- `quantite = quantite + 1;` :: La mise à jour :: On lit l'ancienne valeur, on calcule, on range. Sans let cette fois. :: Réécrire let redéclare le nom.
- `prix * quantite` :: Le calcul :: Les noms sont remplacés par leurs valeurs.
> const par défaut, let quand ça change.

# Jour 18 :: Les types de données
La forme d'une valeur décide de ce qu'on peut en faire.
~~~js
const nom = "Ablavi";
const age = 19;
const inscrit = true;
let note;
console.log(typeof age, "5" + 1, 5 + 1);
~~~
- `"Ablavi"` :: Une chaîne (string) :: Du texte entre guillemets.
- `19` :: Un nombre (number) :: Sans guillemets.
- `true` :: Un booléen :: Vrai ou faux, rien d'autre.
- `let note;` :: Sans valeur :: La variable existe mais vaut undefined.
- `typeof age` :: La question « quel type ? » :: Répond "number".
- `"5" + 1` :: Le piège :: Donne "51" : avec un texte, + colle au lieu d'additionner.
- `5 + 1` :: L'addition :: Deux nombres donnent 6.
> Guillemets = texte, et le texte se colle.

# Jour 19 :: Lire et afficher
Prendre ce que la personne écrit, et répondre dans la page.
~~~html
<input id="champ">
<p id="sortie"></p>
<script>
  const champ = document.getElementById("champ");
  const sortie = document.getElementById("sortie");
  champ.oninput = () => {
    sortie.textContent = champ.value;
  };
</script>
~~~
- `id="champ"` :: L'étiquette unique :: C'est par elle que le script trouve l'élément.
- `document` :: La page :: Vue par JavaScript.
- `getElementById("champ")` :: La recherche :: Rend l'élément qui porte cet id. :: Une majuscule fausse et la fonction n'existe pas.
- `champ.oninput` :: Le moment :: À chaque frappe dans le champ.
- `champ.value` :: Ce qui est écrit :: Toujours du texte, même pour des chiffres.
- `sortie.textContent` :: L'affichage :: Remplace le texte de l'élément.
> value pour lire un champ, textContent pour écrire dans la page.

# Jour 20 :: Opérateurs et calculs
Les signes du calcul, et l'ordre dans lequel ils s'appliquent.
~~~js
const total = 3 * 150 + 50;
const part = total / 4;
const reste = total % 4;
let score = 10;
score += 5;
console.log(Math.round(part), reste, score);
~~~
- `3 * 150 + 50` :: La priorité :: La multiplication passe avant l'addition. Les parenthèses changent l'ordre.
- `total / 4` :: La division :: Peut donner un nombre à virgule.
- `total % 4` :: Le reste :: Ce qui reste après la division entière. :: % n'est pas un pourcentage.
- `score += 5;` :: Le raccourci :: Pareil que score = score + 5.
- `Math.round(part)` :: L'arrondi :: Vers l'entier le plus proche.
> * et / avant + et − ; % donne le reste.

# Jour 21 :: Si… sinon
Le programme choisit un chemin selon une condition.
~~~js
const solde = 700;
if (solde >= 1000) {
  console.log("Forfait mois");
} else if (solde >= 500) {
  console.log("Forfait semaine");
} else {
  console.log("Recharge d'abord");
}
~~~
- `if` :: La question :: Elle n'exécute son bloc que si la réponse est vraie.
- `(solde >= 1000)` :: La condition :: Entre parenthèses, elle vaut vrai ou faux.
- `{⋯}` :: Le bloc :: Les instructions qui dépendent de la condition. :: Une accolade oubliée casse tout le script.
- `else if (solde >= 500)` :: La deuxième question :: Posée seulement si la première est fausse.
- `else {⋯}` :: Tout le reste :: Sans condition : il attrape les autres cas.
> Les conditions sont lues dans l'ordre : la première vraie gagne.

# Jour 22 :: Comparer et combiner
Des questions simples assemblées en questions précises.
~~~js
const age = 20;
const ville = "Cotonou";
const ticket = false;
const entre = age >= 18 && ville === "Cotonou";
const gratuit = ticket || age < 12;
console.log(entre, !gratuit);
~~~
- `age >= 18` :: Au moins :: Vrai aussi quand l'âge vaut exactement 18.
- `===` :: Égal strict :: Même valeur et même type. :: Un seul = range une valeur au lieu de comparer.
- `&&` :: ET :: Les deux conditions doivent être vraies.
- `||` :: OU :: Une seule suffit.
- `age < 12` :: Strictement moins :: 12 n'est pas compris.
- `!gratuit` :: NON :: Inverse vrai et faux.
> = range, === compare.

# Jour 23 :: Les boucles
Répéter sans recopier.
~~~js
for (let i = 1; i <= 3; i++) {
  console.log("Tour " + i);
}

let gourde = 3;
while (gourde > 0) {
  gourde--;
}
~~~
- `let i = 1` :: Le départ :: La valeur du compteur au premier tour.
- `i <= 3` :: La condition :: Tant qu'elle est vraie, on continue. :: < au lieu de <= fait un tour de moins.
- `i++` :: L'avancée :: Ajoute 1 après chaque tour.
- `console.log("Tour " + i);` :: Le corps :: Exécuté à chaque tour.
- `while (gourde > 0)` :: Tant que :: Pour répéter sans connaître le nombre de tours à l'avance.
- `gourde--;` :: La sortie :: Sans elle, la boucle ne finit jamais.
> Départ, condition, avancée : les trois ou rien.

# Jour 24 :: Une fonction
Une recette qu'on écrit une fois et qu'on lance quand on veut.
~~~js
function saluer() {
  console.log("Kwabo !");
}

saluer();
saluer();
~~~
- `function` :: L'annonce :: « Je définis une fonction ».
- `saluer` :: Le nom :: Un verbe qui dit ce qu'elle fait.
- `()` :: Les paramètres :: Vide ici : elle n'a besoin de rien.
- `{⋯}` :: Le corps :: Ce qui s'exécutera à chaque appel. Définir ne lance rien.
- `saluer();` :: L'appel :: C'est ici que le code s'exécute. :: Sans les parenthèses, rien ne se passe.
- `saluer();⟨2⟩` :: Un deuxième appel :: La même recette, réutilisée.
> Définir n'est pas lancer.

# Jour 25 :: Paramètres et retour
Des ingrédients entrent, un résultat sort.
~~~js
function prixTotal(prix, nombre) {
  const total = prix * nombre;
  return total;
}

const aPayer = prixTotal(200, 3);
console.log(aPayer);
~~~
- `prixTotal` :: Le nom :: Il annonce ce que la fonction rend.
- `prix, nombre` :: Les paramètres :: Des noms vides, remplis à chaque appel.
- `const total = prix * nombre;` :: Le travail :: Ce nom n'existe que dans la fonction.
- `return total;` :: Le retour :: La valeur rendue à celui qui appelle. :: Sans return, on reçoit undefined.
- `200, 3` :: Les arguments :: Les vraies valeurs, dans le même ordre que les paramètres.
- `const aPayer` :: La réception :: Le résultat est rangé pour être réutilisé.
> console.log montre, return donne.

# Jour 26 :: Un tableau
Plusieurs valeurs rangées dans l'ordre, sous un seul nom.
~~~js
const fruits = ["mangue", "ananas", "papaye"];
console.log(fruits[0]);
console.log(fruits.length);
fruits.push("orange");
for (const f of fruits) {
  console.log(f);
}
~~~
- `["mangue", "ananas", "papaye"]` :: La liste :: Entre crochets, séparée par des virgules.
- `fruits[0]` :: Le premier :: La numérotation commence à 0. :: fruits[3] n'existe pas pour 3 éléments.
- `fruits.length` :: La taille :: Le nombre d'éléments.
- `fruits.push("orange");` :: Ajouter :: À la fin de la liste.
- `const f of fruits` :: Parcourir :: f prend chaque valeur à son tour.
> Premier = 0, dernier = length − 1.

# Jour 27 :: Un objet
Des informations nommées qui décrivent une même chose.
~~~js
const moto = {
  marque: "Sanya",
  annee: 2024,
  disponible: true,
};
console.log(moto.marque);
moto.annee = 2025;
~~~
- `{⋯}` :: L'objet :: Les accolades regroupent les propriétés.
- `marque` :: La clé :: Le nom de l'information.
- `"Sanya"` :: La valeur :: Ce que contient la clé.
- `,` :: La séparation :: Une virgule entre deux propriétés. :: L'oublier donne une erreur de syntaxe.
- `moto.marque` :: Lire :: Le point ouvre l'objet et choisit la clé.
- `moto.annee = 2025;` :: Modifier :: const protège le nom, pas le contenu.
> Tableau pour une liste, objet pour une fiche.

# Jour 28 :: Manipuler la page (DOM)
Créer un élément et l'accrocher à la page.
~~~html
<ul id="courses"></ul>
<script>
  const liste = document.getElementById("courses");
  const li = document.createElement("li");
  li.textContent = "Savon";
  li.classList.add("neuf");
  liste.append(li);
</script>
~~~
- `<ul id="courses"></ul>` :: Le point d'accroche :: Une liste vide, qui attend.
- `getElementById("courses")` :: Attraper :: On récupère la liste.
- `createElement("li")` :: Fabriquer :: L'élément existe mais n'est pas encore visible.
- `li.textContent = "Savon";` :: Remplir :: textContent affiche le texte sans l'interpréter comme du HTML.
- `li.classList.add("neuf");` :: Habiller :: Ajoute une classe CSS.
- `liste.append(li);` :: Accrocher :: Maintenant seulement, il apparaît. :: Sans append, rien ne s'affiche.
> Attraper, fabriquer, remplir, accrocher.

# Jour 29 :: Événements et formulaires
Le code attend que la personne agisse.
~~~html
<form id="f">
  <input id="mot" required>
  <button>OK</button>
</form>
<script>
  const f = document.getElementById("f");
  f.addEventListener("submit", e => {
    e.preventDefault();
    console.log(document.getElementById("mot").value);
  });
</script>
~~~
- `f.addEventListener` :: L'écoute :: « Préviens-moi quand il se passe quelque chose ».
- `"submit"` :: L'événement :: L'envoi du formulaire, au bouton ou à la touche Entrée.
- `e => {⋯}` :: La réaction :: La fonction lancée à ce moment-là.
- `e` :: Les détails :: L'événement lui-même.
- `e.preventDefault();` :: Rester sur la page :: Empêche le rechargement. :: Oublié, la page se recharge et tout disparaît.
- `.value` :: La saisie :: Lue au moment de l'envoi, pas avant.
> Écouter, empêcher le rechargement, lire, réagir.

# Jour 30 :: Une mini-calculatrice
Lire, convertir, calculer, afficher : le cycle complet d'un programme.
~~~js
function additionner() {
  const a = Number(champA.value);
  const b = Number(champB.value);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultat.textContent = "Nombres attendus";
    return;
  }
  resultat.textContent = a + b;
}
bouton.addEventListener("click", additionner);
~~~
- `Number(champA.value)` :: La conversion :: Le texte du champ devient un nombre. :: Sans elle, "2" + "3" donne "23".
- `Number.isNaN(a) || Number.isNaN(b)` :: La vérification :: NaN signifie « pas un nombre ».
- `resultat.textContent = "Nombres attendus";` :: Le message d'erreur :: Dire clairement quoi corriger.
- `return;` :: La sortie anticipée :: On arrête avant de calculer n'importe quoi.
- `a + b` :: Le calcul :: Sur de vrais nombres.
- `bouton.addEventListener("click", additionner);` :: Le déclencheur :: On donne la fonction sans parenthèses. :: additionner() l'exécuterait tout de suite.
> Lire, convertir, vérifier, calculer, afficher.
