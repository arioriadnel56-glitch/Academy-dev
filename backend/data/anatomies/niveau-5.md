# Jour 59 :: Penser une application
Avant le code : qui, quel problème, quelle solution.
~~~texte
Pour : les vendeuses du marché
Problème : elles oublient qui doit de l'argent
Solution : un carnet de dettes sur téléphone
Essentiel : ajouter, voir, marquer payé
Plus tard : rappels par message
~~~
- `Pour : les vendeuses du marché` :: La personne :: Une application sans utilisateur précis ne sert personne.
- `Problème : elles oublient qui doit de l'argent` :: Le problème :: Dit avec ses mots, sans parler de technique.
- `Solution : un carnet de dettes sur téléphone` :: La réponse :: Une phrase suffit.
- `Essentiel : ajouter, voir, marquer payé` :: La première version :: Le minimum utile. :: Vouloir tout faire, c'est ne rien finir.
- `Plus tard : rappels par message` :: La liste d'attente :: Notée pour ne pas l'oublier, sans la construire.
> D'abord le problème, ensuite la solution.

# Jour 60 :: Cahier des charges et maquette
Écrire ce que l'application fait, et dessiner où chaque chose se place.
~~~texte
Écran : Mes dettes
+--------------------------+
| Mes dettes        [ + ]  |
| Rechercher…              |
| Adjoa      1 500  [Payé] |
| Total : 1 500 FCFA       |
+--------------------------+
Règle : le montant est obligatoire.
~~~
- `Écran : Mes dettes` :: Le nom de l'écran :: Chaque écran a un but.
- `[ + ]` :: L'action principale :: Ajouter : visible sans chercher.
- `Rechercher…` :: La recherche :: Utile dès que la liste grandit.
- `Adjoa      1 500  [Payé]` :: Une ligne de données :: Ce qu'on voit et l'action possible.
- `Total : 1 500 FCFA` :: Le résumé :: L'information qu'on veut d'un coup d'œil.
- `Règle : le montant est obligatoire.` :: Une règle écrite :: Elle deviendra une vérification dans le code.
> Dessiner coûte 5 minutes, recoder coûte des heures.

# Jour 61 :: Une tâche bien découpée
Petite, claire, et avec une façon de savoir qu'elle est finie.
~~~texte
Tâche 3 : ajouter une dette
- [ ] champ « nom »
- [ ] champ « montant »
- [ ] bouton « Ajouter »
Fini quand : la dette apparaît dans la liste
Dépend de : Tâche 2 (afficher la liste)
~~~
- `Tâche 3 : ajouter une dette` :: Le titre :: Un verbe et un objet.
- `- [ ] champ « nom »` :: Une sous-tâche :: Faisable en quelques minutes.
- `Fini quand : la dette apparaît dans la liste` :: Le critère de fin :: Vérifiable en regardant l'écran. :: « Faire le formulaire » ne dit pas quand c'est fini.
- `Dépend de : Tâche 2` :: La dépendance :: L'ordre dans lequel travailler.
> Si une tâche dépasse une séance, découpe-la.

# Jour 62 :: Valider un formulaire
Vérifier avant d'enregistrer, et expliquer le refus.
~~~js
form.addEventListener("submit", e => {
  e.preventDefault();
  const nom = champNom.value.trim();
  const montant = Number(champMontant.value);
  if (!nom || !(montant > 0)) {
    erreur.textContent = "Nom et montant requis";
    return;
  }
  ajouter(nom, montant);
  form.reset();
});
~~~
- `e.preventDefault();` :: Garder la page :: Pas de rechargement.
- `.trim()` :: Nettoyer :: Des espaces seuls ne sont pas un nom.
- `!(montant > 0)` :: Le test robuste :: Refuse zéro, négatif et NaN.
- `erreur.textContent = "Nom et montant requis";` :: Le message :: Dire quoi faire, près du champ.
- `return;` :: L'arrêt :: Rien n'est enregistré.
- `form.reset();` :: Vider :: Prêt pour la saisie suivante.
> Ne fais jamais confiance à une saisie.

