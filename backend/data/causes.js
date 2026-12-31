// La mémoire des erreurs : pour chaque piège, POURQUOI on tombe dedans, LA RÈGLE à retenir,
// LE RÉFLEXE avant de valider et une ASTUCE pour s'en souvenir.
// Ajouter un piège : une ligne de plus dans FAMILLES (l'ordre compte, le premier motif qui convient gagne).

const C = (titre, pourquoi, regle, reflexe, astuce) => ({ titre, pourquoi, regle, reflexe, astuce });

// [code, langues concernées, motif cherché dans le message d'erreur, fiche]
const FAMILLES = [
  ['balise_non_fermee', ['html'], /n’est jamais fermée|n’est pas bien ouverte ou fermée/, C(
    'Une balise ouverte et jamais fermée',
    'On écrit la balise d’ouverture, on remplit le contenu, puis l’attention passe à la suite. Le navigateur ne proteste pas : il devine, et l’erreur reste invisible jusqu’à ce que l’affichage se déforme.',
    'Toute balise ouverte se ferme avec le même nom précédé de « / ». La dernière ouverte est la première fermée.',
    'Écris l’ouverture ET la fermeture d’un coup (<p></p>), puis remplis l’intérieur.',
    'Les balises sont des boîtes : on referme la petite avant la grande.')],
  ['balise_en_trop', ['html'], /ferme une balise qui n’a pas été ouverte/, C(
    'Une balise fermée sans avoir été ouverte',
    'En déplaçant ou en effaçant du code, la balise d’ouverture disparaît et la fermeture reste seule. Ou les deux noms ne sont pas identiques.',
    'Chaque </nom> doit avoir son <nom> plus haut, écrit exactement pareil.',
    'Quand tu supprimes une ouverture, cherche tout de suite sa fermeture.',
    'Une porte qui claque sans avoir été ouverte : il manque le début.')],
  ['balise_incomplete', ['html'], /n’est pas terminée/, C(
    'Un « > » ou un guillemet oublié dans une balise',
    'La balise est longue (attributs, guillemets) et le dernier signe se perd. Tout ce qui suit est alors avalé par la balise.',
    'Une balise commence par « < » et finit toujours par « > ». Une valeur d’attribut a deux guillemets.',
    'Regarde les couleurs de l’éditeur : si tout change de couleur d’un coup, il manque un signe juste avant.',
    'Deux guillemets, deux chevrons : tout va par paire.')],
  ['balise_inconnue', ['html'], /La balise <[^>]+> n’existe pas/, C(
    'Un nom de balise mal écrit',
    'On écrit de mémoire et deux lettres s’inversent. HTML ignore en silence une balise qu’il ne connaît pas.',
    'Les noms de balises sont fixes et s’écrivent en minuscules : main, section, button…',
    'Si une balise n’a aucun effet à l’écran, relis son nom lettre par lettre.',
    'Le navigateur ne devine pas les surnoms.')],
  ['commentaire', ['html'], /Commentaire <!--/, C(
    'Un commentaire jamais refermé',
    'On ouvre <!-- pour mettre une note ou désactiver du code, puis on oublie la fin : tout le reste de la page disparaît.',
    'Un commentaire HTML commence par <!-- et finit par -->.',
    'Ferme le commentaire avant d’écrire la note à l’intérieur.',
    'Ce qui est ouvert avec ! se ferme avec deux tirets.')],
  ['css_propriete', ['html'], /CSS : la propriété/, C(
    'Une propriété CSS mal écrite',
    'Les propriétés sont en anglais (color, background, margin). Une faute d’orthographe ne provoque aucun message : la ligne est simplement ignorée.',
    'CSS ignore en silence ce qu’il ne comprend pas : un style sans effet = d’abord vérifier l’orthographe.',
    'Change une valeur très visible (color: red) pour vérifier que ta ligne agit.',
    'Pas d’effet ? Pas compris.')],
  ['point_virgule', ['html'], /point-virgule/, C(
    'Le point-virgule oublié en CSS',
    'La dernière ligne marche sans « ; », alors on prend l’habitude de l’oublier. Dès qu’on ajoute une ligne après, les deux sont perdues.',
    'Chaque déclaration CSS finit par « ; », même la dernière.',
    'Tape « : ; » d’abord, puis écris la valeur entre les deux.',
    'Une phrase finit par un point, une déclaration CSS par un point-virgule.')],
  ['point_virgule_sql', ['sql'], /Il manque « ; »/, C(
    'Deux requêtes SQL collées',
    'Avec une seule requête, le « ; » semble inutile. Avec deux, la base ne sait plus où la première s’arrête.',
    'Chaque requête SQL se termine par « ; ».',
    'Écris le « ; » avant de commencer la requête suivante.',
    'Une requête, un point-virgule.')],
  ['guillemet', ['html', 'python', 'sql'], /guillemet n’est pas refermé|apostrophe n’est pas refermée|Invalid or unexpected token|unterminated/i, C(
    'Un guillemet jamais refermé',
    'Le texte est long ou contient une apostrophe (l’école) qui ferme la chaîne trop tôt.',
    'Un texte commence et finit par le même guillemet. S’il contient une apostrophe, entoure-le de guillemets doubles.',
    'Tape les deux guillemets d’abord, puis écris entre eux.',
    'Le même signe pour entrer et pour sortir.')],
  ['js_frappe', ['html'], /JavaScript : « .+ » est mal écrit/, C(
    'Un mot JavaScript mal écrit',
    'JavaScript distingue les majuscules (getElementById, textContent) et les noms longs se tapent vite de travers.',
    'JavaScript est sensible à la casse : la première lettre en minuscule, une majuscule à chaque nouveau mot (camelCase).',
    'Utilise console.log pour vérifier que la ligne s’exécute, et relis les majuscules.',
    'getElementById : get-Element-By-Id, quatre mots, trois majuscules.')],
  ['mot_mal_ecrit', ['python', 'sql'], /est mal écrit/, C(
    'Un mot-clé mal écrit',
    'Quand on tape vite, les lettres s’inversent (SELCT, FORM, pritn). La machine ne corrige jamais à ta place.',
    'Les mots-clés ont une seule orthographe : print en Python ; SELECT, FROM, WHERE en SQL.',
    'Relis les mots-clés avant d’exécuter : ce sont les plus courts à vérifier.',
    'La machine lit les lettres, pas l’intention.')],
  ['py_deux_points', ['python'], /« : »|expected ':'/, C(
    'Les deux-points oubliés en Python',
    'Dans la vie on n’écrit pas « : » après « si ». En Python, il annonce le bloc qui suit.',
    'if, elif, else, for, while, def, class, try, except : la ligne finit par « : ».',
    'Avant d’appuyer sur Entrée après un if ou un for, regarde le dernier caractère.',
    '« : » veut dire « voici ce qu’il faut faire ».')],
  ['py_indentation', ['python'], /Décale de 4 espaces|IndentationError|unexpected indent|expected an indented/, C(
    'L’indentation en Python',
    'Les autres langages utilisent des accolades ; Python utilise les espaces. Ils se voient mal, surtout sur téléphone.',
    'Sous une ligne qui finit par « : », tout le bloc est décalé de 4 espaces, toujours le même décalage.',
    'Aligne les lignes d’un même bloc exactement sous la même colonne.',
    'En Python, la place d’une ligne fait partie du code.')],
  ['js_non_defini', ['html'], /is not defined/, C(
    'Un nom que JavaScript ne connaît pas',
    'La variable est écrite différemment de sa déclaration, utilisée avant d’être créée, ou un texte est écrit sans guillemets.',
    'On déclare (const ou let) avant d’utiliser, et on réécrit le nom exactement pareil.',
    'Copie mentalement : où est-ce que ce nom est créé ? S’il n’est nulle part, il n’existe pas.',
    'Pas déclaré, pas connu.')],
  ['js_null', ['html'], /(of|property of) (null|undefined)/, C(
    'Un élément de la page introuvable',
    'L’identifiant ne correspond pas, ou le script s’exécute avant que l’élément existe.',
    'getElementById renvoie null si rien ne correspond : l’id doit être identique et le <script> placé après l’élément.',
    'Affiche l’élément avec console.log juste après l’avoir cherché.',
    'On ne peut pas parler à quelqu’un qui n’est pas encore arrivé.')],
  ['js_pas_fonction', ['html'], /is not a function/, C(
    'Appeler quelque chose qui n’est pas une fonction',
    'Le nom de la méthode est faux, ou la variable contient autre chose que prévu (un texte au lieu d’un tableau).',
    'Les parenthèses () ne s’utilisent qu’après une fonction qui existe pour ce type de valeur.',
    'Vérifie le type avec console.log(typeof valeur).',
    'Avant d’appeler, vérifie qui répond.')],
  ['js_const', ['html'], /Assignment to constant|already been declared/, C(
    'const, let et les noms en double',
    'On choisit const par habitude puis on veut changer la valeur, ou on redéclare un nom déjà pris.',
    'const : ne change pas. let : peut changer. Un nom ne se déclare qu’une fois dans le même bloc.',
    'Si la valeur doit évoluer (compteur, total), écris let dès le début.',
    'const comme constant, let comme « laisse changer ».')],
  ['boucle_infinie', ['html', 'python'], /boucle sans fin|interrupted/i, C(
    'Une boucle qui ne s’arrête jamais',
    'La condition reste toujours vraie : le compteur n’avance pas ou avance dans le mauvais sens.',
    'Chaque boucle doit se rapprocher de sa fin à chaque tour.',
    'Avant d’exécuter, dis à voix haute la valeur du compteur aux tours 1, 2 et au dernier.',
    'Pas de progrès, pas de sortie.')],
  ['parentheses', ['html', 'python', 'sql'], /n’est jamais refermé|est en trop ou mal placé|Unexpected end of input|missing \)/, C(
    'Une parenthèse, un crochet ou une accolade sans sa paire',
    'Les blocs s’imbriquent et on perd le compte de ce qui reste à fermer.',
    'Chaque ( [ { a sa fermeture ) ] }, dans l’ordre inverse de l’ouverture.',
    'Écris la paire complète d’abord, puis remplis l’intérieur.',
    'Compte : autant d’ouvrantes que de fermantes.')],
  ['js_syntaxe', ['html'], /Erreur de syntaxe JavaScript|SyntaxError: Unexpected/, C(
    'La grammaire de JavaScript',
    'Une virgule, une parenthèse ou un guillemet manque : JavaScript ne comprend plus et aucune ligne du script ne s’exécute.',
    'Une seule faute de syntaxe bloque tout le script.',
    'Regarde la ligne indiquée ET celle juste avant ; corrige la première erreur seulement, puis relance.',
    'La première erreur cache souvent toutes les autres.')],
  ['py_nom', ['python'], /NameError/, C(
    'Un nom inconnu en Python',
    'La variable est utilisée avant d’être créée, mal orthographiée, ou un texte est écrit sans guillemets.',
    'Python ne connaît que les noms déjà définis plus haut.',
    'Vérifie la ligne où tu crées la variable : même orthographe, mêmes majuscules.',
    'D’abord créer, ensuite utiliser.')],
  ['py_type', ['python'], /TypeError/, C(
    'Mélanger des types en Python',
    'input() donne toujours un texte, même quand on tape un nombre.',
    'Texte et nombre ne s’additionnent pas : convertis avec int(), float() ou str().',
    'Après chaque input(), demande-toi : texte ou nombre ?',
    'input() parle toujours en texte.')],
  ['py_syntaxe', ['python'], /SyntaxError/, C(
    'La grammaire de Python',
    'Un signe manque ou est en trop : Python refuse alors tout le fichier.',
    'Lis la dernière ligne du message (le type), puis le numéro de ligne.',
    'Regarde aussi la ligne précédente : la faute y est souvent.',
    'Le message se lit de bas en haut.')],
  ['sql_table', ['sql'], /no such table/i, C(
    'Une table qui n’existe pas',
    'Le nom est mal écrit, ou la table est interrogée avant d’être créée.',
    'CREATE TABLE d’abord, puis INSERT, puis SELECT. Le nom doit être identique.',
    'Relis le nom de la table dans ton CREATE TABLE.',
    'On ne remplit pas un tiroir qui n’existe pas.')],
  ['sql_colonne', ['sql'], /no such column|has no column/i, C(
    'Une colonne inconnue',
    'La colonne porte un autre nom que celui utilisé, ou un texte est écrit sans apostrophes.',
    'Les colonnes sont celles du CREATE TABLE. Les textes vont entre apostrophes.',
    'Compare chaque colonne de la requête avec la définition de la table.',
    'Nom sans apostrophe = colonne ; avec apostrophes = texte.')],
  ['sql_syntaxe', ['sql'], /syntax error/i, C(
    'La grammaire de SQL',
    'Les clauses ont un ordre fixe et on les écrit dans l’ordre de la pensée.',
    'SELECT … FROM … WHERE … GROUP BY … ORDER BY … LIMIT, toujours dans cet ordre.',
    'Relis la requête comme une phrase : quoi, d’où, lesquels, dans quel ordre.',
    'SFWGOL : Select, From, Where, Group, Order, Limit.')],
  ['fichiers', ['html'], /Les fichiers de ton dossier/, C(
    'Des fichiers manquants dans le dossier',
    'Tout le code est resté dans un seul fichier, ou un nom de fichier diffère de celui demandé.',
    'Une page complète sépare la structure (index.html), le style (style.css) et le comportement (script.js).',
    'Compare les noms de ton explorateur avec ceux de la consigne avant de vérifier.',
    'HTML construit, CSS habille, JavaScript anime.')],
  ['resultats', ['html'], /résultat\(s\) dans la console|résultats calculés/, C(
    'Des résultats manquants dans la console',
    'Le calcul est fait mais jamais affiché, ou un cas demandé a été oublié.',
    'Une valeur calculée reste invisible tant qu’on ne l’affiche pas avec console.log.',
    'Compte les affichages demandés dans la consigne, puis ceux de ta console.',
    'Calculer n’est pas montrer.')],
  ['incomplet', ['html'], /correspond à \d+ %|attendu/, C(
    'Un travail incomplet',
    'Une partie de la consigne a été sautée : on valide dès que « ça marche » sans relire la demande.',
    'La consigne est la liste de contrôle : chaque phrase demande quelque chose.',
    'Relis la consigne ligne par ligne et coche chaque demande avant de vérifier.',
    'Relire la question avant de rendre la réponse.')],
  ['execution', ['html', 'python', 'sql'], /plante à l’exécution|s’arrête sur une erreur|Error/, C(
    'Le code s’arrête en cours de route',
    'Le code est bien écrit mais une opération est impossible au moment où elle s’exécute.',
    'Lis le type d’erreur, puis la ligne indiquée : les lignes suivantes n’ont pas été exécutées.',
    'Affiche tes valeurs juste avant la ligne qui casse.',
    'Une erreur est une indication, pas un échec.')],
];

