# Jour 17
## Cours : Pourquoi on a besoin de variables
Un programme manipule sans cesse des informations : un prénom, un prix, un score, une réponse tapée par une personne. Pour s'en resservir plus loin, il doit les **garder quelque part** et pouvoir les retrouver.

Imagine une boutique. Le prix d'un sac de riz est écrit à dix endroits dans ton programme. Le prix change : tu dois corriger les dix endroits, et si tu en oublies un, la boutique se trompe.

Avec une variable, tu écris le prix **une seule fois**, tu lui donnes un nom, puis tu utilises ce nom partout :

```js
const prixRiz = 18000;

console.log(prixRiz);      // 18000
console.log(prixRiz * 2);  // 36000
console.log(prixRiz * 5);  // 90000
```

Le jour où le prix change, tu corriges la première ligne, et tout le reste suit.

> Une variable, c'est un **nom** que tu donnes à une **valeur** pour la réutiliser.
## Cours : Créer une variable, mot par mot
Pense à une boîte avec une étiquette : l'étiquette est le nom, le contenu est la valeur. Créer une variable, c'est préparer la boîte, coller l'étiquette et ranger quelque chose dedans.

```js
const prenom = "Awa";
```

Lisons cette ligne morceau par morceau :

- `const` : le mot qui dit à JavaScript « je crée une nouvelle variable » ;
- `prenom` : le nom que tu as choisi, ton étiquette ;
- `=` : « range ce qui est à droite dans le nom qui est à gauche » ;
- `"Awa"` : la valeur rangée. Les guillemets disent que c'est un texte ;
- `;` : la fin de l'instruction.

### Les guillemets changent tout

```js
const prenom = "Awa";

console.log(prenom);    // affiche : Awa
console.log("prenom");  // affiche : prenom
```

Sans guillemets, JavaScript ouvre la boîte et montre son contenu. Avec guillemets, il recopie simplement les lettres. C'est l'une des confusions les plus fréquentes au début.

### Le signe = ne veut pas dire « est égal à »

En mathématiques, `=` affirme que deux choses sont égales. En JavaScript, `=` est un **ordre** : « range ».

L'ordinateur calcule **d'abord la droite**, puis range le résultat à gauche :

```js
const total = 2000 + 500;
console.log(total);  // 2500
```

La boîte `total` ne contient pas `2000 + 500`. Elle contient `2500`.
## Cours : const ou let ?
Il existe deux mots principaux pour créer une variable. La question à te poser est simple : **est-ce que je vais changer ce contenu plus tard ?**

### const : le contenu ne sera pas remplacé

```js
const pays = "Bénin";
pays = "Togo";  // erreur !
```

La deuxième ligne provoque `TypeError: Assignment to constant variable.` Tu as demandé une boîte que l'on ne remplit qu'une fois, et JavaScript fait respecter ta demande.

C'est une protection : si une valeur ne doit pas changer, personne ne peut la modifier par accident.

### let : le contenu peut changer

```js
let score = 0;
console.log(score);  // 0

score = 10;
console.log(score);  // 10
```

Regarde bien la quatrième ligne : il n'y a **pas** de `let` devant `score`. Le mot `let` sert à **créer** la boîte, une seule fois. Ensuite, on écrit seulement le nom pour changer le contenu.

### Comment choisir

- Écris `const` par défaut.
- Passe à `let` seulement quand la valeur doit changer : un score, un compteur, un total qui grandit.
- Évite `var` : c'est l'ancienne façon de faire. Tu la verras dans de vieux codes, mais elle a des comportements surprenants.
## Cours : Faire évoluer une valeur
Cette ligne surprend presque tout le monde la première fois :

```js
let points = 5;
points = points + 10;
console.log(points);  // 15
```

En mathématiques, `points = points + 10` serait impossible. En JavaScript, c'est un ordre en deux temps :

1. Calculer la droite : prendre l'ancien contenu de `points` (5) et ajouter 10, ce qui donne 15.
2. Ranger ce résultat dans `points`. L'ancien 5 est remplacé.

### Suivre le programme ligne par ligne

Le navigateur lit de haut en bas. Pour comprendre un code, fais comme lui : note ce que contient la boîte après chaque ligne.

```js
let argent = 1000;        // argent contient 1000
argent = argent - 300;    // argent contient 700
argent = argent + 50;     // argent contient 750
argent = argent * 2;      // argent contient 1500
console.log(argent);      // affiche 1500
```

Quand un résultat t'étonne, refais ce suivi sur une feuille. Tu trouveras la ligne qui ne fait pas ce que tu pensais.

### Les raccourcis

```js
let stock = 20;
stock += 5;   // comme stock = stock + 5, donc 25
stock -= 3;   // comme stock = stock - 3, donc 22
stock++;      // ajoute 1, donc 23
console.log(stock);
```
## Cours : Bien nommer ses variables
L'ordinateur accepte presque n'importe quel nom. Mais **toi**, tu reliras ton code dans une semaine. Compare :

```js
const a = 250;
const b = 4;
const c = a * b;
```

```js
const prixCahier = 250;
const quantite = 4;
const montantAPayer = prixCahier * quantite;
```

Les deux font le même calcul. Seul le second se comprend sans explication.

### Les règles obligatoires

- Pas d'espace : `prix total` est refusé.
- Pas de chiffre au début : `2eleve` est refusé, `eleve2` est accepté.
- Pas de tiret : `prix-total` serait lu comme une soustraction.
- Pas de mot réservé du langage, comme `const`, `let` ou `if`.

### Les bonnes habitudes