# Jour 63 :: Stocker proprement
localStorage ne garde que du texte : on traduit à l'aller et au retour.
~~~js
const CLE = "dettes-v1";
function sauver(liste) {
  localStorage.setItem(CLE, JSON.stringify(liste));
}
function charger() {
  try {
    return JSON.parse(localStorage.getItem(CLE)) || [];
  } catch {
    return [];
  }
}
~~~
- `const CLE = "dettes-v1";` :: La clé :: Un nom unique, avec un numéro de version.
- `JSON.stringify(liste)` :: Vers le texte :: Sans cela, on obtient « [object Object] ».
- `localStorage.getItem(CLE)` :: Relire :: null la première fois.
- `JSON.parse` :: Vers les données :: Le texte redevient un tableau.
- `|| []` :: La valeur de départ :: Liste vide si rien n'est enregistré.
- `catch {⋯}` :: La protection :: Des données abîmées ne bloquent pas l'application.
> stringify pour ranger, parse pour reprendre.

# Jour 64 :: Une requête HTTP
Le navigateur demande, un serveur répond.
~~~texte
GET /api/produits?max=500 HTTP/1.1
Host: boutique.exemple
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
~~~
- `GET` :: La méthode :: Lire. POST crée, PUT modifie, DELETE supprime.
- `/api/produits` :: Le chemin :: La ressource demandée.
- `?max=500` :: Le paramètre :: Une précision sur la demande.
- `Host: boutique.exemple` :: Le serveur visé :: Un en-tête de la requête.
- `200 OK` :: Le statut :: 2xx réussi, 4xx erreur de la demande, 5xx erreur du serveur.
- `Content-Type: application/json` :: Le format de la réponse :: Ici, des données en JSON.
> La méthode dit quoi faire, le chemin dit sur quoi.

# Jour 65 :: Lire une réponse JSON
Attendre la réponse, vérifier, puis utiliser les données.
~~~js
async function lireProduits() {
  const r = await fetch("/api/produits");
  if (!r.ok) throw new Error("Erreur " + r.status);
  const donnees = await r.json();
  return donnees.produits.map(p => p.nom);
}
~~~
- `async` :: Fonction qui attend :: Elle autorise await.
- `await fetch("/api/produits")` :: La demande :: On attend la réponse sans bloquer la page.
- `!r.ok` :: La vérification :: fetch ne plante pas sur une erreur 404. :: Oublier ce test fait lire une page d'erreur.
- `throw new Error("Erreur " + r.status);` :: Signaler :: On arrête avec une explication.
- `await r.json()` :: Décoder :: Le texte devient un objet. C'est aussi une attente.
- `donnees.produits.map(p => p.nom)` :: Extraire :: Seulement les noms.
> Deux attentes : la réponse, puis son contenu.

# Jour 66 :: Séparer logique et interface
Une fonction calcule, une autre affiche.
~~~js
function total(dettes) {
  return dettes.reduce((s, d) => s + d.montant, 0);
}

function afficher(dettes) {
  zone.textContent = total(dettes) + " FCFA";
}
~~~
- `function total(dettes)` :: La logique :: Elle ne touche pas à la page : facile à tester.
- `dettes.reduce(⋯, 0)` :: L'accumulation :: Ajoute les montants un à un, en partant de 0.
- `s + d.montant` :: Une étape :: La somme jusqu'ici plus la dette suivante.
- `function afficher(dettes)` :: L'interface :: Elle ne calcule rien, elle montre.
- `zone.textContent` :: L'écran :: Le seul endroit qui touche la page.
> Calculer d'un côté, montrer de l'autre.