// Critères de consigne non remplis : la fiche de la notion travaillée.
// Le lien critère -> notion est écrit à la main dans notions.js (aucune devinette).
const NOTIONS = [
  ['n_structure', C('La structure d’une page', 'Beaucoup de balises se ressemblent ; chacune a un rôle précis.', 'Choisis la balise pour ce que le contenu EST (titre, paragraphe, navigation), pas pour son apparence.', 'Relis ta page en ne lisant que les noms des balises.', 'La balise dit le rôle, le CSS dit le look.')],
  ['n_css', C('Le style CSS', 'Il faut retenir à la fois le sélecteur, la propriété et la valeur.', 'sélecteur { propriété: valeur; }', 'Une déclaration par ligne, avec « : » et « ; ».', 'Qui, quoi, comment.')],
  ['n_affichage', C('Afficher un résultat', 'La valeur existe mais rien ne la montre, ou ce n’est pas la bonne qui est affichée.', 'console.log(valeur) dans la console, print(valeur) en Python, textContent pour écrire dans la page.', 'Après chaque étape, regarde ce qui s’affiche vraiment.', 'Ce qui n’est pas affiché ne se voit pas.')],
  ['n_fichiers_lies', C('Relier ses fichiers CSS et JavaScript', 'Le fichier existe, mais la page ne le sait pas : sans ligne de liaison, rien ne change et aucun message ne prévient.', '<link rel="stylesheet" href="style.css"> dans <head> ; <script src="script.js"></script> juste avant </body>.', 'Après avoir relié, change quelque chose de très visible pour vérifier que le fichier agit.', 'Un fichier non relié est un fichier invisible.')],
  ['n_lien', C('Les liens', 'La balise <a> ne suffit pas : c’est l’attribut href qui donne la destination.', '<a href="adresse">texte visible</a> ; href="#contact" mène à l’élément id="contact".', 'Clique sur ton lien dans l’aperçu.', 'a comme ancre, href comme destination.')],
  ['n_image', C('Les images', 'Une image a des attributs indispensables et aucune balise de fermeture.', '<img src="adresse" alt="description">.', 'Vérifie src (où est l’image) et alt (ce qu’elle montre).', 'src montre, alt raconte.')],
  ['n_listes_html', C('Listes et tableaux HTML', 'Plusieurs balises doivent s’emboîter dans un ordre précis.', 'ul et ol contiennent des li ; table contient des tr, qui contiennent des th ou des td.', 'Indente chaque niveau d’emboîtement.', 'Le parent d’abord, les enfants dedans.')],
  ['n_formulaire', C('Les formulaires', 'Chaque champ a besoin d’une étiquette reliée et du bon type.', 'label désigne son champ (for = id) ; type dit ce qu’on attend (email, number, date…).', 'Clique sur l’étiquette : le curseur doit aller dans le champ.', 'Un champ sans étiquette est une case sans question.')],
  ['n_selecteur', C('Les sélecteurs CSS', 'Balise, classe et identifiant s’écrivent presque pareil : un point ou un « # » oublié, et le style vise autre chose.', 'p { } vise les balises, .nom { } vise la classe, #nom { } vise l’élément unique.', 'Vérifie que le nom écrit dans le CSS est exactement celui du HTML (class="nom", id="nom").', 'Point pour le groupe, dièse pour l’unique.')],
  ['n_var_css', C('Les variables CSS', 'La déclaration (--nom) et l’utilisation (var(--nom)) s’écrivent différemment, et une faute dans le nom ne signale rien.', 'On déclare --couleur: valeur; (souvent dans :root), puis on l’utilise avec var(--couleur).', 'Copie le nom au moment de l’utiliser et vérifie les deux tirets.', 'On range une fois, on réutilise partout.')],
  ['n_boite', C('La boîte CSS : espaces et bordures', 'Chaque élément est une boîte à plusieurs couches invisibles : on confond l’espace intérieur et l’espace extérieur.', 'De l’intérieur vers l’extérieur : contenu, padding, border, margin.', 'Mets une bordure temporaire pour voir les limites de la boîte.', 'padding : dans la boîte ; margin : autour.')],
  ['n_flex', C('La mise en page : flex et grid', 'La propriété se met sur le parent, mais l’effet se voit sur les enfants.', 'display: flex (ou grid) se place sur le conteneur.', 'Ajoute une bordure au conteneur pour voir ce qu’il contient.', 'C’est le parent qui range les enfants.')],
  ['n_responsive', C('Adapter la page à tous les écrans', 'Sur ton écran tout paraît correct : le défaut ne se voit que sur un autre format.', 'La balise meta viewport, des images en max-width: 100%, puis des règles souples ou @media.', 'Rétrécis l’aperçu, ou ouvre la page sur un téléphone, avant de valider.', 'Pense au petit écran d’abord.')],
  ['n_calcul', C('Faire un calcul juste', 'Le calcul paraît évident, mais l’ordre des opérations, l’arrondi ou une valeur oubliée change le résultat.', '* et / passent avant + et − ; les parenthèses changent l’ordre ; on arrondit à la fin.', 'Calcule un exemple à la main, puis compare avec ce que donne ton code.', 'Un exemple à la main vaut mieux qu’une supposition.')],
  ['n_variable', C('Les variables et les types', 'Une même valeur peut être un texte ou un nombre, et ils ne se comportent pas pareil.', 'Un nom par information ; on convertit le texte en nombre avant de calculer.', 'Affiche la valeur et son type quand un résultat paraît étrange.', 'Un texte n’est pas un nombre : "2" et 2 sont différents.')],
  ['n_cumul', C('Accumuler un total', 'On écrit total = valeur, et chaque tour efface le précédent.', 'Commence à 0, puis total = total + valeur (ou total += valeur).', 'Affiche le total à chaque tour : il doit grandir.', 'Ajouter n’est pas remplacer.')],
  ['n_gabarit', C('Glisser une valeur dans une phrase', 'La phrase ressemble à un texte ordinaire : un seul petit signe fait que la valeur est remplacée.', 'En JavaScript : `Bonjour ${prenom}` (accents graves). En Python : f"Bonjour {prenom}" (le f devant).', 'Si les accolades s’affichent telles quelles, il manque le ` (JavaScript) ou le f (Python).', 'Le petit signe devant fait toute la différence.')],
  ['n_dom', C('Le DOM : toucher la page avec JavaScript', 'Il faut relier deux mondes, le HTML et le JavaScript, par un identifiant exact.', 'D’abord trouver l’élément, ensuite le lire ou le modifier.', 'Vérifie que l’id du HTML et celui du script sont identiques.', 'Attraper, puis agir.')],
  ['n_evenement', C('Les événements', 'Le code n’est plus lu de haut en bas : une partie attend une action de la personne.', 'element.addEventListener(\'click\', () => { … }) : quoi écouter, puis quoi faire. Pour un formulaire : \'submit\' et preventDefault().', 'Mets un console.log dans la fonction pour vérifier que l’action arrive.', 'Qui ? Quand ? Quoi ?')],
  ['n_condition', C('Les conditions', 'Il faut prévoir tous les cas, y compris les limites (égal à 18, égal à 0).', 'if teste ; else if (elif en Python) propose un autre test ; else prend tout le reste.', 'Essaie une valeur en dessous, pile sur la limite, puis au-dessus.', 'Toujours essayer la valeur frontière.')],
  ['n_texte', C('Nettoyer et analyser un texte', 'Un espace en trop ou une majuscule suffit pour que deux textes identiques à l’œil soient différents.', 'trim() ou strip() enlève les espaces ; toLowerCase() ou upper() change la casse ; on récupère le résultat.', 'Nettoie le texte avant de le comparer, de le compter ou de l’enregistrer.', 'On nettoie avant de juger.')],
  ['n_boucle', C('Les boucles', 'Il faut imaginer l’exécution plusieurs fois de suite : départ, condition, avancée. Trois choses à tenir en tête d’un coup.', 'Une boucle a un départ, une limite et une avancée ; pour une liste, elle passe sur chaque élément.', 'Dis à voix haute ce que fait le premier tour, puis le dernier.', 'Départ, limite, pas.')],
  ['n_fonction', C('Les fonctions', 'On confond définir une fonction et l’appeler, ou afficher un résultat et le renvoyer.', 'Définir ne lance rien : il faut appeler. return renvoie la valeur ; l’afficher ne la renvoie pas.', 'Vérifie : définie, appelée, et le résultat renvoyé est-il utilisé ?', 'La recette (définir), le plat (appeler), le service (return).')],
  ['n_tableau', C('Les listes et tableaux de valeurs', 'La numérotation commence à 0, pas à 1, et les méthodes se ressemblent d’un langage à l’autre.', 'push en JavaScript, append en Python ; le premier élément est à l’indice 0.', 'Affiche la liste après l’avoir modifiée.', 'On compte à partir de zéro.')],
  ['n_objet', C('Les objets et dictionnaires', 'On mélange les accolades, les deux-points et les virgules ; on confond la clé et sa valeur.', 'Une clé mène à une valeur : { nom: "Awa" }. On lit avec objet.nom ou dictionnaire["nom"].', 'Pour chaque paire : clé, deux-points, valeur, virgule.', 'Une étiquette, un contenu.')],
  ['n_erreurs', C('Prévoir les erreurs', 'On écrit le cas où tout va bien et on oublie la saisie fausse ou l’opération impossible.', 'try { … } puis except (Python) ou catch (JavaScript) : on attrape le problème et on l’explique.', 'Essaie exprès une mauvaise valeur.', 'Prévoir l’échec, c’est réussir.')],
  ['n_fichiers', C('Lire et écrire un fichier', 'Écrire puis relire demande plusieurs étapes : une étape oubliée et le fichier reste vide ou n’est jamais lu.', 'with open(nom, "w") pour écrire ; with open(nom) pour lire ; with ferme le fichier tout seul.', 'Relis toujours le fichier après avoir écrit.', '« w » écrit, et efface ce qu’il y avait avant.')],
  ['n_sql', C('Interroger une base (SELECT)', 'SQL décrit le résultat voulu au lieu de donner des étapes, et l’ordre des clauses est imposé.', 'SELECT quoi FROM où WHERE lesquels ORDER BY comment LIMIT combien.', 'Relis la requête comme une phrase.', 'Quoi, d’où, lesquels.')],
  ['n_sql_table', C('Créer une table', 'Il faut décider d’avance les colonnes, leur type et la clé, avant d’avoir la moindre donnée.', 'CREATE TABLE nom (id INTEGER PRIMARY KEY, colonne TYPE NOT NULL);', 'Vérifie les virgules entre les colonnes et la parenthèse finale.', 'La table d’abord, les lignes ensuite.')],
  ['n_sql_ecriture', C('Ajouter, modifier, supprimer des lignes', 'Ces requêtes changent vraiment les données, et sans WHERE elles touchent toutes les lignes.', 'INSERT INTO t (colonnes) VALUES (…); UPDATE t SET … WHERE …; DELETE FROM t WHERE …;', 'Fais d’abord un SELECT avec le même WHERE pour voir les lignes visées.', 'Jamais de UPDATE ni de DELETE sans WHERE.')],
  ['n_sql_jointure', C('Relier des tables', 'Il faut penser à deux tables à la fois et à la colonne qui les unit.', 'REFERENCES déclare le lien ; JOIN b ON b.a_id = a.id le suit.', 'Dessine les deux tables et la flèche entre elles.', 'Sans ON, pas de lien.')],
  ['n_sql_agregat', C('Compter et additionner par groupe', 'Le résultat n’a plus une ligne par donnée mais une par groupe, ce qui change la façon de penser.', 'SELECT colonne, SUM(…) ou COUNT(*) FROM … GROUP BY colonne;', 'Chaque colonne affichée est dans le GROUP BY ou dans SUM / COUNT.', 'Grouper d’abord, calculer ensuite.')],
  ['n_redaction', C('Écrire pour être compris', 'Ce qui est clair dans ta tête ne l’est pas sur le papier : on saute des précisions.', 'Une partie par question : quel problème, pour qui, quelle solution, comment l’utiliser.', 'Relis comme quelqu’un qui ne connaît pas ton projet.', 'Précis vaut mieux que long.')],
  ['n_stockage', C('Garder ses données (JSON)', 'Le stockage ne garde que du texte : il faut convertir à l’aller et reconvertir au retour.', 'localStorage.setItem(clé, JSON.stringify(donnée)) puis JSON.parse(localStorage.getItem(clé)).', 'Recharge la page : les données doivent encore être là.', 'stringify pour ranger, parse pour reprendre.')],
  ['n_asynchrone', C('Demander des données (fetch)', 'La réponse n’arrive pas tout de suite : le code peut continuer avant de l’avoir reçue.', 'const r = await fetch(adresse) ; vérifier r.ok ; puis await r.json().', 'Demande-toi : que se passe-t-il si la réponse n’arrive jamais ?', 'Attendre, vérifier, lire.')],
  ['n_securite', C('Traiter une saisie sans danger', 'Ce que tape un visiteur peut contenir n’importe quoi : du code, des espaces, un texte immense.', 'On nettoie, on limite la longueur, et on affiche avec textContent, jamais innerHTML.', 'Tape <b>test</b> dans ton champ : les chevrons doivent rester visibles.', 'Le texte reste du texte.')],
  ['n_tests', C('Tester les cas limites', 'On teste la valeur habituelle, qui marche ; les problèmes sont aux bords : zéro, vide, valeur trop grande.', 'Au moins un cas normal, un cas limite et un cas faux.', 'Écris le résultat attendu avant de lancer, puis compare.', 'Les bugs habitent aux bords.')],
  ['n_git', C('Les commandes Git', 'Les étapes se ressemblent et l’ordre compte : un travail non préparé n’est pas enregistré.', 'git init, git status, git add, git commit -m "message", git log ; git switch pour les branches, git merge pour fusionner.', 'Lance git status avant et après chaque commande.', 'Préparer (add), puis enregistrer (commit).')],
];

