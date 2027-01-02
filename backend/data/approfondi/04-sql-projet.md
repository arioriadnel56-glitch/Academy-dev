# Jour 46
## Objectif
Comprendre ce qu'est une base de données et pourquoi toute application sérieuse en a une.
## Cours : 1. Pourquoi une base de données ?
Ton téléphone garde tes contacts même éteint. Une boutique sait ce que tu as commandé il y a un an. Ces informations vivent dans une **base de données** : un rangement organisé, durable et interrogeable.

| Rangement | Limite |
| Variable | Disparaît à la fin du programme |
| Fichier texte | Difficile de chercher et de modifier |
| Base de données | Cherche vite, protège les données, sert plusieurs personnes |
## Cours : 2. Le vocabulaire avec une image
Pense à un classeur : la **base** est le classeur, une **table** est un intercalaire, une **ligne** est une fiche, une **colonne** est une case de la fiche.

**SQL** est la langue dans laquelle tu poses des questions à la base.
## Cours : 3. Ta première requête, mot par mot
```sql
CREATE TABLE eleves (id INTEGER PRIMARY KEY, prenom TEXT);
INSERT INTO eleves (prenom) VALUES ('Awa'), ('Koffi');
SELECT * FROM eleves;
```
- `SELECT` : « montre-moi ».
- `*` : « toutes les colonnes ».
- `FROM eleves` : « depuis la table eleves ».
- `;` : fin de l'ordre.
## Cours : 4. Défi
Sans exécuter : combien de lignes et de colonnes affiche la dernière requête ? Écris ta réponse avant de continuer.
## Cours : 5. Corrigé du défi
**2 lignes** (Awa, Koffi) et **2 colonnes** (id, prenom). La colonne `id` s'est numérotée toute seule : 1 puis 2.
# Jour 47
## Objectif
Lire la structure d'une table et choisir les colonnes utiles.
## Cours : 1. Anatomie d'une table
| id | titre | prix |
| 1 | Cahier | 500 |
| 2 | Stylo | 150 |

- Colonnes : `id`, `titre`, `prix`. Chacune a un **nom** et un **type**.
- Lignes : un article chacune.
- Une **valeur** est à la rencontre d'une ligne et d'une colonne.
## Cours : 2. Choisir les colonnes
```sql
CREATE TABLE articles (id INTEGER PRIMARY KEY, titre TEXT, prix INTEGER);
INSERT INTO articles (titre, prix) VALUES ('Cahier', 500), ('Stylo', 150);
SELECT titre, prix FROM articles;
SELECT titre AS article, prix AS prix_en_francs FROM articles;
```
Les colonnes sortent dans l'ordre que tu écris. `AS` donne un autre nom **à l'affichage** seulement.
## Cours : 3. Défi
Écris la requête qui affiche seulement les prix. Puis celle qui affiche le prix avant le titre.
## Cours : 4. Corrigé du défi
`SELECT prix FROM articles;` puis `SELECT prix, titre FROM articles;`
# Jour 48
## Objectif
Créer une table avec des types et des règles.
## Cours : 1. Les types
| Type | Contient | Exemple |
| INTEGER | Nombre entier | 2027 |
| REAL | Nombre à virgule | 12.5 |
| TEXT | Texte entre apostrophes | 'Bonjour' |
## Cours : 2. Les règles (contraintes)
| Règle | Sens |
| PRIMARY KEY | Identifie chaque ligne, jamais en double |
| NOT NULL | Obligatoire |
| UNIQUE | Pas deux fois la même valeur |
| DEFAULT | Valeur si rien n'est donné |
| CHECK | Condition à respecter |

```sql
CREATE TABLE membres (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  age INTEGER CHECK (age >= 10),
  ville TEXT DEFAULT 'Cotonou'
);
INSERT INTO membres (email, age) VALUES ('awa@ex.com', 20);
SELECT * FROM membres;
```
La base **refuse** une donnée qui brise une règle : c'est ta première protection.
## Cours : 3. Défi
Crée une table `films` : `id` clé primaire, `titre` obligatoire, `note` entre 0 et 10.
## Cours : 4. Corrigé du défi
```sql
CREATE TABLE films (
  id INTEGER PRIMARY KEY,
  titre TEXT NOT NULL,
  note INTEGER CHECK (note >= 0 AND note <= 10)
);
```
## Erreur : table already exists
Tu recrées une table qui existe.
=> Utilise un autre nom, ou supprime l'ancienne seulement si tu es sûr de ne plus en avoir besoin.
# Jour 49
## Objectif
Ajouter des lignes sans erreur.
## Cours : 1. Anatomie de INSERT
```sql
CREATE TABLE jeux (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, joueurs INTEGER);
INSERT INTO jeux (nom, joueurs) VALUES ('Awalé', 2);
INSERT INTO jeux (nom, joueurs) VALUES ('Ludo', 4), ('Dames', 2);
SELECT * FROM jeux;
```
- `INSERT INTO jeux` : la table visée.
- `(nom, joueurs)` : les colonnes remplies.
- `VALUES (...)` : les valeurs, **dans le même ordre**.
## Cours : 2. Les apostrophes
Un texte s'écrit entre apostrophes. Pour une apostrophe **dans** le texte, on la double.

