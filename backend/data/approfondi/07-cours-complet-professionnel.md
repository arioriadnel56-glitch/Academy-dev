# Jour 1
## Cours : Un programme, une instruction et un résultat
Un **programme** est une suite d'instructions que l'ordinateur exécute. Une **instruction** est une consigne précise, par exemple afficher un texte ou calculer une somme. L'ordinateur ne devine pas ce que tu voulais dire : il suit ce qui est écrit, dans l'ordre prévu. Le **résultat** est ce qu'il produit après avoir exécuté les instructions. Programmer consiste donc à transformer un besoin humain (« afficher un message de bienvenue ») en étapes que la machine peut suivre.

## Cours : Comment raisonner et vérifier
Avant d'écrire, formule le besoin en une phrase, puis découpe-le en petites actions. Pour une page de bienvenue : créer le document, écrire un titre, écrire un paragraphe, ouvrir le fichier dans le navigateur et vérifier l'affichage. Si le résultat est incorrect, compare chaque étape à ce que tu voulais obtenir. Cette démarche évite de modifier plusieurs choses au hasard.

# Jour 2
## Cours : Navigateur, serveur et langages : le vocabulaire
Le **navigateur** est le logiciel qui affiche les pages (Chrome, Firefox, Edge). Un **serveur** est un ordinateur ou un service qui fournit des fichiers ou des données quand on les lui demande. **HTML** décrit le contenu et sa structure, **CSS** règle l'apparence, et **JavaScript** permet de réagir aux actions et de modifier la page. Ces rôles sont complémentaires : CSS ne remplace pas HTML, et JavaScript ne sert pas principalement à choisir les couleurs.

## Cours : Comment raisonner et vérifier
Quand tu ouvres une page, le navigateur récupère le document HTML, puis les fichiers CSS, images et JavaScript indiqués par ce document. Il interprète le HTML pour construire la page, applique les règles CSS, puis exécute le JavaScript. Pour diagnostiquer un problème, demande-toi d'abord s'il concerne le contenu, l'apparence ou le comportement : cela t'indique quel fichier examiner.

# Jour 3
## Cours : Fichier, dossier, extension et chemin
Un **fichier** contient des informations enregistrées. Un **dossier** sert à ranger plusieurs fichiers. L'**extension** est la partie après le dernier point du nom (`.html`, `.css`, `.js`) ; elle aide le système à reconnaître le type de fichier. Un **chemin** indique où se trouve un fichier. Par exemple `css/style.css` signifie : entrer dans le dossier `css`, puis ouvrir `style.css`.

## Cours : Comment raisonner et vérifier
Garde les fichiers d'un même projet dans un seul dossier principal. Évite les noms ambigus comme `nouveau document final 2`. Préfère `index.html`, `style.css` et `script.js`. Attention : renommer `texte.txt` en `texte.html` ne transforme pas automatiquement son contenu en page HTML. Vérifie le nom complet, l'extension réelle et l'emplacement avant de conclure qu'un fichier a disparu.

# Jour 4
## Cours : Balise, élément, attribut et imbrication
Une **balise** est une marque écrite entre chevrons, comme `<p>`. Un **élément** comprend généralement une balise ouvrante, le contenu et une balise fermante : `<p>Bonjour</p>`. Un **attribut** ajoute une information à l'élément, par exemple `lang='fr'` ou `class='intro'`. L'**imbrication** signifie qu'un élément se trouve à l'intérieur d'un autre. Il faut fermer les éléments dans l'ordre inverse de leur ouverture.

## Cours : Comment raisonner et vérifier
Lis le document comme des boîtes placées les unes dans les autres. Si un paragraphe est dans une section, ferme d'abord le paragraphe, puis la section. L'indentation (les espaces au début des lignes) rend cette organisation visible ; elle n'est pas une décoration. Quand une page s'affiche de façon étrange, vérifie les balises non fermées, les fermetures dans le mauvais ordre et les attributs mal écrits.

# Jour 5
## Cours : Titres, paragraphes et liens
Les éléments `h1` à `h6` représentent des niveaux de titre : `h1` est le sujet principal, `h2` une grande partie, `h3` une sous-partie. On ne choisit pas `h1` simplement parce qu'on veut un texte très gros : la taille se règle avec CSS. Un paragraphe se note avec `p`. Un lien se crée avec `a`, et l'attribut `href` contient sa destination.

## Cours : Comment raisonner et vérifier
Exemple : `<a href='contact.html'>Nous contacter</a>`. Le texte entre les balises est ce que la personne voit et active ; `href` indique où le navigateur doit aller. Un chemin relatif comme `contact.html` vise un fichier du projet. Une adresse commençant par `https://` vise un site externe. Écris un texte de lien qui annonce clairement la destination, au lieu d'un vague « clique ici ».

# Jour 6
## Cours : Image, texte alternatif et chemins
L'élément `img` affiche une image qui reste un fichier séparé du document HTML. `src` indique où la trouver ; `alt` donne une description de remplacement quand l'image ne peut pas être vue ou quand une personne utilise un lecteur d'écran. Un **lecteur d'écran** est un logiciel qui lit à voix haute le contenu d'une page. Le chemin `images/photo.jpg` part du dossier du fichier HTML et entre dans `images`.

## Cours : Comment raisonner et vérifier
Pour une photo qui transmet une information, écris un `alt` qui transmet cette information : `alt='Deux élèves travaillent sur un ordinateur'`. Pour une image purement décorative, utilise `alt=''` afin de ne pas ajouter de bruit inutile. Si l'image ne s'affiche pas, vérifie le dossier, le nom, l'extension et les majuscules. `Photo.jpg` et `photo.jpg` peuvent être deux noms différents sur un serveur.

# Jour 7
## Cours : Liste, tableau, ligne et cellule
Une liste non ordonnée (`ul`) convient lorsque l'ordre des éléments n'a pas d'importance ; chaque élément est placé dans `li`. Une liste ordonnée (`ol`) convient pour des étapes à suivre dans un ordre précis. Un tableau (`table`) sert à présenter des données qui se comparent en lignes et colonnes, pas à fabriquer la mise en page générale d'un site. `tr` représente une ligne, `th` un en-tête et `td` une cellule de donnée.

## Cours : Comment raisonner et vérifier
Imagine un tableau de notes : une ligne par élève, une colonne pour le nom et une pour la note. Les en-têtes doivent expliquer ce que contient chaque colonne. Si tu utilises un tableau pour aligner deux blocs visuels, choisis plutôt CSS : le tableau de données doit garder un sens compréhensible. Vérifie que chaque ligne possède le nombre de cellules attendu et que les balises sont correctement imbriquées.

# Jour 8
## Cours : Formulaire, champ, label et validation
Un **formulaire** recueille des informations saisies par une personne. `form` regroupe les champs ; `input` crée un champ de saisie ; `label` donne son nom visible. Relier un label à un champ avec `for` et `id` aide tout le monde, notamment les personnes utilisant un lecteur d'écran. Le type `email` permet au navigateur de vérifier une forme d'adresse électronique ; `required` rend la saisie obligatoire.

## Cours : Comment raisonner et vérifier
Un formulaire utilisable explique ce qu'il attend avant l'envoi. Pour chaque champ, indique une étiquette claire et choisis le bon type. La validation du navigateur améliore l'expérience, mais ne remplace pas la vérification côté serveur : une personne peut contourner les contrôles du navigateur. Après l'envoi, affiche un message qui explique si l'action a réussi ou ce qu'il faut corriger.

# Jour 9
## Cours : Sémantique et accessibilité
La **sémantique** consiste à choisir un élément HTML selon le sens de son contenu. `nav` désigne une zone de navigation, `main` le contenu principal, `header` une zone d'introduction et `footer` une zone de pied de page. L'**accessibilité** vise à permettre à des personnes ayant des besoins différents d'utiliser le site, par exemple au clavier, avec un lecteur d'écran ou avec un zoom important.

## Cours : Comment raisonner et vérifier
Un élément sémantique apporte une information que la simple apparence ne donne pas. Un `button` est fait pour déclencher une action ; un `a` est fait pour naviguer vers une destination. Utilise un vrai bouton plutôt qu'un `div` rendu cliquable. Vérifie que l'ordre des titres est logique, que les images informatives ont un texte alternatif et que les commandes sont utilisables au clavier.

# Jour 10
## Cours : Réviser : expliquer et vérifier
Réviser ne consiste pas seulement à relire. Il faut retrouver l'information sans regarder le cours, expliquer avec ses propres mots, puis appliquer la notion dans un petit exemple. Si tu sais reconnaître une balise mais pas dire pourquoi elle est utilisée, la compréhension est encore fragile. Le but du mini-test est de repérer les points à retravailler, pas de prouver que tu n'as jamais le droit de te tromper.

## Cours : Comment raisonner et vérifier
Pour chaque élément HTML rencontré, explique son rôle, son emplacement et un exemple d'utilisation. Ensuite, ouvre la page dans le navigateur et vérifie le résultat. Si tu obtiens un résultat inattendu, change une seule chose à la fois. Note l'erreur, sa cause et la correction. Cette trace devient une fiche de révision personnelle et t'évite de refaire la même recherche à chaque fois.

# Jour 11
## Cours : Sélecteur, propriété et valeur CSS
Une règle CSS est composée d'un **sélecteur**, d'un bloc de déclarations, de **propriétés** et de **valeurs**. Dans `h1 { color: blue; }`, `h1` sélectionne les titres de niveau 1, `color` est la propriété et `blue` sa valeur. Les accolades délimitent le bloc ; le point-virgule termine une déclaration. Une classe, écrite avec un point (`.important`), permet de cibler plusieurs éléments qui partagent un rôle visuel.

## Cours : Comment raisonner et vérifier
Quand une règle ne s'applique pas, vérifie dans cet ordre : le fichier CSS est-il bien relié ? le sélecteur correspond-il à l'élément ? la propriété est-elle écrite correctement ? une autre règle plus prioritaire la remplace-t-elle ? La **cascade** est le mécanisme qui départage plusieurs règles applicables. Évite d'ajouter des règles au hasard : identifie d'abord celle qui gagne et pourquoi.

# Jour 12
## Cours : Couleur, contraste, police et unité
Une couleur peut être écrite avec un nom (`tomato`), une notation hexadécimale (`#336699`) ou une fonction comme `rgb(51, 102, 153)`. Le **contraste** est la différence de luminosité entre le texte et son arrière-plan ; s'il est trop faible, le texte devient difficile à lire. Une **police** définit le dessin des caractères. Une **unité** indique comment mesurer une taille : `px` est une unité fixe CSS, `rem` dépend de la taille de police de l'élément racine et `%` dépend du contexte.

## Cours : Comment raisonner et vérifier
Choisis d'abord une taille de texte confortable et une couleur lisible, puis vérifie sur un écran réel. Ne choisis pas une couleur uniquement parce qu'elle est jolie : le texte doit rester lisible. Pour les tailles, `rem` est souvent pratique parce que la personne peut agrandir la taille de base dans son navigateur. Une variable CSS comme `--couleur-principale` évite de recopier la même valeur partout.

# Jour 13
## Cours : Modèle de boîte : contenu, padding, bordure et marge
En CSS, chaque élément rectangulaire suit le **modèle de boîte**. Le contenu est la zone qui contient le texte ou l'image. `padding` est l'espace intérieur entre le contenu et la bordure. `border` dessine le contour. `margin` est l'espace extérieur qui sépare la boîte des autres éléments. Avec `box-sizing: border-box`, la largeur déclarée inclut le contenu, le padding et la bordure, ce qui rend les calculs de dimensions plus prévisibles.

## Cours : Comment raisonner et vérifier
Si une carte de 300 px devient plus large que 300 px, regarde si son padding et sa bordure s'ajoutent à la largeur. `box-sizing: border-box` simplifie ce calcul. Pour trouver un problème d'espacement, distingue toujours l'espace intérieur (`padding`) de l'espace extérieur (`margin`). Ajouter des marges au hasard peut masquer le problème sans le résoudre.

# Jour 14
## Cours : Flexbox et Grid : organiser des éléments
**Flexbox** est un système de mise en page qui organise des éléments sur un axe principal : en ligne ou en colonne. `display: flex` active ce système ; `justify-content` répartit les éléments sur l'axe principal et `align-items` les aligne sur l'axe transversal. **Grid** organise plutôt une mise en page en lignes et colonnes, ce qui est utile pour des grilles de cartes ou des zones plus structurées.

## Cours : Comment raisonner et vérifier
Commence par identifier la forme recherchée. Pour une barre de navigation avec des éléments alignés, Flexbox est souvent adapté. Pour une galerie de cartes en plusieurs colonnes, Grid est souvent plus simple. Si un élément ne s'aligne pas, vérifie quel conteneur porte `display: flex` ou `display: grid` : ces propriétés agissent sur les enfants directs du conteneur, pas sur tous les descendants.

# Jour 15
## Cours : Responsive : adapter plutôt que réduire
Le **responsive design** consiste à adapter la présentation à la largeur disponible, au lieu de fabriquer une seule version destinée à un grand écran. Une **media query** (`@media`) applique certaines règles CSS lorsque des conditions sont vraies, par exemple quand la fenêtre est étroite. Une mise en page flexible, des images qui ne dépassent pas leur conteneur et des tailles de texte lisibles constituent une bonne base.

## Cours : Comment raisonner et vérifier
Teste au moins une largeur de téléphone, une tablette et un écran large. Une page responsive ne se résume pas à réduire tous les textes : les colonnes peuvent devenir une seule colonne, la navigation peut changer de disposition et les boutons doivent rester faciles à toucher. Si une barre de défilement horizontale apparaît, cherche l'élément trop large au lieu de cacher simplement le débordement.

# Jour 16
## Cours : JavaScript, instruction, valeur et console
JavaScript est un langage de programmation utilisé dans le navigateur pour rendre une page interactive, mais il peut aussi fonctionner sur un serveur. Une **valeur** est une donnée manipulée par le programme : un texte, un nombre ou un booléen. Une **instruction** demande une action. La **console** est un panneau de diagnostic du navigateur dans lequel on peut afficher des informations et lire les erreurs ; ce n'est pas le contenu visible de la page.

## Cours : Comment raisonner et vérifier
`console.log('Bonjour')` demande à JavaScript d'écrire le texte dans la console. Cela ne crée pas un paragraphe visible sur la page. Pour comprendre une erreur, lis son type, son message et l'endroit indiqué. Une erreur `ReferenceError` signifie souvent qu'un nom n'existe pas dans le contexte courant ; une `SyntaxError` signale généralement une écriture que JavaScript ne peut pas analyser.

# Jour 17
## Cours : Variable, constante et affectation
Une **variable** est un nom associé à une valeur afin de pouvoir la réutiliser. `const` crée une variable dont la liaison ne peut pas être réaffectée ; `let` crée une variable que l'on pourra réaffecter. Le signe `=` est une **affectation** : JavaScript évalue ce qui se trouve à droite, puis place le résultat dans le nom à gauche. Ce n'est pas le test d'égalité ; pour comparer, on utilise notamment `===`.

## Cours : Comment raisonner et vérifier
Lis `let points = 5; points = points + 10;` comme deux étapes : JavaScript lit l'ancienne valeur 5, calcule 15, puis remplace la valeur associée à `points`. Pour choisir, utilise `const` tant que tu n'as pas besoin de réaffecter la variable. Un nom comme `prixTotal` explique mieux son rôle qu'une lettre comme `x`.

# Jour 18
## Cours : Types de données et conversion
Le **type** indique la nature d'une valeur et les opérations qu'on peut lui appliquer. Une chaîne (`string`) est du texte, un nombre (`number`) sert aux calculs, un booléen (`boolean`) vaut `true` ou `false`, et `undefined` indique souvent qu'aucune valeur n'a été définie. Une saisie provenant d'un champ HTML est généralement du texte, même si elle ressemble à un nombre.

## Cours : Comment raisonner et vérifier
Ainsi, `'10' + 5` peut produire `'105'` parce que l'opérateur `+` assemble du texte dans ce contexte. Pour calculer, convertis explicitement : `Number('10') + 5` donne `15`. Vérifie ensuite que la conversion a réussi : `Number('bonjour')` donne `NaN`, qui signifie « Not a Number ». Ne suppose jamais qu'une donnée saisie est déjà du bon type.