- Écris en **camelCase** : le premier mot en minuscules, puis une majuscule à chaque nouveau mot, comme `nombreEleves`.
- Évite les accents : `age` plutôt que `âge`.
- Attention aux majuscules : `total` et `Total` sont **deux variables différentes**.
## Cours : Mettre une variable dans un texte
Tu veux afficher « Bravo Awa, tu as 15 points. » avec un prénom et un score rangés dans des variables.

### Première façon : coller les morceaux avec +

```js
const prenom = "Awa";
const points = 15;

console.log("Bravo " + prenom + ", tu as " + points + " points.");
```

Cela fonctionne, mais on oublie facilement un espace ou un guillemet.

### Deuxième façon, plus claire : les accents graves

```js
const prenom = "Awa";
const points = 15;

console.log(`Bravo ${prenom}, tu as ${points} points.`);
```

- Le texte est entouré d'**accents graves**, pas de guillemets.
- `${prenom}` veut dire : « mets ici le contenu de `prenom` ».
- Sur un clavier français : **AltGr + 7**. Sur téléphone : ouvre les symboles et garde le doigt sur l'apostrophe.

Entre les accolades, tu peux même faire un calcul :

```js
const prix = 500;
console.log(`Pour 3 articles : ${prix * 3} FCFA`);  // Pour 3 articles : 1500 FCFA
```

Si tu utilises des guillemets ordinaires, `${prix}` s'affiche tel quel, sans être remplacé.
## Cours : Un exemple complet, expliqué
Voici un petit programme qui suit la caisse d'une vendeuse. Lis d'abord le code, essaie de deviner les deux messages, puis vérifie avec les explications.

```js
const vendeuse = "Afi";
const prixBeignet = 100;
let beignetsVendus = 0;

beignetsVendus = beignetsVendus + 12;
beignetsVendus = beignetsVendus + 8;

const recette = beignetsVendus * prixBeignet;

console.log(`Vendeuse : ${vendeuse}`);
console.log(`${beignetsVendus} beignets vendus, soit ${recette} FCFA`);
```

Ce qui se passe, dans l'ordre :

1. `vendeuse` et `prixBeignet` ne changeront pas : ce sont des `const`.
2. `beignetsVendus` commence à 0 et va augmenter : c'est un `let`.
3. Après la première vente, la boîte contient 12. Après la deuxième, 20.
4. `recette` calcule 20 × 100 et garde 2000.
5. Les deux messages affichés sont `Vendeuse : Afi` puis `20 beignets vendus, soit 2000 FCFA`.

Remarque l'ordre des lignes : `recette` est calculée **après** les ventes. Placée avant, elle vaudrait 0, car JavaScript calcule avec le contenu du moment et ne revient pas en arrière.
## Cours : À retenir
- Une variable est un nom donné à une valeur, pour la réutiliser.
- `const` par défaut, `let` si la valeur va changer.
- On écrit `const` ou `let` seulement à la création, jamais pour modifier.
- `=` range la valeur de droite dans le nom de gauche.
- `prenom` donne le contenu, `"prenom"` donne les lettres.
- Des noms clairs en camelCase, par exemple `prixTotal`.
- Pour glisser une variable dans un texte : accents graves et `${...}`.
## Erreur : TypeError: Assignment to constant variable.
Tu essaies de donner une nouvelle valeur à une variable créée avec `const`.

```js
const total = 0;
total = total + 500;
```
=> Si la valeur doit changer, remplace `const` par `let` sur la ligne de **création** (la première), pas sur la ligne qui modifie.
## Erreur : SyntaxError: Identifier 'age' has already been declared
Tu as créé deux fois la même variable, en répétant `let` ou `const`.

```js
let age = 20;
let age = 21;
```
=> Garde `let` sur la première ligne seulement, puis écris `age = 21;` pour changer la valeur.
## Erreur : ReferenceError: nom is not defined
JavaScript ne trouve aucune variable portant ce nom. Causes fréquentes : une faute de frappe, une majuscule en trop, des guillemets oubliés autour d'un texte, ou une variable utilisée sans avoir été créée.

```js
const prenom = Awa;
```

Ici, sans guillemets, `Awa` est pris pour le nom d'une variable.
=> Vérifie l'orthographe exacte du nom, et mets les textes entre guillemets : `const prenom = "Awa";`.
## Erreur : La page affiche ${prenom} au lieu du prénom
Le texte est entouré de guillemets ou d'apostrophes au lieu d'accents graves. Le remplacement n'a pas lieu.
=> Remplace les guillemets du début et de la fin par des accents graves (AltGr + 7).

# Jour 42
## Cours : Lire un fichier sans perdre le contrôle de son contenu
La lecture d'un fichier se fait en trois étapes : ouvrir le fichier, lire son contenu, puis fermer le fichier. En Python, `with open(...) as fichier` regroupe ces étapes et ferme automatiquement le fichier à la sortie du bloc, même si une exception survient. C'est plus fiable que d'appeler `open()` puis d'espérer ne pas oublier `close()`.

```python
with open("notes.txt", "r", encoding="utf-8") as fichier:
    contenu = fichier.read()

print(contenu)
```

`"r"` signifie lecture. `encoding="utf-8"` précise comment interpréter les caractères, notamment les accents. `read()` lit tout le contenu ; `readline()` lit une ligne ; `readlines()` renvoie une liste de lignes. Pour un gros fichier, parcourir directement `for ligne in fichier` évite de tout charger en mémoire.
## Cours : Écrire sans effacer par accident
Les modes d'ouverture n'ont pas le même effet. `"w"` crée le fichier ou remplace entièrement son contenu ; `"a"` ajoute à la fin ; `"x"` crée un nouveau fichier et échoue s'il existe déjà. Cette différence est importante : ouvrir un fichier en mode `"w"` peut effacer les anciennes données avant même que la première instruction d'écriture soit exécutée.

