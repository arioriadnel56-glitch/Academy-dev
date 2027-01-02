# Approfondissement complémentaire — jours 1 à 90

Ce fichier complète les leçons existantes. Il ne remplace ni les cours déjà rédigés, ni les exercices, ni les corrigés. Chaque section reprend la notion du jour avec une explication progressive, un exemple, le déroulement, les erreurs à éviter et une activité de compréhension.

# Jour 1
## Cours : Comprendre la notion en profondeur
Programmer consiste à transformer un besoin humain en une suite d'instructions assez précises pour être exécutées. Le point de départ n'est donc pas le code : c'est le problème. Avant d'écrire, demande-toi qui utilisera le résultat, ce que cette personne veut accomplir et comment reconnaître que le résultat est correct. Une instruction doit être explicite : l'ordinateur ne devine ni l'intention ni le contexte.

## Cours : Exemple commenté
Un petit site peut commencer par une demande simple : présenter une activité. On identifie trois besoins : afficher un titre, expliquer l'activité et donner un moyen de contact. HTML permet de décrire ces éléments. Le navigateur interprète ensuite le fichier et construit l'affichage.

## Cours : Ce qui se passe étape par étape
Le cycle de travail est répétitif : comprendre → découper → écrire une petite partie → exécuter → observer → corriger. Tester tôt permet de repérer une erreur près de son origine. Une erreur n'est pas un échec personnel : c'est une information qui aide à ajuster les instructions.

## Cours : Erreurs et confusions à éviter
Évite de vouloir construire toute l'application en une fois. Découpe-la en résultats vérifiables, par exemple une page qui s'ouvre, puis un titre visible, puis un lien fonctionnel.

## Cours : Mise en pratique guidée
Décris un problème quotidien que pourrait résoudre un petit logiciel. Écris trois fonctions attendues et, pour chacune, une façon concrète de vérifier qu'elle fonctionne.

# Jour 2
## Cours : Comprendre la notion en profondeur
Un site web fonctionne grâce à une collaboration entre plusieurs éléments. Le navigateur est le client : il demande une ressource et affiche la réponse. Le serveur reçoit la demande et renvoie des fichiers ou des données. Le DNS aide à retrouver l'adresse réseau correspondant au nom de domaine. HTML décrit la structure, CSS la présentation et JavaScript les interactions. Ces rôles sont complémentaires, mais ne doivent pas être confondus.

## Cours : Exemple commenté
Dans une page, `<h1>Bienvenue</h1>` crée le titre, `h1 { color: blue; }` lui donne une couleur, et `console.log('Page prête')` écrit un message dans la console du navigateur.

## Cours : Ce qui se passe étape par étape
Quand tu ouvres une adresse, le navigateur recherche le serveur, demande la page, reçoit les ressources et les interprète. Le code HTML peut ensuite référencer une feuille CSS et un fichier JavaScript. Un code HTTP 200 indique généralement une réponse réussie, 404 une ressource introuvable et 500 un problème côté serveur.

## Cours : Erreurs et confusions à éviter
La console n'est pas la page visible : c'est un outil de diagnostic. Une page peut afficher son contenu même si un message est écrit dans la console.

## Cours : Mise en pratique guidée
Sur une page de ton choix, identifie un élément HTML, une règle CSS et une action JavaScript. Explique le rôle de chacun sans les mélanger.

# Jour 3
## Cours : Comprendre la notion en profondeur
Un environnement de travail est l'ensemble des outils et des fichiers qui permettent de créer et tester un projet. Un éditeur sert à écrire le code, un navigateur à voir le résultat et un terminal à exécuter des commandes. Le dossier du projet doit contenir les fichiers liés entre eux. Ouvrir le dossier complet dans l'éditeur facilite la navigation et évite de modifier par erreur une copie du fichier.

## Cours : Exemple commenté
Structure de départ : `mon-site/index.html`, `mon-site/css/style.css`, `mon-site/js/script.js` et `mon-site/images/logo.png`. Chaque dossier a une responsabilité identifiable.

## Cours : Ce qui se passe étape par étape
L'extension indique le type de fichier, mais ne remplace pas son contenu : renommer un fichier texte en `.html` ne transforme pas automatiquement son texte en HTML. Le chemin `css/style.css` part du dossier courant, tandis qu'un chemin absolu dépend de l'emplacement complet sur la machine.

## Cours : Erreurs et confusions à éviter
Vérifie les extensions réelles : certains systèmes masquent les extensions et peuvent produire sans qu'on le voie `index.html.txt`. Enregistre les modifications avant de rafraîchir le navigateur.

## Cours : Mise en pratique guidée
Crée le dossier du projet, ajoute les trois fichiers principaux et un dossier images. Fais un schéma de l'arborescence et explique à quoi sert chaque élément.

# Jour 4
## Cours : Comprendre la notion en profondeur
HTML est un langage de balisage : il décrit le sens et l'organisation du contenu, plutôt que de programmer une suite d'actions. Une balise est écrite entre chevrons. Un élément comprend généralement une balise ouvrante, un contenu et une balise fermante. Certains éléments, comme `img` ou `meta`, n'enveloppent pas de contenu et sont dits vides.

## Cours : Exemple commenté
`<p>J'apprends le HTML.</p>` contient une ouverture `<p>`, le texte, puis une fermeture `</p>`. La barre oblique indique la fermeture.

## Cours : Ce qui se passe étape par étape
Le document complet commence par `<!doctype html>`, puis contient l'élément `html`. La zone `head` regroupe les métadonnées, le titre d'onglet et les liens vers les ressources. La zone `body` contient le contenu affiché. L'attribut `lang` précise la langue principale du document.

## Cours : Erreurs et confusions à éviter
Ne ferme pas les éléments dans le désordre. Si un élément est ouvert à l'intérieur d'un autre, il doit être fermé avant son parent. Indente le code pour rendre cette structure visible.

## Cours : Mise en pratique guidée
Écris une page avec un titre d'onglet, un titre principal et deux paragraphes. Repère chaque balise ouvrante et sa fermeture.

# Jour 5
## Cours : Comprendre la notion en profondeur
Les titres HTML organisent un document en niveaux. `h1` annonce le sujet principal, `h2` les grandes parties et `h3` les sous-parties. Le choix du niveau exprime la hiérarchie du contenu, pas une taille visuelle. Les paragraphes sont adaptés aux blocs de texte. Un lien est créé avec `a` et son attribut `href` indique la destination.

## Cours : Exemple commenté
`<h1>Mon parcours</h1><h2>Mes compétences</h2><p>Je découvre le web.</p><a href='contact.html'>Me contacter</a>`.

## Cours : Ce qui se passe étape par étape
Le navigateur transforme les balises en éléments consultables. Le texte placé entre `<a>` et `</a>` devient cliquable. `href` peut pointer vers une page du même projet, une section identifiée par `#id`, ou une adresse externe. Un lien doit annoncer clairement sa destination.

## Cours : Erreurs et confusions à éviter
N'utilise pas `h1` uniquement parce que sa taille est grande : règle l'apparence en CSS. Évite les liens vagues comme « clique ici » lorsque leur destination peut être décrite.

## Cours : Mise en pratique guidée
Crée une page structurée avec un `h1`, deux `h2`, des paragraphes et un lien vers une deuxième page locale.

# Jour 6
## Cours : Comprendre la notion en profondeur
Une image affichée sur une page est un fichier distinct que le navigateur doit retrouver. L'élément `img` utilise `src` pour indiquer le chemin de ce fichier et `alt` pour fournir une alternative textuelle. Le chemin est interprété depuis l'emplacement du document HTML ou selon la forme du chemin utilisée. Le nom et les majuscules doivent correspondre exactement au fichier.

## Cours : Exemple commenté
`<img src='images/atelier.jpg' alt='Une personne travaillant sur un ordinateur'>` indique au navigateur de chercher `atelier.jpg` dans le dossier `images`.

## Cours : Ce qui se passe étape par étape
Si `index.html` se trouve à la racine du projet, `images/atelier.jpg` descend dans le dossier images. `../images/atelier.jpg` remonte d'abord d'un dossier. L'attribut `alt` décrit l'information utile de l'image ; pour une image purement décorative, un alt vide (`alt=''`) évite une annonce inutile.