# Jour 19
## Cours : DOM, sélection et contenu sûr
Le **DOM** (Document Object Model) est la représentation de la page que le navigateur met à disposition de JavaScript. On peut rechercher un élément avec `document.querySelector`, lire son contenu ou le modifier. `textContent` lit ou remplace le texte d'un élément. `innerHTML` interprète le texte fourni comme du HTML, ce qui peut créer des éléments et introduire un risque si le contenu vient d'une personne.

## Cours : Comment raisonner et vérifier
Si `document.querySelector('#message')` ne trouve aucun élément, le résultat est `null`. Essayer ensuite de modifier `textContent` provoque une erreur, car `null` n'est pas un élément. Vérifie l'identifiant dans le HTML et assure-toi que le script s'exécute après la création de l'élément. Pour afficher une saisie utilisateur, préfère `textContent` à `innerHTML`.

# Jour 20
## Cours : Opérateurs, priorité et calcul contrôlé
Un **opérateur** est un symbole qui effectue une opération : `+` additionne, `-` soustrait, `*` multiplie, `/` divise et `%` donne le reste d'une division. Les opérations suivent des règles de priorité : la multiplication est effectuée avant l'addition, sauf si des parenthèses imposent un autre ordre. Les nombres décimaux sont représentés en mémoire avec une précision limitée, ce qui peut produire de petites différences d'arrondi.

## Cours : Comment raisonner et vérifier
Pour calculer le prix de trois articles à 500 FCFA, écris `500 * 3` et non `500 + 3`. Pour un calcul complexe, utilise des parenthèses et des variables intermédiaires aux noms clairs. Si tu travailles avec de l'argent, réfléchis à la précision attendue et à l'arrondi final ; ne compare pas aveuglément deux nombres décimaux avec une égalité stricte.

# Jour 21
## Cours : Condition, branche et ordre des tests
Une **condition** est une expression dont le résultat est vrai (`true`) ou faux (`false`). `if` exécute un bloc si la condition est vraie ; `else if` teste un autre cas lorsque les précédents ont échoué ; `else` couvre les cas restants. Les **accolades** délimitent le bloc d'instructions. L'ordre des conditions compte : un cas général placé trop tôt peut empêcher un cas plus précis d'être atteint.

## Cours : Comment raisonner et vérifier
Pour attribuer une mention, teste d'abord la note la plus élevée : `if (note >= 16)`, puis `else if (note >= 10)`, puis `else`. Avec une note de 17, le premier cas doit s'appliquer. Teste toujours les frontières : 9, 10, 15, 16. Les valeurs exactement au seuil permettent de repérer une confusion entre `>` (« strictement supérieur ») et `>=` (« supérieur ou égal »).

# Jour 22
## Cours : Comparaison, ET, OU et négation
`===` vérifie que deux valeurs sont égales sans conversion automatique de type ; `!==` vérifie qu'elles sont différentes. `&&` signifie **ET** : les deux conditions doivent être vraies. `||` signifie **OU** : au moins une condition doit être vraie. `!` signifie **NON** : il inverse un booléen. Une condition composée doit être lue mot par mot, comme une phrase logique.

## Cours : Comment raisonner et vérifier
Exemple : `age >= 18 && inscrit === true` signifie que la personne doit avoir au moins 18 ans ET être inscrite. Pour autoriser deux villes, `ville === 'Cotonou' || ville === 'Porto-Novo'` suffit si l'une des deux correspond. Attention : `ville === 'Cotonou' || 'Porto-Novo'` est une erreur logique, car le second texte seul est considéré comme vrai. Répète la comparaison complète.

# Jour 23
## Cours : Boucle, répétition et condition d'arrêt
Une **boucle** répète des instructions. `for` est pratique lorsque l'on sait comment faire évoluer un compteur ; `while` répète tant qu'une condition reste vraie. Une boucle doit avoir une condition d'arrêt qui finira par devenir fausse. Si cette condition ne change jamais, le programme peut rester bloqué dans une boucle infinie.

## Cours : Comment raisonner et vérifier
Pour afficher les nombres de 1 à 5, un compteur commence à 1, la condition vérifie qu'il ne dépasse pas 5 et l'instruction d'évolution ajoute 1. Vérifie le début, la condition et l'évolution séparément. Les erreurs de boucle sont souvent des erreurs de limite : commence-t-on à 0 ou à 1 ? inclut-on la dernière valeur ? Fais une trace écrite des valeurs successives.

# Jour 24
## Cours : Fonction, appel et responsabilité
Une **fonction** est un bloc de code nommé que l'on peut exécuter plusieurs fois. La **déclaration** décrit ce que la fonction fera ; l'**appel** demande réellement son exécution. Définir une fonction ne suffit donc pas à lancer son code. Une fonction devrait idéalement avoir une responsabilité claire, par exemple calculer un total ou afficher un message, plutôt que tout faire à la fois.

## Cours : Comment raisonner et vérifier
Dans `function saluer() { console.log('Bonjour'); }`, le message ne s'affiche que lorsque tu écris `saluer()`. Les parenthèses servent à appeler la fonction. Si rien ne se passe, vérifie que tu l'as bien appelée et que son nom est écrit de la même manière. Découper un programme en fonctions facilite les tests, la lecture et la correction.

# Jour 25
## Cours : Paramètres, arguments et return
Un **paramètre** est le nom prévu dans la définition d'une fonction ; un **argument** est la valeur réelle fournie au moment de l'appel. `return` renvoie un résultat à l'endroit où la fonction a été appelée et termine son exécution. `console.log` affiche une valeur, mais ne la renvoie pas automatiquement : afficher un résultat et retourner un résultat sont deux actions différentes.

## Cours : Comment raisonner et vérifier
Dans `function doubler(nombre) { return nombre * 2; }`, `nombre` est le paramètre. Dans `doubler(6)`, `6` est l'argument et la fonction renvoie `12`. Si une fonction ne contient aucun `return`, son résultat est généralement `undefined`. Pour réutiliser un calcul dans une autre partie du programme, retourne-le plutôt que de seulement l'afficher.

# Jour 26
## Cours : Tableau, indice et parcours
Un **tableau** (`array`) rassemble plusieurs valeurs dans un ordre précis. Chaque élément possède un **indice** qui commence à 0 : le premier élément est à l'indice 0, le deuxième à l'indice 1. `length` indique le nombre d'éléments, pas l'indice du dernier. `push` ajoute un élément à la fin ; une boucle permet de parcourir les valeurs une par une.

## Cours : Comment raisonner et vérifier
Si `notes` contient trois valeurs, ses indices sont 0, 1 et 2, tandis que `notes.length` vaut 3. Le dernier élément se trouve donc à `notes[notes.length - 1]`. Un accès à un indice absent renvoie `undefined`. Avant de lire un élément, vérifie que le tableau contient bien cette position. Choisis une boucle adaptée et évite de modifier le tableau pendant que tu le parcours sans comprendre l'effet.

# Jour 27
## Cours : Objet, propriété et JSON
Un **objet** regroupe des informations liées sous forme de paires **clé-valeur**. La clé décrit l'information (`nom`, `age`) et la valeur contient la donnée (`'Awa'`, `20`). On lit une propriété avec `eleve.nom` ou `eleve['nom']`. **JSON** est un format texte standard pour représenter des données structurées ; il ressemble aux objets JavaScript, mais ses règles sont plus strictes.

## Cours : Comment raisonner et vérifier
`JSON.stringify(objet)` transforme un objet JavaScript en texte JSON, par exemple pour l'enregistrer ou l'envoyer. `JSON.parse(texte)` fait l'opération inverse. Une erreur de syntaxe peut venir d'une virgule oubliée, de guillemets simples utilisés à la place des guillemets doubles dans le JSON, ou d'une accolade manquante. Ne confonds pas l'objet en mémoire avec le texte qui le représente.

# Jour 28
## Cours : Créer, placer et styliser un élément
Avec le DOM, `document.createElement('li')` crée un élément en mémoire. Il n'apparaît pas encore dans la page : il faut l'ajouter à un parent, par exemple avec `liste.appendChild(element)` ou `liste.append(element)`. Une **classe CSS** est un nom réutilisable qui permet de définir l'apparence dans la feuille de style, sans mélanger la présentation et la logique JavaScript.

## Cours : Comment raisonner et vérifier
Procède en quatre étapes : créer l'élément, définir son texte, lui ajouter éventuellement une classe, puis l'insérer dans le bon parent. Si l'élément n'apparaît pas, vérifie qu'il a bien été ajouté et que le parent existe. Si tu utilises `querySelector`, vérifie qu'il retourne un élément et non `null`. Évite de construire du HTML avec une saisie utilisateur.

# Jour 29
## Cours : Événement, écouteur et formulaire
Un **événement** est quelque chose qui se produit dans la page : clic, saisie, envoi d'un formulaire ou chargement. `addEventListener` installe un **écouteur**, c'est-à-dire une fonction qui sera appelée lorsque l'événement choisi se produira. Pour un formulaire, l'événement `submit` correspond à la tentative d'envoi, qu'elle vienne d'un clic ou de la touche Entrée.

## Cours : Comment raisonner et vérifier
`event.preventDefault()` empêche le comportement automatique du navigateur, par exemple le rechargement de la page lors de l'envoi. Ensuite, lis les valeurs, vérifie-les et affiche un retour clair. Ne te contente pas de vérifier que le bouton a été cliqué : vérifie aussi que les champs contiennent des données valides. Une erreur utile explique ce qui manque et comment le corriger.

# Jour 30
## Cours : Construire un petit projet et le tester
Un projet est plus facile à réaliser lorsqu'on le découpe en fonctions simples : récupérer les valeurs, vérifier les saisies, faire le calcul, puis afficher le résultat. Un **cas limite** est une situation située au bord de ce que le programme doit accepter : champ vide, zéro, nombre négatif, très grande valeur ou texte à la place d'un nombre. Ces cas révèlent des défauts que l'exemple idéal ne montre pas.

## Cours : Comment raisonner et vérifier
Pour une calculatrice, teste `2 + 3`, puis `0 + 0`, un champ vide, une saisie non numérique et une division par zéro si cette opération existe. Observe le résultat réellement obtenu et compare-le au résultat attendu. Le **débogage** consiste à localiser la cause d'un problème, pas à modifier le code au hasard. Change une chose, relance le test et note si le comportement s'améliore.

# Jour 31
## Objectif
À la fin de cette leçon, tu dois pouvoir : Expliquer ce qu’est Python, reconnaître une instruction et faire exécuter un premier calcul.

## Cours : Comprendre la notion
Python est un **langage de programmation** : on écrit des instructions dans un fichier texte, puis l'interpréteur Python les lit et les exécute. Un **interpréteur** est le programme qui comprend les instructions Python et les fait fonctionner. Python est apprécié pour sa syntaxe lisible, mais il faut tout de même respecter les règles d'écriture : indentation, parenthèses, guillemets et noms exacts.

## Cours : Exemple expliqué pas à pas
`print('Bonjour')` demande à Python d'afficher le texte Bonjour. Les guillemets indiquent que Bonjour est une chaîne de caractères, c'est-à-dire du texte. `print(12 * 8)` demande un calcul : Python effectue la multiplication avant d'afficher le résultat `96`. La différence est importante : `'12 * 8'` serait du texte, tandis que `12 * 8` est une expression mathématique.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas Python et l'éditeur dans lequel tu écris le code. L'éditeur sert à rédiger ; Python exécute le fichier. Une erreur de syntaxe signifie que le code ne respecte pas la grammaire du langage. Commence par lire la ligne indiquée, puis vérifie les guillemets, parenthèses et deux-points. Entraîne-toi à expliquer chaque ligne avant de l'exécuter.

## Cours : Vocabulaire expliqué
- **Langage de programmation** : langage avec des règles précises qui permet d'écrire des instructions exécutables par un ordinateur.
- **Interpréteur** : programme qui lit le code Python et exécute les instructions.
- **Instruction** : ordre individuel, comme afficher un message ou calculer un produit.
- **Expression** : morceau de code qui produit une valeur, par exemple `12 * 8`.

# Jour 32
## Objectif
À la fin de cette leçon, tu dois pouvoir : Enregistrer un fichier Python, se placer dans le bon dossier et lancer le script depuis le terminal.

## Cours : Comprendre la notion
Un **script** est un fichier qui contient des instructions destinées à être exécutées. Un fichier Python porte généralement l'extension `.py`, par exemple `bonjour.py`. Le programme `python` ou `python3` lance l'interpréteur. Le **terminal** est une interface dans laquelle on tape des commandes textuelles ; il permet notamment de se déplacer dans les dossiers et de lancer un script.

## Cours : Exemple expliqué pas à pas
Enregistre le fichier avant de l'exécuter. Dans le terminal, place-toi dans le dossier qui contient le fichier, puis lance une commande adaptée à ton installation, par exemple `python bonjour.py` ou `python3 bonjour.py`. Le nom doit correspondre exactement au fichier. Si le terminal dit que la commande n'existe pas, Python n'est peut-être pas installé ou son chemin n'est pas configuré.

## Cours : Erreurs fréquentes et méthode de vérification
Un script qui ne démarre pas n'a pas forcément un problème dans son code. Distingue trois situations : commande Python introuvable, fichier introuvable, erreur dans le programme. Vérifie d'abord le dossier courant avec `pwd` (macOS/Linux) ou `cd` (Windows), puis le nom du fichier. Ne renomme pas un fichier au hasard et ne copie pas une commande sans comprendre dans quel dossier elle doit être lancée.

## Cours : Vocabulaire expliqué
- **Script** : fichier qui contient des instructions à exécuter, généralement enregistré avec l'extension `.py`.
- **Terminal** : fenêtre dans laquelle on écrit des commandes pour agir sur l'ordinateur.
- **Dossier courant** : dossier dans lequel le terminal cherche les fichiers quand on donne un chemin relatif.
- **PATH** : liste d'emplacements dans lesquels le système cherche les programmes lancés par leur nom.

# Jour 33
## Objectif
À la fin de cette leçon, tu dois pouvoir : Demander une information avec input(), la conserver et l’afficher avec print() et une f-string.

## Cours : Comprendre la notion
`print()` affiche des informations à l'écran. `input()` pose une question et attend que la personne saisisse une réponse. Cette réponse est renvoyée sous forme de **chaîne de caractères** (du texte), même si la personne tape des chiffres. Une **fonction** est une commande réutilisable ; les parenthèses servent à lui transmettre des informations ou à l'appeler.

## Cours : Exemple expliqué pas à pas
Dans `prenom = input('Ton prénom : ')`, Python affiche la question, attend la saisie, puis range la réponse dans `prenom`. Ensuite `print(f'Bonjour {prenom}')` affiche une phrase dans laquelle la valeur de la variable remplace `{prenom}`. Le `f` devant les guillemets active une **f-string**, une chaîne dans laquelle on peut insérer des variables ou expressions entre accolades.

## Cours : Erreurs fréquentes et méthode de vérification
Si tu veux faire un calcul avec une réponse de `input()`, convertis-la d'abord en nombre : `age = int(input('Ton âge : '))`. `int()` convertit en entier. Si la personne tape des lettres, la conversion échoue ; tu apprendras à gérer ce cas avec `try` et `except`. Ne suppose pas qu'une réponse utilisateur est toujours correcte.

## Cours : Vocabulaire expliqué
- **Entrée** : information fournie au programme, ici par le clavier.
- **Sortie** : information que le programme renvoie ou affiche.
- **Chaîne de caractères** : valeur texte, même si elle contient des chiffres.
- **F-string** : texte précédé de `f`, qui permet d'insérer des valeurs entre accolades.

# Jour 34
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer des variables et distinguer les types texte, entier, décimal et booléen.

## Cours : Comprendre la notion
Une **variable** est un nom qui permet de retrouver une valeur. En Python, on crée une variable en lui affectant une valeur : `nom = 'Awa'`. Le type dépend de la valeur : `str` désigne du texte, `int` un entier, `float` un nombre décimal et `bool` une valeur logique (`True` ou `False`). Le type détermine les opérations possibles et la façon dont Python interprète la valeur.

## Cours : Exemple expliqué pas à pas
`age = 20` crée un entier ; `taille = 1.65` crée un nombre décimal ; `inscrit = True` crée un booléen. `type(age)` permet d'observer le type d'une valeur. Les noms de variables doivent être explicites : `nombre_eleves` est plus compréhensible que `n`. En Python, on utilise souvent des minuscules et des underscores pour séparer les mots : c'est le style `snake_case`.

## Cours : Erreurs fréquentes et méthode de vérification
Une erreur fréquente est de confondre le nombre `20` avec le texte `'20'`. Ils s'affichent de manière proche, mais ne sont pas du même type. Le texte peut être concaténé, c'est-à-dire collé à un autre texte ; le nombre peut être utilisé dans un calcul. Quand un résultat est surprenant, affiche `type(variable)` pour vérifier ce que contient réellement la variable.

