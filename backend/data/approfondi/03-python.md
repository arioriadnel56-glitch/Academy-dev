# Jour 31
## Objectif
Comprendre ce qu'est Python, à quoi il sert, et lire tes premières lignes.
## Cours : 1. Qu'est-ce que Python ?
**Définition.** Python est un langage de programmation : une façon d'écrire des ordres que l'ordinateur exécute, **ligne après ligne, de haut en bas**.

| Langage | Son rôle |
| HTML | Décrire le contenu d'une page |
| CSS | Décrire son apparence |
| JavaScript | Faire réagir la page |
| Python | Calculer, automatiser, traiter des données, créer des serveurs |

```python
print("Bonjour !")
print(12 * 8)
```
Résultat : `Bonjour !` puis `96`.
## Cours : 2. Anatomie d'une instruction
```python
print("Salut")
```
- `print` : le nom de la fonction, « affiche ».
- `( )` : ce qu'on lui donne se place entre les parenthèses.
- `" "` : les guillemets disent « ceci est du texte, ne le calcule pas ».

Compare bien :

```python
print(5 + 3)
print("5 + 3")
```
La première ligne **calcule** et affiche `8`. La seconde recopie le texte `5 + 3`.
## Cours : 3. Commentaires, majuscules et décalage
Un **commentaire** commence par `#`. Python l'ignore : il sert aux humains.

```python
# Prix d'un cahier, en francs
print(500)  # on peut aussi commenter en fin de ligne
```
- Python distingue les majuscules : `print` existe, `Print` n'existe pas.
- Ne mets **aucun espace au début d'une ligne** sans raison : le décalage a un sens en Python.
## Erreur : NameError: name 'Print' is not defined
Python ne connaît pas ce nom, souvent à cause d'une majuscule ou d'une faute de frappe.
=> Écris exactement `print`, en minuscules.
# Jour 32
## Objectif
Installer Python, créer un script et le lancer.
## Cours : 1. Script, interpréteur et terminal
| Mot | Ce que c'est |
| Script | Un fichier texte qui finit par `.py` |
| Interpréteur | Le programme Python qui lit et exécute le script |
| Terminal | La fenêtre où tu tapes des commandes |
## Cours : 2. Installer et lancer, pas à pas
1. Télécharge Python sur python.org. Sous Windows, coche « Add Python to PATH ».
2. Ouvre un terminal et tape `python --version` (ou `python3 --version`). Un numéro s'affiche.
3. Dans VS Code, crée `bonjour.py`.
4. Écris le code, enregistre avec `Ctrl+S`.
5. Dans le terminal, place-toi dans le dossier du fichier et tape `python bonjour.py`.

```python
nom_du_script = "bonjour.py"
print("Je lance", nom_du_script)
```
## Cours : 3. Mode interactif ou script ?
- **Mode interactif** : tape `python` seul. Tu vois `>>>`, chaque ligne s'exécute tout de suite. Pratique pour essayer. Tape `exit()` pour sortir.
- **Script** : tout est enregistré dans un fichier, que tu peux relancer.
## Erreur : can't open file 'bonjour.py'
Le terminal n'est pas dans le dossier du fichier, ou le nom est différent.
=> Vérifie le nom et ouvre le bon dossier (`cd nom_du_dossier`).
# Jour 33
## Objectif
Afficher des messages et poser des questions à la personne.
## Cours : 1. print en détail
```python
print("Awa", 20)
print("A", "B", "C", sep="-")
print("Chargement", end="...")
print("fini")
```
Résultat :

```text
Awa 20
A-B-C
Chargement...fini
```
- La virgule sépare plusieurs valeurs : Python met un espace entre elles.
- `sep` change ce qui sépare, `end` change ce qui termine la ligne.
## Cours : 2. input : recevoir une réponse
**Définition.** `input()` affiche une question, **attend** la réponse, puis la rend sous forme de **texte**.

