# Jour 46 :: Ce qu'est une base de données
Des informations rangées en tables, et un langage pour les interroger.
~~~sql
CREATE TABLE eleves(nom TEXT, ville TEXT);
INSERT INTO eleves VALUES('Aïcha', 'Parakou');
SELECT nom FROM eleves;
~~~
- `CREATE TABLE eleves(nom TEXT, ville TEXT);` :: Créer le rangement :: Une table et ses colonnes. Une seule fois.
- `INSERT INTO eleves VALUES('Aïcha', 'Parakou');` :: Remplir :: Une ligne ajoutée.
- `SELECT nom FROM eleves;` :: Interroger :: La base rend ce qu'on demande.
- `eleves` :: Le nom de la table :: Un ensemble de choses de même sorte.
- `;` :: La fin :: Elle sépare deux requêtes.
> Créer, remplir, interroger.

# Jour 47 :: Tables, lignes et colonnes
Lire un tableau de données avant d'écrire la moindre requête.
~~~texte
livres
| id | titre          | prix |
|----|----------------|------|
|  1 | L'aube         | 2500 |
|  2 | Le fleuve      | 3000 |
~~~
- `livres` :: La table :: Le nom au pluriel de ce qu'elle contient.
- `| id | titre          | prix |` :: Les colonnes :: Une sorte d'information chacune.
- `id` :: L'identifiant :: Un numéro unique par ligne.
- `|  1 | L'aube         | 2500 |` :: Une ligne :: Un livre complet.
- `3000` :: Une cellule :: Le croisement d'une ligne et d'une colonne.
> Une ligne = une chose ; une colonne = une propriété.

# Jour 48 :: Créer une table
Chaque colonne reçoit un nom, un type et des règles.
~~~sql
CREATE TABLE produits(
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  prix INTEGER CHECK(prix > 0),
  stock INTEGER DEFAULT 0
);
~~~
- `CREATE TABLE produits` :: L'ordre :: Créer une table appelée produits.
- `id INTEGER PRIMARY KEY` :: La clé primaire :: Identifie chaque ligne sans doublon.
- `TEXT` :: Le type :: Texte, nombre entier, etc.
- `NOT NULL` :: Obligatoire :: Refuse une valeur vide.
- `CHECK(prix > 0)` :: Une règle :: Refuse un prix nul ou négatif.
- `DEFAULT 0` :: La valeur par défaut :: Utilisée si on ne dit rien. :: Pas de virgule après la dernière colonne.
> La base protège les données mieux que la mémoire.

# Jour 49 :: Insérer des données
Dire la table, les colonnes, puis les valeurs dans le même ordre.
~~~sql
INSERT INTO produits (nom, prix)
VALUES
  ('Cahier', 300),
  ('Stylo d''école', 150);
~~~
- `INSERT INTO produits` :: La destination :: La table qui reçoit.
- `(nom, prix)` :: Les colonnes :: Celles qu'on remplit ; id se fait tout seul.
- `VALUES` :: L'annonce :: Les données arrivent.
- `('Cahier', 300)` :: Une ligne :: Dans l'ordre des colonnes. :: Inverser les valeurs range le prix dans le nom.
- `'Stylo d''école'` :: Une apostrophe dans un texte :: On la double.
- `,` :: Plusieurs lignes :: Une virgule entre deux lignes, un « ; » à la fin.
> Texte entre apostrophes simples, nombres sans.

# Jour 50 :: Lire avec SELECT
Choisir les colonnes à afficher.
~~~sql
SELECT nom, prix * 2 AS prix_double
FROM produits;

SELECT * FROM produits;
~~~
- `SELECT` :: Ce que je veux :: La liste des colonnes.
- `nom` :: Une colonne :: Affichée telle quelle.
- `prix * 2` :: Un calcul :: Fait à la volée ; la table ne change pas.
- `AS prix_double` :: Le renommage :: Le titre de la colonne du résultat.
- `FROM produits` :: D'où :: La table lue.
- `*` :: Tout :: Toutes les colonnes. :: Pratique pour explorer, à éviter dans un programme.
> SELECT quoi FROM où.

# Jour 51 :: Filtrer avec WHERE
Ne garder que les lignes qui répondent à une condition.
~~~sql
SELECT nom
FROM produits
WHERE prix < 500
  AND stock > 0
  AND nom LIKE 'C%';
~~~
- `WHERE` :: Le filtre :: Placé après FROM.
- `prix < 500` :: Une condition :: Vraie ou fausse pour chaque ligne.
- `AND` :: Et :: Les conditions doivent toutes être vraies. OR en demande une seule.
- `LIKE 'C%'` :: Ressemble à :: Commence par C. :: Avec =, le % ne veut rien dire.
- `%` :: Le joker :: N'importe quelle suite de caractères.
> WHERE choisit les lignes, SELECT les colonnes.

# Jour 52 :: Trier et limiter
Classer le résultat et n'en garder que le début.
~~~sql
SELECT nom, prix
FROM produits
ORDER BY prix DESC, nom ASC
LIMIT 3;
~~~
- `ORDER BY` :: Le tri :: Sans lui, l'ordre n'est pas garanti.
- `prix DESC` :: Décroissant :: Du plus cher au moins cher.
- `nom ASC` :: Croissant :: Départage les prix égaux, de A à Z.
- `LIMIT 3` :: La coupe :: Les 3 premières lignes après le tri. :: LIMIT sans ORDER BY donne 3 lignes au hasard.
> D'abord trier, ensuite couper.