## Cours : Vocabulaire expliqué
- **Variable** : nom qui permet de retrouver une valeur pendant l'exécution.
- **Type** : catégorie d'une valeur, qui détermine les opérations possibles.
- **Entier (`int`)** : nombre sans partie décimale.
- **Booléen (`bool`)** : valeur logique qui vaut `True` ou `False`.

# Jour 35
## Objectif
À la fin de cette leçon, tu dois pouvoir : Convertir une saisie en nombre, effectuer un calcul de prix et expliquer le calcul de la taxe.

## Cours : Comprendre la notion
Une **conversion** transforme une valeur d'un type vers un autre. `int('12')` transforme le texte `'12'` en entier `12` ; `float('12.5')` produit un nombre décimal. `str(12)` transforme le nombre 12 en texte. Une conversion peut échouer si le texte ne représente pas un nombre valide. Pour un calcul commercial, il faut aussi identifier les unités : prix en FCFA, quantité en articles et total en FCFA.

## Cours : Exemple expliqué pas à pas
Pour calculer un total avec une taxe de 18 %, commence par convertir le prix et la quantité si elles viennent de `input()`. Le montant hors taxe est `prix * quantite`. La taxe est `montant * 0.18`, et le total toutes taxes comprises est `montant * 1.18`. `round(total)` arrondit le résultat. Décompose le calcul en variables intermédiaires : tu peux ainsi vérifier chaque étape et repérer plus facilement une erreur.

## Cours : Erreurs fréquentes et méthode de vérification
N'ajoute pas directement un texte à un nombre : Python ne sait pas toujours quelle conversion tu souhaites. Ne multiplie pas un prix par le taux de taxe sans tenir compte de la quantité. Vérifie aussi le sens du taux : 18 % s'écrit `0.18` dans un calcul, pas `18`. Pour des calculs financiers réels, la précision monétaire doit être traitée soigneusement ; l'exercice utilise ici un calcul pédagogique simple.

## Cours : Vocabulaire expliqué
- **Conversion** : transformation d'une valeur d'un type vers un autre.
- **Entier (`int`)** : nombre comme 0, 12 ou -4.
- **Décimal (`float`)** : nombre qui peut avoir une partie après le point, comme 2.5.
- **Taux** : proportion exprimée ici sous forme décimale ; 18 % correspond à 0.18.

# Jour 36
## Objectif
À la fin de cette leçon, tu dois pouvoir : Construire une décision avec if, elif et else et tester les seuils de chaque cas.

## Cours : Comprendre la notion
Une **condition** permet au programme de choisir un chemin selon une situation. `if` signifie « si » ; `elif` signifie « sinon, si » ; `else` signifie « dans tous les autres cas ». Après chaque ligne de condition, les deux-points `:` annoncent un bloc. Les instructions du bloc sont indentées, généralement de quatre espaces. En Python, l'indentation fait partie de la syntaxe : elle indique quelles instructions appartiennent au même bloc.

## Cours : Exemple expliqué pas à pas
Pour classer une note : si elle est supérieure ou égale à 16, afficher « Très bien » ; sinon, si elle est supérieure ou égale à 10, afficher « Admis » ; sinon afficher « À revoir ». On teste le seuil le plus élevé en premier. Si on commence par `note >= 10`, une note de 17 entre déjà dans ce cas et le cas `>= 16` ne sera jamais atteint.

## Cours : Erreurs fréquentes et méthode de vérification
Teste les seuils et les valeurs voisines : 9, 10, 15, 16. Cela permet de vérifier si tu as choisi `>` ou `>=` correctement. Une erreur d'indentation peut déplacer un `print` hors du bloc attendu. Si le programme donne une mention incorrecte, écris les conditions dans l'ordre et vérifie laquelle devient vraie pour la note concernée.

## Cours : Vocabulaire expliqué
- **Condition** : expression dont le résultat est vrai ou faux.
- **Branche** : partie du code exécutée selon le résultat d'une condition.
- **Seuil** : valeur à partir de laquelle une règle change, par exemple la note 10.
- **Indentation** : espaces au début d'une ligne qui indiquent le bloc auquel elle appartient.

# Jour 37
## Objectif
À la fin de cette leçon, tu dois pouvoir : Répéter des instructions avec for et while, utiliser range() et calculer une somme.

## Cours : Comprendre la notion
Une **boucle** répète une partie du programme. `for` parcourt les éléments d'une séquence ou les nombres produits par `range()`. `while` répète un bloc tant qu'une condition reste vraie. `range(1, 6)` produit les nombres 1, 2, 3, 4 et 5 : la borne de fin 6 n'est pas incluse. Cette règle explique pourquoi une boucle peut commencer à 0 et s'arrêter juste avant la longueur d'une liste.

## Cours : Exemple expliqué pas à pas
Pour afficher la table de 7, `for n in range(1, 11): print(7 * n)` calcule les produits de 7 × 1 à 7 × 10. Pour calculer une somme, crée d'abord `total = 0`, puis ajoute chaque nombre avec `total += n`. Cette écriture signifie `total = total + n` : on reprend l'ancien total et on y ajoute la nouvelle valeur.

## Cours : Erreurs fréquentes et méthode de vérification
Une boucle `while` doit modifier une variable qui intervient dans sa condition, sinon elle peut ne jamais s'arrêter. Pour une boucle `for`, vérifie le début et la fin de `range()`. Pour une somme, assure-toi d'ajouter la valeur au total au lieu de remplacer le total par cette valeur. Trace trois passages sur papier pour voir comment évoluent les variables.

## Cours : Vocabulaire expliqué
- **Boucle** : mécanisme qui répète des instructions.
- **Itération** : un passage dans le corps d'une boucle.
- **Compteur** : variable qui suit le nombre de passages ou la position actuelle.
- **Accumulation** : ajout progressif de valeurs dans un total.

# Jour 38
## Objectif
À la fin de cette leçon, tu dois pouvoir : Définir et appeler une fonction, utiliser un paramètre, une valeur par défaut et return.

## Cours : Comprendre la notion
Une **fonction** rassemble des instructions sous un nom afin de pouvoir les réutiliser. On la définit avec `def`, suivi du nom, des parenthèses et de `:`. Le code indenté sous cette ligne constitue son corps. Définir une fonction ne l'exécute pas : il faut ensuite l'**appeler**, c'est-à-dire écrire son nom suivi de parenthèses. Une fonction peut recevoir des paramètres et renvoyer un résultat.

## Cours : Exemple expliqué pas à pas
`def calculer_total(prix, quantite=1): return prix * quantite` définit une fonction. `prix` et `quantite` sont des paramètres. `quantite=1` est une valeur par défaut : si on ne fournit pas de quantité, Python utilise 1. `calculer_total(2500, 3)` renvoie 7500 ; `calculer_total(2500)` renvoie 2500. Le résultat peut être affiché, stocké ou utilisé dans un autre calcul.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas `return` et `print`. `return` renvoie une valeur au programme ; `print` montre une information à l'écran. Si tu veux réutiliser le total, renvoie-le. Donne à chaque fonction une tâche précise et un nom qui décrit son action. Vérifie aussi les paramètres : un prix attendu en nombre ne doit pas être fourni sous forme de texte sans conversion.

## Cours : Vocabulaire expliqué
- **Définition** : création d'une fonction avec `def`, sans l'exécuter immédiatement.
- **Appel** : utilisation d'une fonction pour exécuter son contenu.
- **Paramètre** : nom qui reçoit une valeur dans la définition de la fonction.
- **Valeur retournée** : résultat transmis au code appelant avec `return`.

# Jour 39
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer et parcourir une liste, ajouter un élément, calculer une moyenne et utiliser un tuple.

## Cours : Comprendre la notion
Une **liste** (`list`) regroupe plusieurs valeurs dans un ordre et peut être modifiée. Elle s'écrit entre crochets : `[12, 15, 9]`. `append()` ajoute une valeur à la fin. Un **tuple** regroupe aussi plusieurs valeurs ordonnées, mais il ne peut pas être modifié après sa création ; il s'écrit souvent entre parenthèses : `(6.5, 2.1)`. On utilise un tuple pour des valeurs qui forment un ensemble fixe, comme des coordonnées.

## Cours : Exemple expliqué pas à pas
Pour calculer une moyenne, additionne les notes, puis divise le total par le nombre de notes. `len(notes)` renvoie le nombre d'éléments. Si `notes = [12, 15, 9]`, la somme est 36, la longueur est 3 et la moyenne est 12. Une boucle `for note in notes` permet de traiter chaque note sans devoir connaître son indice.

## Cours : Erreurs fréquentes et méthode de vérification
Une liste vide a une longueur de zéro : il faut éviter de diviser par `len(notes)` si aucune note n'a été ajoutée. Vérifie que les éléments sont bien des nombres. N'essaie pas de modifier un tuple avec `append()`, car cette méthode appartient aux listes. Choisis la structure selon le besoin : collection modifiable ou groupe de valeurs fixe.

## Cours : Vocabulaire expliqué
- **Liste** : collection ordonnée et modifiable de valeurs.
- **Tuple** : collection ordonnée qui ne peut pas être modifiée après sa création.
- **Indice** : position d'un élément dans une collection ; le premier indice est 0.
- **Moyenne** : somme des valeurs divisée par le nombre de valeurs.

# Jour 40
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer un dictionnaire, lire et ajouter des propriétés, puis parcourir les paires clé-valeur.

## Cours : Comprendre la notion
Un **dictionnaire** (`dict`) stocke des informations sous forme de paires clé-valeur. Une clé sert à retrouver une information ; une valeur est la donnée associée. Exemple : `eleve = {'nom': 'Awa', 'age': 20}`. Ici, `'nom'` et `'age'` sont des clés. On lit une valeur avec `eleve['nom']`. Contrairement à une liste, on ne cherche pas d'abord par position, mais par clé.

## Cours : Exemple expliqué pas à pas
On peut ajouter ou modifier une information avec `eleve['ville'] = 'Cotonou'`. La méthode `.items()` permet de parcourir les paires clé-valeur : `for cle, valeur in eleve.items(): print(cle, valeur)`. Cela est utile quand on veut afficher toutes les informations d'une fiche. Les clés doivent être uniques : si on réutilise une clé, sa valeur précédente est remplacée.

## Cours : Erreurs fréquentes et méthode de vérification
Lire une clé absente avec les crochets provoque une `KeyError`. Si la clé peut manquer, `.get('telephone')` permet de demander une valeur sans provoquer cette erreur, avec la possibilité de fournir une valeur par défaut. Vérifie l'orthographe des clés : `'Nom'` et `'nom'` sont différentes. Un dictionnaire est adapté à une fiche ; une liste de dictionnaires peut représenter plusieurs fiches.

## Cours : Vocabulaire expliqué
- **Dictionnaire** : collection qui associe des clés à des valeurs.
- **Clé** : nom utilisé pour retrouver une valeur dans le dictionnaire.
- **Valeur** : information rangée sous une clé.
- **`items()`** : méthode qui permet de parcourir les clés et leurs valeurs ensemble.

# Jour 41
## Objectif
À la fin de cette leçon, tu dois pouvoir : Nettoyer une chaîne, la transformer, la découper en mots et compter les éléments.

## Cours : Comprendre la notion
Une **chaîne de caractères** (`str`) est une suite de caractères : lettres, chiffres, espaces et symboles. On peut la créer avec des guillemets simples ou doubles. Les chaînes possèdent des méthodes utiles : `strip()` retire les espaces au début et à la fin, `lower()` met en minuscules, `upper()` met en majuscules et `split()` découpe le texte en morceaux selon un séparateur.

## Cours : Exemple expliqué pas à pas
Si `phrase = '  koffi apprend python  '`, `phrase.strip()` retire les espaces autour. `.title()` transforme le début des mots en majuscules ; `.split()` renvoie une liste de mots ; `len(phrase.split())` compte ces mots. Attention : les méthodes de chaîne renvoient généralement une nouvelle valeur, elles ne modifient pas toujours la chaîne d'origine. Il faut donc enregistrer le résultat si tu veux le conserver.

## Cours : Erreurs fréquentes et méthode de vérification
`len(phrase)` compte les caractères, espaces compris ; `len(phrase.split())` compte les morceaux obtenus après découpage. Ce ne sont pas les mêmes mesures. Les espaces multiples et la ponctuation peuvent aussi influencer le découpage. Pour nettoyer une saisie, commence souvent par `strip()`, puis applique les transformations nécessaires. Garde la version originale si tu dois la comparer ou l'afficher plus tard.

## Cours : Vocabulaire expliqué
- **Chaîne** : texte composé de caractères.
- **Méthode** : fonction attachée à une valeur, appelée avec un point, comme `phrase.strip()`.
- **Découpage (`split`)** : séparation d'un texte en plusieurs morceaux.
- **Longueur (`len`)** : nombre de caractères ou d'éléments, selon la valeur fournie.

# Jour 42
## Objectif
À la fin de cette leçon, tu dois pouvoir : Ouvrir un fichier en lecture et écriture, enregistrer du texte et relire son contenu sans oublier de le fermer.

## Cours : Comprendre la notion
Un **fichier** permet de conserver des informations après la fermeture du programme. `open()` ouvre un fichier et renvoie un objet qui permet de lire ou d'écrire. Le mode `'w'` ouvre en écriture et remplace le contenu existant ; le mode `'a'` ajoute à la fin ; le mode `'r'` lit le contenu. `with` ouvre le fichier et le ferme automatiquement à la fin du bloc, même si une erreur survient.

## Cours : Exemple expliqué pas à pas
`with open('notes.txt', 'w', encoding='utf-8') as fichier:` ouvre le fichier en écriture. `fichier.write('Première ligne\n')` écrit du texte ; `\n` représente un saut de ligne. Pour relire, ouvre le fichier en mode `'r'`, puis utilise `read()` pour tout lire ou `readlines()` pour obtenir une liste de lignes. `encoding='utf-8'` permet de conserver correctement les caractères accentués.

## Cours : Erreurs fréquentes et méthode de vérification
Le mode `'w'` efface le contenu précédent : ne l'utilise pas si tu souhaites ajouter des informations. Un fichier peut ne pas exister au moment de la lecture, ce qui provoque `FileNotFoundError`. Vérifie le dossier courant et le chemin. Fermer un fichier est important pour libérer la ressource et garantir l'écriture ; `with` évite d'oublier cette étape.

## Cours : Vocabulaire expliqué
- **Persistance** : capacité à conserver une information après la fin du programme.
- **Mode `w`** : ouverture en écriture qui remplace le contenu précédent.
- **Mode `r`** : ouverture en lecture.
- **Encodage UTF-8** : manière courante de représenter les caractères, y compris les accents.

# Jour 43
## Objectif
À la fin de cette leçon, tu dois pouvoir : Anticiper une conversion invalide avec try et except et afficher une explication utile.

## Cours : Comprendre la notion
Une **exception** est un événement qui interrompt normalement le déroulement du programme parce qu'une opération n'a pas pu être réalisée. Par exemple, `int('douze')` ne peut pas convertir le mot en entier et déclenche `ValueError`. `try` indique le code à tenter ; `except` indique quoi faire si une exception précise se produit. On parle de **gestion d'erreur** parce qu'on prévoit une réponse au problème au lieu de laisser le programme s'arrêter brutalement.

## Cours : Exemple expliqué pas à pas
Place seulement l'opération risquée dans le bloc `try`. Si la conversion échoue, `except ValueError:` affiche un message compréhensible, par exemple « Saisis un nombre entier ». Si la conversion réussit, le programme continue avec la valeur obtenue. Intercepter `ValueError` est plus précis que d'intercepter toutes les erreurs : tu ne caches pas ainsi des problèmes sans rapport avec la saisie.

## Cours : Erreurs fréquentes et méthode de vérification
Ne mets pas tout le programme dans un `try` trop large et ne laisse pas un `except` vide. Le message doit aider la personne à comprendre quoi corriger. Pense aux entrées valides et invalides : `12`, `0`, `-3`, `douze` et une chaîne vide. Une application robuste prévoit les erreurs probables sans prétendre que toutes les erreurs sont des fautes de l'utilisateur.

## Cours : Vocabulaire expliqué
- **Exception** : événement signalant qu'une opération n'a pas pu être réalisée normalement.
- **`try`** : bloc dans lequel on place une opération susceptible de déclencher une exception.
- **`except`** : bloc qui décrit la réaction à une exception donnée.
- **`ValueError`** : erreur fréquente quand une valeur est du bon type général mais ne peut pas être convertie comme demandé.