```python
ville = input("Ta ville : ")
print("Tu habites à", ville)
```
- `ville` : la variable qui garde la réponse.
- `=` : « range la valeur de droite dans la case de gauche ».
## Cours : 3. La f-string : mélanger texte et valeurs
```python
article = "cahier"
prix = 500
print(f"Un {article} coûte {prix} F, deux coûtent {prix * 2} F.")
```
- Le `f` placé avant les guillemets active les accolades.
- Entre `{ }` tu peux mettre une variable ou un calcul.
## Erreur : Les accolades s'affichent telles quelles
Tu as oublié le `f` avant les guillemets.
=> Écris `f"Bonjour {prenom}"`.
# Jour 34
## Objectif
Ranger des valeurs dans des variables et connaître leur type.
## Cours : 1. La variable
**Définition.** Une variable est un **nom** collé sur une valeur, pour la réutiliser.

```python
score = 10
score = score + 5
print(score)
```
Résultat : `15`. Python calcule d'abord la droite (`10 + 5`), puis range le résultat.

**Règles de nom :** lettres, chiffres et `_` ; ne commence jamais par un chiffre ; pas d'espace. `prix_total` est bon, `2prix` et `prix total` sont refusés.
## Cours : 2. Les quatre types de base
| Type | Contient | Exemple |
| int | Nombre entier | 10, -5 |
| float | Nombre à virgule (avec un point) | 3.14 |
| str | Texte, entre guillemets | "Python" |
| bool | Vrai ou faux | True, False |

```python
a = 10
b = 3.5
c = "Salut"
d = True
print(type(a), type(b))
print(type(c), type(d))
```
## Cours : 3. Pourquoi le type compte
```python
print(5 + 5)
print("5" + "5")
```
Résultat : `10`, puis `55`. Avec des nombres `+` additionne ; avec des textes il **colle**.
## Erreur : TypeError: can only concatenate str (not "int") to str
Tu essaies de coller un texte et un nombre.
=> Convertis avec `str(nombre)`, ou utilise une f-string.
# Jour 35
## Objectif
Convertir un texte en nombre et calculer correctement.
## Cours : 1. Convertir un type
| Fonction | Transforme en | Exemple | Résultat |
| int() | entier | int("123") | 123 |
| float() | nombre à virgule | float("2.5") | 2.5 |
| str() | texte | str(10) | "10" |
| bool() | vrai ou faux | bool(0) | False |

```python
age = int("20")
print(age + 1)
```
Avec `input()`, on convertit souvent tout de suite : `age = int(input("Âge : "))`.
## Cours : 2. Les opérateurs de calcul
| Signe | Opération | Exemple | Résultat |
| + | Addition | 5 + 3 | 8 |
| - | Soustraction | 10 - 4 | 6 |
| * | Multiplication | 6 * 7 | 42 |
| / | Division (toujours à virgule) | 10 / 2 | 5.0 |
| // | Division entière | 17 // 5 | 3 |
| % | Reste de la division | 17 % 5 | 2 |
| ** | Puissance | 2 ** 3 | 8 |

```python
bonbons, enfants = 17, 5
print(bonbons // enfants, "chacun, reste", bonbons % enfants)
```
## Cours : 3. Priorités et arrondi
Python calcule d'abord les parenthèses, puis les puissances, puis `*` et `/`, puis `+` et `-`.

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(round(10 / 3, 2))
```
Résultat : `14`, `20`, `3.33`.

**Ajouter un pourcentage :** 10 % de plus revient à multiplier par `1.10`.
## Erreur : ValueError: invalid literal for int()
Le texte n'est pas un nombre entier, par exemple `"douze"` ou `"2.5"`.
=> Vérifie la saisie ; pour un nombre à virgule, utilise `float()`.
# Jour 36
## Objectif
Faire choisir le programme avec if, elif et else.
## Cours : 1. Les comparaisons
Une comparaison répond `True` ou `False`.

| Signe | Sens | Exemple | Résultat |
| == | égal à | 5 == 5 | True |
| != | différent de | 5 != 3 | True |
| > | plus grand | 7 > 4 | True |
| < | plus petit | 2 < 1 | False |
| >= | plus grand ou égal | 8 >= 8 | True |
| <= | plus petit ou égal | 1 <= 0 | False |

Attention : `=` **range** une valeur, `==` **compare**.
## Cours : 2. Anatomie d'un if
```python
temperature = 31
if temperature > 30:
    print("Il fait chaud")
elif temperature > 20:
    print("Il fait bon")
