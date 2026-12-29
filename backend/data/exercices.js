// Exercices des jours 31 à 90, vérifiés automatiquement.
// Jour : [langage, consigne, code de départ, contrôles, options]
// Contrôle : [ce que l'élève doit faire, expression régulière, minimum d'occurrences]
const page = corps => `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Exercice</title>
  <style>
  </style>
</head>
<body>
${corps}
</body>
</html>`;
const js = code => page(`  <script>\n${code}\n  </script>`);

const jours = {
  31: ['python', 'Affiche trois lignes : ton prénom, ta ville, puis le résultat de 12 × 8 **calculé par Python**.', '# Écris tes trois print ici\n', [
    ['écris au moins trois print', 'print\\s*\\(', 3],
    ['fais calculer 12 * 8 par Python', 'print\\s*\\([^)\\n]*\\d+\\s*\\*\\s*\\d+']]],
  32: ['python', 'Écris un petit script : range un numéro de version dans la variable `version`, annonce le nom du script, puis affiche la version.', '# Mon premier script\n', [
    ['crée la variable version', '(^|\\n)\\s*version\\s*='],
    ['affiche au moins deux lignes', 'print\\s*\\(', 2],
    ['affiche la variable version', 'print\\s*\\([^\\n]*\\bversion\\b']]],
  33: ['python', 'Demande le prénom avec `input()`, puis salue la personne avec une f-string.', '# Demande puis salue\n', [
    ['range la réponse de input() dans une variable', '\\w+\\s*=\\s*input\\s*\\('],
    ['salue avec une f-string qui contient la variable', 'print\\s*\\(\\s*f["\'][^\\n]*\\{\\s*\\w+']]],
  34: ['python', 'Crée `nom` (texte), `age` (entier), `taille` (nombre à virgule) et `inscrit` (booléen), puis affiche le **type** de chacun.', '# Quatre variables, quatre types\n', [
    ['nom contient un texte', '\\bnom\\s*=\\s*["\']'],
    ['age contient un entier', '\\bage\\s*=\\s*\\d+'],
    ['taille contient un nombre à virgule', '\\btaille\\s*=\\s*\\d+\\.\\d+'],
    ['inscrit contient True ou False', '\\binscrit\\s*=\\s*(True|False)'],
    ['affiche les quatre types avec type()', 'type\\s*\\(', 4]]],
  35: ['python', '`prix` et `quantite` arrivent sous forme de texte. Convertis-les, calcule le total avec 18 % de TVA et affiche-le arrondi.', 'prix = "2500"\nquantite = "3"\n', [
    ['convertis les deux textes avec int() ou float()', '\\b(int|float)\\s*\\(', 2],
    ['multiplie le prix par la quantité', 'prix[^\\n]*\\*[^\\n]*quantite|quantite[^\\n]*\\*[^\\n]*prix'],
    ['ajoute la TVA de 18 %', '1\\.18|0\\.18|18\\s*/\\s*100'],
    ['arrondis avec round()', 'round\\s*\\('],
    ['affiche le résultat', 'print\\s*\\(']]],
  36: ['python', 'Selon la note, affiche « Très bien » (16 et plus), « Admis » (10 et plus) ou « À revoir ».', 'note = 14\n', [
    ['teste la note avec if', '\\bif\\s+note'],
    ['ajoute un cas avec elif', '\\belif\\b[^\\n]*:'],
    ['termine avec else', '\\belse\\s*:'],
    ['prévois le seuil de 16', '>=\\s*16|>\\s*15'],
    ['affiche chaque mention', 'print\\s*\\(', 3]]],
  37: ['python', 'Affiche la table de 7 avec une boucle, puis calcule la somme des nombres de 1 à 100 avec une deuxième boucle.', '# Table de 7, puis somme\n', [
    ['écris deux boucles', '\\b(for|while)\\b', 2],
    ['utilise range()', 'range\\s*\\('],
    ['multiplie par 7', '7\\s*\\*|\\*\\s*7'],
    ['accumule la somme dans une variable', '\\+=|\\b(\\w+)\\s*=\\s*\\1\\s*\\+'],
    ['affiche les résultats', 'print\\s*\\(', 2]]],
  38: ['python', 'Écris `calculer_total(prix, quantite=1)` qui **retourne** le total, puis affiche deux appels différents.', '# Ta fonction ici\n', [
    ['déclare calculer_total', 'def\\s+calculer_total\\s*\\('],
    ['donne 1 comme quantité par défaut', 'quantite\\s*=\\s*1'],
    ['retourne le résultat', '\\breturn\\b'],
    ['affiche deux appels', 'print\\s*\\([^\\n]*calculer_total\\s*\\(', 2]]],
  39: ['python', 'Crée la liste `notes`, ajoutes-en une, parcours-la et calcule la moyenne. Range aussi deux coordonnées dans un tuple.', '# Liste et tuple\n', [
    ['crée la liste notes', '\\bnotes\\s*=\\s*\\['],
    ['ajoute une note avec append', 'notes\\.append\\s*\\('],
    ['parcours la liste', 'for\\s+\\w+\\s+in\\s+notes'],
    ['divise par len(notes)', '/\\s*len\\s*\\(\\s*notes'],
    ['crée un tuple de deux valeurs', '=\\s*\\(\\s*-?[\\d.]+\\s*,\\s*-?[\\d.]+\\s*\\)']]],
  40: ['python', 'Crée le dictionnaire `eleve` (nom, age, ville), ajoute une clé, puis affiche chaque clé avec sa valeur.', '# Ton dictionnaire\n', [
    ['crée le dictionnaire eleve', '\\beleve\\s*=\\s*\\{'],
    ['ajoute une clé après coup', 'eleve\\s*\\[\\s*["\']\\w+["\']\\s*\\]\\s*='],
    ['parcours avec .items()', 'for\\s+\\w+\\s*,\\s*\\w+\\s+in\\s+eleve\\.items\\s*\\('],
    ['affiche les paires', 'print\\s*\\(']]],
  41: ['python', 'Nettoie la phrase : enlève les espaces autour, mets des majuscules, découpe-la en mots et compte-les.', 'phrase = "  koffi apprend python  "\n', [
    ['enlève les espaces avec strip()', '\\.strip\\s*\\('],
    ['mets des majuscules', '\\.(title|capitalize|upper)\\s*\\('],
    ['découpe avec split()', '\\.split\\s*\\('],
    ['compte les mots avec len()', 'len\\s*\\('],
    ['affiche le résultat', 'print\\s*\\(']]],
  42: ['python', 'Écris deux lignes dans `notes.txt`, puis relis le fichier et affiche son contenu.', '# Écrire puis relire\n', [
    ['ouvre le fichier en écriture ("w")', 'open\\s*\\([^)\\n]*["\']w["\']'],
    ['écris dans le fichier', '\\.write\\s*\\('],
    ['utilise with open deux fois', 'with\\s+open\\s*\\(', 2],
    ['relis le contenu', '\\.read(lines|line)?\\s*\\('],
    ['affiche ce qui a été lu', 'print\\s*\\(']]],
  43: ['python', 'Convertis la saisie en nombre **sans faire planter** le programme, avec un message clair.', 'saisie = "douze"\n', [
    ['entoure avec try', 'try\\s*:'],
    ['convertis avec int() ou float()', '\\b(int|float)\\s*\\(\\s*saisie'],
    ['intercepte ValueError', 'except\\s+ValueError'],
    ['affiche un message', 'print\\s*\\(\\s*f?["\'][^\\n]{8,}']]],
  44: ['python', 'Ce programme plante et calcule mal la moyenne. Trouve et corrige les **trois** fautes.', 'notes = [12, 15, 9]\ntotal = 0\nfor n in notes\n    total = n\nmoyenne = total / len(note)\nprint(moyenne)\n', [
    ['répare la ligne du for', 'for\\s+n\\s+in\\s+notes\\s*:'],
    ['additionne au lieu de remplacer', 'total\\s*\\+=\\s*n\\b|total\\s*=\\s*total\\s*\\+\\s*n\\b'],
    ['utilise le bon nom dans len()', 'len\\s*\\(\\s*notes\\s*\\)']]],
  45: ['python', 'Projet : un gestionnaire de contacts avec une liste de dictionnaires et les fonctions `ajouter`, `chercher` et `afficher`.', 'contacts = []\n', [
    ['écris la fonction ajouter', 'def\\s+ajouter\\s*\\('],
    ['écris la fonction chercher', 'def\\s+chercher\\s*\\('],
    ['écris la fonction afficher', 'def\\s+afficher\\s*\\('],
    ['ajoute à la liste avec append', 'contacts\\.append\\s*\\('],
    ['parcours les contacts', 'for\\s+\\w+\\s+in\\s+contacts'],
    ['ajoute au moins deux contacts', '(^|\\n)ajouter\\s*\\(', 2]]],

  46: ['sql', 'Les tables `clients` et `commandes` existent déjà. Affiche tout le contenu de chacune.', '-- Deux requêtes\n', [
    ['affiche toute la table clients', 'select\\s+\\*\\s+from\\s+clients'],
    ['affiche toute la table commandes', 'select\\s+\\*\\s+from\\s+commandes']], { donnees: true }],
  47: ['sql', 'Affiche seulement le nom et la ville des clients, puis seulement les montants des commandes.', '-- Choisis tes colonnes\n', [
    ['affiche nom et ville des clients', 'select\\s+(nom\\s*,\\s*ville|ville\\s*,\\s*nom)\\s+from\\s+clients'],
    ['affiche les montants des commandes', 'select\\s+montant\\s+from\\s+commandes']], { donnees: true }],
  48: ['sql', 'Crée la table `livres` : `id` (clé primaire), `titre` (obligatoire), `auteur` et `annee`.', '-- Ta table\n', [
    ['crée la table livres', 'create\\s+table\\s+livres\\s*\\('],
    ['id est la clé primaire', '\\bid\\s+integer\\s+primary\\s+key'],
    ['titre est obligatoire (NOT NULL)', '\\btitre\\s+(text|varchar\\s*\\(\\d+\\))\\s+not\\s+null'],
    ['ajoute la colonne auteur', '\\bauteur\\s+(text|varchar)'],
    ['ajoute la colonne annee', '\\bannee\\s+int']]],
  49: ['sql', 'Ajoute **trois** livres dans la table, puis affiche-les.', 'CREATE TABLE livres(id INTEGER PRIMARY KEY, titre TEXT, auteur TEXT);\n', [
    ['insère dans livres', 'insert\\s+into\\s+livres'],
    ['donne trois livres avec titre et auteur', '\\(\\s*(\\d+\\s*,\\s*)?\'[^\\n]+?\'\\s*,\\s*\'[^\\n]+?\'\\s*\\)', 3],
    ['affiche la table', 'select[\\s\\S]*from\\s+livres']]],
  50: ['sql', 'Affiche le nom et la ville de tous les clients, puis les villes **sans doublon**.', '-- Table clients(id, nom, ville)\n', [
    ['affiche nom et ville', 'select\\s+nom\\s*,\\s*ville\\s+from\\s+clients'],
    ['affiche les villes avec DISTINCT', 'select\\s+distinct\\s+ville\\s+from\\s+clients']], { donnees: true }],
  51: ['sql', 'Affiche les clients de Cotonou, puis les commandes de plus de 5000.', '-- Filtre avec WHERE\n', [
    ['filtre les clients de Cotonou', 'from\\s+clients\\s+where\\s+ville\\s*=\\s*\'Cotonou\''],
    ['filtre les commandes de plus de 5000', 'from\\s+commandes\\s+where\\s+montant\\s*>\\s*5000']], { donnees: true }],
  52: ['sql', 'Affiche les **deux** plus grosses commandes, puis les clients par ordre alphabétique.', '-- ORDER BY et LIMIT\n', [
    ['trie les montants du plus grand au plus petit', 'order\\s+by\\s+montant\\s+desc'],
    ['garde deux lignes', 'limit\\s+2\\b'],
    ['trie les clients par nom', 'from\\s+clients\\s+order\\s+by\\s+nom']], { donnees: true }],
  53: ['sql', 'Koffi déménage à Parakou. Supprime ensuite les commandes de moins de 3500, puis vérifie avec SELECT.', '-- Attention au WHERE\n', [
    ['change la ville avec UPDATE … WHERE', 'update\\s+clients\\s+set\\s+ville\\s*=\\s*\'Parakou\'\\s+where'],
    ['supprime les petites commandes', 'delete\\s+from\\s+commandes\\s+where\\s+montant\\s*<\\s*3500'],
    ['vérifie avec SELECT', 'select\\s']], { donnees: true }],
  54: ['sql', 'Crée `auteurs` et `livres`, chacune avec une clé primaire, et relie `livres.auteur_id` à `auteurs`.', '-- Deux tables liées\n', [
    ['crée la table auteurs', 'create\\s+table\\s+auteurs'],
    ['crée la table livres', 'create\\s+table\\s+livres'],
    ['une clé primaire dans chacune', 'primary\\s+key', 2],
    ['ajoute la clé étrangère', 'auteur_id[^;]*references\\s+auteurs|foreign\\s+key\\s*\\(\\s*auteur_id']]],
  55: ['sql', 'Ajoute un client, puis **deux** commandes liées à lui, et affiche ses commandes.', '-- clients(id, nom, ville) et commandes(id, client_id, montant)\n', [
    ['ajoute un client', 'insert\\s+into\\s+clients'],
    ['ajoute ses commandes', 'insert\\s+into\\s+commandes'],
    ['affiche les commandes de ce client', 'from\\s+commandes\\s+where\\s+client_id\\s*=\\s*\\d']], { donnees: true }],
  56: ['sql', 'Affiche le nom de chaque client à côté du montant de ses commandes.', '-- Une jointure\n', [
    ['relie les deux tables avec JOIN', '\\bjoin\\b'],
    ['précise le lien avec ON … client_id', '\\bon\\b[^;]*client_id'],
    ['affiche le nom et le montant', 'select[^;]*(nom[^;]*montant|montant[^;]*nom)']], { donnees: true }],
  57: ['sql', 'Affiche pour chaque client le nombre et le total de ses commandes, du plus grand total au plus petit.', '-- Grouper et compter\n', [
    ['additionne avec SUM', 'sum\\s*\\('],
    ['compte avec COUNT', 'count\\s*\\('],
    ['regroupe avec GROUP BY', 'group\\s+by'],
    ['classe en ordre décroissant', 'order\\s+by[^;]*desc']], { donnees: true }],
  58: ['sql', 'Projet bibliothèque : crée `livres` et `emprunts`, remplis-les, puis liste les livres empruntés avec le nom de la personne.', '-- Ta bibliothèque\n', [
    ['crée la table livres', 'create\\s+table\\s+livres'],
    ['crée la table emprunts', 'create\\s+table\\s+emprunts'],
    ['relie emprunts à livres', 'references\\s+livres|foreign\\s+key'],
    ['remplis livres', 'insert\\s+into\\s+livres'],
    ['remplis emprunts', 'insert\\s+into\\s+emprunts'],
    ['réunis les deux tables avec JOIN', '\\bjoin\\b']]],

  59: ['texte', 'Décris ton application : le problème, les utilisateurs, la solution, puis trois fonctions.', 'Problème :\nUtilisateurs :\nSolution :\nFonctions :\n', [
    ['explique le problème', 'Probl[eè]me[ \\t]*:[ \\t]*\\S[^\\n]{20,}'],
    ['dis qui sont les utilisateurs', 'Utilisateurs[ \\t]*:[ \\t]*\\S[^\\n]{10,}'],
    ['décris la solution', 'Solution[ \\t]*:[ \\t]*\\S[^\\n]{20,}'],
    ['liste trois fonctions avec des tirets', '(^|\\n)[ \\t]*-[ \\t]*\\S[^\\n]{8,}', 3]]],
  60: ['texte', 'Écris le cahier des charges : objectif, public, contraintes, puis les écrans (un par tiret).', 'Objectif :\nPublic :\nContraintes :\nÉcrans :\n', [
    ['écris l’objectif', 'Objectif[ \\t]*:[ \\t]*\\S[^\\n]{20,}'],
    ['décris le public', 'Public[ \\t]*:[ \\t]*\\S[^\\n]{10,}'],
    ['note les contraintes', 'Contraintes[ \\t]*:[ \\t]*\\S[^\\n]{10,}'],
    ['décris au moins trois écrans', '(^|\\n)[ \\t]*-[ \\t]*\\S[^\\n]{12,}', 3]]],
  61: ['texte', 'Découpe ton projet en au moins six tâches, sous la forme `- [ ] tâche`, et indique la priorité.', 'Priorité :\n\n- [ ] \n', [
    ['écris six tâches précises', '(^|\\n)[ \\t]*-[ \\t]*\\[[ x]\\][ \\t]*\\S[^\\n]{8,}', 6],
    ['indique la priorité', 'Priorit[eé][ \\t]*:[ \\t]*\\S[^\\n]{5,}']]],
  62: ['html', 'Crée un formulaire e-mail + mot de passe. Refuse l’envoi si le mot de passe a moins de 8 caractères et affiche pourquoi.', page('  <form id="inscription">\n  </form>\n  <p id="message"></p>\n  <script>\n  </script>'), [
    ['ajoute un champ e-mail', 'type="email"'],
    ['ajoute un champ mot de passe', 'type="password"'],
    ['écoute l’envoi du formulaire', 'addEventListener\\s*\\(\\s*["\']submit["\']'],
    ['bloque le rechargement', '\\.preventDefault\\s*\\('],
    ['vérifie la longueur (8 caractères)', '\\.length\\s*<\\s*8|\\.length\\s*<=\\s*7'],
    ['affiche un message', '\\.textContent\\s*=']]],
  63: ['html', 'Enregistre une liste de notes dans le navigateur en JSON, relis-la et gère des données abîmées.', js('    const notes = ["réviser", "coder"];'), [
    ['enregistre avec localStorage.setItem', 'localStorage\\.setItem'],
    ['transforme en texte avec JSON.stringify', 'JSON\\.stringify'],
    ['relis avec localStorage.getItem', 'localStorage\\.getItem'],
    ['reconvertis avec JSON.parse', 'JSON\\.parse'],
    ['protège avec try / catch', 'try\\s*\\{[\\s\\S]*catch']]],
  64: ['html', 'Demande une donnée à une API avec `fetch`, vérifie la réponse, affiche-la et gère l’échec.', page('  <p id="sortie">Chargement…</p>\n  <script>\n    const adresse = "https://api.github.com/users/octocat";\n  </script>'), [
    ['appelle fetch()', 'fetch\\s*\\('],
    ['attends la réponse', '\\bawait\\b|\\.then\\s*\\('],
    ['vérifie la réponse (ok ou status)', '\\.ok\\b|\\.status\\b'],
    ['lis le JSON', '\\.json\\s*\\('],
    ['gère l’échec', 'catch\\s*[({]']]],
  65: ['html', 'Transforme ce texte JSON en objet, puis affiche le nom et le prix de chaque produit.', js('    const texte = \'{"produits":[{"nom":"riz","prix":500},{"nom":"huile","prix":1500}]}\';'), [
    ['convertis avec JSON.parse', 'JSON\\.parse\\s*\\(\\s*texte'],
    ['accède à la liste produits', '\\.produits\\b'],
    ['parcours la liste', 'forEach|for\\s*\\([^)]*\\bof\\b'],
    ['affiche le nom', '\\.nom\\b'],
    ['affiche le prix', '\\.prix\\b']]],
  66: ['html', 'Sépare la logique de l’affichage : `calculerTotal(articles)` retourne un nombre, `afficher(total)` met la page à jour.', page('  <p id="total"></p>\n  <script>\n    const articles = [500, 1500, 3000];\n  </script>'), [
    ['écris calculerTotal qui retourne', 'function\\s+calculerTotal[\\s\\S]*?return'],
    ['écris la fonction afficher', 'function\\s+afficher\\s*\\('],
    ['mets la page à jour avec textContent', '\\.textContent\\s*='],
    ['relie les deux : afficher(calculerTotal(…))', 'afficher\\s*\\(\\s*calculerTotal']]],
  67: ['html', 'Ce code affiche la saisie de façon dangereuse. Sécurise-le : pas d’innerHTML, texte nettoyé et longueur limitée.', page('  <input id="champ">\n  <button id="ok">Publier</button>\n  <p id="sortie"></p>\n  <script>\n    document.getElementById("ok").addEventListener("click", () => {\n      document.getElementById("sortie").innerHTML = document.getElementById("champ").value;\n    });\n  </script>'), [
    ['retire tous les innerHTML', '^(?![\\s\\S]*innerHTML)'],
    ['affiche avec textContent', '\\.textContent\\s*='],
    ['nettoie avec trim()', '\\.trim\\s*\\('],
    ['limite la longueur', '\\.slice\\s*\\(|maxlength="\\d+"|\\.length\\s*>']]],
  68: ['html', 'Écris `division(a, b)` qui refuse la division par zéro, puis trois tests affichés dans la console.', js('    // ta fonction et tes tests'), [
    ['déclare la fonction division', 'function\\s+division\\s*\\('],
    ['traite le zéro', '===\\s*0'],
    ['affiche trois tests', 'console\\.log\\s*\\(\\s*division\\s*\\(', 3],
    ['teste le cas limite b = 0', 'division\\s*\\([^,)]+,\\s*0\\s*\\)']]],
  69: ['texte', 'Écris les commandes Git, une par ligne : initialiser, voir l’état, préparer, enregistrer avec un message, lire l’historique.', '# Mes commandes\n', [
    ['initialise le dépôt', 'git init'],
    ['affiche l’état', 'git status'],
    ['prépare les fichiers', 'git add[ \\t]+\\S+'],
    ['enregistre avec un message clair', 'git commit[ \\t]+-m[ \\t]+["\'][^"\'\\n]{8,}["\']'],
    ['lis l’historique', 'git log']]],
  70: ['texte', 'Crée une branche, fais-y un commit, reviens sur la branche principale et fusionne.', '# Branches et fusion\n', [
    ['crée une branche', 'git (switch -c|checkout -b)[ \\t]+\\S+'],
    ['prépare les fichiers', 'git add[ \\t]+\\S+'],
    ['enregistre avec un message clair', 'git commit[ \\t]+-m[ \\t]+["\'][^"\'\\n]{8,}["\']'],
    ['reviens sur main', 'git (switch|checkout)[ \\t]+(main|master)'],
    ['fusionne ta branche', 'git merge[ \\t]+\\S+']]],
  71: ['html', 'Rends cette page accessible et adaptée au téléphone : texte alternatif, champ avec label, vrai bouton et règle `@media`.', page('  <img src="modele-carte.png">\n  <input id="nom">\n  <div>Envoyer</div>'), [
    ['décris l’image avec alt', '<img[^>]*alt="[^"]{8,}"'],
    ['relie un label au champ', '<label[^>]*for="nom"'],
    ['utilise un vrai bouton', '<button[\\s>]'],
    ['adapte avec @media', '@media[^{]*(max|min)-width'],
    ['empêche l’image de dépasser', 'max-width\\s*:\\s*100%']]],
  72: ['html', 'Ce code ne marche pas. Trouve et corrige les **trois** fautes, une à la fois, avec la console.', page('  <input id="a" value="2">\n  <input id="b" value="3">\n  <button id="ok">Additionner</button>\n  <p id="total"></p>\n  <script>\n    document.getElementByID("ok").addEventListener("clik", () => {\n      document.getElementById("total").textContent =\n        document.getElementById("a").value + document.getElementById("b").value;\n    });\n  </script>'), [
    ['corrige getElementById', '^(?![\\s\\S]*getElementByID)[\\s\\S]*getElementById', 1, 'g'],
    ['corrige le nom de l’événement', 'addEventListener\\s*\\(\\s*["\']click["\']'],
    ['additionne des nombres, pas des textes', 'Number\\s*\\(|parseInt\\s*\\(|parseFloat\\s*\\(|\\.valueAsNumber']]],
  73: ['html', 'Projet : un carnet de contacts. Ajouter, afficher, supprimer et conserver les contacts.', page('  <h1>Mes contacts</h1>\n  <form id="ajout">\n  </form>\n  <ul id="liste"></ul>\n  <script>\n  </script>'), [
    ['ajoute un label dans le formulaire', '<label[\\s>]'],
    ['écoute l’envoi', 'addEventListener\\s*\\(\\s*["\']submit["\']'],
    ['crée les lignes avec createElement', 'createElement\\s*\\('],
    ['permets de supprimer', '\\.remove\\s*\\(|\\.filter\\s*\\(|\\.splice\\s*\\('],
    ['enregistre avec localStorage', 'localStorage\\.setItem'],
    ['relis au chargement', 'localStorage\\.getItem']]],
  74: ['html', 'Refactorise ce code répétitif : une fonction, une boucle et aucun `var`.', js('    var a = 500;\n    var b = 1500;\n    var c = 3000;\n    console.log(a + a * 0.18);\n    console.log(b + b * 0.18);\n    console.log(c + c * 0.18);'), [
    ['supprime tous les var', '^(?![\\s\\S]*\\bvar\\b)'],
    ['regroupe le calcul dans une fonction', '\\bfunction\\s+\\w+|=>'],
    ['range les prix dans un tableau', '=\\s*\\[\\s*500'],
    ['parcours le tableau', 'forEach|\\bfor\\s*\\(|\\.map\\s*\\(']]],
  75: ['texte', 'Prépare la livraison : un README avec titre, installation, utilisation et une liste de vérifications cochées.', '# \n\n## Installation\n\n## Utilisation\n\n## Vérifications\n', [
    ['donne un titre', '(^|\\n)#[ \\t]+\\S[^\\n]{3,}'],
    ['explique l’installation', '## Installation\\s*\\n\\s*[^#\\s][^\\n]{20,}'],
    ['explique l’utilisation', '## Utilisation\\s*\\n\\s*[^#\\s][^\\n]{20,}'],
    ['coche trois vérifications', '-[ \\t]*\\[x\\][ \\t]*\\S[^\\n]{8,}', 3]]],

  76: ['texte', 'Cadre ton projet final : nom, problème, utilisateurs et ce qui est **hors périmètre**.', 'Nom :\nProblème :\nUtilisateurs :\nHors périmètre :\n', [
    ['nomme le projet', 'Nom[ \\t]*:[ \\t]*\\S[^\\n]{3,}'],
    ['explique le problème', 'Probl[eè]me[ \\t]*:[ \\t]*\\S[^\\n]{30,}'],
    ['désigne les utilisateurs', 'Utilisateurs[ \\t]*:[ \\t]*\\S[^\\n]{10,}'],
    ['dis ce que tu ne feras pas', 'Hors p[eé]rim[eè]tre[ \\t]*:[ \\t]*\\S[^\\n]{10,}']]],
  77: ['texte', 'Écris cinq besoins sous la forme « En tant que …, je veux … ».', 'En tant que \n', [
    ['écris cinq besoins complets', 'En tant que [^,\\n]{3,},[ \\t]*je veux [^\\n]{8,}', 5]]],
  78: ['texte', 'Décris au moins trois écrans (`Écran : nom`) et leurs éléments, un par tiret.', 'Écran : \n- \n', [
    ['décris trois écrans', '[EÉ]cran[ \\t]*:[ \\t]*\\S[^\\n]{3,}', 3],
    ['détaille six éléments', '(^|\\n)[ \\t]*-[ \\t]*\\S[^\\n]{5,}', 6]]],
  79: ['html', 'Construis la structure HTML de ton projet : en-tête, navigation, contenu en deux parties et pied de page.', page(''), [
    ['ajoute <header>, <nav>, <main> et <footer>', '<(header|nav|main|footer)[\\s>]', 4],
    ['un seul grand titre', '<h1[\\s>]'],
    ['deux parties avec <section>', '<section[\\s>]', 2]]],
  80: ['html', 'Construis le design : variables de couleurs, police, espacements, flex ou grille et version téléphone.', page(''), [
    ['déclare deux variables de couleur', '--[a-z-]+\\s*:\\s*#', 2],
    ['choisis la police', 'font-family\\s*:'],
    ['place avec flex ou grid', 'display\\s*:\\s*(flex|grid)'],
    ['aère avec padding ou gap', '(padding|gap)\\s*:'],
    ['adapte avec @media', '@media[^{]*(max|min)-width']], { suite: true }],
  81: ['html', 'Ajoute les formulaires : trois champs avec leurs labels, un champ obligatoire et un bouton.', page(''), [
    ['crée un formulaire', '<form[\\s>]'],
    ['relie trois labels', '<label[^>]*for="[a-z]', 3],
    ['rends un champ obligatoire', '<(input|select|textarea)[^>]*\\brequired'],
    ['ajoute un bouton', '<button[\\s>]']], { suite: true }],
  82: ['html', 'Programme les interactions : deux événements, deux fonctions et une page qui se met à jour.', page(''), [
    ['écoute deux événements', 'addEventListener\\s*\\(', 2],
    ['écris deux fonctions', '\\bfunction\\s+\\w+|=>', 2],
    ['mets la page à jour', '\\.textContent\\s*=|createElement\\s*\\(|classList\\.']], { suite: true }],
  83: ['html', 'Valide les données saisies : nettoyage, deux conditions et un message clair.', page(''), [
    ['bloque le rechargement', '\\.preventDefault\\s*\\('],
    ['nettoie avec trim()', '\\.trim\\s*\\('],
    ['ajoute deux conditions', '\\bif\\s*\\(', 2],
    ['affiche un message', '\\.textContent\\s*=']], { suite: true }],
  84: ['html', 'Structure les données : une liste d’objets avec un `id`, puis affiche-la à partir de la liste.', page(''), [
    ['crée une liste d’objets', '\\[\\s*\\{|\\.push\\s*\\(\\s*\\{'],
    ['donne un id à chaque élément', '\\bid\\s*:'],
    ['parcours la liste', '\\.forEach\\s*\\(|\\.map\\s*\\(|for\\s*\\([^)]*\\bof\\b']], { suite: true }],
  85: ['html', 'Relie l’application à son stockage : enregistrer, relire et survivre à des données abîmées.', page(''), [
    ['enregistre en JSON', 'localStorage\\.setItem[\\s\\S]*?JSON\\.stringify'],
    ['relis', 'localStorage\\.getItem'],
    ['reconvertis', 'JSON\\.parse'],
    ['protège avec try / catch', 'try\\s*\\{[\\s\\S]*catch']], { suite: true }],
  86: ['html', 'Gère les erreurs : lève une erreur claire, intercepte-la et montre un message à la personne.', page(''), [
    ['signale le problème avec throw', 'throw\\s+new\\s+Error\\s*\\('],
    ['intercepte avec try / catch', 'try\\s*\\{[\\s\\S]*catch'],
    ['montre le message', '\\.textContent\\s*=']], { suite: true }],
  87: ['html', 'Ajoute la recherche : un champ de recherche qui filtre la liste pendant la frappe.', page(''), [
    ['ajoute un champ type="search"', 'type="search"'],
    ['écoute la frappe', 'addEventListener\\s*\\(\\s*["\']input["\']'],
    ['filtre la liste', '\\.filter\\s*\\('],
    ['ignore les majuscules', 'toLowerCase\\s*\\('],
    ['cherche dans le texte', '\\.includes\\s*\\(']], { suite: true }],
  88: ['html', 'Teste et sécurise : trois tests avec `console.assert`, saisies nettoyées et aucun `innerHTML`.', page(''), [
    ['écris trois tests', 'console\\.assert\\s*\\(', 3],
    ['nettoie les saisies', '\\.trim\\s*\\('],
    ['retire tous les innerHTML', '^(?![\\s\\S]*innerHTML)']], { suite: true }],
  89: ['texte', 'Écris la documentation et le scénario de démonstration (étapes numérotées).', '# \n\n## Installation\n\n## Utilisation\n\n## Démonstration\n1. \n', [
    ['donne un titre', '(^|\\n)#[ \\t]+\\S[^\\n]{3,}'],
    ['explique l’installation', '## Installation\\s*\\n\\s*[^#\\s][^\\n]{20,}'],
    ['explique l’utilisation', '## Utilisation\\s*\\n\\s*[^#\\s][^\\n]{20,}'],
    ['écris quatre étapes de démonstration', '(^|\\n)\\d\\.[ \\t]*\\S[^\\n]{8,}', 4]]],
  90: ['texte', 'Fais ton bilan : problème résolu, solution, technologies, difficultés et prochaines étapes.', 'Problème :\nSolution :\nTechnologies :\nDifficultés :\nProchaines étapes :\n', [
    ['rappelle le problème', 'Probl[eè]me[ \\t]*:[ \\t]*\\S[^\\n]{30,}'],
    ['présente la solution', 'Solution[ \\t]*:[ \\t]*\\S[^\\n]{30,}'],
    ['cite les technologies', 'Technologies[ \\t]*:[ \\t]*\\S[^\\n]{8,}'],
    ['raconte les difficultés', 'Difficult[eé]s[ \\t]*:[ \\t]*\\S[^\\n]{30,}'],
    ['annonce la suite', 'Prochaines [eé]tapes[ \\t]*:[ \\t]*\\S[^\\n]{20,}']]],
};