# Jour 44
## Objectif
À la fin de cette leçon, tu dois pouvoir : Lire un message d’erreur, suivre les valeurs et corriger séparément les erreurs de syntaxe et de logique.

## Cours : Comprendre la notion
Le **débogage** est la recherche méthodique de la cause d'un comportement incorrect. Une **erreur de syntaxe** empêche souvent le programme de démarrer ; une **erreur d'exécution** survient pendant son fonctionnement ; une **erreur logique** permet au programme de tourner, mais le résultat est faux. Lire le message d'erreur, repérer la ligne indiquée et reproduire le problème sont les premières étapes utiles.

## Cours : Exemple expliqué pas à pas
Dans une moyenne, vérifie trois choses : la boucle parcourt-elle la bonne liste ? le total est-il augmenté avec `total += n` ? le calcul divise-t-il par `len(notes)` ? Une variable mal nommée peut provoquer une erreur ; une affectation `total = n` au lieu d'une addition donne un résultat faux sans nécessairement planter. Compare le résultat attendu au résultat obtenu sur un exemple simple.

## Cours : Erreurs fréquentes et méthode de vérification
Corrige une faute à la fois, puis relance le programme. Si tu changes trois lignes simultanément, tu ne sauras pas laquelle a résolu le problème ou en a créé un autre. Ajoute temporairement des `print()` pour observer les valeurs intermédiaires. Une fois le problème corrigé, retire les affichages de diagnostic inutiles et garde un test qui empêche le retour de l'erreur.

## Cours : Vocabulaire expliqué
- **Débogage** : démarche pour trouver la cause d'un problème et la corriger.
- **Erreur de syntaxe** : écriture que Python ne peut pas comprendre.
- **Erreur d'exécution** : problème qui survient pendant le fonctionnement.
- **Erreur logique** : programme qui tourne mais produit un résultat incorrect.

# Jour 45
## Objectif
À la fin de cette leçon, tu dois pouvoir : Organiser plusieurs contacts avec une liste de dictionnaires et des fonctions d’ajout, recherche et affichage.

## Cours : Comprendre la notion
Un **gestionnaire de contacts** est un petit programme qui conserve des fiches : nom, téléphone, adresse électronique, etc. Une liste peut contenir plusieurs dictionnaires, chaque dictionnaire représentant un contact. Cette organisation sépare les contacts entre eux tout en conservant pour chacun plusieurs propriétés. Les fonctions `ajouter`, `chercher` et `afficher` donnent des responsabilités distinctes au programme.

## Cours : Exemple expliqué pas à pas
Pour ajouter un contact, crée un dictionnaire avec les informations puis ajoute-le à la liste avec `contacts.append(contact)`. Pour chercher, parcours la liste et compare le nom ou le numéro demandé. Pour afficher, parcours les contacts et présente chaque champ avec un libellé. Commence par une seule fiche, vérifie son affichage, puis ajoute une deuxième fiche et teste la recherche.

## Cours : Erreurs fréquentes et méthode de vérification
Définis ce qui se passe si le contact n'existe pas, si le nom est vide ou si deux contacts ont le même nom. Un nom n'est pas toujours un identifiant unique : deux personnes peuvent s'appeler pareil. Pour un vrai outil, il faudrait une règle d'identification et un stockage persistant ; le projet d'aujourd'hui sert d'abord à comprendre les listes, dictionnaires et fonctions.

## Cours : Vocabulaire expliqué
- **Enregistrement** : fiche représentant un contact et ses informations.
- **Collection** : ensemble de plusieurs éléments, ici une liste de contacts.
- **Recherche** : comparaison des informations d'une fiche avec le critère demandé.
- **Identifiant** : valeur qui distingue une fiche des autres, même si deux personnes ont le même nom.

# Jour 46
## Objectif
À la fin de cette leçon, tu dois pouvoir : Expliquer le rôle d’une base de données, d’un SGBD, d’une table et d’une requête SQL.

## Cours : Comprendre la notion
Une **base de données** est un ensemble organisé d'informations que l'on peut enregistrer, rechercher et mettre à jour. Une base peut contenir plusieurs tables liées entre elles. Un **système de gestion de base de données** (SGBD) est le logiciel qui gère ces informations, par exemple PostgreSQL, MySQL ou SQLite. SQL est un langage utilisé pour demander au SGBD de créer, lire, modifier ou supprimer des données.

## Cours : Exemple expliqué pas à pas
Imagine une boutique : une table `clients` conserve les clients et une table `commandes` conserve les achats. Une table évite de recopier les mêmes informations dans des dizaines de documents. Une requête SQL est une instruction envoyée à la base. `SELECT * FROM clients;` demande toutes les colonnes et toutes les lignes de la table `clients`.

## Cours : Erreurs fréquentes et méthode de vérification
Une base de données n'est pas simplement un fichier Excel, même si les deux peuvent présenter des lignes et des colonnes. Le SGBD applique des règles, gère les accès et peut relier des tables. Avant d'écrire une requête, identifie le nom exact de la table et ce que tu souhaites obtenir. `SELECT` lit les données ; il ne les modifie pas.

## Cours : Vocabulaire expliqué
- **Base de données** : ensemble organisé d'informations que l'on peut consulter et modifier.
- **SGBD** : logiciel qui gère une base, ses règles et les accès aux données.
- **SQL** : langage utilisé pour interroger et modifier des bases relationnelles.
- **Requête** : instruction envoyée au SGBD pour lui demander une opération.

# Jour 47
## Objectif
À la fin de cette leçon, tu dois pouvoir : Distinguer tables, lignes et colonnes, puis sélectionner seulement les colonnes nécessaires.

## Cours : Comprendre la notion
Une **table** représente un type d'information, comme les clients ou les commandes. Une **colonne** décrit une propriété commune à tous les enregistrements : nom, ville, montant. Une **ligne** (ou enregistrement) rassemble les valeurs d'une occurrence, par exemple un client précis. Chaque colonne possède un type de données, comme entier, texte ou date, afin de définir les valeurs qu'elle peut contenir.

## Cours : Exemple expliqué pas à pas
`SELECT nom, ville FROM clients;` demande uniquement les colonnes `nom` et `ville`. `SELECT montant FROM commandes;` demande la colonne montant de la table commandes. L'astérisque dans `SELECT *` signifie « toutes les colonnes ». `DISTINCT` permet de ne garder qu'une seule occurrence de chaque valeur ou combinaison demandée.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas le nom d'une table avec celui d'une colonne. Une requête peut être syntaxiquement correcte mais échouer si le nom ne correspond pas au schéma réel. Sélectionner uniquement les colonnes utiles rend les résultats plus faciles à lire et peut réduire la quantité de données renvoyées. Utilise des noms de colonnes explicites plutôt que `*` quand tu sais ce dont tu as besoin.

## Cours : Vocabulaire expliqué
- **Table** : ensemble de lignes décrivant un même type d'objet.
- **Ligne** : enregistrement individuel, par exemple un client.
- **Colonne** : propriété commune, par exemple la ville de chaque client.
- **Schéma** : description de la structure de la base, de ses tables et de leurs colonnes.

# Jour 48
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer une table SQL en choisissant les types de colonnes et les contraintes essentielles.

## Cours : Comprendre la notion
`CREATE TABLE` crée une nouvelle table. Entre parenthèses, on décrit les colonnes, leur type et éventuellement des contraintes. Une **contrainte** est une règle que la base doit respecter. `INTEGER` stocke un entier, `TEXT` un texte. `NOT NULL` signifie que la colonne doit obligatoirement recevoir une valeur. `PRIMARY KEY` définit la clé primaire, c'est-à-dire l'identifiant unique de chaque ligne.

## Cours : Exemple expliqué pas à pas
Exemple : `CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT NOT NULL, auteur TEXT, annee INTEGER);`. La colonne `id` identifie chaque livre ; `titre` ne peut pas être vide au sens SQL NULL ; `auteur` et `annee` sont facultatifs dans cet exemple. Le point-virgule termine la commande SQL. Les noms de colonnes doivent être choisis en fonction des informations réellement nécessaires.

## Cours : Erreurs fréquentes et méthode de vérification
Une clé primaire doit distinguer chaque ligne : deux livres ne doivent pas partager le même identifiant. `NOT NULL` ne signifie pas que le texte ne peut pas être une chaîne vide ; cela interdit la valeur SQL `NULL`. Avant de créer une table, réfléchis à ce que représente une ligne, aux informations obligatoires et aux relations avec les autres tables.

## Cours : Vocabulaire expliqué
- **Type de colonne** : règle qui décrit les valeurs attendues, comme `INTEGER` ou `TEXT`.
- **Contrainte** : règle imposée par la base aux données.
- **Clé primaire** : colonne ou ensemble de colonnes qui identifie chaque ligne de façon unique.
- **`NOT NULL`** : contrainte qui interdit l'absence de valeur SQL `NULL`.

# Jour 49
## Objectif
À la fin de cette leçon, tu dois pouvoir : Insérer plusieurs enregistrements et vérifier les données enregistrées avec SELECT.

## Cours : Comprendre la notion
`INSERT INTO` ajoute une ou plusieurs lignes dans une table. On indique la table, les colonnes que l'on remplit, puis les valeurs correspondantes. Les textes SQL sont placés entre apostrophes simples. Il est préférable de nommer explicitement les colonnes : la requête reste compréhensible et résiste mieux à l'ajout de colonnes dans la table.

## Cours : Exemple expliqué pas à pas
`INSERT INTO livres (titre, auteur) VALUES ('Une vie', 'M. X');` ajoute une ligne. Pour ajouter plusieurs livres, on peut fournir plusieurs groupes de valeurs séparés par des virgules après `VALUES`. Ensuite, `SELECT * FROM livres;` permet de vérifier ce qui a été enregistré. La vérification est une étape du travail : ne suppose pas que l'insertion a réussi simplement parce que la requête semble correcte.

## Cours : Erreurs fréquentes et méthode de vérification
Le nombre de valeurs doit correspondre au nombre de colonnes indiquées et les types doivent être compatibles. Une apostrophe présente dans un texte doit être traitée correctement ; dans une application, utilise des requêtes paramétrées plutôt que de coller directement une saisie utilisateur dans SQL. Vérifie aussi les contraintes : une clé primaire en double ou une colonne obligatoire absente peut faire échouer l'insertion.

## Cours : Vocabulaire expliqué
- **`INSERT INTO`** : commande qui ajoute des lignes à une table.
- **`VALUES`** : partie de la requête qui fournit les valeurs à enregistrer.
- **Littéral** : valeur écrite directement dans le code SQL, comme `500` ou `'Cahier'`.
- **Requête paramétrée** : requête dont les valeurs sont transmises séparément du texte SQL, pour éviter notamment les injections SQL.

# Jour 50
## Objectif
À la fin de cette leçon, tu dois pouvoir : Lire des données avec SELECT, choisir les colonnes et supprimer les doublons avec DISTINCT.

## Cours : Comprendre la notion
`SELECT` est la commande SQL qui lit des données. Après `SELECT`, on indique les colonnes souhaitées ; après `FROM`, on indique la table dans laquelle chercher. `SELECT nom, ville FROM clients;` renvoie deux colonnes pour les lignes de `clients`. `DISTINCT` retire les doublons dans le résultat : il est utile pour obtenir la liste des villes différentes, par exemple.

## Cours : Exemple expliqué pas à pas
Une requête peut demander `SELECT ville FROM clients;` et afficher Cotonou plusieurs fois si plusieurs clients y habitent. `SELECT DISTINCT ville FROM clients;` ne conserve qu'une occurrence de chaque ville. Le résultat d'une requête est un tableau de lignes et de colonnes, même s'il ne contient qu'une seule valeur.

## Cours : Erreurs fréquentes et méthode de vérification
`DISTINCT` porte sur l'ensemble des colonnes sélectionnées. Si tu demandes `DISTINCT nom, ville`, ce sont les paires nom-ville qui doivent être uniques, pas chaque colonne séparément. Évite de croire que `SELECT` modifie la base : cette commande lit seulement. Vérifie que les colonnes choisies répondent réellement à la question posée.

## Cours : Vocabulaire expliqué
- **`SELECT`** : commande qui lit des données.
- **`FROM`** : indique la table source de la requête.
- **`DISTINCT`** : retire les doublons du résultat selon les colonnes sélectionnées.
- **Résultat** : ensemble des lignes et colonnes renvoyées par la requête.

# Jour 51
## Objectif
À la fin de cette leçon, tu dois pouvoir : Filtrer les résultats avec WHERE et écrire des comparaisons correctes sur du texte et des nombres.

## Cours : Comprendre la notion
`WHERE` ajoute une condition qui détermine quelles lignes doivent apparaître dans le résultat. C'est un **filtre** : seules les lignes qui satisfont la condition sont conservées. On peut comparer une colonne avec `=`, `>`, `<`, `>=`, `<=` ou `<>`. Les textes sont entourés d'apostrophes simples ; les nombres s'écrivent sans guillemets dans les cas habituels.

## Cours : Exemple expliqué pas à pas
`SELECT * FROM clients WHERE ville = 'Cotonou';` affiche les clients dont la ville vaut exactement Cotonou. `SELECT * FROM commandes WHERE montant > 5000;` affiche les commandes supérieures à 5000. La condition est évaluée pour chaque ligne. Une valeur qui ne correspond pas à la condition n'apparaît pas dans le résultat, mais elle n'est pas supprimée de la table.

## Cours : Erreurs fréquentes et méthode de vérification
N'oublie pas `WHERE` dans une requête qui doit cibler quelques lignes, surtout avant un `UPDATE` ou un `DELETE`. Une comparaison de texte peut dépendre de la casse et du classement configuré. Vérifie les valeurs présentes dans la table avant d'écrire le filtre. Pour chercher une valeur vide, il faut distinguer `NULL` d'une chaîne vide (`''`).

## Cours : Vocabulaire expliqué
- **Filtre** : règle qui garde seulement les lignes répondant à une condition.
- **`WHERE`** : clause qui définit cette condition.
- **Opérateur de comparaison** : signe comme `=`, `>` ou `<=` qui compare deux valeurs.
- **`NULL`** : absence de valeur SQL ; ce n'est pas la même chose qu'un texte vide.

# Jour 52
## Objectif
À la fin de cette leçon, tu dois pouvoir : Trier des résultats avec ORDER BY et limiter le nombre de lignes avec LIMIT.

## Cours : Comprendre la notion
`ORDER BY` trie les lignes du résultat selon une ou plusieurs colonnes. `ASC` signifie ordre croissant et `DESC` ordre décroissant. `LIMIT` limite le nombre de lignes renvoyées. Ces clauses ne suppriment pas les autres lignes de la table : elles organisent ou réduisent uniquement le résultat affiché.

## Cours : Exemple expliqué pas à pas
`SELECT * FROM commandes ORDER BY montant DESC LIMIT 2;` affiche les deux commandes les plus élevées. `ORDER BY nom ASC` trie les clients par ordre alphabétique. Pour les montants, `DESC` place les valeurs les plus grandes en premier. Pour un classement stable lorsque plusieurs valeurs sont égales, ajoute un deuxième critère de tri, par exemple l'identifiant.

## Cours : Erreurs fréquentes et méthode de vérification
Sans `ORDER BY`, l'ordre des lignes n'est pas garanti, même si la base semble toujours les afficher de la même manière. `LIMIT 2` signifie deux lignes, pas deux valeurs distinctes. Vérifie que tu tries la bonne colonne et dans le bon sens. Dans une application, combine souvent tri et filtre pour répondre à une question précise.

## Cours : Vocabulaire expliqué
- **Tri** : classement des lignes selon une ou plusieurs colonnes.
- **`ORDER BY`** : clause qui indique les colonnes de tri.
- **`ASC`** : ordre croissant, utilisé par défaut.
- **`DESC`** : ordre décroissant ; `LIMIT` fixe le nombre maximal de lignes renvoyées.

# Jour 53
## Objectif
À la fin de cette leçon, tu dois pouvoir : Modifier et supprimer des lignes de manière ciblée, en vérifiant toujours la condition WHERE.

## Cours : Comprendre la notion
`UPDATE` modifie des valeurs existantes. `SET` indique les colonnes à changer et leurs nouvelles valeurs. `DELETE FROM` supprime des lignes. Dans les deux cas, `WHERE` permet de sélectionner les lignes concernées. Sans `WHERE`, la commande peut modifier ou supprimer toutes les lignes de la table : c'est une erreur potentiellement grave.