```sql
CREATE TABLE phrases (texte TEXT);
INSERT INTO phrases VALUES ('L''école ouvre lundi');
SELECT texte FROM phrases;
```
## Cours : 3. Défi
Ajoute en une seule requête trois jeux de ton choix.
## Cours : 4. Corrigé du défi
`INSERT INTO jeux (nom, joueurs) VALUES ('Échecs', 2), ('Uno', 6), ('Scrabble', 4);`
## Erreur : NOT NULL constraint failed
Une colonne obligatoire n'a reçu aucune valeur.
=> Ajoute la colonne et sa valeur dans l'INSERT.
# Jour 50
## Objectif
Maîtriser SELECT : colonnes, calculs et valeurs uniques.
## Cours : 1. La forme générale
`SELECT colonnes FROM table;`

```sql
CREATE TABLE ventes (produit TEXT, prix INTEGER, quantite INTEGER, ville TEXT);
INSERT INTO ventes VALUES ('Riz', 600, 3, 'Cotonou'), ('Huile', 900, 1, 'Porto-Novo'), ('Riz', 600, 2, 'Cotonou');
SELECT produit, prix * quantite AS total FROM ventes;
SELECT DISTINCT ville FROM ventes;
SELECT COUNT(*) FROM ventes;
```
- On peut **calculer** pendant la lecture : la table ne change pas.
- `DISTINCT` retire les doublons.
- `COUNT(*)` compte les lignes.
## Cours : 2. Défi
Affiche la liste des produits sans doublon, puis le prix de chaque vente augmenté de 100.
## Cours : 3. Corrigé du défi
`SELECT DISTINCT produit FROM ventes;` puis `SELECT produit, prix + 100 FROM ventes;`
# Jour 51
## Objectif
Ne garder que les lignes qui répondent à une condition.
## Cours : 1. WHERE, le filtre
```sql
CREATE TABLE notes (eleve TEXT, matiere TEXT, note INTEGER);
INSERT INTO notes VALUES ('Awa', 'Maths', 15), ('Koffi', 'Maths', 9), ('Awa', 'SVT', 12), ('Sena', 'SVT', 17);
SELECT * FROM notes WHERE note >= 10;
SELECT * FROM notes WHERE matiere = 'Maths' AND note >= 10;
SELECT * FROM notes WHERE eleve = 'Awa' OR eleve = 'Sena';
```
## Cours : 2. Les opérateurs à connaître
| Opérateur | Sens | Exemple |
| = | égal | matiere = 'SVT' |
| <> | différent | eleve <> 'Awa' |
| BETWEEN | entre deux bornes incluses | note BETWEEN 10 AND 15 |
| IN | dans une liste | eleve IN ('Awa', 'Sena') |
| LIKE | ressemble à | eleve LIKE 'A%' |
| IS NULL | valeur absente | note IS NULL |

Dans `LIKE`, `%` remplace n'importe quelle suite de lettres.
## Cours : 3. Défi
1. Les notes entre 12 et 16. 2. Les élèves dont le prénom finit par `a`.
## Cours : 4. Corrigé du défi
`SELECT * FROM notes WHERE note BETWEEN 12 AND 16;` puis `SELECT eleve FROM notes WHERE eleve LIKE '%a';`
## Erreur : La condition avec NULL ne donne rien
`= NULL` n'est jamais vrai.
=> Écris `IS NULL` ou `IS NOT NULL`.
# Jour 52
## Objectif
Classer les résultats et n'en garder que quelques-uns.
## Cours : 1. ORDER BY et LIMIT
```sql
CREATE TABLE scores (joueur TEXT, points INTEGER);
INSERT INTO scores VALUES ('Awa', 80), ('Koffi', 95), ('Sena', 70), ('Bio', 95);
SELECT * FROM scores ORDER BY points DESC;
SELECT * FROM scores ORDER BY points DESC, joueur ASC LIMIT 3;
```
| Mot | Effet |
| ASC | Du plus petit au plus grand (par défaut) |
| DESC | Du plus grand au plus petit |
| LIMIT n | Garde les n premières lignes |