const NOTION_DE = new Map(Object.entries(require('./notions')).flatMap(([code, titres]) => titres.map(t => [t, code])));

const AUTRE = {
  consigne: C('Une demande de la consigne oubliée', 'La consigne demandait un élément précis qui n’était pas encore dans ton code, ou pas au bon endroit.', 'Une consigne = une liste de demandes à cocher une par une.', 'Avant de vérifier, relis les critères « Ton code devra ».', 'Lire, coder, relire.'),
  quiz: C('Une notion du cours à revoir', 'À la première lecture, deux idées proches se mélangent facilement, et la mauvaise réponse paraît juste.', 'Relis la partie du cours, puis explique la réponse avec tes propres mots.', 'Avant de répondre, élimine les réponses fausses en disant pourquoi.', 'Ce qu’on sait expliquer, on ne l’oublie plus.'),
};

const FICHES = { ...Object.fromEntries(FAMILLES.map(([code, , , f]) => [code, f])), ...Object.fromEntries(NOTIONS), ...AUTRE };

// Critères qui ne disent rien sur une notion à mémoriser.
const IGNORE = /Le code est encore celui du départ|identique à celui d’un autre/;

// Critère échoué -> { cause, famille (true = faute d'écriture ou d'exécution) }, ou null s'il n'apprend rien.
function classer(critere, langue = 'html') {
  const titre = String(critere.titre || '');
  if (!titre || IGNORE.test(titre)) return null;
  // Un critère « de consigne » a une forme à suivre et pas de numéro de ligne ; les autres sont des messages d'erreur.
  if (critere.consigne !== true) {
    const texte = titre + ' ' + (critere.detail || '');
    const famille = FAMILLES.find(([, langues, motif]) => langues.includes(langue) && motif.test(texte));
    if (famille) return { cause: famille[0], famille: true };
  }
  return { cause: NOTION_DE.get(titre) || 'consigne', famille: false };
}

module.exports = { FICHES, classer };