## Cours : Exemple expliqué pas à pas
`UPDATE clients SET ville = 'Parakou' WHERE id = 4;` change la ville du client dont l'identifiant est 4. `DELETE FROM commandes WHERE montant < 3500;` supprime les commandes de moins de 3500. Après une modification, exécute un `SELECT` pour vérifier le résultat. Dans un contexte réel, effectue une sauvegarde et vérifie la sélection avant une suppression importante.

## Cours : Erreurs fréquentes et méthode de vérification
Avant `UPDATE` ou `DELETE`, écris d'abord le `SELECT` avec le même `WHERE` pour voir les lignes ciblées. Vérifie le nombre de lignes affectées. Une condition trop large peut toucher plus de données que prévu. Les opérations importantes doivent être réalisées dans une transaction quand le SGBD le permet, afin de pouvoir valider ou annuler le changement.

## Cours : Vocabulaire expliqué
- **`UPDATE`** : commande qui modifie des valeurs existantes.
- **`SET`** : clause qui précise les nouvelles valeurs.
- **`DELETE`** : commande qui supprime des lignes.
- **Transaction** : groupe d'opérations que l'on peut valider ensemble ou annuler selon le SGBD.

# Jour 54
## Objectif
À la fin de cette leçon, tu dois pouvoir : Expliquer les clés primaires et étrangères et créer un lien cohérent entre deux tables.

## Cours : Comprendre la notion
Une **clé primaire** identifie une ligne de manière unique dans sa table. Une **clé étrangère** est une colonne qui fait référence à la clé primaire d'une autre table. Elle représente un lien entre deux ensembles de données. Par exemple, `auteurs.id` identifie un auteur et `livres.auteur_id` indique à quel auteur appartient un livre.

## Cours : Exemple expliqué pas à pas
Dans `livres`, la colonne `auteur_id` peut être déclarée `INTEGER REFERENCES auteurs(id)`. La base peut alors vérifier qu'un livre ne pointe pas vers un auteur inexistant. On évite ainsi de recopier le nom et les coordonnées de l'auteur dans chaque livre. L'identifiant sert de référence stable, même si le nom de l'auteur change.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas la clé étrangère avec une clé primaire : plusieurs livres peuvent référencer le même auteur, donc `auteur_id` peut se répéter dans la table livres. La clé primaire de livres reste unique pour chaque livre. Avant de relier deux tables, identifie quelle information est unique et quelle table dépend de l'autre.

## Cours : Vocabulaire expliqué
- **Clé primaire** : identifiant unique d'une ligne dans sa propre table.
- **Clé étrangère** : colonne qui référence une clé dans une autre table.
- **Intégrité référentielle** : règle qui empêche une référence vers une ligne inexistante.
- **Identifiant** : valeur stable utilisée pour distinguer un enregistrement.

# Jour 55
## Objectif
À la fin de cette leçon, tu dois pouvoir : Reconnaître les relations un-à-un, un-à-plusieurs et plusieurs-à-plusieurs et choisir un modèle adapté.

## Cours : Comprendre la notion
Une **relation** décrit la manière dont les lignes de deux tables correspondent. Une relation un-à-plusieurs signifie qu'un élément d'une table peut être associé à plusieurs éléments d'une autre table : un auteur peut écrire plusieurs livres. Une relation un-à-un associe au maximum un enregistrement de chaque côté. Une relation plusieurs-à-plusieurs nécessite généralement une table intermédiaire.

## Cours : Exemple expliqué pas à pas
Pour une bibliothèque, un auteur peut avoir plusieurs livres, mais chaque livre peut être associé à un auteur principal dans un modèle simple. On place alors la clé étrangère `auteur_id` dans `livres`. Pour des emprunts, plusieurs lecteurs peuvent emprunter plusieurs livres au fil du temps : une table `emprunts` peut relier `lecteurs` et `livres` et conserver la date d'emprunt.

## Cours : Erreurs fréquentes et méthode de vérification
Ne duplique pas une liste de livres dans une cellule texte. Une base relationnelle sépare les entités pour éviter les répétitions difficiles à mettre à jour. Dessine les tables, leurs clés et les liens avant d'écrire les requêtes. Vérifie les règles métier : un livre peut-il avoir plusieurs auteurs ? un lecteur peut-il emprunter plusieurs exemplaires ? Le modèle dépend de la réalité à représenter.

## Cours : Vocabulaire expliqué
- **Relation un-à-plusieurs** : une ligne d'une table peut correspondre à plusieurs lignes d'une autre.
- **Relation plusieurs-à-plusieurs** : plusieurs éléments d'un côté peuvent être liés à plusieurs éléments de l'autre.
- **Table de liaison** : table intermédiaire qui représente une relation plusieurs-à-plusieurs.
- **Modèle de données** : organisation choisie pour représenter les informations et leurs liens.

# Jour 56
## Objectif
À la fin de cette leçon, tu dois pouvoir : Relier deux tables avec JOIN et ON pour afficher des informations provenant des deux tables.

## Cours : Comprendre la notion
Une **jointure** rassemble des informations provenant de plusieurs tables en utilisant une condition de correspondance. `JOIN` relie les tables ; `ON` précise comment les lignes se correspondent. Avec une clé étrangère, on compare souvent cette clé à la clé primaire de la table référencée. Une jointure ne fusionne pas physiquement les tables : elle construit un résultat combiné pour la requête.

## Cours : Exemple expliqué pas à pas
`SELECT livres.titre, auteurs.nom FROM livres JOIN auteurs ON livres.auteur_id = auteurs.id;` affiche le titre de chaque livre avec le nom de son auteur. `livres.auteur_id` est comparé à `auteurs.id`. Les préfixes `livres.` et `auteurs.` précisent de quelle table vient chaque colonne et évitent les ambiguïtés si les deux tables possèdent une colonne `id`.

## Cours : Erreurs fréquentes et méthode de vérification
Si une ligne n'a pas de correspondance, `INNER JOIN` (écrit `JOIN` dans la plupart des cas) ne la renvoie pas. `LEFT JOIN` conserve toutes les lignes de la table de gauche et met `NULL` lorsqu'aucune correspondance n'existe. Vérifie la relation utilisée dans `ON` : une mauvaise condition peut multiplier les lignes ou associer des informations qui ne vont pas ensemble.

## Cours : Vocabulaire expliqué
- **Jointure** : opération qui combine des lignes de plusieurs tables dans le résultat d'une requête.
- **`JOIN`** : clause qui demande de relier une autre table.
- **`ON`** : condition qui indique quelles lignes correspondent.
- **`INNER JOIN`** : ne conserve que les lignes qui trouvent une correspondance des deux côtés.

# Jour 57
## Objectif
À la fin de cette leçon, tu dois pouvoir : Utiliser COUNT, SUM et AVG avec GROUP BY pour produire des résultats par groupe.

## Cours : Comprendre la notion
Une **fonction d'agrégation** calcule une valeur à partir de plusieurs lignes. `COUNT()` compte, `SUM()` additionne, `AVG()` calcule une moyenne, `MIN()` cherche la plus petite valeur et `MAX()` la plus grande. `GROUP BY` rassemble les lignes qui partagent une même valeur afin de calculer une agrégation par groupe.

## Cours : Exemple expliqué pas à pas
`SELECT ville, COUNT(*) FROM clients GROUP BY ville;` compte le nombre de clients dans chaque ville. `COUNT(*)` compte les lignes du groupe ; `GROUP BY ville` crée un groupe pour chaque ville. `SELECT auteur_id, COUNT(*) FROM livres GROUP BY auteur_id;` compte les livres par auteur. Le résultat contient une ligne par groupe.

## Cours : Erreurs fréquentes et méthode de vérification
Ne sélectionne pas une colonne non agrégée qui n'est pas dans `GROUP BY` : sa valeur serait ambiguë pour un groupe. `WHERE` filtre les lignes avant le regroupement ; `HAVING` filtre les groupes après le calcul des agrégations. Commence par une requête simple, puis ajoute `GROUP BY` et l'agrégation. Vérifie les totaux sur un petit jeu de données connu.

## Cours : Vocabulaire expliqué
- **Agrégation** : calcul réalisé sur plusieurs lignes, comme un total ou un compte.
- **`COUNT`** : compte des lignes ou des valeurs.
- **`SUM` et `AVG`** : calculent respectivement une somme et une moyenne.
- **`GROUP BY`** : rassemble les lignes par valeur commune avant le calcul.

# Jour 58
## Objectif
À la fin de cette leçon, tu dois pouvoir : Concevoir une petite base de bibliothèque, créer ses tables, relier les données et vérifier le modèle.

## Cours : Comprendre la notion
Concevoir une base de bibliothèque demande de traduire une situation réelle en tables. Une **entité** est un élément que l'on veut représenter, par exemple un livre, un auteur ou un lecteur. Un **attribut** est une information sur cette entité, comme le titre ou l'année. Une **relation** décrit le lien entre entités, par exemple un emprunt effectué par un lecteur.

## Cours : Exemple expliqué pas à pas
Commence par lister les informations nécessaires, puis propose les tables `auteurs`, `livres`, `lecteurs` et `emprunts`. Donne une clé primaire à chaque table. Ajoute les clés étrangères pour représenter les liens. Crée les tables dans un ordre cohérent : une table référencée doit exister avant la table qui la référence, sauf si le SGBD autorise une autre méthode.

## Cours : Erreurs fréquentes et méthode de vérification
Teste le modèle avec quelques données réalistes : deux auteurs, trois livres et deux lecteurs. Insère un emprunt, puis écris une jointure pour afficher le nom du lecteur et le titre du livre. Si tu dois recopier plusieurs fois la même information, demande-toi si une table séparée est nécessaire. Vérifie aussi les cas impossibles, comme un emprunt qui pointe vers un livre inexistant.

## Cours : Vocabulaire expliqué
- **Entité** : chose ou personne que la base doit représenter, comme un livre ou un lecteur.
- **Attribut** : information décrivant une entité, comme le titre.
- **Donnée de test** : information fictive utilisée pour vérifier le modèle.
- **Cas métier** : situation réelle que la base doit pouvoir représenter, comme un emprunt.

# Jour 59
## Objectif
À la fin de cette leçon, tu dois pouvoir : Décrire un problème utilisateur, identifier le public concerné et proposer les fonctions essentielles d’une application.

## Cours : Comprendre la notion
Une **application** est un outil numérique conçu pour aider des personnes à accomplir des tâches. Avant de coder, il faut comprendre le problème réel, les utilisateurs et le résultat attendu. Un **utilisateur** est la personne qui se sert de l'application. Une **fonctionnalité** est une action ou un service précis proposé par l'application, par exemple ajouter un contact ou rechercher un livre.

## Cours : Exemple expliqué pas à pas
Pour un carnet de contacts, le problème peut être : les numéros sont dispersés et difficiles à retrouver. Les utilisateurs peuvent être des personnes qui souhaitent conserver leurs contacts au même endroit. La solution est une interface qui permet d'ajouter, consulter, rechercher et supprimer un contact. Décris les fonctionnalités sous forme de verbes : ajouter, modifier, rechercher, supprimer.

## Cours : Erreurs fréquentes et méthode de vérification
Ne commence pas par choisir les couleurs ou les technologies. Demande d'abord à qui sert l'application et quel problème elle résout. Évite aussi de vouloir tout construire dès la première version. Une première version utile doit accomplir quelques tâches essentielles correctement. Les fonctions secondaires peuvent être ajoutées après que le besoin principal est compris et testé.

## Cours : Vocabulaire expliqué
- **Utilisateur cible** : personne ou groupe pour qui l'application est conçue.
- **Problème utilisateur** : difficulté concrète que l'application doit aider à résoudre.
- **Fonctionnalité** : action que le produit permet d'effectuer.
- **Version minimale utile** : première version qui réalise correctement les tâches essentielles.

# Jour 60
## Objectif
À la fin de cette leçon, tu dois pouvoir : Rédiger un cahier des charges simple et dessiner des maquettes qui montrent le parcours utilisateur.

## Cours : Comprendre la notion
Un **cahier des charges** décrit ce que le projet doit faire, pour qui, dans quelles conditions et avec quelles limites. Il rassemble les besoins, les contraintes et les résultats attendus. Une **maquette** est un dessin simplifié d'un écran qui montre l'organisation des éléments avant le développement. Elle aide à discuter de l'interface sans devoir modifier du code.

## Cours : Exemple expliqué pas à pas
Décris l'objectif, le public, les appareils visés, les données nécessaires et les contraintes de temps ou de sécurité. Ensuite, dessine les écrans principaux : accueil, formulaire, liste des résultats. Pour chaque écran, indique le titre, les champs, les boutons et les messages. Une maquette peut être faite sur papier ; elle n'a pas besoin d'être belle, elle doit être compréhensible.

## Cours : Erreurs fréquentes et méthode de vérification
Distingue une contrainte d'une préférence. « L'application doit fonctionner sur téléphone » est une contrainte ; « je préfère le bleu » est une préférence visuelle. Évite les formulations vagues comme « rapide » ou « facile » sans critère observable. Un bon cahier des charges permet à une autre personne de comprendre ce qui sera livré et comment vérifier que le résultat répond au besoin.

## Cours : Vocabulaire expliqué
- **Cahier des charges** : document qui décrit le besoin, les contraintes et les résultats attendus.
- **Maquette** : représentation d'un écran avant son développement.
- **Contrainte** : condition que le projet doit respecter, par exemple le fonctionnement sur téléphone.
- **Parcours utilisateur** : suite d'étapes effectuées pour atteindre un objectif dans l'application.

# Jour 61
## Objectif
À la fin de cette leçon, tu dois pouvoir : Transformer un objectif de projet en tâches précises, ordonnées et vérifiables.

## Cours : Comprendre la notion
Une **tâche** est un travail suffisamment précis pour être réalisé et vérifié. Découper un projet signifie transformer un grand objectif (« créer un carnet de contacts ») en étapes plus petites : préparer la page, créer le formulaire, valider les champs, afficher la liste, enregistrer les données et tester. Une **priorité** indique ce qu'il faut traiter d'abord selon l'importance et les dépendances.

## Cours : Exemple expliqué pas à pas
Une tâche utile commence par un verbe et décrit un résultat : « afficher la liste des contacts enregistrés » est plus clair que « contacts ». Une **dépendance** existe lorsqu'une tâche doit être terminée avant une autre : on ne peut pas tester l'enregistrement avant d'avoir défini où les données seront enregistrées. Une liste `- [ ]` permet de suivre les tâches non terminées ; `- [x]` marque celles qui sont faites.

## Cours : Erreurs fréquentes et méthode de vérification
Évite les tâches trop grandes comme « faire toute l'application ». Si une tâche prend plusieurs jours ou contient plusieurs résultats, découpe-la. Ne confonds pas priorité et ordre d'apparition dans la liste. Termine d'abord les fonctions indispensables, puis les améliorations. Une tâche est terminée quand son résultat peut être vérifié, pas simplement quand tu as travaillé dessus.

## Cours : Vocabulaire expliqué
- **Tâche** : travail précis qui produit un résultat vérifiable.
- **Priorité** : importance relative d'une tâche par rapport aux autres.
- **Dépendance** : situation où une tâche doit être terminée avant qu'une autre commence.
- **Critère de fin** : condition observable qui permet de dire qu'une tâche est réellement terminée.

# Jour 62
## Objectif
À la fin de cette leçon, tu dois pouvoir : Construire un formulaire accessible, vérifier les saisies et expliquer pourquoi la validation doit aussi être faite côté serveur.

## Cours : Comprendre la notion
Un formulaire collecte des informations. La **validation** consiste à vérifier que les données respectent les règles attendues avant de les accepter. Par exemple, un champ e-mail doit avoir une forme plausible et un mot de passe peut devoir contenir au moins huit caractères. La validation côté navigateur aide la personne à corriger sa saisie rapidement ; la validation côté serveur reste indispensable car le navigateur ne constitue pas une frontière de confiance.

## Cours : Exemple expliqué pas à pas
Dans un formulaire HTML, `label` nomme le champ, `input type='email'` indique le type attendu et `input type='password'` masque visuellement la saisie. JavaScript peut écouter `submit`, appeler `event.preventDefault()` si la saisie est invalide, puis afficher un message dans un élément prévu à cet effet. La propriété `.length` donne le nombre de caractères d'une chaîne.

