# Jour 76
## Objectif
Choisir un projet utile et fixer ses limites.
## Cours : 1. Choisir un bon sujet
| Critère | Question à te poser |
| Utile | Qui a ce problème, cette semaine ? |
| Petit | Puis-je le finir en 15 jours ? |
| Testable | Puis-je le montrer à quelqu'un ? |

Exemple suivi dans tout ce niveau : **Mes dépenses**, pour savoir où part son argent.
## Cours : 2. La fiche de cadrage
```text
Nom : Mes dépenses
Problème : je ne sais pas où part mon argent.
Utilisateur : un étudiant avec un téléphone.
Hors périmètre : comptes en ligne, paiement, banque.
```
Écrire le **hors périmètre** protège ton délai : tu sais à quoi dire « plus tard ».
## Cours : 3. Défi
Explique ton projet à voix haute en 30 secondes. Si tu t'embrouilles, simplifie.
# Jour 77
## Objectif
Écrire des besoins clairs et vérifiables.
## Cours : 1. La phrase modèle
**En tant que** (qui), **je veux** (action) **afin de** (but).

- En tant qu'étudiant, je veux ajouter une dépense afin de ne pas l'oublier.
- En tant qu'étudiant, je veux voir le total afin de suivre mon budget.
## Cours : 2. Le critère d'acceptation
| Besoin | C'est réussi quand |
| Ajouter | La dépense apparaît dans la liste et le total change |
| Supprimer | Elle disparaît et le total diminue |
| Garder | Elle reste après rechargement |

Un besoin sans critère ne peut pas être terminé.
# Jour 78
## Objectif
Dessiner les écrans avant de coder.
## Cours : 1. Dessiner simplement
```text
+------------------------+
| Mes dépenses           |
| Total : 2 500 F        |
| [libellé] [montant]    |
| [ Ajouter ]            |
| - Transport  500   [x] |
| - Repas     2000   [x] |
+------------------------+
```
## Cours : 2. Les états à ne pas oublier
| État | Ce qu'on montre |
| Vide | « Aucune dépense pour le moment » |
| Normal | La liste et le total |
| Erreur | « Écris un montant positif » |
## Cours : 3. Défi
Dessine ton écran principal dans ses trois états.
# Jour 79
## Objectif
Construire la structure HTML du projet.
## Cours : 1. Les balises de structure
| Balise | Rôle |
| header | En-tête |
| nav | Navigation |
| main | Contenu principal, un seul |
| section | Partie avec un titre |
| footer | Pied de page |
## Cours : 2. La structure de l'exemple
```html
<header><h1>Mes dépenses</h1></header>
<main>
  <section>
    <h2>Total</h2>
    <p id="total">0 F</p>
  </section>
  <section>
    <h2>Liste</h2>
    <ul id="liste"></ul>
  </section>
</main>
```
Les `id` sont les poignées que JavaScript saisira.
## Cours : 3. Vérification
Enlève le CSS : la page reste-t-elle lisible, dans le bon ordre ? C'est le signe d'une bonne structure.
# Jour 80
## Objectif
Habiller le projet avec un design cohérent.
## Cours : 1. Les variables de couleurs
```html
<style>
  :root { --fond: #f7f8fa; --texte: #14213d; --accent: #1f8a4c; }
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; background: var(--fond); color: var(--texte); margin: 0; padding: 16px; }
  main { max-width: 600px; margin: auto; }
  button { background: var(--accent); color: white; border: 0; border-radius: 8px; padding: 10px 16px; }
</style>
```
Changer une variable change toute l'application.
## Cours : 2. Quatre règles de design
1. Deux ou trois couleurs, pas plus.
2. Des espaces réguliers (8, 16, 24 px).
3. Un texte d'au moins 16 px.
4. Des boutons faciles à toucher au pouce.
# Jour 81
## Objectif
Créer des formulaires agréables et sûrs.
## Cours : 1. Le bon type de champ
| Type | Effet |
| text | Texte libre |
| number | Clavier chiffres |
| email | Vérifie la forme d'une adresse |
| date | Calendrier |
## Cours : 2. Le formulaire de l'exemple
```html
<form id="ajout">
  <label for="libelle">Libellé</label>
  <input id="libelle" required maxlength="60">
  <label for="montant">Montant en francs</label>
  <input id="montant" type="number" min="1" required>
  <button>Ajouter</button>
  <p id="message" role="alert"></p>
</form>
```
## Erreur : Le montant s'additionne comme du texte
La valeur d'un champ est toujours un texte.
=> Convertis avec `Number(champ.value)`.
# Jour 82
## Objectif
Rendre la page vivante avec des événements.
## Cours : 1. La boucle d'une application
**Événement** → **modifier les données** → **réafficher**.

