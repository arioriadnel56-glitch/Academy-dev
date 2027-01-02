# Jour 61
## Objectif
Découper un grand projet en petites tâches faisables.
## Cours : 1. Pourquoi découper ?
« Faire mon application » fait peur, car on ne sait pas par où commencer. « Afficher le titre » se fait en dix minutes. Un grand travail n'est qu'une **suite de petits**.
## Cours : 2. Qu'est-ce qu'une bonne tâche ?
| Mauvaise tâche | Bonne tâche |
| Faire le design | Choisir les trois couleurs |
| Gérer les contacts | Ajouter un contact à la liste |
| Corriger les bugs | Refuser un nom vide |

Une bonne tâche est **petite**, **claire** et **vérifiable** : tu sais dire si elle est finie.
## Cours : 3. L'ordre de travail
1. Ce qui est indispensable.
2. Ce qui rend l'usage agréable.
3. Ce qui peut attendre.

```text
- [ ] Structure de la page (priorité haute)
- [ ] Formulaire d'ajout (priorité haute)
- [ ] Couleurs (priorité moyenne)
- [ ] Mode sombre (priorité basse)
```
# Jour 62
## Objectif
Construire un formulaire qui refuse les mauvaises données.
## Cours : 1. Anatomie d'un formulaire
```html
<form id="inscription">
  <label for="pseudo">Pseudo</label>
  <input id="pseudo" name="pseudo" required minlength="3">
  <p id="message" role="alert"></p>
  <button>Envoyer</button>
</form>
```
- `label for` : relie le texte au champ de même `id`.
- `required` : champ obligatoire.
- `minlength` : longueur minimale.
- `role="alert"` : le message est lu par les lecteurs d'écran.
## Cours : 2. Vérifier en JavaScript
```js
function verifierPseudo(pseudo) {
  const propre = pseudo.trim();
  if (propre === '') return 'Écris un pseudo.';
  if (propre.length < 3) return 'Au moins 3 caractères.';
  return '';
}
console.log(verifierPseudo('  '));
console.log(verifierPseudo('Awa'));
```
La fonction rend un message, ou un texte vide quand tout va bien.
## Cours : 3. L'événement submit
```html
<script>
  document.getElementById("inscription").addEventListener("submit", e => {
    e.preventDefault();
    const pseudo = document.getElementById("pseudo").value;
    document.getElementById("message").textContent = pseudo.trim().length < 3 ? "Au moins 3 caractères." : "Merci !";
  });
</script>
```
`preventDefault()` empêche la page de se recharger. La vérification dans le navigateur **aide** la personne ; un serveur doit toujours revérifier.
## Erreur : La page se recharge et tout disparaît
`preventDefault()` manque.
=> Écris-le en première ligne de la fonction du `submit`.
# Jour 63
## Objectif
Garder des données dans le navigateur sans les casser.
## Cours : 1. localStorage
Un petit coffre du navigateur, qui reste après la fermeture. Il ne garde que **du texte**.

| Action | Écriture |
| Ranger | localStorage.setItem("cle", texte) |
| Lire | localStorage.getItem("cle") |
| Supprimer | localStorage.removeItem("cle") |

N'y range jamais un mot de passe : tout script de la page peut le lire.
## Cours : 2. JSON : transformer en texte et revenir
```js
const taches = [{ titre: 'Réviser', faite: false }];
const texte = JSON.stringify(taches);
console.log(texte);
console.log(JSON.parse(texte)[0].titre);
```
## Cours : 3. Résister aux données abîmées
```js
function lireListe(texte) {
  try {
    const valeur = JSON.parse(texte);
    return Array.isArray(valeur) ? valeur : [];
  } catch {
    return [];
  }
}
console.log(lireListe('[1,2]'), lireListe('abîmé{'), lireListe(null));
```
Résultat : la liste, puis deux listes vides. Le programme ne plante jamais.
# Jour 64
## Objectif
Demander des données à une API avec fetch.
## Cours : 1. Qu'est-ce qu'une API ?
Un **guichet** pour les programmes : tu envoies une demande à une adresse, tu reçois des données.

| Méthode | Sert à |
| GET | Lire |
| POST | Créer |
| PUT / PATCH | Modifier |
| DELETE | Supprimer |
## Cours : 2. async et await
La réponse met du temps à arriver. `await` dit : « attends ici », dans une fonction `async`.

