# Jour 1
## Cours : 1. C'est quoi, programmer ?
**Programmer**, c'est écrire des consignes précises pour qu'une machine fasse un travail à ta place.

Pense à une recette donnée à quelqu'un qui obéit à la lettre : « mets du sel » ne suffit pas, il faut dire **quoi**, **combien** et **quand**.

| Mot | Ce que c'est | Image |
| Programme | La liste des consignes | La recette |
| Instruction | Une seule consigne | Une étape de la recette |
| Ordinateur | Celui qui exécute | Le cuisinier |
## Cours : 2. Quand et pourquoi on s'en sert
Dès qu'un travail est **répétitif**, **long** ou doit être **partagé** : calculer le total d'une vente, garder une liste de clients, présenter une activité sur internet.

Dans cette formation tu commences par le **HTML** : il sert quand tu veux **montrer du contenu** dans une page (un titre, un texte, une image).
## Cours : 3. Où écrire et où regarder
1. Tu écris dans l'**éditeur** (la zone de code de la plateforme, ou VS Code).
2. Le **navigateur** lit ton code.
3. Le résultat apparaît dans l'**aperçu**.

Dans une page HTML, ce que la personne doit **voir** se place entre `<body>` et `</body>`.
## Cours : 4. Comment lire ta première ligne
```html
<p>Je débute.</p>
```
| Morceau | Nom | Rôle |
| <p> | Balise d'ouverture | « Ici commence un paragraphe » |
| Je débute. | Contenu | Le texte affiché |
| </p> | Balise de fermeture | « Le paragraphe est fini » |

La barre `/` fait toute la différence : elle **ferme**.

`<p>` sert à un texte courant. `<h1>` sert au **grand titre** de la page.
## Cours : 5. Un problème résolu pas à pas
**Problème :** « Je veux une page qui présente ma boutique. »

1. De quoi ai-je besoin ? Un titre et une phrase.
2. Quelle balise pour le titre ? `h1`. Pour la phrase ? `p`.
3. J'écris :

```html
<h1>Boutique Chez Awa</h1>
<p>Nous vendons des fournitures scolaires à Cotonou.</p>
```
4. Je regarde l'aperçu. Si tout est collé ou en gros, je cherche une balise non fermée.
## Cours : 6. Comment aborder l'exercice
L'exercice te demande un titre avec ton prénom et deux paragraphes.

1. Repère le titre déjà écrit et change seulement le texte **entre** les balises.
2. Écris un premier paragraphe : qui tu es.
3. Ajoute un second paragraphe, avec sa propre ouverture et sa propre fermeture.
4. Vérifie : chaque balise ouverte est-elle fermée ? Chaque paragraphe est-il une vraie phrase ?
## Cours : 7. Es-tu capable ?
- **C'est quoi** une instruction ?
- **Crée** de mémoire une page avec un titre et deux paragraphes sur un métier.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 2
## Cours : 1. Que se passe-t-il quand tu ouvres un site ?
Tu tapes une adresse. Ton **navigateur** demande la page à un **serveur** (un ordinateur qui garde les fichiers). Le serveur répond, et le navigateur dessine la page.

| Code de réponse | Sens |
| 200 | Tout va bien |
| 404 | Page introuvable |
| 500 | Problème sur le serveur |
## Cours : 2. Trois langages, trois questions
| Langage | Question à laquelle il répond | Quand l'utiliser |
| HTML | Qu'est-ce qu'il y a ? | Ajouter un titre, un texte, un bouton |
| CSS | À quoi ça ressemble ? | Changer couleur, taille, place |
| JavaScript | Que se passe-t-il ? | Réagir à un clic, calculer, afficher un message |

Devant un problème, pose la question : « C'est le contenu, l'apparence ou l'action ? » Tu sauras quel langage modifier.
## Cours : 3. Le CSS : où et comment
Il s'écrit entre `<style>` et `</style>`, dans le `<head>`.

```html
<style>
  h1 { color: royalblue; }
</style>
```
| Morceau | Rôle |
| h1 | Qui est visé : les grands titres |
| { } | Ce qu'on leur applique |
| color | Quoi changer : la couleur du texte |
| royalblue | La nouvelle valeur |
| ; | Fin du réglage |

Pour viser les paragraphes, on écrit `p` à la place de `h1`.
## Cours : 4. La console : où et pourquoi
La **console** est le carnet de messages du développeur. Le visiteur ne la voit pas. On l'ouvre avec la touche `F12`, onglet Console.

**Quand l'utiliser ?** Pour vérifier qu'un code s'exécute, ou pour voir une valeur.

```html
<script>
  console.log("La page est chargée");
</script>
```
- `<script>` : « ici commence du JavaScript ».
- `console.log( )` : « écris ceci dans la console ».
- Les guillemets : c'est un texte.
- `;` : fin de l'instruction.
## Cours : 5. Un problème résolu pas à pas
**Problème :** « Le titre doit être vert, et je veux savoir si mon script marche. »

1. Vert, c'est de l'apparence : CSS.
2. « Est-ce que ça marche », c'est un message de contrôle : console.

```html
<style> h1 { color: green; } </style>
<h1>Mon site</h1>
<script> console.log("Script lancé"); </script>
```
Si la console affiche « x is not defined », un nom n'existe pas : vérifie son orthographe.
## Cours : 6. Comment aborder l'exercice
1. Change la couleur du titre dans la règle `h1` déjà écrite.
2. Écris **une nouvelle règle** sur le modèle, mais pour les paragraphes.
3. Dans le script, ajoute un second message sur une nouvelle ligne.
4. Ouvre la console : vois-tu les deux messages ?
## Cours : 7. Es-tu capable ?
- **C'est quoi** le rôle de chacun des trois langages ?
- **Crée** une page avec un titre rouge, un paragraphe gris et un message dans la console.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 3
## Cours : 1. Fichiers et dossiers
Un **fichier** contient des informations. Un **dossier** range des fichiers. L'**extension** (fin du nom) dit le type.

| Fichier | Contient |
| index.html | La page (le contenu) |
| style.css | L'apparence |
| script.js | Les actions |
## Cours : 2. Pourquoi séparer en trois fichiers ?
Quand la page grandit, tout au même endroit devient illisible. En séparant, tu sais **où chercher** : un problème de couleur est dans `style.css`.