```python
with open("journal.txt", "a", encoding="utf-8") as fichier:
    fichier.write("Nouvelle activité\n")
```

Le caractère `\n` provoque un retour à la ligne. Si Python indique `FileNotFoundError`, vérifie le dossier courant, le chemin et l'orthographe du nom. Si le fichier est créé au mauvais endroit, affiche le dossier courant avec `os.getcwd()` pour comprendre où le programme travaille.

# Jour 43
## Cours : Comprendre le trajet d'une exception
Une exception n'est pas un message aléatoire : elle signale qu'une instruction n'a pas pu être exécutée normalement. Le programme s'arrête à cet endroit si aucune partie ne prend l'erreur en charge. Dans `try`, place uniquement les instructions qui peuvent réellement échouer. Dans `except`, indique le type d'erreur attendu et la réaction à adopter.

```python
try:
    quantite = int(input("Quantité : "))
except ValueError:
    print("La quantité doit être un nombre entier.")
else:
    print("Quantité reçue :", quantite)
```

`else` s'exécute seulement si aucune exception n'a été levée dans le `try`. Cela permet de séparer le traitement réussi de la gestion de l'erreur.
## Cours : Ne pas cacher les problèmes
Un `except:` trop large peut masquer une faute de programmation. Par exemple, si une variable est mal orthographiée, un bloc qui attrape toutes les erreurs risque de donner un message qui parle à tort d'une saisie invalide. Intercepte l'exception précise, comme `ValueError` pour une conversion impossible ou `FileNotFoundError` pour un fichier absent. Si tu ne sais pas encore comment corriger une erreur, laisse-la apparaître pendant le développement : sa trace est une information utile.

# Jour 44
## Cours : Lire un traceback du bas vers le haut
Quand Python affiche un `Traceback`, la dernière ligne donne généralement le type et le message de l'erreur. Les lignes au-dessus indiquent les appels qui ont conduit à l'instruction fautive. Repère le nom du fichier et le numéro de ligne, puis ouvre cette ligne dans l'éditeur. Une `NameError` signale un nom inconnu ; une `TypeError` une opération incompatible ; une `IndexError` un indice de liste inexistant.

Ne commence pas par modifier la première ligne affichée. Commence par comprendre la dernière instruction qui a échoué et remonte le chemin d'exécution.
## Cours : Utiliser print comme instrument de diagnostic
Pendant le débogage, affiche temporairement les valeurs importantes : `print("prix =", repr(prix), type(prix))`. `repr()` rend visibles certains caractères difficiles à remarquer, comme les espaces en début ou en fin de chaîne ; `type()` révèle le type réel. Compare ce que tu pensais avoir avec ce que le programme contient vraiment. Change une seule chose à la fois, relance le scénario et vérifie si le comportement attendu est revenu.

# Jour 45
## Cours : Concevoir les données d'un gestionnaire de contacts
Avant d'écrire les fonctions, décide de la forme d'un contact. Par exemple : `{"nom": "Awa", "telephone": "97000000", "email": "awa@example.com"}`. Un contact est un dictionnaire parce que chaque information possède un nom. La collection de contacts peut être une liste de dictionnaires, car elle contient plusieurs contacts que l'on souhaite parcourir.

Écris ensuite les actions attendues : ajouter, afficher, rechercher et quitter. Chaque action doit être compréhensible pour la personne qui utilise le programme.
## Cours : Séparer les actions en fonctions
Une fonction `ajouter_contact(contacts)` peut demander les informations et ajouter un dictionnaire à la liste. Une fonction `afficher_contacts(contacts)` parcourt la liste et présente chaque contact. Une fonction `rechercher_contact(contacts, nom_recherche)` compare le nom demandé aux noms enregistrés. Cette séparation évite de mélanger toutes les opérations dans une seule boucle difficile à comprendre.

Teste les cas qui semblent simples mais qui révèlent des oublis : liste vide, nom déjà présent, saisie vide, recherche sans résultat et téléphone contenant des espaces. La première version peut garder les contacts en mémoire ; la sauvegarde dans un fichier viendra ensuite.

# Jour 51
## Cours : Comprendre comment WHERE filtre chaque ligne
Une requête `SELECT` lit les lignes d'une table. `WHERE` examine chaque ligne et ne conserve que celles dont la condition est vraie. Par exemple, `SELECT nom, age FROM membres WHERE age >= 18;` demande les noms et âges des membres qui ont au moins 18 ans. Les autres lignes ne sont pas supprimées : elles sont simplement absentes du résultat de cette requête.

Les opérateurs de comparaison les plus courants sont `=`, `<>`, `>`, `<`, `>=` et `<=`. Pour comparer du texte, utilise des guillemets simples autour de la valeur : `WHERE ville = 'Cotonou'`.
## Cours : Combiner des conditions et traiter NULL
`AND` exige que toutes les conditions reliées soient vraies ; `OR` accepte qu'au moins une le soit. Les parenthèses rendent les intentions plus faciles à lire : `WHERE ville = 'Cotonou' AND (age >= 18 OR statut = 'invité')`. Une valeur `NULL` représente une information absente ou inconnue. On ne la compare pas avec `= NULL` : on écrit `IS NULL` ou `IS NOT NULL`.