| Événement | Quand |
| click | On clique |
| submit | On envoie un formulaire |
| input | On tape |
## Cours : 2. L'affichage de la liste
```html
<ul id="liste"></ul>
<script>
  let depenses = [{ id: 1, libelle: "Transport", montant: 500 }];
  function afficher() {
    const liste = document.getElementById("liste");
    liste.textContent = "";
    for (const d of depenses) {
      const li = document.createElement("li");
      li.textContent = d.libelle + " : " + d.montant + " F";
      const bouton = document.createElement("button");
      bouton.textContent = "Supprimer";
      bouton.addEventListener("click", () => {
        depenses = depenses.filter(x => x.id !== d.id);
        afficher();
      });
      li.append(bouton);
      liste.append(li);
    }
  }
  afficher();
</script>
```
On vide la liste, puis on la reconstruit à partir des données. Les données sont la seule vérité.
# Jour 83
## Objectif
Refuser les données incorrectes avec un message utile.
## Cours : 1. Nettoyer puis vérifier
```js
function verifier(libelle, montant) {
  if (libelle.trim() === '') return 'Écris un libellé.';
  if (!Number.isFinite(montant) || montant <= 0) return 'Écris un montant positif.';
  return '';
}
console.assert(verifier('  ', 100) !== '', 'libellé vide');
console.assert(verifier('Repas', -5) !== '', 'montant négatif');
console.assert(verifier('Repas', 500) === '', 'cas correct');
```
## Cours : 2. Un bon message d'erreur
| Mauvais | Bon |
| Erreur | Écris un montant positif |
| Champ invalide | Le libellé est obligatoire |

Dis **quoi corriger**, près du champ, sans accuser la personne.
# Jour 84
## Objectif
Choisir une structure de données solide.
## Cours : 1. La liste d'objets
```js
const depenses = [
  { id: 1, libelle: 'Transport', montant: 500, categorie: 'Déplacement' },
  { id: 2, libelle: 'Riz', montant: 2000, categorie: 'Repas' },
];
const total = depenses.reduce((somme, d) => somme + d.montant, 0);
const repas = depenses.filter(d => d.categorie === 'Repas');
const trouve = depenses.find(d => d.id === 2);
console.log(total, repas.length, trouve.libelle);
```
## Cours : 2. Les outils des listes
| Méthode | Rend |
| filter | Les éléments qui conviennent |
| find | Le premier qui convient |
| map | Une liste transformée |
| reduce | Une seule valeur |
## Cours : 3. Pourquoi un id ?
Deux dépenses peuvent avoir le même libellé. L'`id` les distingue sans erreur.
# Jour 85
## Objectif
Conserver les données entre deux visites.
## Cours : 1. Deux fonctions suffisent
```js
const coffre = {};
const stockage = { getItem: k => coffre[k] ?? null, setItem: (k, v) => { coffre[k] = String(v); } };

function enregistrer(liste) {
  stockage.setItem('depenses', JSON.stringify(liste));
}
function relire() {
  try {
    const liste = JSON.parse(stockage.getItem('depenses'));
    return Array.isArray(liste) ? liste : [];
  } catch {
    return [];
  }
}
enregistrer([{ id: 1, montant: 500 }]);
console.log(relire());
stockage.setItem('depenses', 'abîmé');
console.log(relire());
```
Ici un faux stockage permet d'essayer partout. Dans ta page, utilise `localStorage`, qui a les mêmes deux méthodes.
## Cours : 2. Quand enregistrer ?
Après **chaque** changement : ajout, modification, suppression. Et `relire()` au démarrage.
# Jour 86
## Objectif
Gérer les erreurs sans laisser la personne dans le noir.
## Cours : 1. Lancer et intercepter
```js
function ajouter(liste, libelle, montant) {
  if (montant <= 0) throw new Error('Le montant doit être positif.');
  return [...liste, { libelle, montant }];
}
try {
  ajouter([], 'Repas', -1);
} catch (erreur) {
  console.log(erreur.message);
}
```
## Cours : 2. Deux publics
| Pour la personne | Pour toi |
| Un message clair | console.error avec le détail |
| Quoi faire ensuite | La cause technique |