// Contrôles automatiques des projets (la carte utilise ceux de data/atelier.js).
// p(consigne, motif, où le chercher, minimum, précisions) : voir manque() dans public/verifications.js.
const p = (consigne, motif, zone, min = 1, precisions = {}) => [consigne, motif, min, 'gi', { zone, ...precisions }];
const socle = [
  p('déclare la page : <!doctype html> puis <html lang="fr">', '<!doctype html>\\s*<html[^>]*lang="fr"', 'html', 1,
    { aide: 'La toute première ligne doit être <!doctype html>, suivie de <html lang="fr">.' }),
  p('ajoute la balise meta viewport', '<meta[^>]*name="viewport"', 'html', 1,
    { aide: 'Ajoute dans <head> : <meta name="viewport" content="width=device-width, initial-scale=1">.' }),
  p('donne un vrai titre à l’onglet', '<title>(?!\\s*Mon projet\\s*</title>)[^<]{4,}</title>', 'html', 1,
    { aide: 'Dans <title>, écris au moins 4 lettres, autre chose que « Mon projet ».' }),
  p('écris un vrai grand titre <h1>', '<h1[^>]*>(?!\\s*Mon projet\\s*</h1>)[^<]{4,}</h1>', 'html', 1,
    { aide: 'Dans <h1>, écris au moins 4 lettres, autre chose que « Mon projet ».' }),
];
const projets = {
  portfolio: [...socle,
    p('organise avec <header>, <main> et <footer>', '<(header|main|footer)[\\s>]', 'html', 3,
      { chacune: ['header', 'main', 'footer'], forme: '<header>…</header>\n<main>…</main>\n<footer>…</footer>' }),
    p('présente trois parties avec un <h2>', '<h2[\\s>]', 'html', 3, { pleins: ['h2', 3, 3] }),
    p('montre deux projets dans des <article>', '<article[\\s>]', 'html', 2,
      { pleins: ['article', 2, 15], forme: '<article>\n  <h3>Nom du projet</h3>\n  <p>Ce qu’il fait, en une phrase.</p>\n</article>' }),
    p('ajoute une image décrite (alt)', '<img[^>]*alt="[^"]{5,}"', 'html', 1,
      { image: true, aide: 'Ajoute une image avec src="…" et alt="…" (au moins 5 lettres qui la décrivent).' }),
    p('ajoute deux liens', '<a[^>]*href="[^"]+"', 'html', 2, { pleins: ['a', 2, 1] }),
    p('écris au moins 8 règles de style', '[a-z-]+\\s*:\\s*[^;{}<>"\\n]+;', 'css', 8),
    p('place les éléments avec flex ou grid', 'display\\s*:\\s*(flex|grid)', 'css'),
    p('adapte au téléphone (@media ou flex-wrap)', '@media|flex-wrap\\s*:\\s*wrap|auto-fit|auto-fill', 'css')],
  application: [...socle,
    p('crée un formulaire avec un label', '<form[\\s\\S]*?<label[\\s\\S]*?</form>', 'html js', 1,
      { aide: 'Il faut un <form> qui contient au moins un <label> et se termine par </form>.' }),
    p('ajoute un bouton', '<button[\\s>]', 'html js'),
    p('affiche des données (liste ou tableau)', '<(ul|ol|table)[\\s>]', 'html js', 1,
      { aide: 'Ajoute une liste (<ul> ou <ol>) ou un tableau (<table>) pour montrer les données.' }),
    p('écris au moins 6 règles de style', '[a-z-]+\\s*:\\s*[^;{}<>"\\n]+;', 'css', 6),
    p('écoute deux événements', 'addEventListener\\s*\\(', 'js', 2),
    p('écris deux fonctions', '\\bfunction\\s+\\w+|=>', 'js', 2, { sansVides: true }),
    p('ajoute une condition', '\\bif\\s*\\(', 'js'),
    p('mets la page à jour', '\\.textContent\\s*=|createElement\\s*\\(|\\.append\\s*\\(', 'js', 1,
      { aide: 'Affiche le résultat dans la page : element.textContent = …, createElement() ou append().' }),
    p('enregistre les données', 'localStorage\\.setItem', 'js', 1, { aide: 'Enregistre avec localStorage.setItem(\'cle\', valeur).' }),
    p('relis-les au chargement', 'localStorage\\.getItem', 'js', 1, { aide: 'Relis avec localStorage.getItem(\'cle\') quand la page s’ouvre.' })],
};

module.exports = { jours, projets };