Teste toujours une condition avec quelques lignes connues pour vérifier qu'elle sélectionne bien les enregistrements attendus.

# Jour 52
## Cours : Pourquoi l'ordre doit être demandé explicitement
Une table n'est pas une liste triée par défaut. Même si les résultats semblent arriver dans le même ordre à chaque essai, SQL ne garantit pas cet ordre sans `ORDER BY`. `ORDER BY nom ASC` trie les noms dans l'ordre croissant ; `ORDER BY date_creation DESC` place les dates les plus récentes en premier. `ASC` est généralement la valeur par défaut, mais l'écrire peut rendre la requête plus claire.

```sql
SELECT nom, date_creation
FROM membres
ORDER BY date_creation DESC, nom ASC;
```
## Cours : Trier puis limiter
`LIMIT 5` ne signifie pas « les cinq meilleurs » : il signifie « au maximum cinq lignes du résultat ». Pour obtenir les cinq membres les plus récents, combine `ORDER BY date_creation DESC` et `LIMIT 5`. Si tu limites sans trier, tu ne maîtrises pas quelles lignes seront retournées. Pour une pagination, il faut aussi une règle de tri stable, idéalement complétée par une clé unique afin que deux lignes ayant la même date ne changent pas arbitrairement de position.

# Jour 53
## Cours : UPDATE et DELETE peuvent toucher plusieurs lignes
`UPDATE` modifie les lignes d'une table ; `DELETE` les retire. La clause `WHERE` est donc essentielle. `UPDATE membres SET ville = 'Cotonou' WHERE id = 4;` modifie uniquement le membre dont l'identifiant vaut 4. Sans `WHERE`, la commande UPDATE applique la modification à toutes les lignes. Sans `WHERE`, DELETE supprime toutes les lignes de la table.

Avant d'exécuter une commande destructive, lance un `SELECT` avec exactement la même condition et vérifie les lignes qui seront concernées.
## Cours : Utiliser une transaction pour les opérations liées
Une transaction permet de regrouper plusieurs modifications qui doivent être validées ensemble. `BEGIN` commence la transaction, `COMMIT` confirme les changements et `ROLLBACK` annule les changements non validés. Imagine un transfert : retirer une somme d'un compte et l'ajouter à un autre doivent réussir ensemble. Si une étape échoue, la transaction évite de conserver un état partiellement modifié. Les détails de syntaxe peuvent varier selon le moteur SQL utilisé.

# Jour 54
## Cours : Clé primaire et clé étrangère, deux rôles différents
La clé primaire identifie une ligne dans sa propre table. Elle est unique et ne peut pas être NULL. La clé étrangère est une colonne qui fait référence à une clé d'une autre table. Dans une table `emprunts`, `membre_id` peut pointer vers `membres.id` et `livre_id` vers `livres.id`. Ces liens empêchent normalement d'enregistrer un emprunt associé à un membre ou à un livre qui n'existe pas.

La clé primaire répond à « quelle ligne est-ce ? » ; la clé étrangère répond à « à quelle autre ligne est-elle liée ? ».
## Cours : Réfléchir à la suppression d'une ligne liée
Que doit-il se passer si l'on supprime un livre qui possède des emprunts ? La base peut interdire la suppression, supprimer les lignes dépendantes ou appliquer une autre règle définie par une action `ON DELETE`. Le choix dépend du besoin métier et de l'historique à conserver. Dans une bibliothèque, supprimer l'historique des emprunts peut être une mauvaise décision ; il vaut parfois mieux archiver le livre ou empêcher sa suppression.

# Jour 55
## Cours : Reconnaître les trois grandes relations
Dans une relation un-à-un, une ligne correspond au maximum à une ligne de l'autre table. Dans une relation un-à-plusieurs, une ligne parent peut être reliée à plusieurs lignes enfants : un auteur et ses livres, par exemple. Dans une relation plusieurs-à-plusieurs, plusieurs lignes de chaque table peuvent être associées entre elles : des livres et des catégories. Cette dernière relation nécessite généralement une table d'association qui contient les deux clés étrangères.
## Cours : Transformer une situation réelle en tables
Pose des questions concrètes avant de créer le schéma : un livre peut-il avoir plusieurs auteurs ? Un membre peut-il avoir plusieurs emprunts ? Un emprunt concerne-t-il un seul livre ou plusieurs ? Les réponses déterminent les relations. Dessine les tables, leurs identifiants et les liens, puis teste ton dessin avec trois ou quatre exemples réels. Si tu ne peux pas représenter un cas courant sans recopier des données ou inventer une colonne, revois le modèle.

# Jour 56
## Cours : Lire une jointure comme une correspondance
Une jointure rapproche les lignes de deux tables à partir d'une condition. Dans `JOIN auteurs ON livres.auteur_id = auteurs.id`, la base associe chaque livre à l'auteur dont l'identifiant correspond à `auteur_id`. Le résultat peut afficher dans une même ligne des informations qui étaient conservées dans des tables séparées.

```sql
SELECT livres.titre, auteurs.nom
FROM livres
JOIN auteurs ON livres.auteur_id = auteurs.id;
```
## Cours : INNER JOIN ou LEFT JOIN ?
`INNER JOIN` ne conserve que les lignes qui ont une correspondance dans les deux tables. `LEFT JOIN` conserve toutes les lignes de la table placée à gauche, même si aucune correspondance n'est trouvée à droite ; les colonnes de droite valent alors `NULL`. Utilise `LEFT JOIN` si tu veux voir aussi les livres dont l'auteur n'est pas renseigné. Le choix dépend de la question à laquelle tu veux répondre.