## Cours : Erreurs fréquentes et méthode de vérification
Un champ masqué n'est pas automatiquement sécurisé : le mot de passe doit être transmis et stocké selon des pratiques adaptées côté serveur. Ne révèle jamais le mot de passe dans un message d'erreur ou dans la console de production. Explique clairement le problème (« au moins 8 caractères ») et conserve les autres champs quand c'est possible afin de ne pas obliger la personne à tout recommencer.

## Cours : Vocabulaire expliqué
- **Champ** : zone dans laquelle la personne saisit une information.
- **Validation** : contrôle qui vérifie que la donnée respecte les règles prévues.
- **`preventDefault()`** : méthode qui empêche le comportement automatique associé à un événement.
- **Validation côté serveur** : vérification effectuée par le serveur, nécessaire même si le navigateur a déjà contrôlé le formulaire.

# Jour 63
## Objectif
À la fin de cette leçon, tu dois pouvoir : Enregistrer et relire des données dans localStorage en les convertissant en JSON et en gérant les données absentes ou abîmées.

## Cours : Comprendre la notion
Le **stockage** conserve des données pour les retrouver plus tard. `localStorage` est une mémoire du navigateur associée à un site ; elle conserve des valeurs sous forme de texte entre les visites. `setItem(cle, valeur)` enregistre une valeur et `getItem(cle)` la relit. Comme le stockage ne conserve que du texte, `JSON.stringify()` convertit un tableau ou un objet en texte JSON et `JSON.parse()` reconstruit la structure.

## Cours : Exemple expliqué pas à pas
`localStorage.setItem('notes', JSON.stringify(notes))` enregistre la liste sous la clé `notes`. Pour la relire : `const texte = localStorage.getItem('notes')`, puis `JSON.parse(texte)`. Si aucune donnée n'existe, `getItem` renvoie `null`. Il faut donc prévoir une liste vide par défaut. La lecture et l'analyse JSON doivent être protégées, car le contenu peut être absent ou abîmé.

## Cours : Erreurs fréquentes et méthode de vérification
`localStorage` n'est pas une base de données serveur et les données restent sur ce navigateur. Elles peuvent être effacées et ne se synchronisent pas automatiquement entre appareils. N'y stocke pas de mots de passe ou de secrets. Si `JSON.parse` échoue, affiche une erreur compréhensible et évite de faire planter toute l'application. Vérifie aussi que les données relues ont la forme attendue avant de les utiliser.

## Cours : Vocabulaire expliqué
- **`localStorage`** : espace de stockage du navigateur qui conserve des valeurs texte pour un site.
- **Sérialiser** : transformer une structure de données en texte afin de l'enregistrer ou de l'envoyer.
- **`JSON.stringify()`** : transforme un objet ou tableau JavaScript en texte JSON.
- **`JSON.parse()`** : transforme un texte JSON valide en structure JavaScript.

# Jour 64
## Objectif
À la fin de cette leçon, tu dois pouvoir : Envoyer une requête HTTP avec fetch, attendre la réponse, vérifier son statut et gérer les échecs.

## Cours : Comprendre la notion
Une **API** est une interface qui permet à un programme de demander un service ou des données à un autre programme. **HTTP** est le protocole utilisé pour échanger des requêtes et des réponses sur le Web. Une requête contient notamment une méthode, une adresse et parfois des données. `GET` sert généralement à demander des informations ; `POST` sert souvent à envoyer des données pour créer ou déclencher une action.

## Cours : Exemple expliqué pas à pas
`fetch(adresse)` envoie une requête depuis JavaScript et renvoie une promesse : un objet qui représente un résultat qui arrivera plus tard. Avec `await`, on attend la réponse dans une fonction `async`. `response.ok` indique si le statut HTTP correspond à une réponse réussie. `response.json()` lit le corps de la réponse et le convertit en données JavaScript.

## Cours : Erreurs fréquentes et méthode de vérification
Une requête peut échouer à cause du réseau, d'une adresse incorrecte ou d'un serveur indisponible. De plus, `fetch` ne rejette pas automatiquement sa promesse pour tous les statuts HTTP comme 404 : il faut vérifier `response.ok`. Ne suppose pas que le réseau répond toujours immédiatement. Prévois un état de chargement, un message d'erreur et un affichage du résultat.

## Cours : Vocabulaire expliqué
- **API** : interface définissant comment un programme peut demander un service ou des données à un autre.
- **HTTP** : protocole de communication utilisé pour les échanges Web.
- **Statut HTTP** : code numérique indiquant le résultat général d'une requête, par exemple 200 ou 404.
- **Promesse** : objet JavaScript qui représente un résultat disponible plus tard.

# Jour 65
## Objectif
À la fin de cette leçon, tu dois pouvoir : Analyser un texte JSON, accéder à ses propriétés et parcourir les données reçues.

## Cours : Comprendre la notion
JSON signifie JavaScript Object Notation. C'est un format texte utilisé pour représenter des données structurées et les échanger entre applications. Un objet JSON utilise des accolades et des paires clé-valeur ; une liste utilise des crochets. Les noms de propriétés et les chaînes sont écrits entre guillemets doubles. `JSON.parse()` transforme le texte JSON en objet ou tableau JavaScript.

## Cours : Exemple expliqué pas à pas
Dans le texte `'{'produits':[{'nom':'riz','prix':500}]}'`, la propriété `produits` contient une liste. Après `const donnees = JSON.parse(texte)`, on accède à `donnees.produits`. Une boucle parcourt ensuite les produits ; `produit.nom` donne le nom et `produit.prix` le prix. Il faut vérifier la structure avant de lire les propriétés.

## Cours : Erreurs fréquentes et méthode de vérification
Une réponse JSON n'est pas forcément correcte simplement parce qu'elle a été reçue. Elle peut ne pas contenir la propriété attendue, ou une propriété peut être `null`. `JSON.parse` échoue si le texte n'est pas un JSON valide. Ne confonds pas la chaîne JSON et l'objet JavaScript obtenu après analyse. Quand tu affiches des données reçues, traite-les comme des données externes et non comme du code fiable.

## Cours : Vocabulaire expliqué
- **JSON** : format texte structuré utilisé pour échanger des données.
- **Objet JSON** : ensemble de propriétés écrites entre accolades.
- **Tableau JSON** : liste de valeurs écrite entre crochets.
- **Analyser (`parse`)** : lire le texte JSON et le convertir en données JavaScript.

# Jour 66
## Objectif
À la fin de cette leçon, tu dois pouvoir : Séparer les calculs de la mise à jour de la page en utilisant des fonctions aux rôles clairs.

## Cours : Comprendre la notion
L'**interface** est la partie que la personne voit et utilise : textes, champs, boutons et résultats. La **logique** est le code qui réalise les calculs et applique les règles. Séparer ces responsabilités rend le programme plus facile à lire, à tester et à modifier. Une fonction de calcul devrait produire un résultat ; une fonction d'affichage devrait présenter ce résultat dans la page.

## Cours : Exemple expliqué pas à pas
`calculerTotal(articles)` parcourt les prix et retourne leur somme. `afficher(total)` récupère l'élément HTML prévu et met son texte à jour avec `textContent`. L'appel `afficher(calculerTotal(articles))` montre comment les deux fonctions collaborent : le calcul produit une valeur, puis l'affichage la présente. On peut tester le calcul sans ouvrir le navigateur.

## Cours : Erreurs fréquentes et méthode de vérification
Ne mélange pas les calculs et les modifications du DOM dans une fonction qui fait tout. Si le total est faux, tu dois pouvoir tester la fonction de calcul indépendamment. Si le total est juste mais mal affiché, examine la fonction d'affichage. Donne des noms qui indiquent l'action et fais circuler les données par les paramètres et les valeurs retournées.

## Cours : Vocabulaire expliqué
- **Interface** : partie visible et manipulable par l'utilisateur.
- **Logique métier** : règles et calculs qui déterminent le comportement de l'application.
- **Valeur de retour** : résultat qu'une fonction transmet à son appelant.
- **Responsabilité** : rôle précis confié à une fonction ou à un module.

# Jour 67
## Objectif
À la fin de cette leçon, tu dois pouvoir : Traiter les saisies comme des données non fiables, afficher du texte sans l’interpréter comme HTML et protéger les secrets.

## Cours : Comprendre la notion
Une **entrée utilisateur** est une donnée fournie par une personne : texte, fichier, adresse e-mail ou valeur d'un formulaire. Il faut la considérer comme non fiable, car elle peut être vide, inattendue ou volontairement conçue pour perturber l'application. Un **secret** est une information qui ne doit pas être publique, comme un mot de passe, une clé d'API ou un jeton d'accès. Un secret ne doit pas être placé dans le code envoyé au navigateur.

## Cours : Exemple expliqué pas à pas
Pour afficher du texte saisi, utilise `textContent` plutôt que `innerHTML`, car `innerHTML` interprète le contenu comme du balisage HTML. `trim()` retire les espaces au début et à la fin ; `slice(0, limite)` peut limiter le texte affiché. Les attributs HTML comme `maxlength` aident l'interface, mais le serveur doit aussi vérifier les données. La validation doit être répétée côté serveur.

## Cours : Erreurs fréquentes et méthode de vérification
Ne crois pas qu'un champ masqué ou un fichier JavaScript minifié protège un secret. Tout ce qui est envoyé au navigateur peut être inspecté. Les clés privées doivent rester côté serveur et être fournies par des variables d'environnement. N'affiche pas les mots de passe dans les journaux. Une limite de longueur protège l'interface, mais ne remplace ni la validation du format ni la protection contre les injections.

## Cours : Vocabulaire expliqué
- **Entrée non fiable** : donnée externe dont le contenu ne doit pas être supposé correct ou inoffensif.
- **Injection** : attaque dans laquelle une donnée est interprétée comme une instruction ou du code.
- **Secret** : information confidentielle, comme une clé d'API ou un mot de passe.
- **`textContent`** : propriété qui insère du texte sans l'interpréter comme du HTML.

# Jour 68
## Objectif
À la fin de cette leçon, tu dois pouvoir : Préparer des tests normaux et des cas limites, puis comparer les résultats attendus et obtenus.

## Cours : Comprendre la notion
Un **test** compare le comportement réel d'un programme au comportement attendu. Un test manuel est réalisé par une personne qui exécute une action et observe le résultat. Un **cas limite** est une situation particulière située au bord des règles prévues : valeur vide, zéro, valeur maximale, caractère inattendu ou ressource absente. Tester seulement le cas normal ne suffit pas pour savoir si un programme est fiable.

## Cours : Exemple expliqué pas à pas
Pour une fonction `division(a, b)`, teste `division(10, 2)` qui doit donner 5, `division(9, 3)` qui doit donner 3 et `division(10, 0)` qui doit être refusée avec un message ou une erreur contrôlée. Note les valeurs d'entrée, le résultat attendu et le résultat obtenu. Un test reproductible permet de vérifier qu'une correction n'a pas cassé un comportement qui fonctionnait déjà.

## Cours : Erreurs fréquentes et méthode de vérification
Ne considère pas un test comme réussi parce que la page ne plante pas : vérifie la valeur exacte et le message affiché. Teste aussi les types inattendus si la fonction accepte des données externes. Une fonction peut renvoyer un résultat plausible mais faux. Si le résultat diffère, isole le cas, reproduis-le et corrige la cause plutôt que de contourner le test.

## Cours : Vocabulaire expliqué
- **Cas normal** : situation courante pour laquelle la fonction doit réussir.
- **Cas limite** : situation particulière proche d'une frontière, comme zéro ou un champ vide.
- **Résultat attendu** : comportement défini avant le test.
- **Régression** : défaut qui réapparaît ou comportement qui cesse de fonctionner après une modification.

# Jour 69
## Objectif
À la fin de cette leçon, tu dois pouvoir : Initialiser un dépôt Git, examiner les changements, préparer les fichiers et créer un commit clair.

## Cours : Comprendre la notion
Git est un **outil de gestion de versions** : il conserve l'historique des modifications d'un projet. Un **dépôt** (repository) est le dossier suivi par Git. `git init` initialise un dépôt. `git status` montre les fichiers modifiés et ceux qui sont prêts à être enregistrés. `git add` place des changements dans la zone de préparation, appelée **staging area**.

## Cours : Exemple expliqué pas à pas
`git add index.html` prépare le fichier ; `git commit -m 'Ajoute la page d'accueil'` crée un point de sauvegarde dans l'historique. Un commit contient un ensemble de changements et un message qui explique leur intention. `git log` affiche les commits précédents. Git ne remplace pas une sauvegarde complète de tous les fichiers : il suit les modifications ajoutées au dépôt.

## Cours : Erreurs fréquentes et méthode de vérification
Avant de créer un commit, lis `git status` et vérifie ce que tu vas enregistrer. N'ajoute pas accidentellement un fichier contenant un mot de passe ou une clé secrète. Un message comme « changements » n'aide pas à comprendre l'historique ; préfère un message qui décrit l'action. Si tu ne comprends pas ce qui est en préparation, utilise `git diff` pour examiner les changements.

## Cours : Vocabulaire expliqué
- **Dépôt Git** : dossier dont Git suit l'historique.
- **Zone de préparation** : liste des changements qui seront inclus dans le prochain commit.
- **Commit** : enregistrement d'un ensemble de changements avec un message.
- **Historique** : suite des commits conservés dans le dépôt.

# Jour 70
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer une branche, y enregistrer des changements, revenir sur la branche principale et fusionner le travail.

## Cours : Comprendre la notion
Une **branche** est une ligne de travail indépendante dans l'historique Git. Elle permet de développer une fonctionnalité sans modifier directement la branche principale. Un **commit** enregistre un ensemble de changements. `git switch -c nom-branche` crée une nouvelle branche et s'y place. `git switch main` revient sur la branche principale. `git merge nom-branche` intègre les changements de cette branche dans la branche courante.

## Cours : Exemple expliqué pas à pas
Crée une branche `ajout-contact`, modifie le projet, puis exécute `git status`, `git add` et `git commit`. Reviens ensuite sur `main` et lance `git merge ajout-contact`. Le merge tente de réunir les deux historiques. Si les mêmes lignes ont été modifiées de façon incompatible, Git signale un **conflit** : il faut choisir le contenu final, puis terminer la fusion.

## Cours : Erreurs fréquentes et méthode de vérification
Vérifie la branche active avant de modifier ou fusionner. Une fusion doit se faire depuis la branche qui doit recevoir les changements. Ne supprime pas une branche avant de vérifier que ses commits sont bien intégrés. Si un conflit apparaît, lis les marqueurs `<<<<<<<`, `=======` et `>>>>>>>`, choisis le contenu voulu et teste le projet après résolution.

## Cours : Vocabulaire expliqué
- **Branche** : ligne de travail indépendante dans l'historique.
- **Fusion (`merge`)** : opération qui intègre les changements d'une branche dans une autre.
- **Conflit** : situation où Git ne peut pas choisir automatiquement entre des modifications incompatibles.
- **Branche principale** : branche de référence du projet, souvent appelée `main`.

# Jour 71
## Objectif
À la fin de cette leçon, tu dois pouvoir : Améliorer l’accessibilité au clavier et adapter une interface aux écrans de différentes tailles.

## Cours : Comprendre la notion
L'**accessibilité numérique** consiste à rendre un service utilisable par des personnes ayant des capacités et des modes d'interaction différents. Un label relié à un champ, un texte alternatif pertinent, un contraste suffisant et une navigation au clavier sont des exemples concrets. Le **responsive design** adapte l'interface à la taille disponible : téléphone, tablette ou ordinateur.

## Cours : Exemple expliqué pas à pas
Un champ doit avoir un `label` relié par `for` et `id`. Une image informative doit avoir un `alt` qui explique son information. Un contrôle qui déclenche une action doit être un vrai `button`, pas un `div` décoré. Pour le responsive, une image peut recevoir `max-width: 100%; height: auto;` et une `@media` peut faire passer deux colonnes en une seule lorsque l'écran devient étroit.

## Cours : Erreurs fréquentes et méthode de vérification
Ne te contente pas de tester avec la souris : essaie de parcourir la page avec Tab et Entrée. Vérifie que le focus est visible et que l'ordre est logique. Ne supprime pas le contour de focus sans solution de remplacement. Sur téléphone, vérifie que les textes restent lisibles, que les boutons sont assez grands et qu'aucun contenu ne déborde horizontalement.