```html
<script>
async function charger() {
  try {
    const reponse = await fetch("https://api.github.com/users/octocat");
    if (!reponse.ok) throw new Error("Erreur " + reponse.status);
    const personne = await reponse.json();
    console.log(personne.login);
  } catch (erreur) {
    console.log("Impossible de charger :", erreur.message);
  }
}
charger();
</script>
```
## Cours : 3. Les trois choses qui peuvent mal tourner
1. **Pas de réseau** : `fetch` échoue, `catch` le reçoit.
2. **Réponse d'erreur** (404, 500) : `fetch` ne lève rien, teste `reponse.ok`.
3. **Contenu inattendu** : vérifie que la donnée existe avant de l'afficher.
# Jour 65
## Objectif
Lire et parcourir une réponse JSON.
## Cours : 1. La forme JSON
| JSON | Sens |
| { } | Objet : des clés et des valeurs |
| [ ] | Liste |
| "texte" | Texte, toujours avec des guillemets doubles |
| 12, true, null | Nombre, booléen, vide |
## Cours : 2. Descendre dans la donnée
```js
const texte = '{"boutique":"Chez Awa","articles":[{"titre":"Savon","stock":4},{"titre":"Lait","stock":0}]}';
const data = JSON.parse(texte);
console.log(data.boutique);
console.log(data.articles[0].titre);
for (const article of data.articles) console.log(article.titre, article.stock);
console.log(data.articles.filter(a => a.stock > 0).map(a => a.titre));
```
Lis le chemin de gauche à droite : `data`, puis `articles`, puis l'élément `0`, puis `titre`.
## Erreur : Cannot read properties of undefined
Une étape du chemin n'existe pas.
=> Affiche l'objet avec `console.log` et suis le chemin clé par clé.
# Jour 66
## Objectif
Séparer les calculs de l'affichage.
## Cours : 1. Deux métiers
| Logique | Interface |
| Calcule, trie, vérifie | Lit les champs, affiche |
| Ne touche pas à la page | Utilise document |
| Facile à tester | Se vérifie à l'œil |
## Cours : 2. Avant, après
```js
// logique : aucune ligne ne touche à la page
function moyenne(notes) {
  if (notes.length === 0) return 0;
  return notes.reduce((somme, n) => somme + n, 0) / notes.length;
}
console.log(moyenne([12, 16]), moyenne([]));
```

```html
<p id="sortie"></p>
<script>
  function afficherMoyenne(valeur) {
    document.getElementById("sortie").textContent = "Moyenne : " + valeur;
  }
  afficherMoyenne(14);
</script>
```
## Cours : 3. Ce que tu gagnes
Quand un résultat est faux, tu sais où chercher. Et tu peux changer tout le design sans toucher aux calculs.
# Jour 67
## Objectif
Protéger l'application contre les saisies dangereuses et les secrets exposés.
## Cours : 1. La règle : ne jamais faire confiance à une saisie
Si une personne écrit du code dans un champ et que tu l'insères avec `innerHTML`, le navigateur peut **l'exécuter** chez les autres. C'est l'attaque **XSS**.

| Dangereux | Sûr |
| element.innerHTML = saisie | element.textContent = saisie |

`textContent` affiche tout comme du simple texte.
## Cours : 2. Les secrets
Tout ce qui est dans le HTML ou le JavaScript du navigateur est **lisible par tout le monde**.

1. Une clé secrète reste sur le serveur, dans une variable d'environnement.
2. Un fichier `.env` n'est jamais envoyé sur GitHub.
3. Une clé publiée par erreur est **révoquée** et remplacée, pas seulement effacée.
## Cours : 3. Les mots de passe
Un serveur ne garde jamais un mot de passe tel quel : il garde une **empreinte** (hachage) qu'on ne peut pas retourner.
# Jour 68
## Objectif
Tester les cas normaux et les cas limites.
## Cours : 1. Trois sortes de cas
| Cas | Exemple pour une remise |
| Normal | Prix 1000, remise 10 % |
| Limite | Remise 0 % ou 100 % |
| Invalide | Remise négative |
## Cours : 2. Écrire un test
```js
function appliquerRemise(prix, pourcent) {
  if (pourcent < 0 || pourcent > 100) return null;
  return prix - prix * pourcent / 100;
}
console.assert(appliquerRemise(1000, 10) === 900, 'cas normal');
console.assert(appliquerRemise(1000, 0) === 1000, 'limite basse');
console.assert(appliquerRemise(1000, 100) === 0, 'limite haute');
console.assert(appliquerRemise(1000, -5) === null, 'invalide');
console.log('Tests terminés');
```
`console.assert` reste muet quand c'est vrai, et affiche le message quand c'est faux.
## Cours : 3. La liste à essayer à la main
Champ vide, espaces seuls, très long texte, zéro, nombre négatif, double clic, page rechargée.
# Jour 69
## Objectif
Suivre les changements de ton code avec Git.
## Cours : 1. Git et GitHub
| Git | GitHub |
| Outil sur ton ordinateur | Site qui héberge des dépôts |
| Garde l'historique | Partage et collaboration |
## Cours : 2. Les trois zones
**Dossier de travail** (tes fichiers) → **zone de préparation** (`git add`) → **historique** (`git commit`).

Image : tu poses des objets dans un carton (`add`), puis tu le fermes avec une étiquette (`commit`).
## Cours : 3. Les commandes, une à une
```bash
git init
echo "<h1>Salut</h1>" > index.html
git status
git add index.html
git commit -m "Ajoute la page d'accueil"
git log --oneline
```
- `init` : crée l'historique dans ce dossier.
- `status` : ce qui a changé.
- `-m` : le message, qui dit **ce que fait** le changement.