# Jour 57
## Cours : Comprendre le regroupement avant le calcul
`COUNT`, `SUM`, `AVG`, `MIN` et `MAX` résument des valeurs. `GROUP BY auteur_id` rassemble les lignes qui partagent le même auteur, puis `COUNT(*)` compte les livres dans chaque groupe. Le résultat n'est donc plus une ligne par livre : il devient une ligne par auteur présent dans les données.

```sql
SELECT auteur_id, COUNT(*) AS nombre_livres
FROM livres
GROUP BY auteur_id;
```
## Cours : WHERE filtre les lignes, HAVING filtre les groupes
`WHERE` intervient avant le regroupement : il retire des lignes qui ne répondent pas au critère. `HAVING` intervient après le regroupement et peut tester le résultat d'un calcul, par exemple `HAVING COUNT(*) >= 3`. Pour trouver les auteurs ayant au moins trois livres publiés après 2000, filtre d'abord les lignes avec WHERE, puis regroupe et filtre les groupes avec HAVING.

# Jour 58
## Cours : Modéliser livres, membres et emprunts
Dans une bibliothèque, un livre, un membre et un emprunt ne représentent pas la même chose. Le livre décrit un ouvrage ; le membre décrit une personne inscrite ; l'emprunt décrit une opération qui relie un membre à un livre pendant une période. La date de retour appartient à l'emprunt, pas au livre, car un même livre peut être emprunté plusieurs fois à des dates différentes.
## Cours : Vérifier le modèle avec des scénarios
Vérifie que ton modèle sait représenter un livre jamais emprunté, un membre qui emprunte plusieurs livres et un livre emprunté de nouveau après son retour. Prévois comment reconnaître un emprunt en cours et un emprunt terminé. Ensuite, écris des requêtes qui répondent à des questions concrètes : quels livres sont actuellement empruntés ? Quels membres ont un retard ? Un modèle est utile lorsqu'il permet de répondre aux questions du métier sans perdre l'historique.

# Jour 59
## Cours : Décrire le besoin avant de choisir la technologie
Une application commence par un problème rencontré par une personne. Demande-toi qui utilise le service, quelle tâche cette personne veut accomplir et ce qui rend cette tâche difficile aujourd'hui. « Faire une application de contacts » est une idée générale ; « permettre à une secrétaire de retrouver le numéro d'un parent en quelques secondes » décrit un usage plus précis. Le besoin guide ensuite les fonctions et les écrans.
## Cours : Définir une première version raisonnable
Liste les fonctions indispensables et celles qui peuvent attendre. Une première version d'un gestionnaire peut permettre d'ajouter, de consulter et de rechercher des contacts. Les statistiques, les notifications et l'import automatique peuvent être reportés. Cette limitation n'est pas un manque d'ambition : elle permet de terminer, tester et améliorer une première version qui fonctionne réellement.

# Jour 60
## Cours : Le cahier des charges et la maquette ne répondent pas à la même question
Le cahier des charges explique ce que l'application doit permettre de faire. La maquette montre comment les utilisateurs vont accéder à ces fonctions à l'écran. Sur papier, dessine le titre, les champs, les boutons, la navigation et la zone de résultat. Ne cherche pas encore à choisir les couleurs parfaites : vérifie d'abord que la personne comprend où commencer et comment terminer son action.
## Cours : Dessiner les états qui ne sont pas visibles au premier regard
Prévois un écran sans données, un message de succès, un message d'erreur, un état de chargement et une recherche sans résultat. Ces situations font partie du fonctionnement normal d'une application. Si elles ne sont pas pensées, l'équipe risque de les improviser à la fin. Une maquette complète décrit donc le parcours heureux, mais aussi ce que l'utilisateur voit lorsque quelque chose manque ou échoue.

# Jour 67
## Cours : Une donnée venant du navigateur n'est jamais une preuve de confiance
Un utilisateur peut modifier le HTML, désactiver JavaScript ou envoyer directement une requête au serveur. Une validation dans le navigateur est utile pour guider la saisie, mais elle ne protège pas à elle seule l'application. Le serveur doit vérifier les données reçues : présence, type, longueur, format et autorisations. Il doit également vérifier que la personne connectée a le droit d'effectuer l'action demandée sur la ressource concernée.
## Cours : Protéger les secrets et éviter les injections
Ne place pas une clé privée ou un mot de passe de base de données dans un script envoyé au navigateur. Les secrets doivent rester côté serveur, dans une configuration protégée. Pour afficher une saisie, préfère `textContent` à `innerHTML`. Pour SQL, utilise des requêtes paramétrées plutôt que de coller directement le texte de l'utilisateur dans la requête. Ces habitudes réduisent les risques d'injection et évitent d'exposer des informations confidentielles.

# Jour 68
## Cours : Un test décrit un scénario et un résultat attendu
Un test manuel doit préciser l'état de départ, l'action effectuée et le résultat attendu. Pour un formulaire, teste une saisie correcte, un champ vide, un format incorrect et une valeur trop longue. Pour une recherche, teste un résultat trouvé, aucun résultat et plusieurs résultats. Un test est utile même s'il échoue : il révèle un écart entre le comportement actuel et le comportement attendu.
## Cours : Documenter un défaut pour pouvoir le reproduire
Quand tu trouves un bug, note les étapes exactes, les données utilisées, le résultat observé et le résultat attendu. Ajoute si possible le navigateur ou l'environnement concerné. Après correction, répète exactement le même scénario, puis vérifie les fonctionnalités proches. Cette dernière vérification évite qu'une correction règle un problème tout en en créant un autre : c'est le principe du test de régression.