# Jour 67 :: Entrées et secrets
Tout ce qui vient de l'extérieur est suspect, et un secret ne va jamais dans la page.
~~~js
const saisie = champ.value.slice(0, 80);
ligne.textContent = saisie;
// Jamais : ligne.innerHTML = saisie;

// Côté serveur seulement :
const cle = process.env.CLE_API;
~~~
- `.slice(0, 80)` :: La limite :: Une saisie ne doit pas être sans fin.
- `ligne.textContent = saisie;` :: L'affichage sûr :: Le texte reste du texte.
- `// Jamais : ligne.innerHTML = saisie;` :: Le danger (XSS) :: innerHTML exécuterait du code glissé dans la saisie.
- `// Côté serveur seulement :` :: La frontière :: Tout ce qui est dans le navigateur peut être lu.
- `process.env.CLE_API` :: La variable d'environnement :: Le secret reste hors du code et de Git.
> textContent pour les saisies, serveur pour les secrets.

# Jour 68 :: Tester les cas limites
Essayer ce que personne n'est censé faire.
~~~js
function moyenne(notes) {
  if (notes.length === 0) return 0;
  return notes.reduce((a, b) => a + b) / notes.length;
}

console.assert(moyenne([10, 14]) === 12);
console.assert(moyenne([]) === 0);
console.assert(moyenne([20]) === 20);
~~~
- `notes.length === 0` :: Le cas vide :: Sans ce test, on divise par zéro.
- `console.assert` :: Une vérification :: Silence si c'est vrai, message si c'est faux.
- `moyenne([10, 14]) === 12` :: Le cas normal :: On connaît la réponse à l'avance.
- `moyenne([]) === 0` :: Le cas limite vide :: Le plus souvent oublié.
- `moyenne([20]) === 20` :: Un seul élément :: Autre frontière à essayer.
> Zéro, un, beaucoup : teste les trois.

# Jour 69 :: Enregistrer avec Git
Choisir les changements, puis les photographier avec un message.
~~~texte
$ git status
$ git add index.html
$ git commit -m "Ajoute le champ montant"
$ git log --oneline
~~~
- `git status` :: Où j'en suis :: Les fichiers modifiés et préparés.
- `git add index.html` :: Préparer :: Ce fichier fera partie du prochain enregistrement.
- `git commit` :: Enregistrer :: Une photo du projet. :: Sans add, le commit ne prend rien.
- `-m "Ajoute le champ montant"` :: Le message :: Dit ce que le changement fait.
- `git log --oneline` :: L'historique :: Un commit par ligne.
> status, add, commit : dans cet ordre.

# Jour 70 :: Travailler sur une branche
Essayer une idée sans risquer la version qui marche.
~~~texte
$ git switch -c recherche
$ git commit -am "Ajoute la recherche"
$ git switch main
$ git merge recherche
~~~
- `git switch -c recherche` :: Créer et entrer :: Une branche nommée recherche.
- `git commit -am` :: Raccourci :: Prépare les fichiers déjà suivis et enregistre. :: Les nouveaux fichiers ne sont pas pris.
- `git switch main` :: Revenir :: Sur la branche principale.
- `git merge recherche` :: Fusionner :: Le travail de la branche rejoint main.
- `main` :: La version de référence :: Elle doit toujours fonctionner.
> Une idée, une branche.

# Jour 71 :: Accessible et adaptable
Une page utilisable au clavier, à l'oreille et sur petit écran.
~~~html
<button aria-label="Ajouter une dette">+</button>
<style>
  button { min-height: 44px; }
  button:focus-visible { outline: 2px solid; }
  @media (max-width: 600px) {
    .colonnes { flex-direction: column; }
  }