Noms conseillés : minuscules, sans accent, sans espace. `mon-site` est bon, `Mon Site Été` pose des problèmes.
## Cours : 3. Relier le CSS
Un fichier CSS tout seul ne fait rien : la page doit l'appeler. On le fait **dans le head**.

```html
<link rel="stylesheet" href="style.css">
```
| Morceau | Sens |
| link | Relier un fichier |
| rel="stylesheet" | C'est une feuille de style |
| href="style.css" | Le nom et l'emplacement du fichier |
## Cours : 4. Relier le JavaScript
On l'appelle **à la fin du body**, juste avant `</body>`, pour que la page soit déjà construite.

```html
<script src="script.js"></script>
```
`src` indique le fichier à charger. La balise `</script>` est obligatoire, même vide à l'intérieur.
## Cours : 5. Rien ne change : que faire ?
1. Le fichier est-il **enregistré** (`Ctrl+S`) ?
2. La page est-elle **rechargée** (`F5`) ?
3. Le nom écrit dans `href` ou `src` est-il **exactement** celui du fichier ?
4. Les fichiers sont-ils dans le même dossier ?
## Cours : 6. Comment aborder l'exercice
1. Repère les deux commentaires dans le code de départ : ils montrent **où** écrire.
2. Au premier, écris la balise qui relie la feuille de style.
3. Au second, écris la balise qui charge le script, sur le modèle du cours.
4. Relis les noms des fichiers lettre par lettre.
## Cours : 7. Es-tu capable ?
- **C'est quoi** une extension de fichier ?
- **Crée** un projet de trois fichiers reliés, dans un nouveau dossier.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 4
## Cours : 1. Le squelette d'une page
Toute page a la même charpente, comme une maison.

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Ma page</title>
</head>
<body>
  <h1>Titre visible</h1>
</body>
</html>
```
| Partie | À quoi elle sert |
| doctype | Dit que c'est une page moderne |
| html | Contient toute la page |
| head | Réglages, invisibles dans la page |
| title | Nom de l'onglet |
| body | Tout ce qu'on voit |
## Cours : 2. Élément, balise, attribut
```html
<html lang="fr">
```
- `html` : le **nom** de la balise.
- `lang="fr"` : un **attribut**, un renseignement de plus (ici, la langue).
- `"fr"` : la **valeur** de l'attribut.
## Cours : 3. Quand utiliser main et h2
| Balise | Quand |
| main | Autour du contenu principal, une seule fois |
| h1 | Le titre de la page, un seul |
| h2 | Le titre d'une partie |
| p | Un paragraphe |
## Cours : 4. Emboîter et aligner
Une balise ouverte **dans** une autre se ferme avant elle. L'**indentation** (décalage) montre qui est dans quoi.

```html
<main>
  <h2>Mes objectifs</h2>
  <p>Créer mon premier site.</p>
</main>
```
## Cours : 5. Les commentaires
```html
<!-- Partie des objectifs -->
```
Ils ne s'affichent pas. Sers-t'en pour expliquer une partie à toi-même ou à un collègue.
## Cours : 6. Comment aborder l'exercice
1. Ouvre `<main>` juste après `<body>` et ferme-le juste avant `</body>`.
2. À l'intérieur, sous le titre, ajoute un sous-titre.
3. Assure-toi d'avoir deux paragraphes complets.
4. Ajoute un commentaire au-dessus d'une partie.
## Cours : 7. Es-tu capable ?
- **C'est quoi** un attribut ?
- **Crée** de mémoire le squelette complet d'une page.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 5
## Cours : 1. Les titres : un plan, pas une taille
`h1` est le titre de la page (un seul). `h2` annonce une partie. `h3` une sous-partie.

Choisis le niveau selon le **sens**. La taille se règle avec le CSS.
## Cours : 2. Le lien : anatomie
```html
<a href="https://developer.mozilla.org">Lire la documentation</a>
```
| Morceau | Rôle |
| a | Élément lien |
| href | Où aller |
| Lire la documentation | Ce sur quoi on clique |

Écris un texte qui dit **où l'on va** ; évite « clique ici ».
## Cours : 3. Lien externe ou interne ?
| Tu veux | Écris dans href |
| Aller sur un autre site | L'adresse complète, qui commence par https:// |
| Aller à un endroit de la même page | # suivi du nom de l'endroit |
## Cours : 4. Le lien interne, en deux gestes
Il faut une **étiquette** à l'arrivée et un lien qui la vise.

```html
<a href="#contact">Me contacter</a>

<h2 id="contact">Contact</h2>
```
`id="contact"` nomme l'endroit ; `href="#contact"` y conduit. Les deux noms doivent être identiques, et le `#` ne s'écrit **que** dans le lien.
## Cours : 5. Comment aborder l'exercice
1. Écris deux sous-titres pour deux parties.
2. Donne un `id` à l'un d'eux, en minuscules et sans espace.
3. Sous le titre principal, ajoute un lien qui vise cet `id`.
4. Ajoute un lien vers un site utile, avec son adresse complète.
5. Clique les deux dans l'aperçu.
## Cours : 6. Es-tu capable ?
- **C'est quoi** un lien interne ?
- **Crée** un sommaire de trois liens qui mènent à trois parties.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 6
## Cours : 1. Quand mettre une image ?
Quand elle **apporte une information** : un produit, un plan, un portrait. Une image décorative se règle plutôt en CSS.
## Cours : 2. Anatomie de img
```html
<img src="images/photo.png" alt="Portrait d'Awa" width="200">
```
| Attribut | Question | Rôle |
| src | Quel fichier ? | Le chemin de l'image |
| alt | Qu'y voit-on ? | Lu à voix haute, affiché si l'image manque |
| width | Quelle largeur ? | En pixels, la hauteur suit |

`img` n'a pas de balise de fermeture.
## Cours : 3. Les chemins
On part du dossier de la page.

| Écriture | Sens |
| photo.png | Même dossier |
| images/photo.png | Entrer dans images |
| ../photo.png | Remonter d'un dossier |