# Jour 69
## Cours : Comprendre les trois étapes d'un commit
Git distingue les fichiers modifiés, les changements préparés et les changements enregistrés. `git status` montre l'état du dépôt. `git add fichier.js` place les changements de ce fichier dans la zone de préparation. `git commit -m "Ajouter la recherche"` enregistre un instantané de ce qui a été préparé. Si tu modifies ensuite le fichier, cette nouvelle modification ne fait pas partie du commit précédent.
## Cours : Relire ce qui sera enregistré
Avant un commit, utilise `git diff` pour examiner les modifications et `git status` pour vérifier les fichiers préparés. Un message utile décrit l'intention du changement : « Corriger la validation du formulaire » est plus informatif que « mise à jour ». Un commit devrait regrouper des changements cohérents, afin qu'une autre personne puisse comprendre l'historique et retrouver plus facilement l'origine d'une régression.

# Jour 70
## Cours : Une branche isole un travail
Une branche permet de développer une fonctionnalité ou de corriger un défaut sans mélanger immédiatement ce travail avec la branche principale. `git switch -c ajout-recherche` crée une branche et s'y déplace. Les commits réalisés sur cette branche construisent l'historique de cette évolution. Quand le travail est prêt et vérifié, on peut le fusionner dans la branche principale.
## Cours : Comprendre et résoudre un conflit
Un conflit apparaît lorsque Git ne peut pas combiner automatiquement deux modifications concurrentes. Ouvre le fichier concerné et repère les marqueurs `<<<<<<<`, `=======` et `>>>>>>>`. Ils délimitent les versions à comparer. Décide du contenu final, supprime les marqueurs, enregistre le fichier, puis teste le projet. Enfin, marque le fichier comme résolu avec `git add`. Ne supprime pas un bloc sans comprendre ce qu'il apporte.

# Jour 71
## Cours : Tester une mise en page à plusieurs largeurs
Une page responsive adapte sa disposition à la largeur disponible. Commence par vérifier la page sur un écran étroit : les textes doivent rester lisibles, les boutons accessibles et les contenus ne doivent pas déborder horizontalement. Utilise des largeurs flexibles et des images qui respectent leur conteneur. Une media query permet de modifier la disposition lorsque la largeur passe un seuil.

```css
img { max-width: 100%; height: auto; }
@media (max-width: 600px) {
  .colonnes { display: block; }
}
```
## Cours : L'accessibilité fait partie du fonctionnement
Une interface doit être utilisable au clavier et compréhensible par les technologies d'assistance. Utilise un bouton pour déclencher une action, un lien pour naviguer et un label pour nommer un champ. Vérifie que Tab atteint les commandes dans un ordre logique et que le focus reste visible. Une erreur ne doit pas être signalée uniquement par une couleur : ajoute un texte qui explique le problème.

# Jour 72
## Cours : Déboguer dans un ordre précis
Commence par reproduire le problème, puis note ce que tu attendais et ce que tu observes. Repère la première erreur dans la console : les erreurs suivantes peuvent être des conséquences. Inspecte les valeurs importantes et vérifie les hypothèses une par une. Dans les outils du navigateur, un point d'arrêt suspend l'exécution pour examiner les variables et avancer instruction par instruction.
## Cours : Réduire le problème avant de corriger
Si beaucoup de code est impliqué, désactive temporairement les parties qui ne sont pas nécessaires ou construis un exemple minimal qui reproduit le défaut. Change une seule chose à la fois et rejoue le même scénario. Cette méthode permet de relier une correction à son effet. Une fois le problème résolu, retire les affichages de diagnostic temporaires et ajoute un test ou une vérification qui évitera de le réintroduire.

# Jour 73
## Cours : Construire une tranche fonctionnelle
Pour le gestionnaire de contacts, commence par afficher un formulaire et une liste vide. Ajoute ensuite la création d'un contact, puis l'affichage de la liste, puis la recherche et la suppression. Cette progression permet de tester chaque fonctionnalité au moment où elle est créée. Définis une forme stable pour un contact, par exemple `{ id, nom, telephone, email }`, et utilise les mêmes propriétés dans toutes les fonctions.
## Cours : Mettre à jour les données puis l'affichage
Lorsqu'un formulaire est envoyé, lis les champs, vérifie-les, crée un objet et ajoute-le à la collection de contacts. Ensuite, actualise l'affichage à partir de cette collection. Si tu modifies seulement le texte visible sans modifier les données, le contact risque de disparaître au prochain rendu. Teste les doublons, les champs vides, la recherche sans résultat et la suppression d'un élément absent.

# Jour 74
## Cours : Relire un changement avec des critères
Une revue de code vérifie que le changement répond au besoin, qu'il est lisible, qu'il ne crée pas de faille et qu'il traite les cas attendus. Commence par le comportement : le code fait-il ce qui est demandé ? Ensuite, regarde les noms, les répétitions, les fonctions trop longues et les erreurs possibles. Une revue n'est pas une compétition de style ; chaque remarque doit aider à rendre le projet plus fiable ou plus facile à maintenir.
## Cours : Refactoriser sans modifier le comportement
La refactorisation améliore l'organisation interne sans changer ce que l'utilisateur observe. Extrais une fonction, renomme une variable ou supprime une répétition, puis relance les tests. Si tu modifies en même temps la logique métier et l'organisation, tu risques de ne plus savoir quelle modification a introduit une régression. Un code plus court n'est pas automatiquement meilleur : la clarté reste le critère principal.