Avec deux critères, le second départage les égalités du premier.
## Cours : 2. L'ordre des mots
`SELECT` → `FROM` → `WHERE` → `ORDER BY` → `LIMIT`. Toujours dans cet ordre.
## Cours : 3. Défi
Qui a le plus petit score ? Une seule ligne doit sortir.
## Cours : 4. Corrigé du défi
`SELECT * FROM scores ORDER BY points ASC LIMIT 1;`
# Jour 53
## Objectif
Modifier et supprimer sans tout détruire.
## Cours : 1. UPDATE
```sql
CREATE TABLE stock (produit TEXT, quantite INTEGER);
INSERT INTO stock VALUES ('Savon', 10), ('Sucre', 0), ('Lait', 4);
UPDATE stock SET quantite = quantite + 5 WHERE produit = 'Savon';
DELETE FROM stock WHERE quantite = 0;
SELECT * FROM stock;
```
## Cours : 2. La règle d'or
Un `UPDATE` ou un `DELETE` **sans WHERE** touche **toutes** les lignes.

1. Écris d'abord un `SELECT` avec la même condition.
2. Vérifie que ce sont les bonnes lignes.
3. Remplace ensuite `SELECT *` par `DELETE`.
4. Relis avec un `SELECT`.
## Cours : 3. Défi
Double la quantité de tous les produits qui en ont moins de 5.
## Cours : 4. Corrigé du défi
`UPDATE stock SET quantite = quantite * 2 WHERE quantite < 5;`
# Jour 54
## Objectif
Relier deux tables avec des clés.
## Cours : 1. Le problème de la répétition
Si chaque commande recopie le nom et l'adresse du client, une correction doit être faite partout. On range le client **une fois**, et la commande garde seulement son numéro.

| Clé | Rôle |
| Primaire | Identifie une ligne dans sa table |
| Étrangère | Pointe vers la clé primaire d'une autre table |
## Cours : 2. Écrire la relation
```sql
PRAGMA foreign_keys = ON;
CREATE TABLE classes (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE etudiants (
  id INTEGER PRIMARY KEY,
  prenom TEXT NOT NULL,
  classe_id INTEGER NOT NULL REFERENCES classes(id)
);
INSERT INTO classes VALUES (1, 'Web');
INSERT INTO etudiants (prenom, classe_id) VALUES ('Awa', 1);
SELECT * FROM etudiants;
```
La base peut alors refuser un étudiant rattaché à une classe qui n'existe pas.
## Cours : 3. Défi
Quelle colonne est la clé étrangère ? Vers quoi pointe-t-elle ?
## Cours : 4. Corrigé du défi
`etudiants.classe_id` pointe vers `classes.id`.
# Jour 55
## Objectif
Reconnaître les trois types de relations.
## Cours : 1. Les trois relations
| Relation | Exemple | Comment la créer |
| Un à un | Une personne, une carte | Clé étrangère unique |
| Un à plusieurs | Un client, des commandes | Clé étrangère du côté « plusieurs » |
| Plusieurs à plusieurs | Des élèves, des cours | Une table de liaison |
## Cours : 2. La table de liaison
```sql
CREATE TABLE apprenants (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE matieres (id INTEGER PRIMARY KEY, titre TEXT);
CREATE TABLE inscriptions (
  apprenant_id INTEGER REFERENCES apprenants(id),
  matiere_id INTEGER REFERENCES matieres(id),
  PRIMARY KEY (apprenant_id, matiere_id)
);
INSERT INTO apprenants VALUES (1, 'Awa');
INSERT INTO matieres VALUES (1, 'SQL'), (2, 'HTML');
INSERT INTO inscriptions VALUES (1, 1), (1, 2);
SELECT COUNT(*) FROM inscriptions WHERE apprenant_id = 1;
```
La clé composée empêche d'inscrire deux fois la même personne au même cours.
## Cours : 3. Défi
Auteurs et livres (un livre a un seul auteur) : quelle relation ?
## Cours : 4. Corrigé du défi
**Un à plusieurs** : la colonne `auteur_id` va dans `livres`.
# Jour 56
## Objectif
Afficher ensemble des données de deux tables.
## Cours : 1. JOIN, pas à pas
```sql
CREATE TABLE auteurs (id INTEGER PRIMARY KEY, nom TEXT);
CREATE TABLE romans (id INTEGER PRIMARY KEY, titre TEXT, auteur_id INTEGER);
INSERT INTO auteurs VALUES (1, 'Bhêly-Quenum'), (2, 'Hazoumé'), (3, 'Inconnu');
INSERT INTO romans (titre, auteur_id) VALUES ('Un piège sans fin', 1), ('Doguicimi', 2);
SELECT romans.titre, auteurs.nom FROM romans JOIN auteurs ON auteurs.id = romans.auteur_id;
SELECT a.nom, r.titre FROM auteurs a LEFT JOIN romans r ON r.auteur_id = a.id;
```
- `JOIN auteurs` : ajoute la seconde table.
- `ON` : dit **comment** les lignes se correspondent.
- `a` et `r` sont des surnoms pour écrire moins.
## Cours : 2. JOIN ou LEFT JOIN ?
| Requête | Garde |
| JOIN | Seulement les lignes qui ont une correspondance |
| LEFT JOIN | Toutes les lignes de la première table, même sans correspondance |
## Erreur : Beaucoup trop de lignes
La condition `ON` est absente ou fausse : chaque ligne est associée à toutes les autres.
=> Relie la clé étrangère à la clé primaire.
# Jour 57
## Objectif
Calculer des résumés par groupe.
## Cours : 1. Les fonctions de calcul
| Fonction | Résultat |
| COUNT | Nombre de lignes |
| SUM | Somme |
| AVG | Moyenne |
| MIN / MAX | Plus petit / plus grand |
## Cours : 2. GROUP BY
```sql
CREATE TABLE depenses (categorie TEXT, montant INTEGER);
INSERT INTO depenses VALUES ('Transport', 500), ('Repas', 1500), ('Transport', 700), ('Repas', 1000), ('Data', 2000);
SELECT categorie, COUNT(*) AS nombre, SUM(montant) AS total FROM depenses GROUP BY categorie ORDER BY total DESC;
SELECT categorie, SUM(montant) AS total FROM depenses GROUP BY categorie HAVING SUM(montant) > 1500;
```
Image : on fait des **tas** par catégorie, puis on calcule sur chaque tas.

