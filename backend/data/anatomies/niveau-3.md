# Jour 31 :: Ta première ligne Python
Même idée qu'en JavaScript, avec moins de signes.
~~~python
# Mon premier programme
prenom = "Femi"
print("Bonjour", prenom)
~~~
- `# Mon premier programme` :: Le commentaire :: En Python, il commence par #.
- `prenom` :: La variable :: Ni let ni const : le nom suffit.
- `"Femi"` :: Le texte :: Entre guillemets.
- `print` :: La fonction d'affichage :: Elle écrit à l'écran. :: « Print » avec une majuscule n'existe pas.
- `(⋯)` :: Les parenthèses :: Elles contiennent ce qu'on affiche.
- `,` :: La virgule :: Elle sépare deux valeurs ; print ajoute l'espace.
> En Python, ni point-virgule ni accolades.

# Jour 32 :: Lancer un script
La commande qui transforme un fichier en programme qui tourne.
~~~texte
$ cd mes-scripts
$ python bonjour.py
Bonjour le monde
~~~
- `$` :: L'invite :: Le terminal attend ta commande. On ne tape pas ce signe.
- `cd mes-scripts` :: Se placer :: cd change de dossier. :: « No such file » veut souvent dire : mauvais dossier.
- `python` :: L'interpréteur :: Le programme qui lit ton code.
- `bonjour.py` :: Ton fichier :: .py annonce du Python.
- `Bonjour le monde` :: La sortie :: Ce que ton programme a affiché.
> D'abord le bon dossier, ensuite le bon nom de fichier.

# Jour 33 :: Afficher et demander
input pose une question, print répond.
~~~python
ville = input("Ta ville ? ")
print(f"Tu vis à {ville}.")
print("A", "B", sep="-")
~~~
- `input("Ta ville ? ")` :: La question :: Le programme attend la réponse.
- `ville =` :: La réponse gardée :: Sans variable, la réponse est perdue. :: input rend toujours du texte.
- `f"` :: La f-string :: Le f devant le guillemet permet d'insérer des variables.
- `{ville}` :: L'insertion :: Remplacé par la valeur. :: Sans le f, {ville} s'affiche tel quel.
- `sep="-"` :: Le séparateur :: Ce que print met entre les valeurs.
> input() parle toujours en texte.

# Jour 34 :: Variables et types
Quatre types de base, et la fonction qui les révèle.
~~~python
nom = "Zita"
age = 21
taille = 1.68
inscrite = True
print(type(age), type(taille))
~~~
- `"Zita"` :: str :: Une chaîne de caractères.
- `21` :: int :: Un nombre entier.
- `1.68` :: float :: Un nombre à virgule. :: On écrit un point, pas une virgule.
- `True` :: bool :: Vrai ou faux, avec une majuscule.
- `type(age)` :: Demander le type :: Affiche <class 'int'>.
> La virgule sépare, le point fait les décimales.

# Jour 35 :: Convertir pour calculer
Transformer le texte saisi en nombre avant le calcul.
~~~python
saisie = input("Prix ? ")
prix = float(saisie)
quantite = int("3")
total = prix * quantite
print("Total : " + str(total))
~~~
- `saisie = input("Prix ? ")` :: Du texte :: Même si on tape 250.
- `float(saisie)` :: Vers un décimal :: "250" devient 250.0. :: float("abc") provoque ValueError.
- `int("3")` :: Vers un entier :: "3" devient 3.
- `prix * quantite` :: Le calcul :: Entre deux nombres.
- `str(total)` :: Vers du texte :: Nécessaire pour coller avec +.
> Entrée en texte, calcul en nombres, sortie en texte.

# Jour 36 :: if, elif, else
Le décalage des lignes dit ce qui appartient à quoi.
~~~python
pluie = 40
if pluie > 30:
    print("Prends un parapluie")
elif pluie > 5:
    print("Une veste suffit")
else:
    print("Beau temps")