## Cours : Erreurs et confusions à éviter
Une image cassée vient souvent d'un chemin incorrect, d'une extension différente (`.png` au lieu de `.jpg`) ou d'une casse différente. `alt` ne sert pas à répéter « image de » : il transmet l'information pertinente.

## Cours : Mise en pratique guidée
Ajoute deux images au projet : une informative avec un texte alternatif descriptif et une décorative avec un alt vide. Vérifie les chemins après déplacement du dossier.

# Jour 7
## Cours : Comprendre la notion en profondeur
Une liste sert à regrouper des éléments liés. `ul` crée une liste non ordonnée, `ol` une liste dont l'ordre a un sens, et chaque élément est placé dans `li`. Un tableau sert à présenter des données qui se comparent selon des lignes et des colonnes ; il ne doit pas être utilisé simplement pour mettre en page toute une page.

## Cours : Exemple commenté
`<ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>` crée une liste. Un tableau de notes peut utiliser `table`, `thead`, `tbody`, `tr`, `th` et `td`.

## Cours : Ce qui se passe étape par étape
Dans un tableau, `tr` représente une ligne, `th` une cellule d'en-tête et `td` une cellule de données. Les en-têtes aident à comprendre à quoi correspondent les valeurs. Pour les tableaux complexes, des associations explicites entre en-têtes et cellules peuvent être nécessaires.

## Cours : Erreurs et confusions à éviter
Ne place pas directement des éléments de texte libres dans `ul` : les éléments de liste vont dans `li`. N'utilise pas un tableau pour aligner des boutons ou créer des colonnes de mise en page ; CSS est prévu pour cela.

## Cours : Mise en pratique guidée
Présente cinq matières dans une liste ordonnée, puis crée un tableau avec trois apprenants et leurs résultats. Ajoute des en-têtes compréhensibles.

# Jour 8
## Cours : Comprendre la notion en profondeur
Un formulaire permet à une personne de transmettre des informations. `form` regroupe les champs, `label` décrit chaque champ, `input` recueille une valeur et `button` déclenche une action. Le type du champ aide le navigateur à proposer une saisie adaptée, par exemple `email`, `number` ou `password`.

## Cours : Exemple commenté
`<label for='email'>Adresse e-mail</label><input id='email' name='email' type='email' required>` associe un texte au champ grâce à `for` et `id`.

## Cours : Ce qui se passe étape par étape
`name` est le nom utilisé pour transmettre la valeur. `id` identifie l'élément dans la page. `required` indique que le champ doit être rempli. À la soumission, le navigateur peut vérifier certains formats, mais cette vérification côté navigateur ne suffit pas à protéger les données : le serveur doit aussi contrôler les valeurs reçues.

## Cours : Erreurs et confusions à éviter
Un placeholder n'est pas un remplacement de label : il disparaît pendant la saisie et n'explique pas toujours durablement le champ. Vérifie que chaque contrôle possède une étiquette accessible.

## Cours : Mise en pratique guidée
Crée un formulaire de contact avec nom, e-mail et message. Essaie une adresse incorrecte et un champ vide, puis observe les contrôles natifs du navigateur.

# Jour 9
## Cours : Comprendre la notion en profondeur
La sémantique consiste à choisir une balise selon le rôle réel du contenu. `header` représente un en-tête, `nav` une zone de navigation, `main` le contenu principal, `section` un regroupement thématique et `footer` le pied de page. Les technologies d'assistance s'appuient sur ces repères pour aider à parcourir la page.

## Cours : Exemple commenté
`<header><h1>Mon site</h1></header><nav aria-label='Navigation principale'>...</nav><main><section><h2>Présentation</h2>...</section></main><footer>...</footer>`.

## Cours : Ce qui se passe étape par étape
L'accessibilité cherche à rendre le contenu et les actions utilisables par des personnes ayant des besoins variés. Un texte alternatif utile, des labels associés, des titres hiérarchisés, un contraste suffisant et une navigation possible au clavier améliorent l'expérience. `button` doit servir à déclencher une action ; `a` à naviguer.

## Cours : Erreurs et confusions à éviter
Ne choisis pas une balise uniquement pour son apparence. Un `div` peut regrouper du contenu, mais n'apporte pas le sens d'un `nav` ou d'un `main`.

## Cours : Mise en pratique guidée
Passe sur ta page en utilisant seulement la touche Tab. Vérifie que le focus est visible, que les liens ont un sens et que les champs ont des labels.

# Jour 10
## Cours : Comprendre la notion en profondeur
Une révision HTML doit vérifier la structure, le sens et le comportement des éléments, pas seulement leur apparence. Pour relire une page, parcours le document du haut vers le bas : métadonnées, titres, sections, liens, images, formulaires et pied de page. Demande-toi si le document reste compréhensible lorsque les styles sont désactivés.

## Cours : Exemple commenté
Une structure cohérente ressemble à `header`, `nav` si nécessaire, `main` contenant des sections titrées, puis `footer`. Les images informatives ont un alt utile et les champs sont reliés à des labels.

## Cours : Ce qui se passe étape par étape
La validation est une démarche : comparer le résultat à une liste de critères, repérer un écart, corriger une chose, puis vérifier à nouveau. Tester les liens, les chemins d'images et le parcours clavier révèle des problèmes que la simple lecture du code ne montre pas.

## Cours : Erreurs et confusions à éviter
Ne confonds pas une page jolie avec une page correcte. Une page peut avoir un beau style et des liens cassés ou une structure inaccessible.

## Cours : Mise en pratique guidée
Fais une checklist de dix points pour auditer une page HTML. Corrige les trois problèmes que tu trouves et note pourquoi chaque correction est utile.

# Jour 11
## Cours : Comprendre la notion en profondeur
CSS décrit la présentation des éléments HTML. Une règle est composée d'un sélecteur et d'un bloc de déclarations. Le sélecteur cible les éléments ; chaque déclaration associe une propriété à une valeur. Le navigateur applique les règles en tenant compte de leur pertinence, de leur spécificité et de leur ordre.

## Cours : Exemple commenté
`p { color: #333; font-size: 1rem; }` cible les paragraphes, change la couleur du texte et définit la taille de police.

## Cours : Ce qui se passe étape par étape
La propriété indique ce que l'on règle (`color`, `background-color`, `font-size`). La valeur indique le réglage choisi. Une feuille externe se relie avec `<link rel='stylesheet' href='style.css'>` dans le `head`, ce qui sépare contenu et présentation.

## Cours : Erreurs et confusions à éviter
Une accolade manquante peut empêcher une partie des règles d'être interprétée. Vérifie aussi que le chemin de la feuille CSS est correct et que la propriété est écrite exactement.

## Cours : Mise en pratique guidée
Crée une feuille CSS externe. Modifie la couleur des titres, la taille des paragraphes et l'arrière-plan du body, puis explique chaque déclaration.

# Jour 12
## Cours : Comprendre la notion en profondeur
Les couleurs peuvent être définies par des noms, des valeurs hexadécimales ou des fonctions comme `rgb()`. Les polices sont définies avec `font-family`, en prévoyant plusieurs choix de secours. Les unités déterminent les dimensions : `px` représente une unité CSS fixe, `rem` dépend de la taille de police racine et `%` dépend souvent de la dimension du parent.

## Cours : Exemple commenté
`body { font-family: Arial, sans-serif; font-size: 1rem; color: #20242a; }` donne une police de secours, une taille relative et une couleur de texte.

## Cours : Ce qui se passe étape par étape
Une palette cohérente améliore la lecture : choisis une couleur principale, une couleur d'accent et des tons neutres. Le contraste entre texte et arrière-plan doit rester suffisant. `rem` est utile pour des tailles qui respectent les préférences de l'utilisateur ; `px` peut être pratique pour des détails précis.

## Cours : Erreurs et confusions à éviter
Ne multiplie pas les couleurs sans rôle défini. Évite un texte pâle sur un fond clair. Une police déclarée en premier peut ne pas être installée : ajoute une famille générique en dernier.