else:
    print("Il fait frais")
```
- `if` : « si ». La ligne finit par `:`.
- Les **4 espaces** indiquent ce qui appartient au choix.
- `elif` : « sinon, si ». `else` : « sinon ».
- Un seul bloc s'exécute : le premier qui est vrai. Teste donc les seuils **du plus exigeant au moins exigeant**.
## Cours : 3. Combiner : and, or, not
| Mot | Vrai quand |
| and | les deux conditions sont vraies |
| or | au moins une est vraie |
| not | la condition est fausse |

```python
age, carte = 19, True
if age >= 18 and carte:
    print("Entrée autorisée")
```
## Erreur : IndentationError: expected an indented block
La ligne après `:` n'est pas décalée.
=> Ajoute 4 espaces devant les instructions du bloc.
# Jour 37
## Objectif
Répéter des instructions avec for et while.
## Cours : 1. La boucle for
**Définition.** `for` répète un bloc une fois pour chaque élément.

```python
for i in range(1, 4):
    print("Tour", i)
```
Résultat : Tour 1, Tour 2, Tour 3.

| Écriture | Nombres produits |
| range(4) | 0, 1, 2, 3 |
| range(1, 4) | 1, 2, 3 |
| range(0, 10, 2) | 0, 2, 4, 6, 8 |

La **fin est toujours exclue**.
## Cours : 2. Accumuler un résultat
```python
total = 0
for prix in [500, 200, 300]:
    total = total + prix
print(total)
```
Suis la case `total` : 0, puis 500, puis 700, puis 1000. Elle est créée **avant** la boucle, et affichée **après** (sans décalage).
## Cours : 3. La boucle while
`while` répète **tant que** la condition est vraie.

```python
reserve = 3
while reserve > 0:
    print("Il reste", reserve)
    reserve -= 1
print("Vide")
```
- `reserve -= 1` veut dire `reserve = reserve - 1`.
- `break` sort de la boucle, `continue` passe au tour suivant.
## Erreur : Le programme ne s'arrête jamais
La condition du `while` reste toujours vraie.
=> Modifie la variable testée dans la boucle. Dans le terminal, `Ctrl+C` arrête le programme.
# Jour 38
## Objectif
Créer des fonctions avec des paramètres et un résultat.
## Cours : 1. Qu'est-ce qu'une fonction ?
**Définition.** Un bloc de code qui a un nom, fait une tâche précise et peut être réutilisé.

```python
def saluer():
    print("Salut !")

saluer()
saluer()
```
- `def` : **définit** la fonction. Rien ne s'exécute encore.
- `saluer()` : **appelle** la fonction. Les parenthèses sont obligatoires.
## Cours : 2. Paramètres et return
```python
def aire(largeur, hauteur=1):
    return largeur * hauteur

print(aire(4, 6))
print(aire(5))
```
Résultat : `24`, puis `5`.

- `largeur` et `hauteur` sont les **paramètres** : des cases à remplir.
- `4` et `6` sont les **arguments** : les valeurs données à l'appel.
- `hauteur=1` est une valeur par défaut.
- `return` **rend** le résultat et quitte la fonction.
## Cours : 3. print n'est pas return
| print | return |
| Montre à l'écran | Rend la valeur au programme |
| On ne peut pas réutiliser | On peut ranger le résultat dans une variable |

```python
def double(n):
    return n * 2