Image cassée ? Vérifie le nom exact, les majuscules et l'extension.
## Cours : 4. La légende
```html
<figure>
  <img src="images/marche.png" alt="Étals du marché Dantokpa" width="300">
  <figcaption>Le marché, un samedi matin.</figcaption>
</figure>
```
`figure` réunit l'image et sa légende ; `figcaption` est le texte **visible** sous l'image. `alt` reste utile : il décrit ce que montre l'image.
## Cours : 5. Comment aborder l'exercice
1. Le fichier à afficher est donné dans la consigne : copie son nom exact.
2. Écris un `alt` qui décrit vraiment l'image.
3. Ajoute une largeur en chiffres.
4. Entoure le tout de `figure` et ajoute la légende.
## Cours : 6. Es-tu capable ?
- **C'est quoi** l'attribut alt ?
- **Crée** une galerie de deux images avec leurs légendes.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 7
## Cours : 1. Liste ou tableau ?
| Tes informations | Utilise |
| Des éléments sans ordre (courses) | ul |
| Des étapes dans l'ordre (recette) | ol |
| Des données en lignes et colonnes (horaires) | table |

Un tableau ne sert pas à placer des blocs côte à côte : pour cela il y a le CSS.
## Cours : 2. La liste
```html
<ol>
  <li>Allumer l'ordinateur</li>
  <li>Ouvrir l'éditeur</li>
</ol>
```
`ol` numérote tout seul ; `li` est **un** élément. Remplace `ol` par `ul` pour des puces.
## Cours : 3. Le tableau, ligne par ligne
```html
<table>
  <caption>Horaires</caption>
  <tr><th>Jour</th><th>Heure</th></tr>
  <tr><td>Lundi</td><td>8 h</td></tr>
</table>
```
| Balise | Rôle |
| table | Tout le tableau |
| caption | Son titre |
| tr | Une ligne |
| th | Titre de colonne |
| td | Case de donnée |

On construit **ligne par ligne**, de haut en bas.
## Cours : 4. Un problème résolu
**Problème :** « Afficher les prix de trois articles. »

Deux informations par article (nom, prix) : ce sont des colonnes, donc un tableau. Une ligne de titres, puis une ligne par article.
## Cours : 5. Comment aborder l'exercice
1. Écris la liste numérotée avec trois étapes.
2. Ouvre le tableau et donne-lui son titre.
3. Première ligne : les titres de colonnes.
4. Ajoute deux lignes de données, avec autant de cases que de colonnes.
## Cours : 6. Es-tu capable ?
- **C'est quoi** la différence entre ul et ol ?
- **Crée** le tableau de ton emploi du temps.
- Si tu bloques, relis la partie concernée, puis recommence **sans regarder**.
# Jour 8
## Cours : 1. C'est quoi, un formulaire ?
Une **fiche à remplir** dans une page : la personne écrit ou choisit, puis envoie.

| Balise | Rôle | Image |
| form | Entoure toute la fiche | La feuille |
| label | Dit quoi écrire | La question imprimée |
| input | La zone de réponse | La ligne vide |
| button | Envoie | Le dépôt au guichet |
## Cours : 2. Quand et où l'utiliser
Dès que tu as besoin d'une **réponse** : inscription, connexion, commande, message de contact, recherche. Il se place dans le `body`, le plus souvent dans `main`.
## Cours : 3. Relier une question à son champ
```html
<label for="prenom">Prénom</label>
<input id="prenom" name="prenom" type="text" required>
```
| Morceau | Sens |
| for="prenom" | Ce texte appartient au champ nommé prenom |
| id="prenom" | Le nom unique du champ |
| name="prenom" | Le nom de la donnée envoyée |
| required | On ne peut pas envoyer si c'est vide |

`for` et `id` doivent être **identiques**. Alors un clic sur le texte place le curseur dans le champ.
## Cours : 4. Choisir le bon champ selon le problème
| Tu veux | Écris |
| Un texte court | input type="text" |
| Une adresse e-mail | input type="email" |
| Une date | input type="date" |
| Un nombre | input type="number" |
| Un choix dans une liste | select avec des option |
| Un long message | textarea |

```html
<label for="niveau">Niveau</label>
<select id="niveau" name="niveau">
  <option>Débutant</option>
  <option>Avancé</option>
</select>
```
Le bon type donne le bon clavier sur téléphone et une première vérification. Le serveur doit **toujours vérifier aussi** : le navigateur peut être contourné.
## Cours : 5. Comment aborder l'exercice
1. Liste les informations demandées.
2. Pour chacune, choisis le type dans le tableau ci-dessus.
3. Écris les paires label et champ, avec les mêmes `for` et `id`.
4. Ajoute `required` là où la consigne le demande, puis le bouton.
## Cours : 6. Es-tu capable ?
- **C'est quoi** un label, et pourquoi le relier ?
- **Crée** sans regarder : un formulaire de commande avec le nom, la quantité (nombre) et la taille (liste).
- Vérifie : un clic sur chaque texte place-t-il le curseur dans le bon champ ?
# Jour 9
## Cours : 1. C'est quoi, la sémantique ?
Choisir une balise pour **ce qu'elle veut dire**, pas pour son apparence. `div` est une boîte qui ne dit rien ; `nav` dit « ceci est le menu ».
## Cours : 2. Quelle balise à quel endroit ?
| Zone de la page | Balise |
| Le haut : logo, titre | header |
| Le menu de liens | nav |
| Le contenu principal, une seule fois | main |
| Un texte qui se suffit (billet, annonce) | article |
| Une partie avec son titre | section |
| Le bas : contacts, mentions | footer |
## Cours : 3. Pourquoi c'est utile
Les personnes aveugles sautent directement au menu ou au contenu ; les moteurs de recherche comprennent la page ; ton équipe la relit vite.
## Cours : 4. Bouton, lien ou div ?
| Action voulue | Balise |
| Aller quelque part | a href |
| Faire quelque chose (aimer, ajouter) | button |

Un `div` cliquable ne fonctionne ni au clavier ni avec les lecteurs d'écran. Un `button` oui, sans code en plus.

Une image **décorative** reçoit `alt=""` : le lecteur d'écran l'ignore.
## Cours : 5. Un problème résolu
**Avant :** `<div class="menu"><div>Accueil</div></div>`