~~~
- `if pluie > 30:` :: La condition :: Sans parenthèses obligatoires.
- `:` :: Les deux-points :: Ils annoncent le bloc. :: Les oublier est l'erreur la plus courante.
- `print("Prends un parapluie")` :: Le bloc :: Décalé de 4 espaces : c'est ce qui le rattache au if.
- `elif` :: Sinon si :: Python écrit elif, pas « else if ».
- `else:` :: Sinon :: Sans condition.
> Deux-points, puis on décale.

# Jour 37 :: for et while
Répéter un nombre de fois connu, ou tant qu'une condition tient.
~~~python
for i in range(1, 4):
    print(i)

batterie = 3
while batterie > 0:
    batterie -= 1
~~~
- `for i in` :: Pour chaque :: i prend les valeurs une à une.
- `range(1, 4)` :: La suite :: 1, 2, 3 : la borne de fin est exclue. :: range(1, 4) ne donne pas 4.
- `print(i)` :: Le corps :: Décalé, donc répété.
- `while batterie > 0:` :: Tant que :: La condition est revérifiée à chaque tour.
- `batterie -= 1` :: L'avancée :: Sans elle, boucle infinie. :: Python n'a pas ++.
> range s'arrête juste avant la fin.

# Jour 38 :: Définir une fonction
Un nom, des paramètres, un résultat rendu.
~~~python
def moyenne(a, b=10):
    """Moyenne de deux notes."""
    return (a + b) / 2

note = moyenne(14)
print(note)
~~~
- `def` :: L'annonce :: Elle définit une fonction.
- `moyenne` :: Le nom :: En minuscules, mots séparés par _.
- `a, b=10` :: Les paramètres :: b vaut 10 si on ne le donne pas.
- `"""Moyenne de deux notes."""` :: La description :: Elle explique la fonction à ceux qui la liront.
- `return (a + b) / 2` :: Le résultat :: Les parenthèses font l'addition avant la division.
- `moyenne(14)` :: L'appel :: a vaut 14, b garde 10.
> def, deux-points, décalage, return.

# Jour 39 :: Listes et tuples
La liste se modifie, le tuple reste tel quel.
~~~python
jours = ["lun", "mar", "mer"]
point = (6.37, 2.39)
jours.append("jeu")
print(jours[0], jours[-1])
print(jours[1:3])
~~~
- `["lun", "mar", "mer"]` :: La liste :: Crochets : modifiable.
- `(6.37, 2.39)` :: Le tuple :: Parenthèses : on ne le modifie pas.
- `jours.append("jeu")` :: Ajouter :: À la fin.
- `jours[0]` :: Le premier :: L'indice commence à 0.
- `jours[-1]` :: Le dernier :: -1 compte depuis la fin.
- `jours[1:3]` :: La tranche :: Les indices 1 et 2 ; 3 est exclu.
> Crochets changent, parenthèses gardent.

# Jour 40 :: Les dictionnaires
Retrouver une valeur par son nom plutôt que par sa position.
~~~python
stock = {"riz": 12, "mais": 7}
stock["huile"] = 3
print(stock.get("sel", 0))
for produit, q in stock.items():
    print(produit, q)
~~~
- `{"riz": 12, "mais": 7}` :: Le dictionnaire :: Des paires clé: valeur entre accolades.
- `"riz"` :: La clé :: Unique dans le dictionnaire.
- `stock["huile"] = 3` :: Ajouter ou modifier :: La même écriture pour les deux.
- `stock.get("sel", 0)` :: Lire sans risque :: Rend 0 si la clé manque. :: stock["sel"] provoquerait KeyError.
- `produit, q in stock.items()` :: Parcourir les paires :: La clé et la valeur à chaque tour.
> get évite de planter quand la clé manque.

# Jour 41 :: Les chaînes de caractères
Découper, nettoyer et assembler du texte.
~~~python
phrase = "  Coder chaque jour  "
propre = phrase.strip()
mots = propre.split(" ")
print(propre.upper())
print(len(propre), propre[0:5])
print("-".join(mots))
~~~
- `phrase.strip()` :: Nettoyer :: Retire les espaces au début et à la fin.
- `propre.split(" ")` :: Découper :: Rend une liste de mots.
- `propre.upper()` :: En majuscules :: Rend une nouvelle chaîne ; l'originale ne change pas. :: Oublier de garder le résultat.
- `len(propre)` :: La longueur :: Espaces compris.
- `propre[0:5]` :: Une tranche :: Les 5 premiers caractères.
- `"-".join(mots)` :: Assembler :: Le séparateur vient en premier.
> Les méthodes de texte rendent une copie.