## Cours : Mise en pratique guidée
Crée une mini-palette de trois couleurs et deux niveaux de taille de texte. Vérifie le contraste et observe le rendu sur un écran étroit.

# Jour 13
## Cours : Comprendre la notion en profondeur
Le modèle de boîte CSS explique l'espace occupé par un élément. Le contenu est entouré par le padding (espace intérieur), la bordure, puis la margin (espace extérieur). La largeur réelle peut être difficile à prévoir si l'on oublie ces couches. `box-sizing: border-box` rend le calcul plus simple : la largeur déclarée inclut contenu, padding et bordure.

## Cours : Exemple commenté
` .carte { padding: 16px; border: 1px solid #ccc; margin: 12px; box-sizing: border-box; }`.

## Cours : Ce qui se passe étape par étape
Le padding éloigne le contenu du bord de sa boîte. La margin crée une distance avec les éléments voisins. La bordure dessine le contour. Les valeurs peuvent être données avec une, deux, trois ou quatre mesures selon les côtés concernés.

## Cours : Erreurs et confusions à éviter
N'utilise pas une grande margin pour simuler un espace intérieur : le padding correspond au besoin. Deux marges verticales adjacentes peuvent parfois se fusionner, ce qui surprend au début.

## Cours : Mise en pratique guidée
Crée trois cartes avec le même padding, une bordure visible et des marges différentes. Utilise les outils développeur pour observer le modèle de boîte.

# Jour 14
## Cours : Comprendre la notion en profondeur
Flexbox est un système de mise en page conçu pour organiser des éléments sur un axe principal et un axe secondaire. On active Flexbox sur le parent avec `display: flex`. `justify-content` répartit les éléments sur l'axe principal, `align-items` les aligne sur l'axe secondaire et `gap` règle l'espace entre eux.

## Cours : Exemple commenté
`.barre { display: flex; justify-content: space-between; align-items: center; gap: 1rem; }` place les enfants sur une ligne, écarte les extrémités et les aligne verticalement.

## Cours : Ce qui se passe étape par étape
L'axe principal dépend de `flex-direction` : `row` crée une ligne, `column` une colonne. Les enfants directs deviennent des éléments flex. `flex-wrap: wrap` autorise le retour à la ligne quand l'espace manque. Le parent contrôle la distribution, les enfants peuvent contrôler leur croissance ou leur réduction.

## Cours : Erreurs et confusions à éviter
Ne confonds pas alignement principal et secondaire : leur rôle change si `flex-direction` change. Si les éléments débordent, teste `flex-wrap` et les contraintes de largeur.

## Cours : Mise en pratique guidée
Construis une barre de navigation avec logo et trois liens. Fais-la passer en colonne sur petit écran et explique quel axe est principal dans chaque cas.

# Jour 15
## Cours : Comprendre la notion en profondeur
Un mini-projet assemble les notions HTML et CSS dans une réalisation cohérente. Le but n'est pas d'ajouter des effets partout, mais de produire une page claire qui répond à un besoin précis. Commence par lister le contenu, choisis une hiérarchie de titres, puis organise les blocs avant de travailler les couleurs et les détails.

## Cours : Exemple commenté
Une page de présentation peut contenir un en-tête, une section d'introduction, une liste de compétences, un lien de contact et un pied de page. HTML porte la structure ; CSS contrôle largeur, alignement, espacements et typographie.

## Cours : Ce qui se passe étape par étape
Travaille par étapes : structure HTML lisible, contenu réel, style global, mise en page, adaptation mobile, puis vérification des liens et de l'accessibilité. Après chaque étape, ouvre la page dans le navigateur et compare le résultat à ton intention.

## Cours : Erreurs et confusions à éviter
Évite le style avant d'avoir une structure claire. Ne sacrifie pas la lisibilité pour reproduire exactement une maquette sur un seul écran.

## Cours : Mise en pratique guidée
Réalise une page de présentation en une seule page. Vérifie-la sur une grande fenêtre et une petite fenêtre, puis demande à une autre personne de trouver le contact.

# Jour 16
## Cours : Comprendre la notion en profondeur
JavaScript est un langage de programmation qui permet d'ajouter des calculs, des décisions et des interactions à une page web. Il peut s'exécuter dans le navigateur. Contrairement à HTML qui décrit le contenu et CSS qui décrit la présentation, JavaScript permet de faire évoluer l'état d'une page en réaction à des actions ou à des données.

## Cours : Exemple commenté
`console.log('Bonjour');` envoie un message dans la console. `const prix = 500; console.log(prix * 2);` calcule puis affiche 1000.

## Cours : Ce qui se passe étape par étape
Une instruction est une étape demandée au programme. Les chaînes de caractères sont entourées de guillemets, les nombres s'écrivent sans guillemets et les appels de fonction utilisent des parenthèses. Le navigateur peut exécuter un script relié avec `<script src='script.js' defer></script>`.

## Cours : Erreurs et confusions à éviter
La console est un outil du développeur, pas un texte affiché dans la page. Vérifie le nom et le chemin du fichier JavaScript si rien ne se produit.

## Cours : Mise en pratique guidée
Crée `script.js`, relie-le à une page HTML et affiche deux messages. Change ensuite une valeur et observe le résultat dans la console.

# Jour 18
## Cours : Comprendre la notion en profondeur
Le type d'une donnée indique la nature de sa valeur et les opérations qu'on peut effectuer dessus. En JavaScript, les types courants comprennent `string` (texte), `number` (nombre), `boolean` (vrai/faux), `undefined` et `null`. Les types influencent les calculs, les comparaisons et l'affichage.

## Cours : Exemple commenté
`const nom = 'Awa'; const age = 20; const inscrit = true; console.log(typeof nom, typeof age, typeof inscrit);` permet d'observer les types.

## Cours : Ce qui se passe étape par étape
Les guillemets transforment les caractères en texte : `'20'` est une chaîne, tandis que `20` est un nombre. Additionner deux nombres effectue un calcul, mais concaténer des chaînes colle leur contenu. `typeof` aide à inspecter une valeur, même si `typeof null` renvoie historiquement `object`.

## Cours : Erreurs et confusions à éviter
Ne suppose pas qu'une valeur saisie dans un champ est automatiquement un nombre : `input.value` renvoie du texte. Convertis explicitement avec `Number()` lorsque tu dois calculer.

## Cours : Mise en pratique guidée
Déclare un texte, un nombre et un booléen. Affiche leur type, puis compare le résultat de `10 + 5` avec `'10' + 5`.

# Jour 19
## Cours : Comprendre la notion en profondeur
Afficher une valeur consiste à la rendre visible dans un outil ou dans l'interface. Lire une valeur consiste à récupérer une information fournie par une personne ou par un élément de la page. `console.log` est utile pour diagnostiquer un programme ; `prompt` permet une saisie simple ; avec le DOM, `input.value` lit un champ de formulaire.

## Cours : Exemple commenté
`const reponse = prompt('Quel est ton prénom ?'); console.log(reponse);` demande une saisie puis l'affiche dans la console.

## Cours : Ce qui se passe étape par étape
Une valeur saisie par `prompt` ou dans un champ est généralement du texte. Si l'utilisateur saisit `25`, le programme reçoit les caractères `'25'`. Pour un calcul, vérifie que la conversion en nombre est valide avant de l'utiliser. Pour une interface, écris le résultat dans un élément dédié.

## Cours : Erreurs et confusions à éviter
Ne confonds pas `console.log` avec `alert` ou l'affichage dans la page : chacun a un usage différent. Prévois aussi le cas où la personne annule une boîte de dialogue.

## Cours : Mise en pratique guidée
Demande un prénom et un âge, puis affiche un message personnalisé. Convertis l'âge et vérifie que la valeur est un nombre valide.

# Jour 20
## Cours : Comprendre la notion en profondeur
Les opérateurs servent à calculer et à combiner des valeurs. Les opérateurs arithmétiques incluent `+`, `-`, `*`, `/`, `%` et `**`. Les parenthèses permettent de rendre l'ordre des calculs explicite. L'opérateur `+` peut aussi concaténer du texte, ce qui rend important le type des opérandes.