**Après :**

```html
<nav>
  <a href="#accueil">Accueil</a>
</nav>
```
Même idée, mais la page dit maintenant ce que c'est.
## Cours : 6. Comment aborder l'exercice
1. Pour chaque `div`, demande : « Quel est son rôle ? »
2. Remplace-le grâce au tableau de la partie 2.
3. N'oublie pas la balise de fermeture correspondante.
4. Vérifie la langue sur `html`.
## Cours : 7. Es-tu capable ?
- **C'est quoi** la différence entre `nav` et `div` ?
- **Crée** le squelette sémantique d'un blog : haut, menu, un billet, bas.
# Jour 10
## Cours : 1. Construire une page à partir de zéro
Quand on te dit « crée-moi une page », suis toujours le même ordre.

| Étape | Question |
| 1. Papier | Quelles zones et quels contenus ? |
| 2. Squelette | doctype, html, head, body |
| 3. Zones | header, main, footer |
| 4. Contenu | Titres, textes, images, listes, formulaire |
| 5. Contrôle | Balises fermées, alt, labels |
## Cours : 2. Le squelette à savoir par cœur
```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Titre de l'onglet</title>
</head>
<body>
  <header></header>
  <main></main>
  <footer></footer>
</body>
</html>
```
## Cours : 3. Trouver ses erreurs
Un **validateur** signale les fautes. S'il en donne dix, corrige **la première** puis relance : une seule faute en provoque souvent plusieurs.

Un guillemet oublié est redoutable : le navigateur croit que la suite fait partie de l'attribut, et une partie de la page disparaît.
## Cours : 4. Un problème résolu
**Demande :** « La page d'un salon de coiffure. »

Zones : nom en haut ; une photo, la liste des coiffures et un formulaire de rendez-vous au milieu ; l'adresse en bas. Tu as déjà ton plan : il ne reste qu'à écrire chaque zone.
## Cours : 5. Comment aborder l'exercice
1. Ferme le cours et dessine ta page « Mon profil » sur papier.
2. Écris le squelette de mémoire.
3. Remplis zone par zone, en regardant l'aperçu après chaque bloc.
4. Relis la consigne point par point.
## Cours : 6. Es-tu capable ?
- **Crée** en 15 minutes la page d'une boulangerie, sans copier.
- Ce que tu as dû rechercher, note-le : c'est ce que tu dois revoir.
# Jour 11
## Cours : 1. C'est quoi, le CSS ?
Le langage de **l'apparence** : couleurs, tailles, espaces, places. Le HTML dit « voici un titre » ; le CSS dit « il est bleu ».

```text
.annonce { color: darkblue; }
```
| Morceau | Nom |
| .annonce | Sélecteur : qui |
| color | Propriété : quoi |
| darkblue | Valeur : comment |
## Cours : 2. Les trois sélecteurs : lequel choisir ?
| Tu veux viser | Écris dans le CSS | Écris dans le HTML |
| Tous les paragraphes | p | rien de plus |
| Un groupe choisi | .carte | class="carte" |
| Un élément unique | #entete | id="entete" |

Le point veut dire **classe**, le dièse veut dire **identifiant**. Un `id` ne sert qu'à un seul élément.
## Cours : 3. Exemple complet
```html
<style>
  p { color: dimgray; }
  .important { color: crimson; }
  #titre { color: darkgreen; }
</style>
<h1 id="titre">Annonces</h1>
<p>Réunion lundi.</p>
<p class="important">Apportez vos cahiers.</p>
```
## Cours : 4. Qui gagne quand deux règles se contredisent ?
La plus **précise** : `#id` bat `.classe`, qui bat la balise. Ici le dernier paragraphe est rouge, car la classe est plus précise que `p`.
## Cours : 5. Mon style ne s'applique pas
1. As-tu mis le `.` ou le `#` dans le CSS, et **pas** dans le HTML ?
2. Les noms sont-ils identiques ?
3. Chaque règle a-t-elle ses accolades et ses `;` ?
## Cours : 6. Comment aborder l'exercice
1. Écris d'abord la règle de balise.
2. Invente un nom de classe, écris la règle, puis ajoute `class` sur un élément.
3. Choisis un élément unique, donne-lui un `id`, écris sa règle.
## Cours : 7. Es-tu capable ?
- **C'est quoi** la différence entre `.menu` et `#menu` ?
- **Crée** trois cartes dont une seule est mise en avant.
# Jour 12
## Cours : 1. Les couleurs
| Écriture | Exemple | Quand |
| Nom | teal | Essai rapide |
| Hexadécimal | #14213d | La plus courante |
| rgb | rgb(20, 33, 61) | Quand tu as les trois valeurs |

Texte foncé sur fond clair, ou l'inverse : un faible contraste fatigue et rend illisible.
## Cours : 2. Les variables : changer une fois
**Problème :** la même couleur est écrite vingt fois. La changer est pénible.

```html
<style>
  :root { --marque: #1f8a4c; --fond: #f5f7f6; }
  body { background: var(--fond); }
  h1 { color: var(--marque); }
</style>
<h1>Ma marque</h1>
```
- `:root` : la page entière, on y range les variables.
- `--marque` : le nom, qui commence par deux tirets.
- `var(--marque)` : « utilise la valeur rangée ».
## Cours : 3. La police
```text
body { font-family: Georgia, "Times New Roman", serif; line-height: 1.6; }
```
Le navigateur prend la première police disponible : les suivantes sont des **secours**. `line-height: 1.6` aère les lignes.
## Cours : 4. px ou rem ?
`px` est fixe. `rem` suit la taille de texte de base, que la personne peut agrandir. Si la base vaut 16 px, `2rem` vaut 32 px.
## Cours : 5. Comment aborder l'exercice
1. Choisis deux couleurs et range-les dans `:root`.
2. Utilise-les avec `var(...)`.
3. Ajoute la police avec secours et l'interligne.
4. Donne au titre une taille en `rem`.
## Cours : 6. Es-tu capable ?
- **C'est quoi** une variable CSS ?
- **Crée** un mode sombre en changeant seulement les valeurs de `:root`.
# Jour 13
## Cours : 1. Tout est une boîte
Chaque élément est un rectangle à quatre couches.