x = double(4) + 1
print(x)
```
## Cours : 4. Les familles de fonctions
- **Intégrées** : fournies par Python, comme `print()`, `len()`, `input()`, `sum()`.
- **Personnelles** : celles que tu écris avec `def`.
- **Lambda** : une petite fonction sans nom, sur une ligne.

```python
carre = lambda n: n * n
print(carre(3))
```
## Erreur : La fonction affiche None
Elle n'a pas de `return`, et tu affiches son résultat.
=> Remplace le `print` interne par `return`.
# Jour 39
## Objectif
Regrouper plusieurs valeurs dans une liste ou un tuple.
## Cours : 1. La liste
**Définition.** Une collection **ordonnée** et modifiable, entre crochets `[ ]`.

```python
fruits = ["mangue", "banane", "orange"]
print(fruits[0])
print(fruits[-1])
print(fruits[0:2])
```
Résultat : `mangue`, `orange`, `['mangue', 'banane']`.

Les positions commencent à **0**. Dans `[0:2]`, la position 2 est exclue.
## Cours : 2. Modifier et parcourir
| Action | Écriture |
| Ajouter à la fin | fruits.append("ananas") |
| Retirer une valeur | fruits.remove("banane") |
| Remplacer | fruits[0] = "papaye" |
| Compter | len(fruits) |

```python
ventes = [4, 9, 2]
ventes.append(5)
print(sum(ventes), max(ventes), min(ventes))
print(sum(ventes) / len(ventes))
```
## Cours : 3. Le tuple et la différence
```python
position = (6.37, 2.43)
latitude, longitude = position
print(latitude)
```
| Liste | Tuple |
| Modifiable | Non modifiable |
| Crochets [ ] | Parenthèses ( ) |
| Données qui changent | Données fixes |
## Cours : 4. Fabriquer une liste en une ligne
```python
carres = [x ** 2 for x in range(1, 6)]
pairs = [x for x in range(10) if x % 2 == 0]
print(carres)
print(pairs)
```
Lis : « le carré de x, **pour chaque** x de 1 à 5 ».
## Erreur : IndexError: list index out of range
Tu demandes une position qui n'existe pas. Avec 3 éléments, les positions vont de 0 à 2.
=> Vérifie avec `len()`.
# Jour 40
## Objectif
Ranger des informations avec des clés.
## Cours : 1. Le dictionnaire
**Définition.** Une collection de paires **clé : valeur**, entre accolades `{ }`.

```python
livre = {"titre": "Python", "pages": 120}
print(livre["titre"])
```
On écrit **deux-points** entre la clé et la valeur, une **virgule** entre les paires.
## Cours : 2. Les opérations
| Action | Écriture |
| Lire | livre["pages"] |
| Lire sans risque | livre.get("auteur", "inconnu") |
| Ajouter ou modifier | livre["auteur"] = "Koffi" |
| Supprimer | del livre["pages"] |

```python
stock = {"stylo": 12, "cahier": 7}
stock["gomme"] = 3
for produit, quantite in stock.items():
    print(produit, ":", quantite)
```
## Cours : 3. L'ensemble (set)
Une collection **sans doublon** et sans ordre.

```python
inscrits = {"Awa", "Koffi", "Awa"}
presents = {"Koffi", "Sena"}
print(len(inscrits))
print(inscrits & presents)
print(inscrits | presents)
print(inscrits - presents)
```
- `&` : présents dans les deux. `|` : tous. `-` : dans le premier seulement.
- Un ensemble vide s'écrit `set()`, car `{}` crée un dictionnaire vide.
## Erreur : KeyError
La clé demandée n'existe pas.
=> Vérifie son orthographe, ou utilise `.get()`.
# Jour 41
## Objectif
Lire, couper et transformer du texte.
## Cours : 1. La chaîne de caractères
**Définition.** Une suite de caractères entre guillemets simples ou doubles.

```python
mot = "Cotonou"
print(len(mot), mot[0], mot[-1], mot[0:3])
print("ha" * 3)
print("Code " + "Academy")
```
Résultat : `7 C u Cot`, `hahaha`, `Code Academy`.
## Cours : 2. Les méthodes utiles
| Méthode | Effet |
| strip() | Enlève les espaces au début et à la fin |
| upper() / lower() | Majuscules / minuscules |
| replace(a, b) | Remplace a par b |
| split() | Découpe en liste de mots |
| join() | Recolle une liste |

```python
saisie = "  awa@Exemple.com  "
propre = saisie.strip().lower()
print(propre)
print("@" in propre)
print("-".join(["2027", "01", "02"]))
```
## Cours : 3. Un texte ne se modifie pas
Une méthode **crée un nouveau texte**. Il faut le garder.

```python
nom = "awa"
nom.upper()
print(nom)
nom = nom.upper()
print(nom)
```
Résultat : `awa`, puis `AWA`.
## Erreur : Le texte ne change pas
Le résultat de la méthode n'a pas été rangé.
=> Écris `texte = texte.strip()`.
# Jour 42
## Objectif
Enregistrer des données dans un fichier et les relire.
## Cours : 1. Ouvrir un fichier
Une variable disparaît quand le programme s'arrête ; un **fichier** reste.

| Mode | Effet |
| "r" | Lire (le fichier doit exister) |
| "w" | Écrire en **effaçant** l'ancien contenu |
| "a" | Ajouter à la fin |
## Cours : 2. Écrire puis relire
```python
with open("courses.txt", "w", encoding="utf-8") as f:
    f.write("pain\n")
    f.write("lait\n")