## Cours : Exemple commenté
`const sousTotal = 3 * 500; const total = sousTotal + 200; console.log(total);` calcule 1700.

## Cours : Ce qui se passe étape par étape
JavaScript applique des priorités : la multiplication est faite avant l'addition, sauf si des parenthèses imposent un autre ordre. `%` donne le reste d'une division, utile par exemple pour tester si un nombre est pair. `/` peut produire un nombre décimal.

## Cours : Erreurs et confusions à éviter
Attention à `10 + '5'`, qui produit du texte `105`, et à la division par zéro, qui peut donner `Infinity`. Convertis les données et contrôle les cas particuliers.

## Cours : Mise en pratique guidée
Écris un programme qui calcule le prix de plusieurs articles, applique une réduction et affiche le total. Vérifie ton résultat à la main.

# Jour 21
## Cours : Comprendre la notion en profondeur
Une condition permet au programme de choisir entre plusieurs chemins. `if` exécute un bloc lorsque la condition est vraie. `else` propose un autre chemin si elle est fausse. `else if` permet de tester plusieurs situations dans un ordre précis. Le bloc est délimité par des accolades.

## Cours : Exemple commenté
`const age = 17; if (age >= 18) { console.log('Majeur'); } else { console.log('Mineur'); }`.

## Cours : Ce qui se passe étape par étape
Le programme évalue d'abord `age >= 18`. Si le résultat est `true`, seul le premier bloc est exécuté. Sinon, le bloc `else` est exécuté. Lorsque plusieurs conditions sont utilisées, place les cas les plus spécifiques dans un ordre logique.

## Cours : Erreurs et confusions à éviter
Une condition n'est pas une affectation : `=` range une valeur, `===` compare strictement. N'oublie pas les accolades, surtout lorsque le bloc contient plusieurs instructions.

## Cours : Mise en pratique guidée
Écris un programme qui attribue une mention selon une note : insuffisant, passable, bien ou très bien. Teste les valeurs aux limites de chaque intervalle.

# Jour 22
## Cours : Comprendre la notion en profondeur
Les opérateurs de comparaison produisent un booléen : `===`, `!==`, `>`, `<`, `>=` et `<=`. Les opérateurs logiques combinent des conditions : `&&` signifie ET, `||` signifie OU et `!` signifie NON. Ils permettent de décrire des règles plus réalistes qu'une comparaison isolée.

## Cours : Exemple commenté
`const age = 22; const carte = true; const autorise = age >= 18 && carte;` vaut `true` seulement si les deux conditions sont vraies.

## Cours : Ce qui se passe étape par étape
Avec ET (`&&`), les deux côtés doivent être vrais. Avec OU (`||`), un seul côté vrai suffit. Avec NON (`!`), le résultat est inversé. `===` compare sans conversion implicite de type, ce qui évite plusieurs surprises de `==`.

## Cours : Erreurs et confusions à éviter
Écris les parenthèses lorsque plusieurs opérateurs sont combinés et que l'ordre n'est pas évident. Vérifie les cas limites : valeur égale au seuil, valeur juste en dessous et juste au-dessus.

## Cours : Mise en pratique guidée
Construis une règle d'accès qui exige un âge minimum et une inscription active, puis une deuxième règle qui accepte l'un de deux moyens de contact.

# Jour 23
## Cours : Comprendre la notion en profondeur
Une boucle répète un bloc d'instructions. `for` est souvent pratique quand on connaît le nombre de répétitions ou qu'on parcourt une suite. `while` répète tant qu'une condition reste vraie. Une boucle évite de recopier plusieurs fois le même code.

## Cours : Exemple commenté
`for (let i = 1; i <= 3; i++) { console.log(i); }` affiche 1, 2 puis 3.

## Cours : Ce qui se passe étape par étape
Dans un `for`, l'initialisation prépare le compteur, la condition décide si un tour supplémentaire est autorisé et l'incrément fait évoluer le compteur. Dans un `while`, c'est à toi de faire évoluer les données pour que la condition puisse devenir fausse.

## Cours : Erreurs et confusions à éviter
Une boucle infinie survient si la condition reste toujours vraie. Vérifie le point de départ, la condition d'arrêt et la modification du compteur. Attention aussi aux indices de tableau qui commencent à zéro.

## Cours : Mise en pratique guidée
Affiche les nombres de 1 à 10, puis calcule leur somme. Fais ensuite une version `while` et explique ce qui garantit l'arrêt.

# Jour 24
## Cours : Comprendre la notion en profondeur
Une fonction est un bloc de code nommé que l'on peut appeler pour effectuer une tâche. Elle évite de répéter les mêmes instructions et donne une structure au programme. Une fonction peut recevoir des données, effectuer un traitement et renvoyer un résultat.

## Cours : Exemple commenté
`function saluer() { console.log('Bonjour'); } saluer();` définit la fonction puis l'exécute en l'appelant.

## Cours : Ce qui se passe étape par étape
La définition décrit ce que fera la fonction ; l'appel déclenche son exécution. Le nom doit décrire l'action. Les accolades contiennent le corps. Une fonction n'est pas exécutée simplement parce qu'elle a été déclarée.

## Cours : Erreurs et confusions à éviter
Ne confonds pas déclarer une fonction et l'appeler. Évite les fonctions qui font trop de choses différentes : une responsabilité claire facilite les tests et la lecture.

## Cours : Mise en pratique guidée
Écris une fonction `afficherBienvenue` puis appelle-la deux fois. Ensuite, crée une fonction distincte qui calcule un total.

# Jour 25
## Cours : Comprendre la notion en profondeur
Un paramètre est un nom déclaré dans la définition d'une fonction pour recevoir une donnée. Un argument est la valeur transmise lors de l'appel. `return` renvoie un résultat à l'endroit où la fonction a été appelée ; `console.log` affiche seulement une information dans la console.

## Cours : Exemple commenté
`function calculerTotal(prix, quantite) { return prix * quantite; } const montant = calculerTotal(500, 3);` donne 1500.

## Cours : Ce qui se passe étape par étape
Quand la fonction est appelée, `prix` reçoit 500 et `quantite` reçoit 3. Le calcul est effectué, puis `return` transmet 1500. La variable `montant` reçoit cette valeur et peut être réutilisée ailleurs.

## Cours : Erreurs et confusions à éviter
Une fonction qui affiche un résultat mais ne le retourne pas ne fournit pas ce résultat au code appelant. Vérifie aussi que les arguments sont dans le bon ordre et que les données ont le type attendu.

## Cours : Mise en pratique guidée
Écris `calculerPrixTTC(prixHT, taux)` et renvoie le montant. Teste avec deux prix et un taux connu, puis explique les paramètres et les arguments.

# Jour 26
## Cours : Comprendre la notion en profondeur
Un tableau (`Array`) rassemble plusieurs valeurs dans un ordre précis. Chaque élément possède un indice qui commence à zéro. On peut lire un élément, remplacer sa valeur, ajouter ou retirer des éléments et parcourir le tableau.

## Cours : Exemple commenté
`const fruits = ['mangue', 'orange']; console.log(fruits[0]); fruits.push('ananas');` affiche mangue puis ajoute ananas.

## Cours : Ce qui se passe étape par étape
`length` indique le nombre d'éléments. `push` ajoute à la fin, `pop` retire le dernier, `includes` vérifie la présence d'une valeur et `for...of` parcourt les valeurs. Un tableau est adapté à une liste d'éléments du même ensemble logique.

## Cours : Erreurs et confusions à éviter
L'indice du dernier élément est `length - 1`, pas `length`. Un accès hors limites renvoie `undefined`. Même déclaré avec `const`, un tableau peut être modifié ; `const` empêche de remplacer la référence, pas de modifier le contenu.

## Cours : Mise en pratique guidée
Crée un tableau de cinq dépenses, calcule leur somme avec une boucle et affiche la dépense la plus élevée.

# Jour 27
## Cours : Comprendre la notion en profondeur
Un objet regroupe des informations décrivant une même entité sous forme de paires clé-valeur. Il est utile quand une donnée possède plusieurs propriétés nommées, comme une personne avec un nom, un âge et une ville. Les clés sont généralement des chaînes ; les valeurs peuvent être de types différents.