| Couche | Où | Image |
| content | Au centre | La photo |
| padding | Autour du contenu, **dans** la bordure | Le passe-partout |
| border | Le trait | Le cadre |
| margin | Dehors | L'espace entre deux cadres |
## Cours : 2. Quelle propriété pour quel problème ?
| Problème | Solution |
| Le texte colle au bord | padding |
| Deux blocs se touchent | margin |
| Je veux un contour | border |
| Des coins ronds | border-radius |
## Cours : 3. Les raccourcis
| Écriture | Résultat |
| padding: 20px | 20 partout |
| padding: 10px 30px | 10 en haut et bas, 30 à gauche et droite |
| border: 2px solid black | Épaisseur, style, couleur |

Sans le **style** (`solid`, `dashed`), la bordure ne s'affiche pas.
## Cours : 4. Une carte centrée
```html
<style>
  * { box-sizing: border-box; }
  .produit { max-width: 320px; margin: 24px auto; padding: 16px; border: 1px solid #ccc; border-radius: 12px; }
</style>
<div class="produit">Sac de riz, 25 kg</div>
```
- `box-sizing: border-box` : padding et bordure sont **compris** dans la largeur, donc pas de débordement.
- `max-width` : jamais plus large que 320 px.
- `margin: auto` à gauche et à droite : la carte se centre.
## Cours : 5. Comment aborder l'exercice
Ajoute les réglages un par un à `.fiche` et regarde l'aperçu après chacun : tu verras le rôle de chaque ligne.
## Cours : 6. Es-tu capable ?
- **C'est quoi** la différence entre `margin` et `padding` ?
- **Crée** une carte de profil centrée avec des coins ronds.
# Jour 14
## Cours : 1. C'est quoi, Flexbox ?
Un moyen de **ranger des éléments côte à côte ou en colonne**. La règle d'or : on écrit `display: flex` sur le **parent**, et ses enfants s'alignent.
## Cours : 2. Chaque réglage, son problème
| Problème | Réglage sur le parent |
| Mettre côte à côte | display: flex |
| Écarter à gauche et à droite | justify-content: space-between |
| Centrer en hauteur | align-items: center |
| Laisser de l'air entre eux | gap: 12px |
| Passer à la ligne si la place manque | flex-wrap: wrap |
| Empiler | flex-direction: column |
## Cours : 3. Exemple
```html
<style>
  .barre { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
</style>
<div class="barre">
  <strong>Ma boutique</strong>
  <span>Produits · Contact</span>
</div>
```
## Cours : 4. Et la grille ?
Pour des **lignes et colonnes** (galerie), on utilise `display: grid`.