# Jour 75
## Cours : Préparer l'application pour son environnement réel
Une application qui fonctionne sur ton ordinateur n'est pas forcément prête à être livrée. Vérifie les dépendances, les fichiers nécessaires, les variables de configuration, les permissions et les chemins. Retire les données de test et les messages de diagnostic qui ne doivent pas être visibles. Les secrets ne doivent pas être intégrés au code ni publiés dans le dépôt. Rédige une procédure d'installation et de démarrage que quelqu'un d'autre peut suivre.
## Cours : Faire une vérification de livraison
Rejoue le parcours principal depuis un état propre, puis teste les erreurs courantes et les petits écrans. Vérifie les liens, les formulaires, les messages de retour et la persistance des données. Si une limite connue subsiste, indique-la honnêtement dans la documentation. Une livraison réussie ne se mesure pas au fait que le serveur démarre, mais à la capacité d'un utilisateur à accomplir les tâches prévues.

# Jour 83
## Cours : Valider les données avant de les utiliser
La validation vérifie qu'une donnée respecte les règles du projet. Selon le champ, on peut vérifier qu'il n'est pas vide, qu'il a le bon type, qu'il respecte une longueur ou qu'il appartient à une plage autorisée. Un prix peut devoir être numérique et positif ; une adresse électronique doit respecter un format attendu. Les règles doivent venir du besoin métier et être appliquées côté serveur, même si le navigateur propose aussi une première vérification.
## Cours : Distinguer validation, normalisation et sécurité
Valider signifie accepter ou refuser une donnée. Normaliser signifie la transformer pour la rendre cohérente, par exemple retirer les espaces autour d'un nom. Sécuriser signifie empêcher qu'elle soit interprétée comme du code ou utilisée sans autorisation. Ces actions ne sont pas interchangeables : nettoyer une chaîne ne suffit pas à empêcher une injection SQL, et une validation côté navigateur ne remplace pas un contrôle côté serveur.

# Jour 84
## Cours : Identifier les entités et leurs relations
Avant de créer les tables, liste les objets dont l'application doit garder la trace. Pour un suivi de membres, on peut avoir les membres, les cotisations et les paiements. Si un membre effectue plusieurs paiements au fil du temps, chaque paiement doit être représenté séparément afin de conserver l'historique. Une donnée doit être rangée là où elle décrit réellement l'objet ou l'événement concerné.
## Cours : Tester le modèle avec des exemples concrets
Définis une clé primaire pour identifier chaque ligne et des clés étrangères pour relier les tables. Ensuite, imagine un membre sans paiement, un membre avec plusieurs paiements et un paiement associé à un membre inexistant. Le modèle doit permettre les situations normales et refuser les relations incohérentes. Ce test mental aide à détecter les colonnes manquantes et les relations mal choisies avant d'écrire toutes les requêtes.

# Jour 85
## Cours : Comprendre le trajet d'une donnée
Dans une application connectée, le navigateur envoie une demande au serveur. Le serveur vérifie l'identité et les droits, valide les données, communique avec la base puis renvoie une réponse. Le navigateur actualise ensuite l'interface. Les identifiants de connexion à la base restent côté serveur : les placer dans le JavaScript public donnerait ces secrets à toute personne qui visite le site.
## Cours : N'annoncer le succès qu'après confirmation
Quand une personne enregistre un formulaire, ne montre pas immédiatement « Enregistré » avant d'avoir reçu la réponse du serveur. Pendant l'attente, indique que l'opération est en cours. Si elle réussit, affiche la confirmation ; si elle échoue, explique ce qui s'est passé et conserve les champs utiles pour permettre une nouvelle tentative. Teste également ce qui arrive si la connexion est interrompue.

# Jour 86
## Cours : Donner un message d'erreur qui aide
Un message d'erreur doit expliquer le problème dans des mots compréhensibles et, si possible, indiquer comment le corriger. « Le numéro doit contenir au moins huit chiffres » est plus utile que « Erreur 400 ». Les détails techniques peuvent être enregistrés côté serveur pour le diagnostic, mais ils ne doivent pas exposer les chemins internes, les secrets ou les informations privées.
## Cours : Préserver les données pendant un échec
Si l'enregistrement échoue, conserve les valeurs déjà saisies lorsque c'est possible. Désactive temporairement le bouton pendant une opération afin d'éviter les doubles soumissions, puis réactive-le à la fin. Distingue une erreur de validation d'une panne réseau : l'utilisateur doit corriger une saisie dans le premier cas, mais peut réessayer plus tard dans le second. Vérifie que l'interface revient à un état utilisable après l'erreur.

# Jour 87
## Cours : Construire une recherche prévisible
Avant de coder une recherche, décide quels champs sont concernés : nom, téléphone, catégorie ou date. Détermine aussi si les majuscules et les espaces doivent être ignorés. Une recherche peut comparer une version normalisée de la saisie avec les données, mais ne doit pas supprimer les informations originales. Pour plusieurs filtres, explique si les critères se combinent avec ET (tous doivent correspondre) ou OU (au moins un doit correspondre).
## Cours : Conserver une source de données complète
Ne supprime pas définitivement de la collection les éléments qui ne correspondent pas au filtre courant. Calcule plutôt une liste de résultats à partir de la collection complète. Ainsi, lorsque l'utilisateur efface sa recherche, tous les éléments réapparaissent. Affiche un message clair si aucun résultat n'est trouvé et teste les espaces, les majuscules, les accents et les valeurs manquantes.