</style>
~~~
- `<button` :: Un vrai bouton :: Utilisable au clavier sans effort. :: Un div cliquable ne l'est pas.
- `aria-label="Ajouter une dette"` :: Le nom lu :: « + » seul ne dit rien à l'oreille.
- `min-height: 44px;` :: La taille au doigt :: Assez grand pour être touché.
- `button:focus-visible` :: Le repère clavier :: On voit où l'on est.
- `@media (max-width: 600px)` :: La règle petit écran :: Active sous 600 px de large.
- `flex-direction: column;` :: Empiler :: Les colonnes passent l'une sous l'autre.
> Teste avec la touche Tab et sur un téléphone.

# Jour 72 :: Déboguer avec méthode
Observer avant de corriger.
~~~js
// Attendu : 3000. Obtenu : "15001500".
const a = champA.value;
const b = champB.value;
console.log({ a, b }, typeof a);
const somme = Number(a) + Number(b);
~~~
- `// Attendu : 3000. Obtenu : "15001500".` :: Le constat :: Écrire les deux avant de chercher.
- `champA.value` :: La source :: D'où vient la valeur.
- `console.log({ a, b }, typeof a)` :: L'observation :: Les accolades affichent les noms avec les valeurs.
- `typeof a` :: L'hypothèse vérifiée :: "string" : voilà la cause.
- `Number(a) + Number(b)` :: La correction :: Une seule à la fois, puis on relance.
> Observer, supposer, vérifier, corriger.

# Jour 73 :: Un carnet de contacts web
Données, affichage et actions qui tournent ensemble.
~~~js
let contacts = charger();

function rendre() {
  liste.replaceChildren(...contacts.map(c => {
    const li = document.createElement("li");
    li.textContent = c.nom;
    return li;
  }));
}

function ajouter(nom) {
  contacts.push({ nom });
  sauver(contacts);
  rendre();
}
~~~
- `let contacts = charger();` :: L'état :: La seule source de vérité.
- `function rendre()` :: Le rendu :: Redessine la liste à partir de l'état.
- `liste.replaceChildren` :: Remplacer :: Vide puis remplit, sans doublons.
- `contacts.push({ nom });` :: Changer l'état :: D'abord les données. :: { nom } veut dire { nom: nom }.
- `sauver(contacts);` :: Conserver :: Pour la prochaine visite.
- `rendre();` :: Rafraîchir :: L'écran suit les données.
> Changer les données, sauver, redessiner.

# Jour 74 :: Refactoriser
Le même résultat, écrit plus clairement.
~~~js
// Avant
if (age >= 18) { ok = true; } else { ok = false; }

// Après
const MAJORITE = 18;
const estMajeur = age >= MAJORITE;
~~~
- `// Avant⋯ok = false; }` :: La version longue :: Cinq idées pour dire une seule chose.
- `const MAJORITE = 18;` :: Nommer le nombre :: On comprend ce que 18 veut dire.
- `estMajeur` :: Un nom parlant :: Il se lit comme une question.
- `age >= MAJORITE` :: La condition est la réponse :: Elle vaut déjà vrai ou faux.
- `// Après` :: Le contrôle :: On reteste : le comportement ne doit pas changer.
> Refactoriser change la forme, jamais le résultat.

# Jour 75 :: Préparer une livraison
La liste à cocher avant de dire « c'est en ligne ».
~~~texte
Livraison 1.0
[ ] testé sur téléphone et ordinateur
[ ] aucune erreur dans la console
[ ] aucun secret dans le code
[ ] README à jour
[ ] sauvegarde des données
~~~
- `Livraison 1.0` :: La version :: Un numéro pour savoir ce qui est en ligne.
- `testé sur téléphone et ordinateur` :: Les appareils :: Tes visiteurs sont surtout sur téléphone.
- `aucune erreur dans la console` :: La propreté :: Une erreur rouge peut tout bloquer.
- `aucun secret dans le code` :: La sécurité :: Un secret publié doit être changé, pas seulement effacé.
- `README à jour` :: Le mode d'emploi :: Comment installer et utiliser.
- `sauvegarde des données` :: Le filet :: De quoi revenir en arrière.
> Une livraison se vérifie, elle ne se devine pas.