with open("courses.txt", "r", encoding="utf-8") as f:
    for ligne in f:
        print(ligne.strip())
```
- `with` ferme le fichier tout seul, même en cas d'erreur.
- `f` est le nom donné au fichier ouvert.
- `\n` veut dire « à la ligne ».
- `encoding="utf-8"` garde les accents.
## Erreur : FileNotFoundError
Le fichier n'existe pas à l'endroit d'où tu lances le script.
=> Vérifie le nom et le dossier.
# Jour 43
## Objectif
Prévoir les erreurs pour que le programme ne s'arrête pas brutalement.
## Cours : 1. try et except
**Définition.** `try` essaie un bloc ; `except` dit quoi faire si une erreur précise arrive.

```python
try:
    resultat = 10 / 0
except ZeroDivisionError:
    print("On ne divise pas par zéro.")
```
## Cours : 2. Les erreurs courantes
| Erreur | Cause |
| ValueError | Valeur impossible à convertir |
| ZeroDivisionError | Division par zéro |
| FileNotFoundError | Fichier introuvable |
| KeyError | Clé absente d'un dictionnaire |

Nomme toujours l'erreur attendue : un `except` seul cacherait aussi tes vraies fautes.
## Cours : 3. Redemander jusqu'à une bonne réponse
```python
while True:
    try:
        quantite = int(input("Quantité : "))
        break
    except ValueError:
        print("Écris un nombre entier.")
print("Reçu :", quantite)
```
Si `int()` échoue, la ligne `break` est sautée et la question revient.
# Jour 44
## Objectif
Trouver et corriger une faute avec méthode.
## Cours : 1. Les trois familles de fautes
| Famille | Ce qui se passe | Exemple |
| Syntaxe | Rien ne démarre | deux-points oublié |
| Exécution | Le programme s'arrête en route | division par zéro |
| Logique | Aucun message, résultat faux | mauvaise formule |
## Cours : 2. Lire un message d'erreur
```text
Traceback (most recent call last):
  File "notes.py", line 3, in <module>
    print(totl)
NameError: name 'totl' is not defined
```
1. Lis la **dernière ligne** : le type et le message.
2. Repère le fichier et le **numéro de ligne**.
3. Regarde cette ligne, puis celle d'avant.
## Cours : 3. La méthode du détective
1. Reproduis la faute.
2. Écris ce que tu attends.
3. Affiche les valeurs pour voir où elles divergent.
4. Corrige **une seule chose**, puis relance.

```python
notes = [12, 14]
total = sum(notes)
print("total =", total, "nombre =", len(notes))
print("moyenne =", total / len(notes))
```
# Jour 45
## Objectif
Assembler listes, dictionnaires et fonctions dans un vrai programme.
## Cours : 1. Le plan
| Besoin | Outil |
| Un contact | Dictionnaire |
| Plusieurs contacts | Liste |
| Une action | Fonction |
| Un menu | Boucle while |
## Cours : 2. Le même modèle sur une bibliothèque
```python
livres = []

def ajouter(titre, auteur):
    if not titre.strip():
        return False
    livres.append({"titre": titre.strip(), "auteur": auteur})
    return True

def chercher(mot):
    return [l for l in livres if mot.lower() in l["titre"].lower()]

ajouter("Python facile", "Awa")
print(ajouter("   ", "x"))
print(chercher("python"))
```
## Cours : 3. Le menu
```python
choix = ""
reponses = iter(["1", "q"])
while choix != "q":
    choix = next(reponses)
    if choix == "1":
        print("Liste des livres")
```
Ici les réponses sont simulées. Dans ton programme, remplace `next(reponses)` par `input("Choix : ")`.