# Jour 53 :: Modifier et supprimer
Deux ordres puissants qu'on ne lance jamais sans filtre.
~~~sql
UPDATE produits
SET prix = 350
WHERE id = 1;

DELETE FROM produits
WHERE stock = 0;
~~~
- `UPDATE produits` :: Modifier :: La table visée.
- `SET prix = 350` :: La nouvelle valeur :: Ce qui change.
- `WHERE id = 1` :: La cible :: Seule la ligne 1 est touchée. :: Sans WHERE, toutes les lignes changent.
- `DELETE FROM produits` :: Supprimer :: Des lignes entières.
- `WHERE stock = 0` :: Lesquelles :: Uniquement les produits épuisés.
> Jamais de UPDATE ni DELETE sans WHERE.

# Jour 54 :: Clés primaires et étrangères
Un numéro unique dans une table, repris dans une autre.
~~~sql
CREATE TABLE clients(
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL
);
CREATE TABLE commandes(
  id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id)
);
~~~
- `id INTEGER PRIMARY KEY` :: La clé primaire :: L'identité d'un client.
- `CREATE TABLE commandes` :: La seconde table :: Elle parle des clients sans les recopier.
- `client_id` :: La clé étrangère :: Le numéro du client qui a commandé.
- `REFERENCES clients(id)` :: Le lien :: La valeur doit désigner un client existant.
- `clients(id)` :: La cible :: La table et la colonne visées. :: La table visée se crée en premier.
> On ne recopie pas : on référence.

# Jour 55 :: Relations entre tables
Un auteur, plusieurs livres : la clé se place du côté « plusieurs ».
~~~texte
auteurs            livres
| id | nom    |    | id | titre  | auteur_id |
|  1 | Awa    |    | 10 | Sable  |         1 |
                   | 11 | Vent   |         1 |
~~~
- `auteurs` :: Le côté « un » :: Chaque auteur n'apparaît qu'une fois.
- `livres` :: Le côté « plusieurs » :: Un auteur peut en avoir beaucoup.
- `auteur_id` :: La clé étrangère :: Toujours du côté « plusieurs ».
- `|  1 | Awa    |` :: L'auteur :: Son nom n'est écrit qu'ici.
- `| 10 | Sable  |         1 |` :: Un livre :: Le 1 renvoie à Awa.
> La flèche part du « plusieurs » vers le « un ».

# Jour 56 :: Une jointure
Réunir deux tables en faisant correspondre leurs clés.
~~~sql
SELECT l.titre, a.nom
FROM livres AS l
JOIN auteurs AS a
  ON a.id = l.auteur_id;
~~~
- `l.titre` :: La colonne précisée :: L'alias dit de quelle table elle vient.
- `FROM livres AS l` :: La table de départ :: Surnommée l.
- `JOIN auteurs AS a` :: La table rejointe :: Surnommée a.
- `ON` :: La règle de correspondance :: Comment les lignes s'apparient. :: Sans ON, chaque livre rencontre chaque auteur.
- `a.id = l.auteur_id` :: Clé primaire = clé étrangère :: Le même numéro des deux côtés.
> JOIN table ON la clé qui relie.

# Jour 57 :: Compter par groupe
Résumer beaucoup de lignes en une par catégorie.
~~~sql
SELECT ville,
       COUNT(*) AS total,
       AVG(note) AS moyenne
FROM eleves
GROUP BY ville
HAVING COUNT(*) > 1;
~~~
- `ville` :: La catégorie :: Elle doit aussi figurer dans GROUP BY.
- `COUNT(*) AS total` :: Compter :: Le nombre de lignes du groupe.
- `AVG(note)` :: La moyenne :: SUM, MIN et MAX existent aussi.
- `GROUP BY ville` :: Les paquets :: Un résultat par ville.
- `HAVING COUNT(*) > 1` :: Filtrer les groupes :: Après le regroupement. :: WHERE filtre les lignes avant, HAVING les groupes après.
> WHERE avant le groupe, HAVING après.

# Jour 58 :: La base d'une bibliothèque
Trois tables : les livres, les lecteurs, et les prêts qui les relient.
~~~sql
CREATE TABLE prets(
  id INTEGER PRIMARY KEY,
  livre_id INTEGER REFERENCES livres(id),
  lecteur_id INTEGER REFERENCES lecteurs(id),
  rendu INTEGER DEFAULT 0
);
SELECT livres.titre
FROM prets
JOIN livres ON livres.id = prets.livre_id
WHERE prets.rendu = 0;
~~~
- `CREATE TABLE prets` :: La table de liaison :: Un prêt relie un livre et un lecteur.
- `livre_id INTEGER REFERENCES livres(id)` :: Quel livre :: Première clé étrangère.
- `lecteur_id INTEGER REFERENCES lecteurs(id)` :: Qui :: Seconde clé étrangère.
- `rendu INTEGER DEFAULT 0` :: L'état :: 0 = pas encore rendu.
- `JOIN livres ON livres.id = prets.livre_id` :: Retrouver le titre :: La jointure suit la clé.
- `WHERE prets.rendu = 0` :: La question :: Les livres encore dehors.
> Une relation « plusieurs à plusieurs » passe par une table du milieu.