# Jour 88
## Cours : Vérifier les critères d'acceptation
Reprends chaque critère défini au début du projet et vérifie-le avec un scénario précis. Teste les parcours normaux, les saisies invalides, les erreurs réseau, les petits écrans et les permissions. Vérifie notamment qu'un utilisateur ne peut pas consulter ou modifier les données d'une autre personne en changeant simplement un identifiant dans une requête. Le contrôle d'autorisation doit être effectué côté serveur.
## Cours : Faire une passe de régression et de sécurité
Après une correction, rejoue les tests déjà réussis pour vérifier qu'ils fonctionnent encore. Contrôle les formulaires, les liens, les messages et la sauvegarde des données. Retire les secrets et les comptes de test, vérifie les dépendances et évite de journaliser des informations sensibles. Note les limites restantes et les décisions prises afin que la maintenance puisse continuer après la livraison.

# Jour 89
## Cours : Écrire une documentation qu'une autre personne peut suivre
La documentation doit expliquer le but du projet, ses fonctions, les prérequis, l'installation, la configuration et le démarrage. Écris les étapes dans l'ordre réel et donne des exemples de commandes. Indique les noms des variables d'environnement nécessaires, mais jamais leurs vraies valeurs secrètes. Une personne qui ne connaît pas ton ordinateur doit pouvoir comprendre où placer les fichiers et comment vérifier que l'application fonctionne.
## Cours : Préparer une démonstration sans risque
Choisis un scénario court qui montre le problème résolu : présente le besoin, réalise l'action principale, montre le résultat et explique les choix importants. Prépare des données fictives et vérifie-les avant la présentation. Prévois un plan de secours si la connexion ou le service externe ne fonctionne pas. Ne montre jamais de mot de passe, de jeton ou de donnée personnelle réelle pendant la démonstration.

# Jour 90
## Cours : Présenter le projet comme une solution
Commence par expliquer à qui s'adresse le projet et quel besoin il résout. Présente ensuite les fonctions disponibles et fais une démonstration dans l'ordre du parcours utilisateur. Explique brièvement l'organisation technique : interface, logique, stockage et échanges éventuels avec un serveur. Tu n'as pas besoin de réciter chaque ligne de code ; tu dois montrer que tu comprends les décisions et le fonctionnement global.
## Cours : Faire un bilan utile pour progresser
Présente ce qui fonctionne, les difficultés rencontrées, les corrections apportées et les limites qui restent. Identifie les notions que tu sais maintenant utiliser et celles qui demandent encore de la pratique. Termine par une amélioration réaliste pour une prochaine version. Le bilan permet de transformer le travail accompli en méthode réutilisable pour tes prochains projets.

# Jour 65
## Cours : Vérifier la forme des données reçues
Une réponse JSON n'est pas forcément conforme à ce que ton écran attend. Avant d'utiliser une propriété, vérifie que le niveau précédent existe et que le type est correct. Par exemple, une liste de contacts doit réellement être un tableau avant d'utiliser `forEach`. Une réponse vide, une propriété absente ou un changement de format côté API peuvent expliquer pourquoi une page ne montre rien. Prévois un message de remplacement compréhensible lorsque les données attendues ne sont pas disponibles.

# Jour 77
## Cours : Transformer une idée en critères observables
Un besoin devient exploitable lorsque deux personnes peuvent vérifier de la même manière s'il est satisfait. Remplace « le formulaire doit être facile » par des résultats observables : les champs sont nommés, les champs obligatoires sont signalés, une erreur explique la correction attendue et une confirmation apparaît après un enregistrement réussi. Chaque critère doit décrire ce que l'utilisateur voit ou peut faire, pas une solution technique imposée trop tôt.

# Jour 78
## Cours : Relier chaque écran à une action
Une maquette ne doit pas seulement montrer des rectangles : elle doit expliquer le parcours. Pour chaque bouton, indique ce qu'il déclenche ; pour chaque lien, indique l'écran de destination. Dessine aussi les retours après une action. Si un utilisateur clique sur « Ajouter », que voit-il ensuite ? Si le formulaire est incomplet, où apparaît le message ? Ces questions rendent la maquette directement utile à la programmation.

# Jour 79
## Cours : Sémantique et hiérarchie des titres
Un titre HTML n'est pas choisi uniquement pour sa taille. `h1` désigne le sujet principal de la page, `h2` les grandes parties et `h3` une sous-partie d'un `h2`. Les éléments `header`, `nav`, `main` et `footer` donnent aussi un sens aux zones. Cette organisation aide les lecteurs d'écran à parcourir le document et aide les développeurs à comprendre sa structure. Utilise CSS pour modifier la taille visuelle, pas un mauvais niveau de titre.

# Jour 80
## Cours : Construire une échelle visuelle cohérente
Choisis peu de couleurs et réutilise-les avec constance : une couleur principale pour les actions importantes, une couleur neutre pour les surfaces et des couleurs de statut pour les messages. Définis également quelques espacements et tailles de texte réutilisables. Si chaque bouton, carte et titre possède une valeur différente sans raison, l'interface devient incohérente. Les variables CSS évitent de répéter les mêmes valeurs et rendent les ajustements globaux plus faciles.

# Jour 81
## Cours : Le label et le name n'ont pas le même rôle
`label` explique à l'utilisateur ce qu'il doit saisir et peut être relié au champ avec `for` et `id`. `name` identifie la donnée lors de l'envoi du formulaire. Un champ peut sembler visible et pourtant ne pas être transmis si son attribut `name` manque. Utilise un `id` unique, un `label` explicite et un `name` qui correspond au sens de la donnée, par exemple `telephone` ou `dateNaissance`.