# Jour 42 :: Lire et écrire un fichier
with ouvre le fichier et le referme tout seul.
~~~python
with open("courses.txt", "w") as f:
    f.write("pain\n")

with open("courses.txt") as f:
    for ligne in f:
        print(ligne.strip())
~~~
- `with` :: La fermeture automatique :: Même en cas d'erreur.
- `open("courses.txt", "w")` :: Ouvrir pour écrire :: "w" remplace tout le contenu. :: Pour ajouter à la fin, utilise "a".
- `as f` :: Le nom du fichier ouvert :: On s'en sert dans le bloc.
- `\n` :: Le retour à la ligne :: write ne l'ajoute pas tout seul.
- `open("courses.txt")` :: Ouvrir pour lire :: Sans mode, c'est la lecture.
- `ligne.strip()` :: Retirer le retour à la ligne :: Sinon les lignes sont espacées.
> "w" efface, "a" ajoute.

# Jour 43 :: Gérer les erreurs
Prévoir ce qui peut mal tourner au lieu de laisser planter.
~~~python
try:
    age = int(input("Âge ? "))
except ValueError:
    print("Écris un nombre.")
else:
    print("Merci")
finally:
    print("Fin")
~~~
- `try:` :: Essayer :: Le code qui peut échouer.
- `int(input("Âge ? "))` :: L'opération risquée :: « douze » ne se convertit pas.
- `except ValueError:` :: Rattraper :: Seulement cette sorte d'erreur. :: Un except vide cache aussi les vraies fautes.
- `else:` :: Si tout va bien :: Exécuté quand rien n'a échoué.
- `finally:` :: Dans tous les cas :: Exécuté à la fin, erreur ou pas.
> Attrape l'erreur que tu attends, pas toutes.

# Jour 44 :: Lire une erreur Python
Le message se lit de bas en haut : le type d'abord, puis le lieu.
~~~texte
Traceback (most recent call last):
  File "notes.py", line 7, in <module>
    total = somme + note
                    ^^^^
NameError: name 'note' is not defined
~~~
- `Traceback (most recent call last):` :: L'annonce :: « Voici le chemin jusqu'à l'erreur ».
- `File "notes.py"` :: Le fichier :: Où chercher.
- `line 7` :: La ligne :: Le numéro exact. :: La cause est parfois juste au-dessus.
- `total = somme + note` :: Le code en cause :: La ligne telle que Python l'a lue.
- `NameError` :: Le type d'erreur :: Ici, un nom inconnu.
- `name 'note' is not defined` :: L'explication :: note n'a jamais été créée.
> Dernière ligne d'abord.

# Jour 45 :: Un carnet de contacts
Liste, dictionnaire, fonction et boucle réunis.
~~~python
contacts = []

def ajouter(nom, tel):
    contacts.append({"nom": nom, "tel": tel})

def chercher(texte):
    t = texte.lower()
    return [c for c in contacts
            if t in c["nom"].lower()]

ajouter("Ayo", "97000000")
print(chercher("ay"))
~~~
- `contacts = []` :: Le carnet :: Une liste vide au départ.
- `def ajouter(nom, tel):` :: Ajouter :: Une fonction par action.
- `{"nom": nom, "tel": tel}` :: La fiche :: Un dictionnaire par contact.
- `texte.lower()` :: Ignorer la casse :: « AY » et « ay » se valent. :: Il faut convertir les deux côtés.
- `[c for c in contacts⋯.lower()]` :: La compréhension de liste :: Garde les fiches qui correspondent.
- `t in c["nom"].lower()` :: Le test :: Le texte est-il contenu dans le nom ?
> Une fiche = un dictionnaire ; un carnet = une liste.