```text
.galerie { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
```
`1fr` est **une part** de la place restante : ici trois colonnes égales.
## Cours : 5. Comment aborder l'exercice
1. Repère le parent qui contient le logo et les liens.
2. Active flex sur lui.
3. Ajoute un réglage à la fois, dans l'ordre du tableau.
4. Rétrécis l'aperçu pour vérifier le retour à la ligne.
## Cours : 6. Es-tu capable ?
- **C'est quoi** `justify-content` et `align-items` ?
- **Crée** un pied de page à trois colonnes qui passent à la ligne sur téléphone.
# Jour 15
## Cours : 1. C'est quoi, le responsive ?
Une page qui **s'adapte** à l'écran : deux colonnes sur ordinateur, une sur téléphone.
## Cours : 2. Les trois outils
| Outil | Problème réglé |
| meta viewport | Le téléphone affiche une page minuscule |
| max-width: 100% | Une image dépasse de l'écran |
| @media | La mise en page doit changer sur petit écran |

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```
Elle dit au téléphone d'utiliser sa **vraie largeur**. Elle se place dans le `head`.
## Cours : 3. La media query
```html
<style>
  img { max-width: 100%; }
  .projets { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  @media (max-width: 600px) {
    .projets { grid-template-columns: 1fr; }
  }
</style>
<div class="projets"><div>Projet A</div><div>Projet B</div></div>
```
`@media (max-width: 600px)` signifie : « seulement quand l'écran fait **600 px ou moins** ». Écris-la **après** la règle qu'elle remplace.
## Cours : 4. Comment aborder l'exercice
1. Ajoute la balise viewport.
2. Fais deux colonnes.
3. Protège les images.
4. Ajoute la media query et rétrécis l'aperçu pour tester.
## Cours : 5. Es-tu capable ?
- **C'est quoi** une media query ?
- **Crée** une galerie à trois colonnes qui n'en a qu'une sur téléphone.
# Jour 16
## Cours : 1. C'est quoi, JavaScript ?
Le langage des **actions** : calculer, réagir à un clic, changer la page. Le navigateur exécute les instructions **de haut en bas**, une par une.
## Cours : 2. Où et quand l'écrire
Entre `<script>` et `</script>`, à la fin du `body`, ou dans un fichier `.js`. On l'utilise quand la page doit **faire** quelque chose.
## Cours : 3. console.log, mot par mot
```js
console.log("Bonjour");
console.log("4 + 1");
console.log(4 + 1);
```
| Morceau | Sens |
| console | Le carnet de messages du développeur |
| .log | Écris une ligne |
| ( ) | Ce qu'on veut écrire |
| " " | C'est un texte, à recopier tel quel |

Résultat : `Bonjour`, puis `4 + 1`, puis `5`. **Avec** guillemets on recopie, **sans** guillemets on calcule.
## Cours : 4. Lire une erreur
| Message | Cause |
| SyntaxError | L'écriture est fausse : parenthèse ou guillemet oublié |
| ReferenceError | Un nom n'existe pas |

Avec une `SyntaxError`, rien du script ne s'exécute. Regarde la ligne indiquée, puis celle d'avant.
## Cours : 5. Un problème résolu
**Demande :** « Affiche le prix de 3 cahiers à 500 francs. »

```js
console.log("Prix total :");
console.log(3 * 500);
```
Le calcul est sans guillemets, donc la console affiche `1500`.
## Cours : 6. Comment aborder l'exercice
1. Un message par ligne, chacun avec son `console.log`.
2. Les textes entre guillemets.
3. La multiplication **sans** guillemets.
## Cours : 7. Es-tu capable ?
- **C'est quoi** la différence entre `console.log("2*3")` et `console.log(2*3)` ?
- **Crée** un script qui affiche ton nom, ton âge et ton âge dans dix ans.
# Jour 18
## Cours : 1. C'est quoi, un type ?
La **nature** d'une valeur. Elle décide de ce qu'on peut faire avec.

| Type | Exemple | Sert à |
| string | "Awa" | Du texte |
| number | 18, 2.5 | Calculer |
| boolean | true, false | Répondre oui ou non |
| undefined | rien reçu | Variable sans valeur |
| null | null | Vide voulu |
## Cours : 2. Quand faut-il y penser ?
Chaque fois qu'une valeur vient d'un **champ de saisie** : elle arrive toujours en texte, même si la personne a tapé des chiffres.
## Cours : 3. Voir et convertir
```js
const saisie = "25";
console.log(typeof saisie);
console.log(saisie + 2);
console.log(Number(saisie) + 2);
console.log(Number("dix"));
```
Résultat : `string`, `252` (collé), `27` (additionné), `NaN`.

- `typeof` répond avec le nom du type.
- `Number( )` transforme un texte en nombre.
- `NaN` veut dire « ce n'est pas un nombre » : la conversion a échoué.

`"2" + 2` donne `"22"` : dès qu'un texte est présent, `+` colle.
## Cours : 4. Un problème résolu
**Problème :** « 4 places à 1500 francs, reçus en texte. »

```js
const places = "4";
const tarif = "1500";
const montant = Number(places) * Number(tarif);
console.log(montant, typeof montant);
```
## Cours : 5. Comment aborder l'exercice
1. Repère les deux textes.
2. Convertis chacun avant le calcul.
3. Range le résultat dans une variable.
4. Affiche-le, puis son `typeof`.
## Cours : 6. Es-tu capable ?
- **C'est quoi** la différence entre `"5"` et `5` ?
- **Crée** un script qui convertit un âge reçu en texte et affiche l'âge dans 5 ans.
# Jour 19
## Cours : 1. Entrée et sortie
Un programme **reçoit** une information (entrée), la traite, puis **répond** (sortie).

| Action | Écriture |
| Trouver un élément | document.getElementById("nom") |
| Lire un champ | champ.value |
| Écrire dans la page | zone.textContent = "..." |
| Attendre un clic | bouton.addEventListener("click", action) |
## Cours : 2. Quand et où
Quand la personne doit taper quelque chose et voir une réponse **dans la page**. La console sert au développeur, pas au visiteur.
## Cours : 3. Exemple expliqué
```html
<input id="ville">
<button id="go">Valider</button>
<p id="reponse"></p>
<script>
  const champ = document.getElementById("ville");
  document.getElementById("go").addEventListener("click", () => {
    document.getElementById("reponse").textContent = "Tu habites à " + champ.value;
  });
</script>
```
- `() => { ... }` : ce qu'il faut faire **au moment du clic**.
- `champ.value` est lu **dans** la fonction : sinon il serait lu avant que la personne ait écrit.
## Cours : 4. Deux pièges
`getElementById` renvoie `null` si l'id n'existe pas : vérifie l'orthographe. `textContent` affiche le texte tel quel, sans interpréter de balises : c'est le choix sûr.
## Cours : 5. Comment aborder l'exercice
1. Saisis les trois éléments par leur id.
2. Écoute le clic sur le bouton.
3. Dans la fonction, lis la valeur.
4. Assemble le message et écris-le dans la sortie.
## Cours : 6. Es-tu capable ?
- **C'est quoi** un événement ?
- **Crée** un bouton qui affiche le double d'un nombre saisi.
# Jour 20
## Cours : 1. Les opérateurs
| Signe | Rôle | Exemple |
| + - * / | Les quatre opérations | 12 / 4 donne 3 |
| % | Reste d'une division | 10 % 3 donne 1 |
| ** | Puissance | 5 ** 2 donne 25 |
| += | Ajouter à la variable | total += 5 |
## Cours : 2. Quand utiliser quoi
| Problème | Outil |
| Total d'achats | + et * |
| Pair ou impair | % 2 |
| Pourcentage | multiplier puis diviser par 100 |
| Arrondir | Math.round |
## Cours : 3. Priorités
```js
console.log(2 + 4 * 3);
console.log((2 + 4) * 3);
console.log(0.1 + 0.2);
console.log(Math.round((0.1 + 0.2) * 100) / 100);
```
`*` passe avant `+` : `14`, puis `18`. La troisième ligne affiche `0.30000000000000004` : l'ordinateur stocke les décimales en **binaire**, d'où une petite imprécision. Arrondis à l'affichage.
## Cours : 4. Un problème résolu
**Problème :** « 20 000 francs avec 5 % de remise. »

```js
const achat = 20000;
const reduction = Math.round(achat * 5 / 100);
console.log(achat - reduction);
```
## Cours : 5. Comment aborder l'exercice
1. Calcule d'abord le sous-total.
2. Puis la remise, arrondie.
3. Puis le total, et affiche-le.
4. Vérifie à la main avec une calculatrice.
## Cours : 6. Es-tu capable ?
- **C'est quoi** l'opérateur `%` ?
- **Crée** un calcul qui partage une addition entre amis et donne ce qui reste.
# Jour 21
## Cours : 1. C'est quoi, une condition ?
Une question à réponse oui ou non qui décide **quel code s'exécute**.
## Cours : 2. Quand l'utiliser
Dès que ta phrase contient « **si** » : si le stock est vide, si le mot de passe est trop court, sinon…
## Cours : 3. La chaîne if, else if, else
```js
const stock = 3;
if (stock === 0) {
  console.log("Rupture");
} else if (stock < 5) {
  console.log("Bientôt fini");
} else {
  console.log("En stock");
}
```
- Les tests se font **dans l'ordre**.
- **Un seul** bloc s'exécute : le premier vrai.
- `else` prend tous les autres cas, quand rien n'était vrai avant.
## Cours : 4. Le piège du =
`if (x = 5)` ne compare pas : il **range 5 dans x**, et la condition est vraie. Pour comparer, écris `===`.
## Cours : 5. Un problème résolu
**Problème :** « Une température : refuser l'impossible, puis classer. »

On traite d'abord les valeurs **invalides**, puis du seuil le plus haut au plus bas. Sinon un grand nombre s'arrêterait au premier petit seuil.
## Cours : 6. Comment aborder l'exercice
1. Écris les quatre cas sur papier.
2. Commence par la note invalide (deux bornes).
3. Puis le seuil le plus haut, puis le suivant, puis `else`.
4. Essaie -1, 25, 17, 12 et 5.
## Cours : 7. Es-tu capable ?
- **C'est quoi** le rôle de `else` ?
- **Crée** un programme qui dit si l'on est mineur, adulte ou senior.
# Jour 22
## Cours : 1. Comparer
| Signe | Sens |
| === | Identique (valeur et type) |
| !== | Différent |
| > >= < <= | Ordre |

Préfère `===` à `==` : il ne convertit rien en cachette.
## Cours : 2. Relier des conditions
| Signe | Se lit | Vrai quand |
| && | et | les deux sont vraies |
| Deux barres verticales | ou | au moins une est vraie |
| ! | non | la condition est fausse |
## Cours : 3. Vrai ou faux sans comparaison
```js
console.log(Boolean(0), Boolean(""), Boolean("0"), Boolean("non"));
```
Résultat : `false false true true`. Un texte non vide, même `"0"`, compte comme **vrai**.
## Cours : 4. Les parenthèses
```js
const inscrit = false, paye = false, invite = true;
console.log((inscrit && paye) || invite);
```
Elles disent ce qui va ensemble : « inscrit **et** payé », **ou bien** invité.
## Cours : 5. Comment aborder l'exercice
1. Traduis la phrase : quelles conditions vont avec « et » ?
2. Entoure ce groupe de parenthèses.
3. Ajoute le « ou ».
4. Teste : mineur avec billet, organisateur sans billet.
## Cours : 6. Es-tu capable ?
- **C'est quoi** la différence entre « et » et « ou » ?
- **Crée** la règle d'une livraison gratuite : plus de 10 000 francs ou client fidèle.
# Jour 23
## Cours : 1. C'est quoi, une boucle ?
Faire **répéter** un travail à l'ordinateur au lieu de copier les lignes.
## Cours : 2. for ou while ?
| Situation | Boucle |
| Tu connais le nombre de tours | for |
| Tu répètes jusqu'à un événement | while |
## Cours : 3. Anatomie de for
```js
for (let i = 0; i < 3; i++) {
  console.log("Tour", i);
}
```
- `let i = 0` : départ.
- `i < 3` : on continue tant que c'est vrai.
- `i++` : on ajoute 1.

Il y a **3** tours : 0, 1, 2. Si la condition reste toujours vraie, la boucle est **infinie**.
## Cours : 4. Additionner dans une boucle
```js
let somme = 0;
for (let n = 1; n <= 5; n++) {
  somme += n;
}
console.log(somme);
```
La variable est créée **avant** la boucle. Dedans, elle repartirait de zéro à chaque tour.
## Cours : 5. Comment aborder l'exercice
1. Table : le compteur va de 1 à 10, affiche le produit.
2. Somme : crée l'accumulateur avant.
3. Ajoute le compteur à chaque tour.
4. Affiche après la boucle.
## Cours : 6. Es-tu capable ?
- **C'est quoi** une boucle infinie ?
- **Crée** un compte à rebours de 10 à 0.
# Jour 24
## Cours : 1. C'est quoi, une fonction ?
Un **bloc de code qui porte un nom**. On l'écrit une fois, on l'utilise autant de fois qu'on veut.
## Cours : 2. Quand en créer une
Quand tu recopies les mêmes lignes, ou quand un morceau fait **une tâche précise** que tu peux nommer.
## Cours : 3. Définir puis appeler
```js
function afficherBienvenue() {
  const texte = "Bienvenue à l'académie";
  console.log(texte);
}
afficherBienvenue();
afficherBienvenue();
```
- `function nom() { }` : la **définition**. Rien ne s'exécute encore.
- `nom();` : l'**appel**. C'est là que le code s'exécute.

La variable `texte` n'existe **que dans** la fonction.
## Cours : 4. Nommer
Commence par un verbe : `afficherMenu`, `calculerTotal`.
## Cours : 5. Comment aborder l'exercice
1. Écris la première fonction avec ses accolades.
2. Écris la seconde.
3. Appelle les deux, dans l'ordre voulu.
## Cours : 6. Es-tu capable ?
- **C'est quoi** la différence entre définir et appeler ?
- **Crée** une fonction qui affiche un reçu de trois lignes et appelle-la deux fois.
# Jour 25
## Cours : 1. Donner et rendre
| Mot | Rôle | Image |
| Paramètre | La case à remplir | Le trou de la recette |
| Argument | La valeur donnée | L'ingrédient |
| return | Le résultat rendu | Le plat servi |
## Cours : 2. Exemple
```js
function surface(largeur, longueur = 1) {
  return largeur * longueur;
}
console.log(surface(3, 4));
console.log(surface(7));
const double = surface(3, 4) * 2;
console.log(double);
```
- `return` rend la valeur et **termine** la fonction.
- `longueur = 1` sert si rien n'est donné.
- Sans `return`, la fonction rend `undefined`.
## Cours : 3. Quand utiliser return
Quand le résultat doit **servir ensuite** : à un autre calcul, à un affichage, à un test.
## Cours : 4. Comment aborder l'exercice
1. Nomme la fonction comme demandé.
2. Déclare deux paramètres, le second avec une valeur par défaut.
3. Retourne le produit, sans l'afficher dans la fonction.
4. Appelle-la avec un puis deux arguments.
## Cours : 5. Es-tu capable ?
- **C'est quoi** un argument ?
- **Crée** une fonction qui retourne le prix après remise.
# Jour 26
## Cours : 1. C'est quoi, un tableau ?
Une **liste ordonnée** de valeurs sous un seul nom. Quand l'utiliser : des notes, des produits, des prénoms.
## Cours : 2. Les gestes de base
```js
const villes = ["Cotonou", "Parakou"];
villes.push("Bohicon");
console.log(villes[0], villes.length);
console.log(villes[villes.length - 1]);
```
Le premier élément est à l'index **0**. `push` ajoute **à la fin**.
## Cours : 3. Parcourir et calculer
```js
const temps = [30, 45, 60];
let cumul = 0;
for (const t of temps) cumul += t;
console.log(cumul / temps.length);
console.log(temps.map(t => t * 2));
```
`map` crée un **nouveau** tableau, chaque valeur transformée ; l'original ne change pas.
## Cours : 4. Comment aborder l'exercice
1. Crée le tableau de notes.
2. Ajoute une note.
3. Additionne avec une boucle.
4. Divise par `length`.
## Cours : 5. Es-tu capable ?
- **C'est quoi** un index ?
- **Crée** une liste de courses, ajoute un article et affiche le dernier.
# Jour 27
## Cours : 1. C'est quoi, un objet ?
La **fiche** d'une chose : des propriétés avec un nom.

```js
const eleve = { nom: "Sena", ville: "Ouidah", age: 19 };
console.log(eleve.ville);
eleve.age = 20;
```
On lit avec un point : `objet.propriete`.
## Cours : 2. Objet ou tableau ?
| Besoin | Choix |
| Plusieurs choses du même genre | Tableau |
| Les détails d'une chose | Objet |
| Plusieurs fiches | Tableau d'objets |
## Cours : 3. Chercher et additionner
```js
const films = [{ titre: "A", duree: 90 }, { titre: "B", duree: 120 }];
const trouve = films.find(f => f.titre === "B");
console.log(trouve.duree, films.find(f => f.titre === "Z"));
console.log(films.reduce((total, f) => total + f.duree, 0));
```
`find` rend le **premier** qui convient, ou `undefined`.
## Cours : 4. JSON
Pour envoyer ou ranger un objet, on le transforme en texte avec `JSON.stringify` ; `JSON.parse` refait la valeur JavaScript.
## Cours : 5. Comment aborder l'exercice
1. Trois objets avec les mêmes propriétés.
2. `find` avec le nom cherché.
3. Additionne les prix avec une boucle ou `reduce`.
## Cours : 6. Es-tu capable ?
- **C'est quoi** une propriété ?
- **Crée** un carnet de trois contacts et retrouve l'un d'eux.
# Jour 28
## Cours : 1. C'est quoi, le DOM ?
La page vue par JavaScript : un **arbre d'éléments** qu'on peut lire, changer, ajouter.
## Cours : 2. Les commandes et leur usage
| Besoin | Commande |
| Un élément | querySelector("#total") |
| Tous les éléments | querySelectorAll("li") |
| Fabriquer | createElement("li") |
| Mettre dans la page | parent.append(element) |

Le `#` vise un id, le `.` une classe.
## Cours : 3. Exemple
```html
<h2 id="titre">Fruits</h2>
<ul id="panier"></ul>
<script>
  for (const fruit of ["Mangue", "Ananas"]) {
    const ligne = document.createElement("li");
    ligne.textContent = fruit;
    document.querySelector("#panier").append(ligne);
  }
  document.querySelector("#titre").textContent = "Mon panier";
</script>
```
Un élément créé **n'est pas visible** tant qu'on ne l'a pas ajouté avec `append`.
## Cours : 4. Comment aborder l'exercice
1. Saisis la liste.
2. Boucle sur le tableau.
3. Crée, remplis, ajoute.
4. Change le titre avec `textContent`.
## Cours : 5. Es-tu capable ?
- **C'est quoi** le DOM ?
- **Crée** une liste de prénoms affichée à partir d'un tableau.
# Jour 29
## Cours : 1. Réagir à la personne
| Événement | Quand |
| click | Un clic |
| input | À chaque frappe |
| submit | Envoi du formulaire |
## Cours : 2. Pourquoi submit ?
Un formulaire s'envoie au clic **et** avec la touche Entrée. Écouter `submit` couvre les deux.
## Cours : 3. Exemple
```html
<form id="avis"><input id="mot"><button>Publier</button></form>
<ul id="mur"></ul>
<script>
  document.querySelector("#avis").addEventListener("submit", e => {
    e.preventDefault();
    const champ = document.querySelector("#mot");
    const texte = champ.value.trim();
    if (!texte) return;
    const li = document.createElement("li");
    li.textContent = texte;
    document.querySelector("#mur").append(li);
    champ.value = "";
  });
</script>
```
- `preventDefault` : pas de rechargement.
- `trim` : enlève les espaces autour.
- `return` : on s'arrête si c'est vide.
## Cours : 4. Comment aborder l'exercice
Fais les quatre gestes dans l'ordre : empêcher, lire et nettoyer, refuser le vide, ajouter puis vider.
## Cours : 5. Es-tu capable ?
- **C'est quoi** `preventDefault` ?
- **Crée** un livre d'or avec un compteur de messages.
# Jour 30
## Cours : 1. Assembler un programme
| Partie | Rôle |
| Lecture | Prendre les saisies |
| Logique | Calculer |
| Affichage | Montrer le résultat ou l'erreur |

Séparer la logique permet de la **tester seule**.
## Cours : 2. La fonction de calcul d'un autre problème
```js
function moyennePonderee(note, coef) {
  if (!Number.isFinite(note) || coef <= 0) return "Saisie invalide";
  return note * coef;
}
console.log(moyennePonderee(12, 2), moyennePonderee(12, 0));
```
Attention : `Number("")` vaut **0**, pas une erreur. Vérifie que le champ n'est pas vide avant de convertir.
## Cours : 3. Quand ça ne marche pas
1. Reproduis la faute.
2. Lis le message et la ligne.
3. Affiche les valeurs.
4. Corrige une chose à la fois.
## Cours : 4. Comment aborder l'exercice
1. Écris la logique des quatre opérations.
2. Pense à la division par zéro et au champ vide.
3. Branche ensuite la page.
4. Essaie chaque bouton et chaque erreur.
## Cours : 5. Es-tu capable ?
- **C'est quoi** l'intérêt de séparer calcul et affichage ?
- **Crée** un convertisseur de minutes en heures avec message d'erreur.