## Cours : Vocabulaire expliqué
- **Accessibilité** : capacité d'un service à être utilisé par des personnes ayant des besoins différents.
- **Focus clavier** : indication visuelle de l'élément actuellement sélectionné au clavier.
- **Texte alternatif** : description qui remplace l'information d'une image lorsqu'elle ne peut pas être perçue.
- **Responsive** : présentation qui s'adapte à la taille de l'écran ou de la fenêtre.

# Jour 72
## Objectif
À la fin de cette leçon, tu dois pouvoir : Diagnostiquer un défaut JavaScript à partir de la console, corriger les causes une par une et vérifier le résultat.

## Cours : Comprendre la notion
Déboguer signifie trouver et corriger la cause d'un problème. Commence par reproduire le problème, puis note le résultat attendu et le résultat observé. La **console** du navigateur affiche les erreurs JavaScript et les messages de diagnostic. Une faute de nom, une mauvaise méthode ou un événement mal écrit peut empêcher le code de fonctionner. Une erreur logique peut aussi produire un résultat faux sans message d'erreur.

## Cours : Exemple expliqué pas à pas
Dans le code de départ, `getElementByID` est mal écrit : la méthode correcte est `getElementById`, avec un `d` minuscule à la fin. `clik` doit être `click`. Enfin, les valeurs de `.value` sont du texte : pour additionner 2 et 3, convertis-les avec `Number()` avant l'addition. Corrige chaque problème séparément et vérifie le résultat après chaque correction.

## Cours : Erreurs fréquentes et méthode de vérification
Ne modifie pas toutes les lignes en même temps. Lis le premier message d'erreur, car les erreurs suivantes peuvent être des conséquences de la première. Vérifie les noms exacts, la présence des éléments dans le HTML et les types de données. Ajoute des affichages temporaires pour observer les valeurs, puis retire-les une fois le diagnostic terminé.

## Cours : Vocabulaire expliqué
- **Console** : panneau du navigateur qui montre les messages et erreurs JavaScript.
- **Pile d'appels** : indications qui aident à comprendre quelles fonctions ont été exécutées avant l'erreur.
- **Reproduction** : suite d'actions qui permet de faire apparaître le même problème.
- **Diagnostic** : recherche de la cause, avant de choisir une correction.

# Jour 73
## Objectif
À la fin de cette leçon, tu dois pouvoir : Construire un carnet de contacts web qui permet d’ajouter, afficher, supprimer et conserver des contacts.

## Cours : Comprendre la notion
Un gestionnaire de contacts web rassemble une interface HTML, une logique JavaScript et un moyen de conserver les données. Le formulaire permet d'ajouter un contact ; la liste présente les contacts enregistrés ; une action de suppression retire une fiche. `createElement()` crée un élément HTML, `append()` l'ajoute à la page et `remove()` peut retirer un élément existant.

## Cours : Exemple expliqué pas à pas
Écoute l'événement `submit` du formulaire. Empêche le rechargement automatique, lis les champs, vérifie qu'ils ne sont pas vides, puis ajoute un objet contact à une liste. Pour chaque contact, crée un élément de liste et un bouton de suppression. Enregistre la liste avec `localStorage.setItem()` après une modification et recharge-la avec `getItem()` au démarrage.

## Cours : Erreurs fréquentes et méthode de vérification
Le contenu des champs est une donnée non fiable : affiche-le avec `textContent`, pas en l'interprétant avec `innerHTML`. Vérifie les valeurs avant de les enregistrer. Après suppression, mets à jour à la fois la liste en mémoire, l'affichage et le stockage. Si tu ne modifies que l'écran, le contact peut réapparaître au rechargement.

## Cours : Vocabulaire expliqué
- **DOM** : représentation de la page HTML que JavaScript peut lire et modifier.
- **`createElement()`** : crée un élément HTML en mémoire.
- **Rendu** : construction ou mise à jour de ce que la personne voit à l'écran.
- **Persistance** : conservation des contacts après fermeture ou rechargement, selon le stockage choisi.

# Jour 74
## Objectif
À la fin de cette leçon, tu dois pouvoir : Relire un code, repérer les répétitions et le refactoriser sans changer le comportement attendu.

## Cours : Comprendre la notion
Une **revue de code** consiste à relire le code pour vérifier sa clarté, sa correction, sa sécurité et sa facilité d'entretien. La **refactorisation** consiste à réorganiser le code sans changer le comportement attendu. On peut remplacer des lignes répétées par une fonction, ranger des valeurs dans un tableau ou choisir des noms plus explicites.

## Cours : Exemple expliqué pas à pas
Si trois prix sont calculés avec la même formule, crée une fonction `calculerAvecTaxe(prix)` puis parcours un tableau de prix. Tu évites ainsi de copier trois fois la formule. Si le taux change, une seule fonction doit être mise à jour. `const` convient aux variables dont la liaison n'est pas réaffectée ; `let` reste utile quand une valeur évolue.

## Cours : Erreurs fréquentes et méthode de vérification
Ne refactorise pas et ne change pas la règle métier en même temps : sinon tu ne sais plus si une différence vient de la réorganisation ou du nouveau comportement. Avant de modifier, conserve des exemples de résultats attendus. Après la refactorisation, relance les tests et compare les sorties. Un code plus court n'est pas forcément plus clair : la priorité est la lisibilité.

## Cours : Vocabulaire expliqué
- **Revue de code** : lecture critique du code pour détecter les défauts et améliorer sa clarté.
- **Refactorisation** : réorganisation interne sans modification du résultat attendu.
- **Duplication** : répétition du même code à plusieurs endroits.
- **Lisibilité** : facilité avec laquelle une autre personne peut comprendre le code.

# Jour 75
## Objectif
À la fin de cette leçon, tu dois pouvoir : Préparer une livraison avec un README clair, des étapes d’installation et une liste de vérifications.

## Cours : Comprendre la notion
Une **livraison** est la mise à disposition d'une version utilisable du projet. Un fichier `README` explique le projet et aide une autre personne à l'installer et à s'en servir. Il doit notamment préciser le but, les prérequis, les étapes d'installation, la commande de démarrage et les vérifications. Une **vérification** est un contrôle concret qui permet de savoir si le projet fonctionne comme prévu.

## Cours : Exemple expliqué pas à pas
Dans le README, commence par un titre et une description courte. Dans « Installation », explique les outils nécessaires et les commandes à exécuter. Dans « Utilisation », donne les étapes principales. Dans « Vérifications », liste les tests à effectuer, par exemple ouvrir la page, ajouter un contact et vérifier qu'il est conservé après rechargement.

## Cours : Erreurs fréquentes et méthode de vérification
Ne publie pas un fichier `.env` contenant des secrets, ni des identifiants de test réels. Vérifie que les chemins, les commandes et les versions indiquées sont exacts. Une documentation qui dit seulement « lancer le projet » n'est pas suffisante : une personne qui ne connaît pas ton environnement doit pouvoir suivre les étapes sans deviner.

## Cours : Vocabulaire expliqué
- **Livraison** : mise à disposition d'une version prête à être utilisée.
- **README** : fichier d'accueil qui explique le projet et son utilisation.
- **Prérequis** : outils ou conditions nécessaires avant l'installation.
- **Procédure de vérification** : étapes permettant de confirmer que le projet fonctionne.

# Jour 76
## Objectif
À la fin de cette leçon, tu dois pouvoir : Choisir un projet final réaliste, préciser le problème, les utilisateurs et les limites de la première version.

## Cours : Comprendre la notion
Le **périmètre** d'un projet définit ce qui sera réalisé et ce qui ne sera pas réalisé dans la version prévue. Cadrer un projet consiste à préciser le problème, les utilisateurs, les objectifs et les limites. Le projet final doit être assez riche pour démontrer les compétences acquises, mais assez limité pour être terminé, testé et expliqué dans le temps disponible.

## Cours : Exemple expliqué pas à pas
Choisis un problème réel et décris-le en quelques phrases. Identifie les personnes concernées et la tâche qu'elles veulent accomplir. Puis écris les fonctions indispensables et les idées que tu reportes à plus tard. Exemple : un carnet de contacts peut inclure l'ajout, l'affichage, la recherche et la suppression ; la synchronisation entre plusieurs appareils peut rester hors périmètre.

## Cours : Erreurs fréquentes et méthode de vérification
Évite de choisir un projet uniquement parce qu'il semble impressionnant. Un projet simple, terminé et bien compris vaut mieux qu'une grande idée inachevée. Vérifie que tu possèdes les connaissances et les outils nécessaires. Si une fonctionnalité exige un service externe complexe, note cette dépendance et décide si elle est vraiment nécessaire à la première version.

## Cours : Vocabulaire expliqué
- **Périmètre** : liste des fonctions incluses et exclues de la version prévue.
- **Objectif** : résultat principal que le projet cherche à atteindre.
- **Dépendance** : outil, service ou autre élément dont le projet a besoin.
- **Version minimale** : première version limitée aux fonctions essentielles.

# Jour 77
## Objectif
À la fin de cette leçon, tu dois pouvoir : Formuler des besoins fonctionnels sous forme d’histoires utilisateur et définir des critères d’acceptation.