La première fois, donne ton nom à Git avec `git config --global user.name` et `user.email`.
# Jour 70
## Objectif
Travailler sur une branche puis fusionner.
## Cours : 1. La branche
Une **copie parallèle** de l'histoire, pour essayer sans abîmer la version qui marche.
## Cours : 2. Le cycle complet
```bash
git init -b main
echo "v1" > page.txt
git add page.txt
git commit -m "Première version"
git switch -c menu
echo "menu" >> page.txt
git commit -am "Ajoute le menu"
git switch main
git merge menu
```
| Commande | Effet |
| git switch -c nom | Crée une branche et s'y place |
| git switch main | Revient à la branche principale |
| git merge nom | Rapporte le travail de la branche |
## Cours : 3. Un conflit, sans panique
Deux branches ont changé la même ligne. Git écrit les deux versions entre `<<<<<<<` et `>>>>>>>`. Garde le bon texte, retire ces marques, puis `git add` et `git commit`.
# Jour 71
## Objectif
Rendre la page utilisable par tous et sur tous les écrans.
## Cours : 1. Accessibilité : les bases
| Besoin | Solution |
| Ne voit pas les images | alt qui décrit |
| Utilise le clavier | Vrais boutons et liens |
| Lit mal | Contraste fort entre texte et fond |
| Lecteur d'écran | label sur chaque champ, titres dans l'ordre |
## Cours : 2. Responsive
```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  img { max-width: 100%; }
  .grille { display: flex; flex-wrap: wrap; gap: 12px; }
  .grille > * { flex: 1 1 240px; }
  @media (max-width: 600px) { h1 { font-size: 1.5rem; } }
</style>
```
- `max-width: 100%` : l'image ne dépasse jamais.
- `flex-wrap` : les cartes passent à la ligne.
- `@media` : règles réservées aux petits écrans.
## Cours : 3. Défi
Utilise ta page **sans souris**, avec Tab et Entrée. Peux-tu tout faire ? Sinon, remplace les `div` cliquables par des `button`.
# Jour 72
## Objectif
Déboguer avec méthode, une hypothèse à la fois.
## Cours : 1. La méthode en cinq pas
1. **Reproduire** la faute.
2. **Lire** le message et la ligne.
3. **Supposer** une cause.
4. **Vérifier** avec `console.log`.
5. **Corriger** une seule chose, puis retester.
## Cours : 2. Les outils du navigateur (F12)
| Onglet | Sert à |
| Console | Voir les erreurs et les messages |
| Éléments | Voir le HTML et le CSS réels |
| Réseau | Voir les demandes et les réponses |
| Sources | Mettre des points d'arrêt |
## Cours : 3. Les messages fréquents
| Message | Cause probable |
| x is not defined | Nom mal écrit |
| x is not a function | Ce n'est pas une fonction |
| Cannot read properties of null | L'élément n'a pas été trouvé |
# Jour 73
## Objectif
Assembler un carnet de contacts complet.
## Cours : 1. Le plan
| Étape | Notion |
| Structure | Formulaire et liste |
| Données | Tableau d'objets avec un id |
| Affichage | Une fonction afficher() |
| Mémoire | localStorage et JSON |
## Cours : 2. Le schéma à suivre
**Une action modifie les données, puis on enregistre, puis on réaffiche tout.**

```js
let courses = [];
const ajouter = titre => { courses.push({ id: courses.length + 1, titre }); };
const supprimer = id => { courses = courses.filter(c => c.id !== id); };
ajouter('Pain');
ajouter('Riz');
supprimer(1);
console.log(courses);
```
## Cours : 3. Grille de validation
- Un nom vide est refusé.
- La suppression retire le bon élément.
- Les données restent après rechargement.
- Rien n'est inséré avec `innerHTML`.
# Jour 74
## Objectif
Améliorer le code sans changer ce qu'il fait.
## Cours : 1. Les signes d'un code à revoir
| Signe | Remède |
| Code copié trois fois | Une fonction |
| Noms comme a, x, truc | Des noms qui disent le rôle |
| Fonction très longue | La découper |
| var | const, ou let si la valeur change |
## Cours : 2. Avant, après
```js
const prix = [500, 900, 1500];
const avecTaxe = prix.map(p => Math.round(p * 1.18));
avecTaxe.forEach(p => console.log(p + ' F'));
```
Trois lignes remplacent trois blocs recopiés.
## Cours : 3. La prudence
Teste avant, refactorise par petits pas, reteste après chaque pas.
# Jour 75
## Objectif
Préparer une livraison que quelqu'un d'autre peut utiliser.
## Cours : 1. Le README
```text
# Carnet de contacts
Garde vos contacts dans le navigateur.

## Installation
Téléchargez le dossier et ouvrez index.html.

## Utilisation
Écrivez un nom puis appuyez sur Ajouter.

## Limites
Les données restent sur cet appareil.
```
## Cours : 2. La liste avant de livrer
- Aucun secret dans les fichiers.
- Aucune erreur dans la console.
- Testé sur téléphone.
- Les messages d'erreur sont compréhensibles.
- Un inconnu arrive à l'utiliser sans ton aide.