- `WHERE` filtre les lignes **avant** de faire les tas.
- `HAVING` filtre les tas **après**.
## Cours : 3. Défi
La dépense moyenne par catégorie.
## Cours : 4. Corrigé du défi
`SELECT categorie, AVG(montant) FROM depenses GROUP BY categorie;`
# Jour 58
## Objectif
Assembler tout le niveau dans un petit projet.
## Cours : 1. La méthode
1. Liste les choses à ranger (des noms : membre, salle, réservation).
2. Une table par chose.
3. Une clé primaire par table.
4. Relie avec des clés étrangères.
5. Ajoute des données d'essai.
6. Écris les questions, puis les requêtes.
## Cours : 2. Exemple complet sur un autre sujet
```sql
CREATE TABLE salles (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE reservations (id INTEGER PRIMARY KEY, salle_id INTEGER REFERENCES salles(id), jour TEXT, rendue INTEGER DEFAULT 0);
INSERT INTO salles VALUES (1, 'Salle A'), (2, 'Salle B');
INSERT INTO reservations (salle_id, jour) VALUES (1, '2027-01-04'), (2, '2027-01-05');
UPDATE reservations SET rendue = 1 WHERE id = 1;
SELECT s.nom, r.jour FROM reservations r JOIN salles s ON s.id = r.salle_id WHERE r.rendue = 0;
```
## Cours : 3. Ta grille de validation
- Chaque table a une clé primaire.
- Aucune information n'est recopiée inutilement.
- Les champs obligatoires sont `NOT NULL`.
- Tu as relu le résultat de chaque requête.
# Jour 59
## Objectif
Penser une application avant de la coder.
## Cours : 1. Partir du problème
Une application n'est utile que si elle règle un problème réel.

| Question | Mauvaise réponse | Bonne réponse |
| Pour qui ? | Tout le monde | Les vendeuses d'un marché |
| Quel problème ? | Gérer des choses | Elles oublient qui leur doit de l'argent |
| Quelle solution ? | Une grosse appli | Un carnet de dettes avec total par client |
## Cours : 2. Trois fonctions, pas trente
La première version (**MVP**) contient le strict nécessaire. Pour le carnet : ajouter une dette, marquer payé, voir le total.
## Cours : 3. Défi
Choisis un problème autour de toi. Écris : la personne, le problème en une phrase, la solution, trois fonctions. Fais-le lire à quelqu'un : a-t-il compris sans explication ?
# Jour 60
## Objectif
Écrire un cahier des charges et des maquettes.
## Cours : 1. Le cahier des charges
C'est le contrat qui dit **ce qu'on construit**.

| Partie | Question |
| Objectif | À quoi ça sert ? |
| Public | Qui l'utilise ? |
| Contraintes | Téléphone ? Connexion faible ? Délai ? |
| Fonctions | Que peut-on faire ? |
| Hors périmètre | Que ne fera-t-on pas ? |
## Cours : 2. La maquette
Un dessin simple des écrans, sur papier suffit.

```text
+----------------------+
|  Mes dettes          |
|  [ + Ajouter ]       |
|  Awa ......... 1500  |
|  Koffi ....... 3000  |
|  Total ....... 4500  |
+----------------------+
```
## Cours : 3. Défi
Dessine l'écran « Ajouter » : quels champs, quel bouton, quel message si un champ est vide ?
## Cours : 4. Corrigé possible
Champs : nom (obligatoire), montant (nombre plus grand que 0). Bouton « Enregistrer ». Message : « Écris un nom et un montant ».