## Cours : Exemple commenté
`const personne = { nom: 'Awa', age: 20, ville: 'Cotonou' }; console.log(personne.nom);` lit la propriété nom.

## Cours : Ce qui se passe étape par étape
On accède à une propriété avec la notation point (`personne.age`) ou crochets (`personne['age']`). Les crochets sont pratiques lorsque le nom de propriété est stocké dans une variable ou contient des caractères particuliers. On peut ajouter ou modifier une propriété.

## Cours : Erreurs et confusions à éviter
Un objet et un tableau ne répondent pas au même besoin : le tableau organise une suite indexée, l'objet décrit une entité par propriétés nommées. Une propriété inexistante renvoie `undefined`.

## Cours : Mise en pratique guidée
Représente un livre avec titre, auteur et année. Affiche une phrase avec ses propriétés, puis ajoute une propriété `disponible`.

# Jour 28
## Cours : Comprendre la notion en profondeur
Le DOM est la représentation de la page HTML que le navigateur met à disposition de JavaScript. Le script peut rechercher un élément, lire son contenu, changer un texte, modifier une classe ou créer de nouveaux éléments. Le DOM permet donc de relier les données du programme à l'interface visible.

## Cours : Exemple commenté
`const titre = document.querySelector('h1'); titre.textContent = 'Bienvenue';` sélectionne le premier h1 et change son texte.

## Cours : Ce qui se passe étape par étape
`querySelector` utilise un sélecteur CSS et renvoie le premier élément correspondant, ou `null` si aucun n'est trouvé. `textContent` modifie le texte sans interpréter du HTML. `classList.add()` ajoute une classe CSS. Le script doit s'exécuter lorsque les éléments existent, par exemple avec `defer`.

## Cours : Erreurs et confusions à éviter
Si le sélecteur ne correspond à aucun élément, la variable vaut `null` et une tentative de modifier sa propriété provoque une erreur. Vérifie le sélecteur et le moment d'exécution.

## Cours : Mise en pratique guidée
Ajoute un bouton et un paragraphe. Au clic, change le texte du paragraphe et ajoute une classe qui modifie son apparence.

# Jour 29
## Cours : Comprendre la notion en profondeur
Un événement est une action ou un changement détecté par le navigateur : clic, saisie, envoi de formulaire ou chargement. `addEventListener` permet d'associer une fonction à un événement. Le formulaire déclenche notamment l'événement `submit` lorsqu'il est envoyé.

## Cours : Exemple commenté
`form.addEventListener('submit', (event) => { event.preventDefault(); console.log(input.value); });` intercepte l'envoi et lit le champ.

## Cours : Ce qui se passe étape par étape
Le navigateur crée un objet événement qui contient des informations sur ce qui s'est passé. `preventDefault()` empêche le comportement automatique du formulaire, ici le rechargement ou la navigation. Le gestionnaire peut alors vérifier les valeurs et mettre à jour la page.

## Cours : Erreurs et confusions à éviter
N'ajoute pas un gestionnaire à un élément qui n'a pas été trouvé. Ne te contente pas de vérifier le formulaire côté navigateur : les données doivent être contrôlées aussi côté serveur.

## Cours : Mise en pratique guidée
Crée un formulaire avec un champ de tâche. À la soumission, refuse une valeur vide et ajoute une tâche dans une liste sans recharger la page.

# Jour 30
## Cours : Comprendre la notion en profondeur
Une calculatrice interactive combine saisie, état, calcul et affichage. Avant de coder, définis les opérations autorisées, les entrées attendues et les messages à montrer. Sépare le calcul de la manipulation de l'interface : une fonction peut calculer le résultat, tandis que les gestionnaires d'événements lisent les champs et affichent ce résultat.

## Cours : Exemple commenté
`function addition(a, b) { return a + b; }` est une fonction de calcul indépendante. Le bouton peut récupérer les valeurs des champs, les convertir avec `Number()` et appeler cette fonction.

## Cours : Ce qui se passe étape par étape
Le flux complet est : l'utilisateur saisit deux valeurs → clique sur un bouton → JavaScript lit les champs → convertit et vérifie → exécute l'opération → affiche le résultat. Pour la division, vérifie que le diviseur n'est pas zéro. Pour les champs vides, évite de les convertir silencieusement en un résultat inattendu.

## Cours : Erreurs et confusions à éviter
Ne mélange pas les chaînes et les nombres : `input.value` est du texte. Ne laisse pas un message précédent rester affiché après une nouvelle saisie invalide.

## Cours : Mise en pratique guidée
Construis une calculatrice avec addition, soustraction, multiplication et division. Teste nombres négatifs, décimaux, champs vides et division par zéro.

# Jour 31
## Cours : Comprendre la notion en profondeur
Python est un langage de programmation généraliste, apprécié pour sa syntaxe lisible. Il peut servir à automatiser des tâches, manipuler des fichiers, analyser des données ou créer des services web. Un script Python est un fichier texte contenant des instructions exécutées par l'interpréteur dans l'ordre, sauf lorsque les conditions, fonctions ou boucles modifient ce parcours.

## Cours : Exemple commenté
`print('Bonjour')` affiche un texte. `prix = 500; quantite = 3; print(prix * quantite)` calcule puis affiche 1500.

## Cours : Ce qui se passe étape par étape
L'indentation est significative en Python : elle délimite les blocs après `if`, `for`, `while`, `def` et d'autres instructions. Les chaînes utilisent des guillemets et les commentaires commencent par `#`. Le code est généralement enregistré dans un fichier avec l'extension `.py`.

## Cours : Erreurs et confusions à éviter
N'utilise pas des accolades pour délimiter les blocs comme en JavaScript. Une indentation incohérente peut déclencher `IndentationError` ou changer la structure du programme.

## Cours : Mise en pratique guidée
Crée un fichier `premier_programme.py`, affiche ton prénom et calcule le prix de trois articles. Explique chaque ligne.

# Jour 32
## Cours : Comprendre la notion en profondeur
Installer Python signifie rendre l'interpréteur disponible sur la machine et pouvoir le lancer depuis un terminal. L'éditeur sert à écrire le fichier ; le terminal sert à exécuter la commande. Il faut distinguer le dossier où se trouve le fichier du dossier courant dans lequel le terminal exécute la commande.

## Cours : Exemple commenté
Depuis le dossier contenant le fichier, lance `python bonjour.py` ou, selon le système, `python3 bonjour.py`.

## Cours : Ce qui se passe étape par étape
Vérifie d'abord l'installation avec `python --version` ou `python3 --version`. Ensuite, place le terminal dans le bon dossier avec `cd`, puis lance le script. Le message affiché dans le terminal permet de vérifier que le fichier a été exécuté.