Un `catch` vide est un piège : la faute existe encore, mais tu ne la vois plus.
# Jour 87
## Objectif
Ajouter la recherche et les filtres.
## Cours : 1. Filtrer sans détruire
```js
const depenses = [{ libelle: 'Taxi' }, { libelle: 'Téléphone' }, { libelle: 'Pain' }];
const simple = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const chercher = mot => depenses.filter(d => simple(d.libelle).includes(simple(mot)));
console.log(chercher('tel'));
console.log(chercher(''));
console.log(depenses.length);
```
- La liste d'origine reste entière.
- `simple` ignore les majuscules et les accents : « tel » trouve « Téléphone ».
- Un mot vide montre tout.
## Cours : 2. Relier au champ
Écoute l'événement `input`, puis affiche le résultat de `chercher(champ.value)`. Prévois le message « Aucun résultat ».
# Jour 88
## Objectif
Tester, corriger et sécuriser avant de montrer.
## Cours : 1. La campagne de tests
| Essai | Attendu |
| Ajouter sans libellé | Refusé avec message |
| Montant négatif | Refusé |
| Recharger la page | Les données restent |
| Libellé contenant des balises | Affiché comme du texte |
| Écran de téléphone | Rien ne dépasse |
## Cours : 2. La revue de sécurité
1. Aucun `innerHTML` avec une saisie.
2. Aucune clé ni mot de passe dans les fichiers.
3. Les données abîmées ne bloquent pas l'application.
## Cours : 3. Faire tester par quelqu'un
Donne ton téléphone sans rien expliquer. Note où la personne hésite : c'est là qu'il faut améliorer.
# Jour 89
## Objectif
Documenter et préparer la démonstration.
## Cours : 1. La documentation utile
Ce que fait l'application, comment la lancer, comment l'utiliser, ses limites.
## Cours : 2. Le scénario de démonstration
1. Le problème, en une phrase.
2. L'écran vide.
3. Ajouter deux dépenses.
4. Chercher, puis supprimer.
5. Recharger : tout est là.
6. Ce que tu ferais ensuite.

Répète trois fois, avec les mêmes données d'essai. Prépare des captures au cas où le réseau coupe.
# Jour 90
## Objectif
Présenter ton travail et faire le bilan.
## Cours : 1. Une présentation en cinq minutes
| Minute | Contenu |
| 1 | Le problème et la personne concernée |
| 2 et 3 | La démonstration |
| 4 | Une difficulté et comment tu l'as réglée |
| 5 | La suite et tes apprentissages |
## Cours : 2. Répondre aux questions
Si tu ne sais pas, dis : « Je ne sais pas encore, voici comment je chercherais. » C'est une réponse de professionnel.
## Cours : 3. Ton bilan
Compare avec le jour 1. Écris trois choses que tu sais faire, une que tu veux approfondir, et ton prochain projet. Mets ton code sur GitHub : c'est la preuve de ton parcours.