## Cours : Comprendre la notion
Un **besoin fonctionnel** décrit une action que l'application doit permettre à une personne d'accomplir. Une **user story** (histoire utilisateur) est une façon simple de formuler ce besoin : « En tant que [type d'utilisateur], je veux [action], afin de [bénéfice] ». Elle relie la fonctionnalité à la personne et à la raison pour laquelle elle existe.

## Cours : Exemple expliqué pas à pas
Exemple : « En tant qu'utilisateur, je veux rechercher un contact par son nom afin de le retrouver rapidement. » La phrase identifie le rôle, l'action et le bénéfice. Pour chaque besoin, ajoute des critères d'acceptation : si je saisis un nom existant, le contact correspondant apparaît ; si aucun contact ne correspond, un message l'indique.

## Cours : Erreurs fréquentes et méthode de vérification
Évite les besoins formulés comme des solutions techniques (« utiliser un tableau JavaScript ») : le besoin décrit ce que l'utilisateur doit pouvoir faire, pas comment le développeur va le coder. Chaque histoire doit être assez précise pour être testée. Si elle contient plusieurs actions indépendantes, sépare-la en plusieurs besoins.

## Cours : Vocabulaire expliqué
- **Besoin fonctionnel** : action que l'application doit permettre à l'utilisateur d'effectuer.
- **User story** : phrase qui relie un utilisateur, son action et le bénéfice attendu.
- **Critère d'acceptation** : condition concrète qui permet de vérifier qu'un besoin est satisfait.
- **Rôle utilisateur** : catégorie de personne qui utilise une fonction, par exemple membre ou administrateur.

# Jour 78
## Objectif
À la fin de cette leçon, tu dois pouvoir : Dessiner les écrans essentiels et décrire les éléments et les actions de chaque écran.

## Cours : Comprendre la notion
Une **maquette** est une représentation visuelle d'un écran avant sa réalisation. Un **wireframe** (schéma filaire) montre surtout l'organisation et la hiérarchie des éléments, sans chercher à définir le design final. Il aide à décider où placer les titres, champs, boutons, messages et listes. Une maquette peut être dessinée à la main ou avec un outil numérique.

## Cours : Exemple expliqué pas à pas
Dessine au moins trois écrans : l'accueil, le formulaire d'ajout et la liste des contacts. Pour chacun, indique le titre, le contenu principal, les actions disponibles et les messages possibles. Relie les écrans par des flèches pour montrer le parcours : depuis l'accueil, l'utilisateur ouvre le formulaire, enregistre un contact et revient à la liste.

## Cours : Erreurs fréquentes et méthode de vérification
Ne dessine pas seulement un écran idéal : prévois aussi l'état vide, le message de succès et le message d'erreur. Vérifie que les boutons sont placés près de l'action qu'ils déclenchent et que le parcours reste compréhensible. Une maquette sert à réfléchir et à corriger tôt ; elle n'est pas un engagement à garder chaque détail exactement identique.

## Cours : Vocabulaire expliqué
- **Wireframe** : schéma simple qui montre la disposition d'un écran sans détails graphiques.
- **Maquette** : représentation visuelle qui aide à prévoir l'apparence et le contenu.
- **État vide** : écran affiché lorsqu'aucune donnée n'est encore disponible.
- **Parcours** : enchaînement des écrans et actions nécessaires pour atteindre un but.

# Jour 79
## Objectif
À la fin de cette leçon, tu dois pouvoir : Construire une structure HTML sémantique avec en-tête, navigation, contenu principal et pied de page.

## Cours : Comprendre la notion
La structure HTML donne une organisation claire au contenu de l'application. `header` contient généralement l'introduction ou l'en-tête ; `nav` regroupe les liens de navigation ; `main` contient le contenu principal ; `footer` contient les informations de pied de page. Ces éléments sont dits **sémantiques** parce que leur nom indique le rôle de la zone, contrairement à un conteneur générique sans signification.

## Cours : Exemple expliqué pas à pas
Commence par un seul `h1` qui annonce le sujet de la page. Place les liens principaux dans `nav`, puis les fonctions de l'écran dans `main`. À l'intérieur de `main`, tu peux créer des `section` avec des titres `h2`. Termine par `footer` si des informations utiles doivent y figurer. Le HTML décrit la structure ; CSS s'occupera de l'apparence.

## Cours : Erreurs fréquentes et méthode de vérification
Ne choisis pas une balise uniquement pour son apparence par défaut. `header` n'est pas automatiquement un grand bandeau et `footer` n'est pas forcément collé au bas de l'écran : ce sont des rôles sémantiques. Évite plusieurs `main` visibles en même temps dans le document. Vérifie l'imbrication et l'ordre des titres avant de commencer les styles.

## Cours : Vocabulaire expliqué
- **HTML sémantique** : choix de balises qui décrivent le rôle du contenu.
- **`header`** : zone d'introduction ou d'en-tête.
- **`main`** : contenu principal de la page.
- **`nav`** : zone qui rassemble les liens de navigation.

# Jour 80
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer une feuille CSS cohérente, organiser les éléments et adapter le design aux petits écrans.

## Cours : Comprendre la notion
Le **design CSS** définit l'apparence et la disposition de l'interface : couleurs, typographie, espacements, tailles et alignements. Une **règle CSS** cible des éléments avec un sélecteur puis applique des propriétés. Les variables CSS (`--nom`) permettent de réutiliser des valeurs communes comme la couleur principale ou l'espacement. Une feuille de style cohérente évite de répéter des valeurs différentes pour des éléments qui devraient se ressembler.

## Cours : Exemple expliqué pas à pas
Définis d'abord quelques choix communs : police, couleur du texte, couleur de fond, couleur d'action et espacements. Applique ensuite une largeur maximale au contenu, des marges régulières et des styles cohérents aux boutons et champs. Utilise Flexbox ou Grid pour organiser les zones. Ajoute une règle responsive pour que les colonnes puissent s'empiler sur un écran étroit.

## Cours : Erreurs fréquentes et méthode de vérification
Ne commence pas par multiplier les effets décoratifs. Vérifie d'abord la hiérarchie visuelle, la lisibilité, le contraste et l'alignement. Si une règle ne fonctionne pas, regarde si le fichier est chargé, si le sélecteur correspond et si une autre règle la remplace. Évite les largeurs fixes trop grandes qui provoquent un débordement sur téléphone.

## Cours : Vocabulaire expliqué
- **Sélecteur** : partie d'une règle CSS qui choisit les éléments à styliser.
- **Propriété** : aspect que l'on veut modifier, comme la couleur ou la marge.
- **Variable CSS** : valeur nommée réutilisable, déclarée par exemple avec `--couleur`.
- **Media query** : règle qui applique des styles selon une condition, souvent la largeur de l'écran.

# Jour 81
## Objectif
À la fin de cette leçon, tu dois pouvoir : Créer les formulaires du projet avec des labels, des types de champs adaptés et des messages utiles.

## Cours : Comprendre la notion
Un formulaire est une zone de saisie organisée qui permet à l'utilisateur de transmettre des informations. Chaque champ doit avoir un label explicite. Le type de champ doit correspondre à la donnée attendue : `text` pour du texte, `email` pour une adresse électronique, `tel` pour un numéro de téléphone. Un bouton de type `submit` envoie le formulaire ; un bouton `button` déclenche une action sans soumettre automatiquement.

## Cours : Exemple expliqué pas à pas
Pour un formulaire de contact, prévois les champs nom, téléphone et e-mail selon les besoins du projet. Relie chaque label au champ avec un `for` identique à l'`id` du champ. Ajoute des indications utiles et un message de retour. Dans JavaScript, écoute `submit`, empêche le rechargement si tu gères l'envoi toi-même, puis lis et valide les valeurs.

## Cours : Erreurs fréquentes et méthode de vérification
Ne te fie pas uniquement au placeholder : il disparaît quand la personne commence à écrire et ne remplace pas un label. N'utilise pas un champ obligatoire sans expliquer ce qui est attendu. Vérifie les valeurs vides et les formats, et affiche un message près du champ concerné. La validation côté navigateur améliore l'expérience mais doit être répétée sur le serveur.

## Cours : Vocabulaire expliqué
- **Label** : texte qui nomme un champ de formulaire.
- **`id`** : identifiant qui permet notamment de relier un label à un champ.
- **`name`** : nom de la donnée utilisé lors de l'envoi du formulaire.
- **`submit`** : événement déclenché lorsqu'un formulaire est envoyé.

# Jour 82
## Objectif
À la fin de cette leçon, tu dois pouvoir : Programmer les interactions principales en reliant les événements, les données et l’affichage.

## Cours : Comprendre la notion
Une **interaction** est une réponse de l'application à une action de l'utilisateur : clic, saisie, envoi, sélection. JavaScript relie les éléments HTML à des fonctions grâce aux écouteurs d'événements. Le code doit lire l'action, vérifier les informations, modifier l'état de l'application puis mettre à jour l'affichage. L'**état** désigne les données actuelles dont l'application a besoin pour savoir ce qu'elle doit montrer.

## Cours : Exemple expliqué pas à pas
Pour un bouton « Ajouter », écoute l'événement `click` ou, si l'action vient d'un formulaire, l'événement `submit`. Récupère les champs, crée un objet représentant le contact, ajoute-le à la liste en mémoire et appelle une fonction qui met à jour l'affichage. Sépare ces étapes dans des fonctions pour pouvoir les tester et les relire plus facilement.

## Cours : Erreurs fréquentes et méthode de vérification
Ne fais pas dépendre toute l'application uniquement du contenu visible dans la page : conserve les données dans une structure JavaScript claire. Évite d'ajouter plusieurs écouteurs à chaque rendu sans les retirer, car un clic pourrait déclencher plusieurs actions. Vérifie les champs avant de modifier les données et affiche un retour clair après chaque action.

## Cours : Vocabulaire expliqué
- **Événement** : action ou changement détecté par le navigateur, comme un clic.
- **Écouteur** : fonction enregistrée pour réagir à un événement.
- **État** : données actuelles utilisées par l'application.
- **Mise à jour de l'interface** : changement de l'affichage pour refléter les données actuelles.

# Jour 83
## Objectif
À la fin de cette leçon, tu dois pouvoir : Définir et appliquer des règles de validation qui détectent les données absentes, incorrectes ou incohérentes.

## Cours : Comprendre la notion
Valider les données signifie vérifier qu'elles respectent les règles définies par le projet. Une donnée peut être présente mais incorrecte : un champ non vide peut contenir uniquement des espaces, un âge peut être négatif ou une adresse e-mail peut être mal formée. La validation doit donc vérifier la présence, le type, la longueur et parfois le format ou la cohérence entre plusieurs champs.

## Cours : Exemple expliqué pas à pas
Pour un nom, commence par retirer les espaces extérieurs avec `trim()`, puis vérifie que le résultat n'est pas vide. Pour un nombre, convertis la saisie et vérifie que le résultat est un nombre valide et dans la plage attendue. Affiche un message précis : « Le nom est obligatoire » ou « L'âge doit être positif ». Ne valide pas seulement au moment du clic ; valide aussi côté serveur avant l'enregistrement.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas nettoyage et validation. `trim()` retire des espaces, mais ne prouve pas que le contenu est acceptable. Une expression régulière peut vérifier certains formats, mais une règle trop stricte peut refuser des valeurs légitimes. Explique la règle, teste des valeurs correctes et incorrectes, et ne modifie pas silencieusement les données sans informer l'utilisateur.

## Cours : Vocabulaire expliqué
- **Nettoyage** : transformation simple qui retire ou normalise certains caractères, comme les espaces extérieurs.
- **Validation** : décision indiquant si une donnée respecte les règles.
- **Format** : organisation attendue d'une donnée, par exemple une adresse e-mail.
- **Cohérence** : compatibilité entre plusieurs valeurs, par exemple une date de fin après une date de début.

# Jour 84
## Objectif
À la fin de cette leçon, tu dois pouvoir : Choisir une structure de données cohérente avec des objets, des tableaux et des identifiants stables.

## Cours : Comprendre la notion
Structurer les données consiste à choisir une forme cohérente pour représenter les informations de l'application. Un **objet** regroupe les propriétés d'une entité ; un **tableau** rassemble plusieurs entités. Par exemple, un contact est un objet avec un identifiant, un nom et un numéro ; la collection des contacts est un tableau de ces objets. Une structure cohérente facilite l'affichage, la recherche, la modification et le stockage.

## Cours : Exemple expliqué pas à pas
Définis une forme unique pour chaque contact : `{ id, nom, telephone, email }`. L'identifiant permet de distinguer deux personnes qui portent le même nom. Utilise les mêmes noms de propriétés partout dans le projet. Si certaines informations sont facultatives, décide si leur valeur sera une chaîne vide, `null` ou une propriété absente, puis applique cette règle de manière cohérente.

## Cours : Erreurs fréquentes et méthode de vérification
Évite d'utiliser des tableaux parallèles, par exemple un tableau de noms et un tableau de téléphones dont les positions doivent toujours correspondre. Une insertion ou suppression peut désynchroniser les deux. Préfère un tableau d'objets. Avant d'enregistrer ou de relire les données, vérifie que chaque élément possède la structure attendue et que les identifiants restent uniques.

## Cours : Vocabulaire expliqué
- **Objet** : structure qui regroupe les propriétés d'une seule entité.
- **Tableau** : collection ordonnée de plusieurs éléments.
- **Identifiant stable** : valeur qui permet de retrouver le même élément après une modification ou un tri.
- **Structure de données** : organisation choisie pour ranger et retrouver les informations.

# Jour 85
## Objectif
À la fin de cette leçon, tu dois pouvoir : Relier l’application à un stockage adapté et gérer le chargement, l’enregistrement et les échecs.

## Cours : Comprendre la notion
Le **stockage** conserve les données au-delà de l'affichage courant. Pour un petit projet dans un navigateur, `localStorage` peut suffire ; pour une application utilisée par plusieurs personnes ou appareils, un stockage côté serveur et une base de données sont généralement nécessaires. Le choix dépend du besoin : persistance locale, partage, sauvegarde, accès simultané et confidentialité.

## Cours : Exemple expliqué pas à pas
Pour un stockage local, convertis la liste en JSON avec `JSON.stringify()` avant `setItem()`. Au démarrage, récupère le texte avec `getItem()`, analyse-le avec `JSON.parse()` et vérifie sa forme avant de l'utiliser. Pour un serveur, l'interface envoie une requête à une API ; le serveur valide les données puis les enregistre dans la base.

## Cours : Erreurs fréquentes et méthode de vérification
Ne considère pas le navigateur comme un coffre-fort : les données locales peuvent être lues ou effacées par l'utilisateur et ne sont pas partagées automatiquement. Ne stocke pas de secret dans `localStorage`. Prévois les cas où aucune donnée n'existe, où le JSON est abîmé ou où le serveur ne répond pas. L'interface doit expliquer ce qui s'est passé sans perdre inutilement le travail de la personne.

## Cours : Vocabulaire expliqué
- **Stockage local** : conservation de données sur l'appareil ou dans le navigateur de l'utilisateur.
- **Stockage serveur** : conservation de données sur un serveur accessible par l'application.
- **Synchronisation** : mise en cohérence de données entre plusieurs appareils ou services.
- **Sauvegarde** : copie permettant de récupérer des données après une perte ou une panne.

# Jour 86
## Objectif
À la fin de cette leçon, tu dois pouvoir : Prévoir des erreurs utilisateur, réseau et techniques et afficher des messages utiles sans exposer de secrets.

## Cours : Comprendre la notion
Une erreur peut venir d'une saisie incorrecte, d'un problème réseau, d'un fichier absent ou d'un défaut dans le code. Une application robuste prévoit les problèmes probables et indique quoi faire. Un **message d'erreur** doit être compréhensible, précis et utile. Il ne doit pas exposer des informations techniques sensibles ni faire croire qu'une opération a réussi alors qu'elle a échoué.

## Cours : Exemple expliqué pas à pas
Pour une requête réseau, utilise `try/catch` autour de l'opération asynchrone et vérifie aussi `response.ok`. Si l'enregistrement échoue, conserve les données saisies si c'est possible et indique que l'enregistrement n'a pas abouti. Pour une saisie invalide, indique le champ et la règle à respecter. Les erreurs techniques détaillées peuvent être consignées côté serveur, sans exposer de secrets à l'utilisateur.

## Cours : Erreurs fréquentes et méthode de vérification
Ne masque pas une erreur avec un `catch` vide. Ne montre pas non plus une pile technique brute à une personne qui utilise l'application. Distingue une erreur que l'utilisateur peut corriger d'une panne du service. Prévois un moyen de réessayer lorsque c'est pertinent et vérifie que l'application revient à un état cohérent après l'erreur.

## Cours : Vocabulaire expliqué
- **Erreur utilisateur** : saisie ou action qui ne respecte pas les règles prévues.
- **Erreur réseau** : problème de communication entre le navigateur et un service.
- **Journal** : enregistrement technique d'événements utiles au diagnostic.
- **Message utile** : explication qui indique ce qui s'est passé et, si possible, comment continuer.

# Jour 87
## Objectif
À la fin de cette leçon, tu dois pouvoir : Mettre en place une recherche et des filtres sans altérer la collection de données d’origine.

## Cours : Comprendre la notion
Une **recherche** permet de retrouver des éléments à partir d'un texte ou d'une valeur. Un **filtre** réduit une collection aux éléments qui respectent une condition. Dans JavaScript, `filter()` crée un nouveau tableau contenant les éléments pour lesquels la fonction de test renvoie `true`. `includes()` vérifie si une chaîne contient une autre chaîne ; on peut convertir les deux en minuscules pour rendre la recherche moins sensible à la casse.

## Cours : Exemple expliqué pas à pas
Pour rechercher un contact par nom, nettoie la saisie avec `trim()`, puis compare le texte recherché au nom de chaque contact. `contacts.filter(contact => contact.nom.toLowerCase().includes(recherche.toLowerCase()))` produit une liste filtrée. Affiche un message si aucun contact ne correspond. Tu peux combiner plusieurs conditions, par exemple nom ou téléphone.

## Cours : Erreurs fréquentes et méthode de vérification
Ne modifie pas la liste originale simplement pour afficher un résultat de recherche. Garde les données complètes et calcule une liste de résultats. Décide comment traiter les espaces, les accents et les recherches vides. Une recherche vide peut afficher tous les éléments ou aucun ; choisis une règle et explique-la. Teste les résultats avec des noms proches et des champs manquants.

## Cours : Vocabulaire expliqué
- **Recherche** : opération qui retrouve des éléments correspondant à un texte ou à un critère.
- **Filtre** : règle qui réduit une collection à certains éléments.
- **`filter()`** : méthode JavaScript qui crée un tableau avec les éléments acceptés par une fonction de test.
- **Insensible à la casse** : comparaison qui ne distingue pas majuscules et minuscules.

# Jour 88
## Objectif
À la fin de cette leçon, tu dois pouvoir : Vérifier les fonctionnalités, corriger les défauts et appliquer les précautions de sécurité essentielles.

## Cours : Comprendre la notion
Tester consiste à vérifier que les fonctions répondent aux attentes dans plusieurs situations. La sécurité consiste à réduire les risques liés aux données, aux accès et aux actions possibles. Une application doit vérifier les entrées, protéger les secrets, limiter les accès et éviter d'interpréter une saisie comme du code. Les tests doivent couvrir les fonctions normales, les erreurs et les cas limites.

## Cours : Exemple expliqué pas à pas
Prépare une petite liste de tests : ajouter un contact valide, refuser un nom vide, rechercher un contact existant, afficher le message si aucun résultat n'existe, supprimer un contact et vérifier que la suppression persiste après rechargement. Inspecte aussi les champs avec du texte contenant des caractères spéciaux. Affiche les données avec `textContent` et ne place aucune clé privée dans les fichiers envoyés au navigateur.

## Cours : Erreurs fréquentes et méthode de vérification
Ne confonds pas « le bouton fonctionne » avec « la fonctionnalité est correcte ». Vérifie le résultat final et l'état des données. Ne publie pas de secrets dans Git ou dans le code client. Après une correction, rejoue les tests précédents pour détecter une régression, c'est-à-dire un comportement qui fonctionnait avant et qui ne fonctionne plus.

## Cours : Vocabulaire expliqué
- **Test fonctionnel** : vérification qu'une action produit le résultat attendu.
- **Test de sécurité** : vérification qu'une donnée ou une action ne crée pas de risque prévu.
- **Régression** : défaut introduit dans une fonction qui marchait auparavant.
- **Secret** : information qui ne doit pas être incluse dans le code public ou envoyée au navigateur.

# Jour 89
## Objectif
À la fin de cette leçon, tu dois pouvoir : Rédiger la documentation et préparer une démonstration reproductible du projet.

## Cours : Comprendre la notion
La **documentation** explique comment comprendre, installer, utiliser et maintenir un projet. Une **démonstration** montre le fonctionnement à partir d'un scénario concret. Une bonne présentation ne se limite pas à lire le code : elle explique le problème résolu, les utilisateurs visés, les principales fonctions, les choix techniques et les limites connues.

## Cours : Exemple expliqué pas à pas
Prépare un parcours court : présenter l'accueil, ajouter une donnée, la retrouver avec la recherche, la modifier ou la supprimer, puis montrer ce qui est conservé après rechargement. Dans le README, indique les prérequis, les commandes d'installation et de lancement, les fonctions disponibles et les tests réalisés. Prépare des données fictives pour éviter d'exposer des informations personnelles pendant la démonstration.

## Cours : Erreurs fréquentes et méthode de vérification
Ne promets pas une fonction qui n'est pas réellement terminée. Si une limite existe, annonce-la clairement et explique ce qui serait nécessaire pour l'améliorer. Vérifie les commandes du README sur un environnement propre si possible. Une démonstration doit être répétable : prépare un état de départ et un scénario qui ne dépend pas d'une donnée aléatoire ou d'un compte personnel.

## Cours : Vocabulaire expliqué
- **Documentation** : explications écrites qui permettent d'installer, utiliser et maintenir le projet.
- **Démonstration** : présentation du fonctionnement à partir d'un scénario concret.
- **Prérequis** : éléments nécessaires avant de commencer.
- **Limite connue** : fonction absente ou problème identifié qui doit être annoncé honnêtement.

# Jour 90
## Objectif
À la fin de cette leçon, tu dois pouvoir : Présenter le projet, expliquer les choix techniques, montrer les tests et faire un bilan des compétences acquises.

## Cours : Comprendre la notion
Présenter un projet consiste à expliquer le problème de départ, la solution construite et les résultats obtenus. Le **bilan** permet d'identifier ce qui est acquis, ce qui reste difficile et les prochaines étapes. Un développeur ne doit pas seulement montrer que le programme s'exécute : il doit aussi pouvoir expliquer les décisions, les limites, les tests et la manière dont les données sont traitées.

## Cours : Exemple expliqué pas à pas
Structure ta présentation en quatre moments : le besoin, le parcours utilisateur, les choix techniques et les vérifications. Montre une fonction importante, puis explique comment HTML structure la page, CSS organise son apparence et JavaScript gère les interactions. Si le projet utilise Python, SQL ou une API, explique précisément le rôle de chaque partie et comment les données circulent.

## Cours : Erreurs fréquentes et méthode de vérification
Ne récite pas des termes techniques sans les expliquer. Si tu dis « API », précise qu'il s'agit d'une interface qui permet à deux programmes d'échanger. Si tu dis « base de données », explique où les informations sont conservées. Pour ton bilan, cite des exemples concrets de ce que tu sais faire seul et les points que tu dois encore pratiquer. La fin du parcours est le début de l'apprentissage autonome.

## Cours : Vocabulaire expliqué
- **Présentation** : explication structurée du besoin, de la solution et du résultat.
- **Choix technique** : décision concernant les outils ou l'organisation du code, avec une raison.
- **Bilan** : analyse de ce qui est acquis, difficile ou à améliorer.
- **Apprentissage autonome** : capacité à continuer à apprendre, tester et chercher des réponses après la formation.