## Cours : Erreurs et confusions à éviter
`command not found` indique souvent que Python n'est pas accessible via le PATH ou que la commande diffère sur le système. `can't open file` signifie souvent que le chemin ou le nom du fichier est incorrect.

## Cours : Mise en pratique guidée
Exécute un script depuis son dossier, puis depuis un autre dossier en indiquant son chemin. Note la différence et explique ce que désigne le dossier courant.

# Jour 33
## Cours : Comprendre la notion en profondeur
`print()` affiche une information dans la sortie du programme. `input()` met le programme en attente et récupère ce que la personne tape. La valeur renvoyée par `input()` est une chaîne de caractères, même si la personne saisit des chiffres.

## Cours : Exemple commenté
`prenom = input('Ton prénom : '); print('Bonjour', prenom)` demande un prénom puis affiche un message.

## Cours : Ce qui se passe étape par étape
Le texte placé entre parenthèses dans `input` est une invite qui explique quoi saisir. La réponse est stockée dans la variable `prenom`. `print` peut afficher plusieurs valeurs séparées par des virgules, avec un espace par défaut.

## Cours : Erreurs et confusions à éviter
Ne fais pas directement une addition numérique avec une réponse `input` : convertis-la d'abord avec `int()` ou `float()` selon le besoin. Prévois le cas où l'entrée ne peut pas être convertie.

## Cours : Mise en pratique guidée
Demande le prénom et l'année de naissance, puis affiche un message. Convertis l'année et calcule un âge approximatif en expliquant la limite de ce calcul.

# Jour 34
## Cours : Comprendre la notion en profondeur
Une variable Python associe un nom à une valeur. Le type est déterminé par la valeur affectée : `str` pour du texte, `int` pour un entier, `float` pour un nombre décimal et `bool` pour vrai ou faux. Python est à typage dynamique : un nom peut recevoir successivement des valeurs de types différents, même si ce n'est généralement pas une bonne habitude.

## Cours : Exemple commenté
`nom = 'Awa'; age = 20; taille = 1.65; actif = True` crée quatre variables de types distincts.

## Cours : Ce qui se passe étape par étape
`type(age)` permet d'observer le type d'une valeur. Les noms doivent être explicites, commencer par une lettre ou un underscore et ne pas être un mot réservé. L'affectation `=` associe la valeur de droite au nom de gauche.

## Cours : Erreurs et confusions à éviter
N'écris pas un nombre entre guillemets si tu dois le calculer. Évite de réutiliser un même nom pour des notions différentes : cela rend le programme difficile à suivre.

## Cours : Mise en pratique guidée
Crée les variables d'une fiche d'apprenant : nom, âge, moyenne et statut d'inscription. Affiche le type de chacune avec `type()`.

# Jour 35
## Cours : Comprendre la notion en profondeur
Les conversions changent la représentation d'une valeur pour permettre une opération adaptée. `int()` convertit vers un entier, `float()` vers un nombre décimal et `str()` vers du texte. Une conversion n'est pas toujours possible : transformer le texte `'bonjour'` en nombre déclenche une erreur.

## Cours : Exemple commenté
`prix = float(input('Prix : ')); quantite = int(input('Quantité : ')); total = prix * quantite; print(total)`.

## Cours : Ce qui se passe étape par étape
Les valeurs saisies sont d'abord des chaînes. Le programme les convertit avant la multiplication. Si les prix peuvent contenir des centimes, `float` convient à un exercice simple ; pour des applications financières réelles, il faut réfléchir à la représentation exacte des montants, par exemple en unités entières.

## Cours : Erreurs et confusions à éviter
Ne confonds pas conversion et simple affichage. Un texte `'12'` peut devenir 12, mais `'12,5'` n'est pas directement accepté par `float()` en Python, qui attend normalement un point décimal.

## Cours : Mise en pratique guidée
Demande un prix et une quantité, calcule le total et gère une saisie non numérique avec `try/except`.

# Jour 36
## Cours : Comprendre la notion en profondeur
En Python, `if`, `elif` et `else` permettent de choisir le bloc à exécuter. La condition est évaluée et doit produire une valeur vraie ou fausse. Les deux-points annoncent le bloc, puis l'indentation indique les instructions qui en font partie.

## Cours : Exemple commenté
`note = 14; if note >= 16: print('Très bien') elif note >= 10: print('Admis') else: print('À retravailler')`.

## Cours : Ce qui se passe étape par étape
Les conditions sont évaluées dans l'ordre. Dès qu'une condition est vraie, son bloc est exécuté et les branches suivantes sont ignorées. Il faut donc organiser les seuils pour qu'une note de 17 ne soit pas interceptée par un seuil plus général placé avant.

## Cours : Erreurs et confusions à éviter
Une erreur fréquente est d'oublier les deux-points ou d'indenter le bloc. Teste les limites exactes : 9, 10, 15 et 16 dans l'exemple.

## Cours : Mise en pratique guidée
Écris un programme qui classe une température en trois catégories. Définis clairement les seuils et teste chaque frontière.

# Jour 37
## Cours : Comprendre la notion en profondeur
Les boucles Python permettent de répéter des instructions. `for` parcourt les éléments d'une séquence ou d'un itérable. `while` continue tant qu'une condition reste vraie. `range()` génère une suite de nombres pratique pour répéter une action un nombre déterminé de fois.

## Cours : Exemple commenté
`for numero in range(1, 4): print(numero)` affiche 1, 2 et 3. La borne finale de `range` est exclue.

## Cours : Ce qui se passe étape par étape
À chaque tour, la variable de boucle reçoit l'élément suivant. Avec `while`, il faut faire évoluer une variable ou une condition afin que la boucle puisse s'arrêter. `break` quitte la boucle ; `continue` passe au tour suivant.

## Cours : Erreurs et confusions à éviter
Une boucle `while` sans évolution peut tourner sans fin. Pour `range(1, 4)`, ne t'attends pas à voir 4 : la fin est exclue.

## Cours : Mise en pratique guidée
Calcule la somme des nombres de 1 à 100 avec une boucle `for`, puis affiche uniquement les nombres pairs.

# Jour 38
## Cours : Comprendre la notion en profondeur
Une fonction Python est définie avec `def`, suivie d'un nom, de parenthèses et de deux-points. Le bloc indenté constitue son corps. Une fonction peut recevoir des paramètres et utiliser `return` pour transmettre un résultat. Elle rend le programme plus lisible et facilite la réutilisation.

## Cours : Exemple commenté
`def aire_rectangle(longueur, largeur): return longueur * largeur` définit une fonction réutilisable.

## Cours : Ce qui se passe étape par étape
L'appel `aire_rectangle(5, 3)` transmet deux arguments. Les paramètres `longueur` et `largeur` reçoivent ces valeurs, puis `return` renvoie 15. Une fonction peut être définie une fois et appelée plusieurs fois avec des données différentes.

## Cours : Erreurs et confusions à éviter
Si une fonction n'utilise pas `return`, elle renvoie implicitement `None`. L'indentation doit être correcte. Choisis un nom qui décrit le résultat ou l'action.

## Cours : Mise en pratique guidée
Crée une fonction qui calcule le montant TTC à partir d'un prix hors taxe et d'un taux. Teste plusieurs appels et vérifie les résultats.

# Jour 39
## Cours : Comprendre la notion en profondeur
Une liste Python est une collection ordonnée et modifiable. Elle peut contenir plusieurs valeurs, y compris de types différents, même si une liste homogène est souvent plus simple à utiliser. Un tuple est aussi ordonné, mais il ne peut pas être modifié après sa création.

## Cours : Exemple commenté
`notes = [12, 15, 9]; notes.append(17); print(notes[0])` ajoute une note et lit le premier élément. `coordonnees = (6.3, 2.4)` crée un tuple.

## Cours : Ce qui se passe étape par étape
Les indices commencent à zéro. `append` ajoute un élément, `len` donne la taille et `for note in notes` parcourt les valeurs. Le tuple convient à un petit groupe de valeurs qui forme un ensemble stable, comme une coordonnée.

## Cours : Erreurs et confusions à éviter
Ne tente pas de modifier un tuple. Vérifie l'indice avant de lire un élément : le dernier indice est `len(liste) - 1`.

## Cours : Mise en pratique guidée
Stocke les notes d'un groupe dans une liste. Calcule la moyenne, le minimum et le maximum, puis explique pourquoi une liste est adaptée.

# Jour 40
## Cours : Comprendre la notion en profondeur
Un dictionnaire Python associe des clés à des valeurs. Il est utile pour représenter une entité décrite par des propriétés, ou pour retrouver rapidement une information à partir d'une clé. Les clés doivent être uniques et de type immuable ; les valeurs peuvent être de différents types.

## Cours : Exemple commenté
`apprenant = {'nom': 'Awa', 'age': 20}; print(apprenant['nom']); apprenant['ville'] = 'Cotonou'`.

## Cours : Ce qui se passe étape par étape
On lit une valeur avec `dictionnaire[cle]`. `get()` permet de demander une clé avec une valeur de secours si elle n'existe pas. `keys`, `values` et `items` permettent de parcourir les clés, les valeurs ou les paires.

## Cours : Erreurs et confusions à éviter
Accéder avec des crochets à une clé absente provoque `KeyError`. Utilise `get` lorsque l'absence est un cas normal à traiter. Ne confonds pas une clé et sa valeur.

## Cours : Mise en pratique guidée
Crée un dictionnaire décrivant un produit, puis affiche son nom et son prix. Ajoute une propriété de stock et vérifie si une clé existe.

# Jour 41
## Cours : Comprendre la notion en profondeur
Une chaîne de caractères est une suite ordonnée de caractères. On peut la parcourir, accéder à un caractère par indice, extraire une partie avec le slicing et utiliser des méthodes pour nettoyer ou transformer le texte. Les chaînes Python sont immuables : une méthode produit généralement une nouvelle chaîne au lieu de modifier l'ancienne.

## Cours : Exemple commenté
`nom = '  awa k.  '; propre = nom.strip().title(); print(propre)` enlève les espaces aux extrémités et met le texte en forme.

## Cours : Ce qui se passe étape par étape
`lower()` met en minuscules, `upper()` en majuscules, `replace()` remplace une partie et `split()` découpe une chaîne en liste. `len()` compte les caractères. Le slicing `texte[0:3]` prend les indices 0, 1 et 2, mais exclut 3.

## Cours : Erreurs et confusions à éviter
Les espaces invisibles au début ou à la fin peuvent fausser une comparaison : `strip()` est souvent utile pour nettoyer une saisie. N'oublie pas que les indices commencent à zéro.

## Cours : Mise en pratique guidée
Demande une phrase, retire les espaces superflus, compte les caractères et affiche le nombre de mots. Teste avec plusieurs espaces entre les mots.

# Jour 46
## Cours : Comprendre la notion en profondeur
Une base de données permet de conserver des informations de manière organisée afin de les retrouver, les relier et les mettre à jour. Dans une base relationnelle, les données sont généralement rangées dans des tables. Une table représente un type d'entité, par exemple des clients ou des commandes ; chaque ligne représente un enregistrement et chaque colonne une propriété.

## Cours : Exemple commenté
Une table `clients` peut contenir `id`, `nom` et `email`. Une ligne décrit un client, tandis qu'une colonne regroupe une même propriété pour tous les clients.

## Cours : Ce qui se passe étape par étape
La base de données est persistante : contrairement à une variable temporaire en mémoire, les données restent disponibles après la fermeture du programme. Le schéma décrit les tables, colonnes et contraintes. Les requêtes SQL permettent de lire et de modifier les enregistrements.

## Cours : Erreurs et confusions à éviter
Ne stocke pas toutes les informations dans une seule colonne fourre-tout. Réfléchis aux entités et aux relations avant de créer les tables. Évite aussi de confondre une table avec une feuille de calcul sans règles.

## Cours : Mise en pratique guidée
Dessine sur papier une base pour une petite bibliothèque. Identifie les entités, les propriétés de chaque entité et les informations qui doivent être reliées.

# Jour 47
## Cours : Comprendre la notion en profondeur
Une table relationnelle est organisée en colonnes et en lignes. Chaque colonne possède un nom et un type de données ; chaque ligne contient les valeurs d'un enregistrement. Une clé primaire identifie chaque ligne de manière unique. Cette structure rend les données plus faciles à rechercher, vérifier et relier.

## Cours : Exemple commenté
`CREATE TABLE apprenants (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, age INTEGER);` crée une table avec un identifiant, un nom obligatoire et un âge.

## Cours : Ce qui se passe étape par étape
`id` sert à identifier l'enregistrement même si deux personnes ont le même nom. `TEXT` convient à une information textuelle, `INTEGER` à un entier. `NOT NULL` interdit une valeur absente. Une bonne structure évite les colonnes ambiguës et les données répétées inutilement.

## Cours : Erreurs et confusions à éviter
Ne choisis pas le nom comme identifiant : il peut changer ou être partagé par plusieurs personnes. Un type doit correspondre à la nature de l'information, pas seulement à son apparence.

## Cours : Mise en pratique guidée
Définis une table `livres` avec un identifiant, un titre, un auteur et une année. Explique pourquoi chaque colonne a son type.

# Jour 48
## Cours : Comprendre la notion en profondeur
`CREATE TABLE` définit une nouvelle table et ses colonnes. Chaque colonne reçoit un nom, un type et éventuellement des contraintes. Les contraintes expriment des règles que la base doit faire respecter, par exemple l'obligation d'une valeur ou l'unicité d'un identifiant.

## Cours : Exemple commenté
`CREATE TABLE produits (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, prix INTEGER NOT NULL CHECK (prix >= 0));`.

## Cours : Ce qui se passe étape par étape
La base vérifie les contraintes au moment de l'insertion ou de la modification. `PRIMARY KEY` identifie une ligne, `NOT NULL` rend la colonne obligatoire et `CHECK` impose une condition. Il est préférable de placer les règles importantes au niveau de la base plutôt que de compter uniquement sur l'interface.

## Cours : Erreurs et confusions à éviter
Une définition de table doit anticiper les valeurs absentes, les doublons et les limites. Ne suppose pas qu'une validation faite dans un formulaire protégera toujours la base.

## Cours : Mise en pratique guidée
Crée une table `articles` avec identifiant, nom, prix et quantité. Ajoute une contrainte qui interdit les prix négatifs et explique son utilité.

# Jour 49
## Cours : Comprendre la notion en profondeur
`INSERT INTO` ajoute un ou plusieurs enregistrements à une table. Il faut indiquer la table, les colonnes ciblées et les valeurs correspondantes. Nommer explicitement les colonnes rend la requête plus claire et évite de dépendre de l'ordre complet des colonnes de la table.

## Cours : Exemple commenté
`INSERT INTO produits (nom, prix) VALUES ('Cahier', 500);` ajoute un produit.

## Cours : Ce qui se passe étape par étape
Les valeurs doivent correspondre aux colonnes : texte entre apostrophes en SQL, nombres sans guillemets dans les cas habituels. Si une colonne possède une valeur par défaut ou un identifiant généré, elle peut être omise selon le schéma. Une requête peut insérer plusieurs lignes selon le moteur utilisé.

## Cours : Erreurs et confusions à éviter
Le nombre de colonnes et le nombre de valeurs doivent correspondre. N'assemble jamais directement une requête SQL à partir de texte non fiable fourni par un utilisateur ; utilise des paramètres.

## Cours : Mise en pratique guidée
Insère trois produits différents. Puis lis la table et vérifie que chaque valeur se trouve dans la bonne colonne.

# Jour 50
## Cours : Comprendre la notion en profondeur
`SELECT` permet de lire des données dans une table. On précise les colonnes à récupérer après `SELECT`, puis la table après `FROM`. Une requête peut filtrer les lignes, les trier ou limiter le nombre de résultats. Lire les données ne les modifie pas.

## Cours : Exemple commenté
`SELECT nom, prix FROM produits WHERE prix >= 500 ORDER BY prix DESC;` affiche les produits dont le prix est au moins 500, du plus cher au moins cher.

## Cours : Ce qui se passe étape par étape
`WHERE` filtre les lignes avant le résultat final. `ORDER BY` trie ; `ASC` est croissant et `DESC` décroissant. `SELECT *` récupère toutes les colonnes, pratique pour explorer mais moins précis qu'une liste de colonnes dans un code durable.

## Cours : Erreurs et confusions à éviter
Sans `WHERE`, une requête de lecture renvoie toutes les lignes. Vérifie les critères de filtre et les valeurs nulles. Une égalité avec `NULL` se teste avec `IS NULL`, pas `= NULL`.

## Cours : Mise en pratique guidée
Écris trois requêtes : tous les produits, les produits au-dessus d'un prix donné, puis les cinq moins chers. Explique le rôle de chaque clause.

# Jour 61
## Cours : Comprendre la notion en profondeur
Découper un projet en tâches transforme un objectif général en étapes concrètes et vérifiables. Une tâche doit être assez petite pour être comprise et estimée. On peut regrouper les tâches par interface, données, logique, tests et documentation. L'ordre de réalisation dépend des dépendances : on construit d'abord ce dont les autres tâches ont besoin.

## Cours : Exemple commenté
Pour un gestionnaire de contacts : créer la structure HTML, afficher un formulaire, valider les champs, ajouter un contact à la liste, enregistrer les données, puis tester la suppression et la recherche.

## Cours : Ce qui se passe étape par étape
Une tâche utile commence par un verbe d'action et précise le résultat attendu. Une liste de tâches permet de suivre le travail, de repérer les blocages et d'éviter d'oublier les cas importants. Les tâches terminées doivent être vérifiables, pas seulement déclarées terminées.

## Cours : Erreurs et confusions à éviter
Évite les tâches vagues comme « faire l'application ». Découpe-les en actions visibles et ajoute une condition de réussite à chacune.

## Cours : Mise en pratique guidée
Choisis une petite application et écris entre huit et douze tâches ordonnées. Pour chacune, indique comment tu sauras qu'elle est terminée.

# Jour 62
## Cours : Comprendre la notion en profondeur
Un formulaire applicatif collecte des données qui devront être comprises et utilisées par le programme. La validation vérifie que ces données respectent des règles : champ obligatoire, format, longueur, plage de valeurs ou cohérence entre champs. Il faut expliquer clairement à l'utilisateur comment corriger une saisie invalide.

## Cours : Exemple commenté
Un champ de quantité doit être présent et contenir un entier supérieur à zéro. Un champ e-mail doit respecter un format attendu, sans prétendre vérifier à lui seul que l'adresse existe.

## Cours : Ce qui se passe étape par étape
La validation côté navigateur améliore l'expérience et donne un retour rapide. La validation côté serveur reste indispensable, car une requête peut être envoyée sans passer par l'interface. Vérifie le type, les limites et les règles métier avant d'enregistrer.

## Cours : Erreurs et confusions à éviter
Ne te contente pas de changer la couleur du champ : donne un message compréhensible. Ne fais pas confiance à une donnée parce que le formulaire l'a déjà contrôlée dans le navigateur.

## Cours : Mise en pratique guidée
Définis les règles de validation d'un formulaire de contact. Teste un champ vide, un format incorrect, une valeur trop longue et une saisie valide.

# Jour 63
## Cours : Comprendre la notion en profondeur
Stocker les données proprement consiste à choisir un format adapté, éviter les doublons inutiles et définir clairement les relations entre les informations. Les données doivent garder leur sens lorsqu'on les relit. Il faut aussi distinguer les données temporaires d'interface, les données conservées localement et les données stockées sur un serveur.

## Cours : Exemple commenté
Un contact peut être représenté par `{ id, nom, email }`. Dans une base relationnelle, ces propriétés deviennent des colonnes de la table `contacts`.

## Cours : Ce qui se passe étape par étape
Un identifiant stable permet de retrouver un enregistrement même si son nom change. Des champs séparés sont plus faciles à filtrer qu'une seule chaîne qui mélange nom, e-mail et téléphone. Les dates et les montants doivent être représentés de manière cohérente.

## Cours : Erreurs et confusions à éviter
Évite de sauvegarder seulement le texte affiché si tu dois ensuite le rechercher ou le modifier. Ne conserve pas de secrets ou de données sensibles dans un stockage public côté navigateur.

## Cours : Mise en pratique guidée
Définis la structure de données d'un contact et de trois contacts d'exemple. Explique pourquoi chaque champ est séparé et quel identifiant permet de retrouver un contact.

# Jour 64
## Cours : Comprendre la notion en profondeur
Une API est une interface qui permet à des logiciels d'échanger des données ou de demander une action. Une API HTTP est généralement appelée à travers une URL et une méthode HTTP. `GET` lit une ressource, `POST` envoie des données pour créer ou déclencher un traitement, `PUT` ou `PATCH` modifient et `DELETE` supprime selon les conventions du service.

## Cours : Exemple commenté
Une requête `GET /api/contacts` peut demander la liste des contacts. Le serveur renvoie une réponse avec un code HTTP et souvent un corps au format JSON.

## Cours : Ce qui se passe étape par étape
Une requête comprend une méthode, une adresse, parfois des en-têtes et un corps. La réponse contient un statut, des en-têtes et éventuellement des données. `200` signale généralement un succès, `201` une création, `400` une requête incorrecte, `401` une authentification manquante et `404` une ressource introuvable.

## Cours : Erreurs et confusions à éviter
Ne suppose pas que toute réponse HTTP réussie contient forcément les données attendues. Vérifie le statut et traite les erreurs réseau ou serveur. N'envoie pas de secret dans une URL.

## Cours : Mise en pratique guidée
Dessine le trajet d'une demande de contacts depuis le navigateur jusqu'au serveur et retour. Note la méthode, l'URL, le statut et le format des données.

# Jour 66
## Cours : Comprendre la notion en profondeur
Séparer l'interface et la logique consiste à éviter que l'affichage, les règles métier et l'accès aux données soient mélangés dans un seul bloc. L'interface présente les informations et capte les actions. La logique décide quoi faire. La couche de données lit ou enregistre les informations. Cette séparation facilite les tests et les modifications.

## Cours : Exemple commenté
Une fonction `calculerTotal(depenses)` peut calculer un montant sans connaître les boutons ni les éléments HTML. Le code de l'interface appelle cette fonction puis affiche le résultat.

## Cours : Ce qui se passe étape par étape
Quand une règle métier change, elle peut être modifiée sans réécrire toute la page. Quand le style change, les calculs peuvent rester identiques. Des fonctions aux responsabilités précises rendent les erreurs plus faciles à localiser.

## Cours : Erreurs et confusions à éviter
Évite les fonctions géantes qui sélectionnent des éléments, valident des données, calculent et enregistrent tout à la fois. Évite aussi de dupliquer la même règle à plusieurs endroits.

## Cours : Mise en pratique guidée
Prends une petite application et sépare son code en trois responsabilités : affichage, traitement et stockage. Identifie une fonction qui peut être testée sans navigateur.

# Jour 76
## Cours : Comprendre la notion en profondeur
Le projet final doit résoudre un problème assez précis pour être terminé et démontré dans le temps disponible. Le cadrage définit l'utilisateur, le besoin, les fonctions essentielles et les limites. Le hors-périmètre est important : il précise ce que la première version ne fera pas afin d'éviter que le projet grandisse sans contrôle.

## Cours : Exemple commenté
Exemple : une application de suivi des dépenses pour saisir une dépense, voir la liste et calculer un total. Les paiements bancaires et la synchronisation multi-appareils peuvent être hors périmètre de la première version.

## Cours : Ce qui se passe étape par étape
Un bon sujet peut être expliqué en une phrase, possède un utilisateur identifiable et permet de vérifier le résultat. Commence par une version minimale utile, puis ajoute des améliorations seulement si les fonctions essentielles sont fiables.

## Cours : Erreurs et confusions à éviter
Ne choisis pas un projet trop vaste ou dépendant de services externes difficiles à obtenir. Évite de commencer à coder avant d'avoir clarifié le besoin et les critères de réussite.

## Cours : Mise en pratique guidée
Rédige une fiche de cadrage : problème, utilisateur, trois fonctions prioritaires, critères de réussite et trois éléments explicitement hors périmètre.

# Jour 82
## Cours : Comprendre la notion en profondeur
Programmer les interactions relie les actions de la personne aux changements de l'application. Un événement déclenche un gestionnaire, qui lit les données, applique une règle et met à jour l'interface. Les interactions doivent être prévisibles : chaque bouton doit avoir un rôle clair et chaque action doit produire un retour visible.

## Cours : Exemple commenté
Pour ajouter une dépense : écouter la soumission du formulaire, lire le libellé et le montant, vérifier les valeurs, ajouter l'objet dans le tableau de dépenses, puis actualiser la liste et le total.

## Cours : Ce qui se passe étape par étape
Sépare les étapes : capture de l'événement, validation, traitement des données et rendu. Cette organisation permet de tester chaque partie. Le rendu doit refléter l'état réel des données, au lieu de modifier seulement un texte sans mettre à jour le modèle.

## Cours : Erreurs et confusions à éviter
Évite de traiter une même action deux fois à cause de gestionnaires ajoutés plusieurs fois. Empêche la soumission automatique si elle recharge la page et vérifie les données avant de les enregistrer.

## Cours : Mise en pratique guidée
Ajoute une interaction de création et une interaction de suppression à ton projet. Après chaque action, vérifie que la liste et le total restent cohérents.
