// Planches d'anatomie : un morceau de code « démonté pièce par pièce », avec le rôle de chaque pièce.
// ⟦…⟧ entoure une pièce ; les parties sont listées dans le même ordre : [nom, rôle].
// g : 'couches' (vue éclatée) ou 'boite' (boîtes emboîtées) ; sinon la planche montre le code.
const ANATOMIES = {
  element: { t: 'Un élément HTML', c: '⟦<h1>⟧⟦Bonjour⟧⟦</h1>⟧', p: [
    ['Balise ouvrante', 'Annonce ce qui commence : ici un grand titre.'],
    ['Contenu', 'Ce que la personne lit à l’écran.'],
    ['Balise fermante', 'Le / veut dire « fini ». Sans elle, la suite reste un titre.']],
    r: 'J’ouvre, j’écris, je referme.' },
  page: { t: 'Une page web complète', g: 'couches', p: [
    ['Annonce', 'Dit au navigateur que c’est une page moderne. Toujours en première ligne.', '<!doctype html>'],
    ['La page', 'La grande boîte qui contient tout. lang indique la langue.', '<html lang="fr">'],
    ['La tête', 'Les réglages : accents, titre de l’onglet, styles. Rien ne s’affiche.', '<head>'],
    ['Le corps', 'Tout ce que la personne voit : titres, textes, images, boutons.', '<body>']],
    r: 'head = les réglages, body = ce qu’on voit.' },
  'trois-langages': { t: 'Les trois langages d’une page', g: 'couches', p: [
    ['Comportement', 'Ce qui se passe quand on clique, calcule ou envoie.', 'JavaScript'],
    ['Apparence', 'Les couleurs, les tailles, le placement.', 'CSS'],
    ['Contenu', 'Les titres, les textes, les images, les boutons.', 'HTML']],
    r: 'HTML contient, CSS habille, JavaScript agit.' },
  console: { t: 'Un message dans la console', c: '⟦console⟧⟦.log⟧⟦(⟧⟦"Prix :"⟧, ⟦total⟧⟦)⟧⟦;⟧', p: [
    ['L’objet', 'La console : l’atelier caché du développeur.'],
    ['L’action', 'log veut dire « écris ça ».'],
    ['Parenthèse ouvrante', 'Ce que je veux afficher commence.'],
    ['Un texte', 'Entre guillemets : affiché tel quel.'],
    ['Une variable', 'Sans guillemets : c’est sa valeur qui s’affiche.'],
    ['Parenthèse fermante', 'Chaque ( doit avoir sa ).'],
    ['Point-virgule', 'Fin de l’instruction.']],
    r: 'Avec guillemets : le mot. Sans guillemets : la valeur.' },
  dossier: { t: 'Le dossier d’un projet', c: '⟦mon-site/⟧\n  ⟦index.html⟧\n  ⟦style.css⟧\n  ⟦script.js⟧\n  ⟦images/⟧', p: [
    ['Le dossier', 'Un projet = un dossier. Nom en minuscules, sans espace ni accent.'],
    ['La page', 'index.html est la porte d’entrée.'],
    ['Les styles', 'Toute l’apparence dans un fichier à part.'],
    ['Le programme', 'Tout le JavaScript dans un fichier à part.'],
    ['Les images', 'Un sous-dossier pour les fichiers du même type.']],
    r: 'Un projet, un dossier, des noms simples.' },
  relier: { t: 'Relier les fichiers', c: '<link ⟦rel="stylesheet"⟧ ⟦href="style.css"⟧>\n<script ⟦src="script.js"⟧>⟦</script>⟧', p: [
    ['La relation', 'Dit que le fichier relié est une feuille de style.'],
    ['Le chemin du CSS', 'href : où trouver le fichier de styles.'],
    ['Le chemin du JS', 'src : où trouver le programme.'],
    ['Fermeture', 'script se ferme toujours, même vide.']],
    r: 'CSS : link + href, dans head. JS : script + src, à la fin de body.' },
  arbre: { t: 'L’arbre de la page', c: '⟦<ul>⟧\n  ⟦<li>⟧Pain⟦</li>⟧\n  <li>Lait</li>\n⟦</ul>⟧', p: [
    ['Parent', 'La boîte extérieure s’ouvre.'],
    ['Enfant', 'Décalé de 2 espaces : il est à l’intérieur.'],
    ['Fin de l’enfant', 'L’enfant se ferme avant son parent.'],
    ['Fin du parent', 'Au même niveau que son ouverture.']],
    r: 'Dernier ouvert, premier fermé.' },
  attribut: { t: 'Une balise avec attribut', c: '<⟦p⟧ ⟦class⟧⟦=⟧⟦"intro"⟧>Salut</p>', p: [
    ['Nom de balise', 'Le type d’élément.'],
    ['Attribut', 'Une information ajoutée à la balise.'],
    ['Signe égal', 'Collé, sans espace de préférence.'],
    ['Valeur', 'Toujours entre guillemets : ouvre et ferme.']],
    r: 'nom="valeur", dans la balise ouvrante.' },
  commentaire: { t: 'Un commentaire', c: '⟦<!--⟧ ⟦à corriger plus tard⟧ ⟦-->⟧', p: [
    ['Début', 'Tout ce qui suit est ignoré par le navigateur.'],
    ['Ta note', 'Un message pour toi ou ton équipe.'],
    ['Fin', 'Oubliée, elle fait disparaître le reste de la page.']],
    r: 'Tout <!-- doit avoir son -->.' },
  titres: { t: 'Les niveaux de titres', c: '⟦<h1>⟧Ma boutique⟦</h1>⟧\n  ⟦<h2>⟧Les fruits⟦</h2>⟧\n    ⟦<h3>⟧Les mangues⟦</h3>⟧', p: [
    ['Titre principal', 'Un seul par page : le sujet.'],
    ['Fin du h1', 'Même numéro à l’ouverture et à la fermeture.'],
    ['Partie', 'Une grande partie de la page.'],
    ['Fin du h2', 'h2 se ferme avec h2.'],
    ['Sous-partie', 'Un détail dans la partie.'],
    ['Fin du h3', 'On ne saute pas de niveau pour « faire plus petit ».']],
    r: 'Les titres forment un plan, pas une décoration.' },
  lien: { t: 'Un lien', c: '<⟦a⟧ ⟦href="contact.html"⟧>⟦Me contacter⟧⟦</a>⟧', p: [
    ['La balise a', 'a comme « ancre » : un point qui mène ailleurs.'],
    ['La destination', 'Une page, un site (https://…) ou un id (#contact).'],
    ['Le texte cliquable', 'Il doit dire où l’on va, pas « clique ici ».'],
    ['Fermeture', 'Sans elle, tout le reste devient cliquable.']],
    r: 'href dit où aller, le texte dit pourquoi cliquer.' },
  image: { t: 'Une image', c: '<⟦img⟧ ⟦src="images/marche.jpg"⟧ ⟦alt="Un marché"⟧ ⟦width="300"⟧>', p: [
    ['La balise img', 'Elle n’a pas de balise fermante.'],
    ['La source', 'Le chemin du fichier : lettres et majuscules exactes.'],
    ['La description', 'Lue à voix haute et affichée si l’image manque.'],
    ['La largeur', 'La hauteur suit toute seule.']],
    r: 'Pas d’image sans src ni alt.' },
  chemins: { t: 'Lire un chemin', c: '⟦../⟧⟦images/⟧⟦photo⟧⟦.jpg⟧', p: [
    ['Remonter', '.. : sortir du dossier actuel.'],
    ['Entrer', 'Le nom d’un dossier suivi de /.'],
    ['Le nom', 'Exactement comme le fichier, majuscules comprises.'],
    ['L’extension', 'Le type du fichier : .jpg n’est pas .png.']],
    r: '../ remonte, dossier/ descend.' },
  liste: { t: 'Une liste', c: '⟦<ol>⟧\n  ⟦<li>⟧Laver⟦</li>⟧\n  <li>Couper</li>\n⟦</ol>⟧', p: [
    ['Type de liste', 'ol : numérotée. ul : à puces.'],
    ['Un élément', 'Chaque ligne de la liste a son li.'],
    ['Fin de l’élément', 'Ferme chaque li.'],
    ['Fin de la liste', 'Ferme avec le même nom qu’à l’ouverture.']],
    r: 'Une liste contient des li, rien d’autre directement.' },
  tableau: { t: 'Un tableau', c: '⟦<table>⟧\n  ⟦<tr>⟧ ⟦<th>⟧Produit</th> <th>Prix</th> </tr>\n  <tr> ⟦<td>⟧Riz</td> <td>500</td> </tr>\n⟦</table>⟧', p: [
    ['Le tableau', 'Pour des données en lignes et colonnes.'],
    ['Une ligne', 'tr : table row.'],
    ['Un en-tête', 'th : le nom d’une colonne.'],
    ['Une cellule', 'td : une donnée.'],
    ['Fin', 'On referme chaque niveau ouvert.']],
    r: 'table > tr (ligne) > th ou td (case).' },
  formulaire: { t: 'Un formulaire', c: '⟦<form>⟧\n  <label ⟦for="nom"⟧>Ton nom</label>\n  <input ⟦id="nom"⟧ ⟦type="text"⟧ ⟦required⟧>\n  ⟦<button>⟧Envoyer</button>\n</form>', p: [
    ['Le formulaire', 'Regroupe les champs à envoyer ensemble.'],
    ['Lien du libellé', 'for désigne le champ concerné.'],
    ['Identité du champ', 'La même valeur que for, exactement.'],
    ['Type', 'text, email, password… choisit le clavier.'],
    ['Obligatoire', 'Le navigateur refuse l’envoi si c’est vide.'],
    ['Bouton', 'Envoie le formulaire, la touche Entrée aussi.']],
    r: 'label for = input id.' },
  semantique: { t: 'Les zones d’une page', g: 'couches', p: [
    ['En-tête', 'Le nom du site, le logo.', '<header>'],
    ['Navigation', 'Les liens principaux.', '<nav>'],
    ['Contenu principal', 'Une seule fois par page.', '<main>'],
    ['Une partie', 'Un sujet avec son titre, dans main.', '<section>'],
    ['Pied de page', 'Contacts, mentions.', '<footer>']],
    r: 'Le nom de la balise dit le rôle de la zone.' },
  accessibilite: { t: 'Une page utilisable par tous', c: '<img src="logo.png" ⟦alt="Logo de la mairie"⟧>\n<label ⟦for="tel"⟧>Téléphone</label> <input ⟦id="tel"⟧>\n⟦<button>⟧Envoyer</button>', p: [
    ['Texte de remplacement', 'Pour qui ne voit pas l’image. Vide (alt="") si décorative.'],
    ['Libellé relié', 'Toucher le texte active le champ.'],
    ['Identifiant', 'Le même mot que dans for.'],
    ['Vrai bouton', 'Il marche au clavier, pas un div cliquable.']],
    r: 'alt, label, button : trois réflexes.' },
  debogage: { t: 'Réparer une erreur, dans l’ordre', g: 'couches', p: [
    ['Reproduire', 'Refais l’action qui casse, à coup sûr.', '1'],
    ['Lire', 'Le type, le message, le numéro de ligne.', '2'],
    ['Isoler', 'Affiche les valeurs juste avant la ligne.', '3'],
    ['Corriger', 'Une seule chose à la fois.', '4'],
    ['Vérifier', 'Relance, puis teste un cas limite.', '5']],
    r: 'Une erreur, une correction, un test.' },
  'regle-css': { t: 'Une règle CSS', c: '⟦h1⟧ ⟦{⟧ ⟦color⟧⟦:⟧ ⟦royalblue⟧⟦;⟧ ⟦}⟧', p: [
    ['Sélecteur', 'Qui est concerné.'],
    ['Accolade ouvrante', 'Les réglages commencent.'],
    ['Propriété', 'Quoi changer : un nom anglais exact.'],
    ['Deux-points', 'Séparent le nom de la valeur.'],
    ['Valeur', 'Comment le changer.'],
    ['Point-virgule', 'Sépare de la ligne suivante : mets-le toujours.'],
    ['Accolade fermante', 'Oubliée, les règles suivantes sont ignorées.']],
    r: 'qui { quoi : comment ; }' },
  selecteurs: { t: 'Les trois sélecteurs', c: '⟦p⟧ { color: black; }\n⟦.note⟧ { color: green; }\n⟦#titre⟧ { color: blue; }', p: [
    ['Balise', 'Tous les <p> de la page.'],
    ['Classe (point)', 'Tous les éléments avec class="note".'],
    ['Identifiant (dièse)', 'Le seul élément avec id="titre".']],
    r: '. pour la classe, # pour l’id, rien pour la balise.' },
  couleur: { t: 'Écrire une couleur', c: 'color: ⟦#⟧⟦2e⟧⟦e8⟧⟦8f⟧;', p: [
    ['Dièse', 'Annonce une couleur en hexadécimal.'],
    ['Rouge', 'De 00 (aucun) à ff (maximum).'],
    ['Vert', 'Deux caractères pour le vert.'],
    ['Bleu', 'Deux caractères pour le bleu.']],
    r: '# puis rouge, vert, bleu.' },
  'variable-css': { t: 'Une variable CSS', c: ':root { ⟦--accent⟧: ⟦#8b6cf6⟧; }\nbutton { background: ⟦var(⟧--accent⟦)⟧; }', p: [
    ['Nom', 'Commence par deux tirets.'],
    ['Valeur', 'Écrite une seule fois.'],
    ['Utilisation', 'var( ) va chercher la valeur.'],
    ['Fermeture', 'N’oublie pas la parenthèse.']],
    r: 'Je déclare avec --, j’utilise avec var().' },
  boite: { t: 'Le modèle de boîte', g: 'boite', p: [
    ['margin', 'Espace dehors, entre cette boîte et les autres.'],
    ['border', 'Le trait autour de la boîte.'],
    ['padding', 'Espace dedans, entre le trait et le contenu.'],
    ['contenu', 'Le texte ou l’image.']],
    r: 'margin dehors, padding dedans.' },
  raccourci: { t: 'Le raccourci des espaces', c: 'padding: ⟦10px⟧ ⟦20px⟧ ⟦30px⟧ ⟦40px⟧;', p: [
    ['Haut', 'Première valeur.'],
    ['Droite', 'On tourne comme une montre.'],
    ['Bas', 'Troisième valeur.'],
    ['Gauche', 'Dernière valeur.']],
    r: 'Haut, droite, bas, gauche. Deux valeurs : haut-bas puis côtés.' },
  flex: { t: 'Une rangée avec flexbox', c: '.menu {\n  ⟦display: flex⟧;\n  ⟦justify-content⟧: space-between;\n  ⟦align-items⟧: center;\n  ⟦gap⟧: 12px;\n  ⟦flex-wrap⟧: wrap;\n}', p: [
    ['Active flex', 'Sur le parent : ses enfants se mettent en ligne.'],
    ['Sens de la rangée', 'Répartit les enfants de gauche à droite.'],
    ['Autre sens', 'Les aligne de haut en bas.'],
    ['Écart', 'L’espace entre les enfants.'],
    ['Retour à la ligne', 'Évite que ça déborde sur téléphone.']],
    r: 'flex se met sur le parent, pas sur les enfants.' },
  grid: { t: 'Une grille', c: '.galerie {\n  ⟦display: grid⟧;\n  grid-template-columns: ⟦repeat(3,⟧ ⟦1fr)⟧;\n  ⟦gap⟧: 16px;\n}', p: [
    ['Active la grille', 'Sur le parent.'],
    ['Répéter', 'Trois colonnes pareilles.'],
    ['Une part', 'fr : une part de la place libre.'],
    ['Écart', 'Entre les cases.']],
    r: 'grid pour des colonnes, flex pour une rangée.' },
  media: { t: 'Adapter au téléphone', c: '⟦@media⟧ (⟦max-width⟧: ⟦600px⟧) ⟦{⟧\n  .menu { flex-direction: column; }\n⟦}⟧', p: [
    ['La condition', 'Des règles qui ne valent que parfois.'],
    ['Au maximum', 'Jusqu’à cette largeur.'],
    ['Le seuil', 'En dessous de 600 px : téléphone.'],
    ['Début du bloc', 'Les règles sont à l’intérieur.'],
    ['Fin du bloc', 'Deux accolades fermantes : la règle, puis @media.']],
    r: '@media enveloppe des règles complètes.' },
  'calcul-texte': { t: 'Texte ou calcul ?', c: 'console.log(⟦"4 + 1"⟧);\nconsole.log(⟦4 + 1⟧);', p: [
    ['Un texte', 'Entre guillemets : affiche 4 + 1.'],
    ['Un calcul', 'Sans guillemets : affiche 5.']],
    r: 'Les guillemets empêchent le calcul.' },
  'erreur-js': { t: 'Lire un message d’erreur', c: '⟦Ligne 7⟧ : ⟦ReferenceError⟧: ⟦prix⟧ ⟦is not defined⟧', p: [
    ['Où', 'Va à cette ligne, puis regarde juste avant.'],
    ['Quelle famille', 'SyntaxError, ReferenceError, TypeError.'],
    ['Qui', 'Le nom fautif.'],
    ['Quoi', 'Ce que JavaScript n’a pas pu faire.']],
    r: 'Le message dit où, quoi et qui : lis-le en entier.' },
  variable: { t: 'Une variable', c: '⟦const⟧ ⟦prixUnitaire⟧ ⟦=⟧ ⟦250⟧⟦;⟧', p: [
    ['Le mot-clé', 'const : ne change pas. let : pourra changer.'],
    ['Le nom', 'Clair, sans espace, ne commence pas par un chiffre.'],
    ['Affectation', 'Range à gauche ce qui est à droite.'],
    ['La valeur', 'Ce que la boîte contient.'],
    ['Fin', 'Point-virgule.']],
    r: 'Déclarer une fois, puis utiliser le même nom.' },
  portee: { t: 'Où un nom existe', c: '⟦const ville = "Parakou";⟧\nfunction saluer() {\n  ⟦const mot = "Salut";⟧\n  console.log(⟦mot, ville⟧);\n}\nconsole.log(⟦mot⟧);', p: [
    ['Nom global', 'Visible partout, après cette ligne.'],
    ['Nom local', 'N’existe que dans la fonction.'],
    ['Autorisé', 'Dedans, on voit les deux.'],
    ['Erreur', 'Dehors, mot n’existe pas : « is not defined ».']],
    r: 'Un nom naît avec { et meurt avec }.' },
  gabarit: { t: 'Un texte à trous', c: '⟦`⟧Salut ⟦${prenom}⟧, tu as ⟦${age + 1}⟧ ans⟦`⟧', p: [
    ['Accent grave', 'Pas une apostrophe : c’est lui qui permet les trous.'],
    ['Un trou', '${ } affiche la valeur de la variable.'],
    ['Un calcul', 'On peut calculer dans le trou.'],
    ['Fin du texte', 'Le même accent grave.']],
    r: 'Pour ${ }, il faut des accents graves `…`.' },
  types: { t: 'Les types de base', c: '⟦"25"⟧  ⟦25⟧  ⟦true⟧  ⟦undefined⟧', p: [
    ['string', 'Un texte : entre guillemets.'],
    ['number', 'Un nombre : sans guillemets.'],
    ['boolean', 'Vrai ou faux.'],
    ['undefined', 'Aucune valeur donnée.']],
    r: '"2" + 2 donne "22" : le texte colle au lieu d’additionner.' },
  conversion: { t: 'Convertir avant de calculer', c: 'const n = ⟦Number(⟧⟦champ.value⟧⟦)⟧ ⟦+ 1⟧;', p: [
    ['Convertir', 'Transforme un texte en nombre.'],
    ['La saisie', 'Toujours un texte, même si on tape 5.'],
    ['Fermeture', 'La conversion est finie.'],
    ['Le calcul', 'Maintenant il additionne vraiment.']],
    r: 'Ce qui vient d’un champ est un texte.' },
  selection: { t: 'Trouver un élément', c: 'const titre = ⟦document⟧⟦.getElementById⟧(⟦"titre"⟧);', p: [
    ['La page', 'Tout le contenu affiché.'],
    ['La recherche', 'Majuscules exactes : getElementById.'],
    ['L’identifiant', 'Le même que id="titre" dans le HTML, sans #.']],
    r: 'id introuvable = null, et null n’a aucune propriété.' },
  textcontent: { t: 'Lire et écrire dans la page', c: '⟦sortie⟧⟦.textContent⟧ = ⟦saisie⟧⟦.value⟧;', p: [
    ['L’élément', 'Déjà trouvé avec getElementById.'],
    ['Son texte', 'textContent affiche sans interpréter les balises.'],
    ['Le champ', 'Un input.'],
    ['Sa saisie', 'value : ce que la personne a tapé.']],
    r: 'textContent pour afficher, value pour lire un champ.' },
  calcul: { t: 'Un calcul', c: 'const total = ⟦prix⟧ ⟦*⟧ ⟦quantite⟧ ⟦+⟧ ⟦frais⟧;', p: [
    ['Première valeur', 'Une variable déjà déclarée.'],
    ['Multiplier', 'Passe avant l’addition.'],
    ['Deuxième valeur', 'Multipliée d’abord.'],
    ['Additionner', 'Après la multiplication.'],
    ['Dernière valeur', 'Ajoutée au résultat.']],
    r: '* et / avant + et - : sinon, des parenthèses.' },
  operateurs: { t: 'Division et reste', c: '⟦17 / 5⟧   ⟦17 % 5⟧   ⟦Math.round(3.4)⟧', p: [
    ['Division', 'Donne 3.4.'],
    ['Reste', 'Donne 2 : ce qui reste après 3 fois 5.'],
    ['Arrondi', 'Donne 3.']],
    r: 'x % 2 vaut 0 quand x est pair.' },
  condition: { t: 'Une condition', c: '⟦if⟧ (⟦note >= 16⟧) {\n  mention = "Très bien";\n} ⟦else if⟧ (⟦note >= 10⟧) {\n  mention = "Admis";\n} ⟦else⟧ {\n  mention = "À revoir";\n}', p: [
    ['Si', 'Premier test.'],
    ['La question', 'Vraie ou fausse, entre parenthèses.'],
    ['Sinon si', 'Testé seulement si le premier est faux.'],
    ['Autre question', 'Le plus exigeant d’abord, puis le reste.'],
    ['Sinon', 'Tous les autres cas : pas de question ici.']],
    r: 'Un seul bloc s’exécute, de haut en bas.' },
  comparaison: { t: 'Comparer et combiner', c: '⟦age >= 18⟧ ⟦&&⟧ ⟦ville === "Cotonou"⟧', p: [
    ['Première question', '>= : supérieur ou égal.'],
    ['ET', 'Les deux doivent être vraies. || veut dire OU.'],
    ['Égalité', '=== compare. Un seul = range une valeur.']],
    r: '= range, === compare.' },
  'boucle-for': { t: 'La boucle for', c: '⟦for⟧ (⟦let i = 1⟧; ⟦i <= 5⟧; ⟦i++⟧) ⟦{⟧\n  console.log(i);\n⟦}⟧', p: [
    ['Répéter', 'Le mot-clé.'],
    ['Départ', 'Une seule fois, au début.'],
    ['Continuer tant que', 'Testé avant chaque tour.'],
    ['Avancer', 'Après chaque tour : ajoute 1.'],
    ['Début du tour', 'Ce qui est répété commence.'],
    ['Fin du tour', 'Retour au test.']],
    r: 'départ ; condition ; avancer : avec des points-virgules.' },
  'boucle-while': { t: 'La boucle while', c: 'let stock = 3;\n⟦while⟧ (⟦stock > 0⟧) {\n  ⟦stock = stock - 1⟧;\n}', p: [
    ['Tant que', 'Le mot-clé.'],
    ['La condition', 'Doit finir par devenir fausse.'],
    ['Le changement', 'Sans lui, la boucle ne s’arrête jamais.']],
    r: 'Dans un while, quelque chose doit changer.' },
  fonction: { t: 'Une fonction', c: '⟦function⟧ ⟦aire⟧(⟦largeur, hauteur⟧) {\n  ⟦return⟧ largeur * hauteur;\n}\nconst s = ⟦aire(4, 3)⟧;', p: [
    ['Déclaration', 'On prépare la recette.'],
    ['Nom', 'Un verbe ou ce qu’elle calcule.'],
    ['Paramètres', 'Les ingrédients attendus.'],
    ['Retour', 'Le résultat rendu, et la fonction s’arrête.'],
    ['Appel', 'C’est là que le code s’exécute, avec les vraies valeurs.']],
    r: 'Déclarer ne fait rien : il faut appeler avec ().' },
  parametres: { t: 'Paramètre, argument, retour', c: 'function prixTTC(prix, ⟦taux = 0.18⟧) {\n  return prix * (1 + taux);\n}\nconst t = prixTTC(⟦1000⟧);\n⟦console.log(t)⟧;', p: [
    ['Valeur par défaut', 'Utilisée si on ne donne rien.'],
    ['Argument', 'La valeur donnée à l’appel.'],
    ['Afficher', 'return rend, console.log montre : deux choses.']],
    r: 'Sans return, la fonction rend undefined.' },
  'tableau-js': { t: 'Un tableau (liste)', c: 'const fruits = ⟦[⟧⟦"mangue"⟧, "ananas"⟦]⟧;\nfruits⟦.push("papaye")⟧;\nfruits⟦[0]⟧;', p: [
    ['Début', 'Crochet ouvrant.'],
    ['Un élément', 'Séparés par des virgules.'],
    ['Fin', 'Crochet fermant.'],
    ['Ajouter', 'À la fin de la liste.'],
    ['Lire', 'Le premier porte le numéro 0.']],
    r: 'On compte à partir de 0.' },
  objet: { t: 'Un objet', c: 'const livre = ⟦{⟧ ⟦titre⟧: ⟦"Le Code"⟧⟦,⟧ pages: 120 ⟦}⟧;\nlivre⟦.titre⟧;', p: [
    ['Début', 'Accolade ouvrante.'],
    ['La clé', 'Le nom de l’information.'],
    ['La valeur', 'Après les deux-points.'],
    ['Virgule', 'Entre deux informations, pas de point-virgule.'],
    ['Fin', 'Accolade fermante.'],
    ['Lire', 'objet.clé.']],
    r: '{ clé: valeur, clé: valeur }' },
  json: { t: 'Du JSON', c: '⟦\'⟧{⟦"nom"⟧: "riz", ⟦"prix"⟧: ⟦500⟧}⟦\'⟧\n⟦JSON.parse(texte)⟧', p: [
    ['Un texte', 'Le JSON voyage sous forme de texte.'],
    ['Clé', 'Toujours entre guillemets doubles.'],
    ['Autre clé', 'Une virgule entre les deux, pas après la dernière.'],
    ['Nombre', 'Sans guillemets.'],
    ['Fin du texte', 'La chaîne se referme.'],
    ['Lire', 'parse : texte → objet. stringify : objet → texte.']],
    r: 'parse pour lire, stringify pour enregistrer.' },
  'creer-element': { t: 'Ajouter un élément à la page', c: 'const li = ⟦document.createElement("li")⟧;\nli⟦.textContent = nom⟧;\n⟦liste⟧⟦.append(li)⟧;', p: [
    ['Fabriquer', 'L’élément existe, mais on ne le voit pas encore.'],
    ['Remplir', 'Son texte, sans risque.'],
    ['Le parent', 'Là où on veut le mettre.'],
    ['Accrocher', 'Seulement maintenant il apparaît.']],
    r: 'Créer, remplir, accrocher.' },
  evenement: { t: 'Réagir à un clic', c: '⟦bouton⟧.⟦addEventListener⟧(⟦"click"⟧, ⟦() => {⟧\n  message.textContent = "Merci";\n⟦});⟧', p: [
    ['Qui écoute', 'L’élément trouvé avant.'],
    ['Écouter', 'Orthographe exacte : addEventListener.'],
    ['Quel événement', 'click, input, submit, sans « on ».'],
    ['Que faire', 'La fonction lancée à chaque fois.'],
    ['Tout fermer', 'L’accolade, puis la parenthèse, puis ;']],
    r: 'élément.addEventListener("quoi", que faire);' },
  'formulaire-js': { t: 'Intercepter un envoi', c: 'formulaire.addEventListener(⟦"submit"⟧, ⟦event⟧ => {\n  ⟦event.preventDefault()⟧;\n  const v = champ.value⟦.trim()⟧;\n  if (⟦!v⟧) { erreur.textContent = "Écris quelque chose."; return; }\n});', p: [
    ['L’envoi', 'Marche au clic et avec la touche Entrée.'],
    ['L’événement', 'Ce qui vient de se passer.'],
    ['Bloquer', 'La page ne se recharge pas.'],
    ['Nettoyer', 'Retire les espaces autour.'],
    ['Refuser le vide', 'Avec un message clair.']],
    r: 'submit, preventDefault, trim, vérifier.' },
  decouper: { t: 'Découper avant de coder', g: 'couches', p: [
    ['Entrées', 'Ce que la personne donne.', 'saisie'],
    ['Traitement', 'Le calcul, dans une fonction.', 'calculer()'],
    ['Sorties', 'Ce qu’on affiche.', 'textContent'],
    ['Cas limites', 'Vide, zéro, texte à la place d’un nombre.', 'if']],
    r: 'Entrée, traitement, sortie, puis les cas limites.' },
  parentheses: { t: 'Les paires qui se ferment', c: 'afficher⟦(⟧somme⟦([⟧2, 3⟦])⟧⟦)⟧⟦;⟧', p: [
    ['Ouvre la 1re', 'Appel extérieur.'],
    ['Ouvre la 2e', 'Appel intérieur, avec un tableau.'],
    ['Ferme dans l’ordre', 'D’abord ], puis ).'],
    ['Ferme la 1re', 'La première ouverte se ferme en dernier.'],
    ['Fin', 'Point-virgule.']],
    r: 'Quand j’ouvre ( [ {, je ferme tout de suite, puis je remplis.' },
  'py-print': { t: 'Afficher en Python', c: '⟦print⟧⟦(⟧⟦"Total :"⟧⟦,⟧ ⟦3 * 4⟧⟦)⟧', p: [
    ['La fonction', 'En minuscules.'],
    ['Ouvrir', 'Parenthèse obligatoire.'],
    ['Un texte', 'Entre guillemets.'],
    ['Virgule', 'Sépare les choses à afficher.'],
    ['Un calcul', 'Python donne le résultat : 12.'],
    ['Fermer', 'Pas de point-virgule en Python.']],
    r: 'print( … ) : toujours les parenthèses.' },
  'py-script': { t: 'Un script Python', c: '⟦# prépare le reçu⟧\n⟦total⟧ = 1500\nprint(⟦total⟧)', p: [
    ['Commentaire', 'Après #, Python ignore.'],
    ['Variable', 'Pas de let ni const : le nom puis =.'],
    ['Utilisation', 'Le même nom, après sa création.']],
    r: 'Python lit de haut en bas : créer avant d’utiliser.' },
  'py-input': { t: 'Demander et répondre', c: 'ville = ⟦input(⟧⟦"Ta ville ? "⟧⟦)⟧\nprint(⟦f⟧"Belle ville, ⟦{ville}⟧")', p: [
    ['Demander', 'Attend ce que la personne tape.'],
    ['La question', 'Affichée avant la saisie.'],
    ['Fin', 'La réponse est toujours un texte.'],
    ['Le f', 'Placé avant les guillemets, il active les trous.'],
    ['Le trou', '{nom} affiche la valeur.']],
    r: 'Sans le f, Python affiche {ville} tel quel.' },
  'py-types': { t: 'Quatre types Python', c: 'produit = ⟦"savon"⟧\nstock = ⟦40⟧\nprix = ⟦2.5⟧\ndispo = ⟦True⟧', p: [
    ['str', 'Un texte, entre guillemets.'],
    ['int', 'Un entier.'],
    ['float', 'Un nombre à virgule, écrit avec un point.'],
    ['bool', 'True ou False, avec une majuscule.']],
    r: 'type(x) dit le type de x.' },
  'py-conversion': { t: 'Convertir en Python', c: 'montant = ⟦int(⟧texte_montant⟦)⟧\nprint(⟦round(⟧montant * 1.07, ⟦2⟧⟦)⟧)', p: [
    ['Convertir', 'int pour un entier, float pour un décimal.'],
    ['Fin', 'Sans conversion, on ne peut pas multiplier un texte par un décimal.'],
    ['Arrondir', 'round(valeur, chiffres).'],
    ['Précision', 'Deux chiffres après la virgule.'],
    ['Fermer', 'Autant de ) que de (.']],
    r: 'D’abord convertir, ensuite calculer.' },
  'py-if': { t: 'Une condition Python', c: '⟦if⟧ temperature > 30⟦:⟧\n⟦    ⟧print("Chaud")\n⟦elif⟧ temperature > 20:\n    print("Doux")\n⟦else⟧:\n    print("Frais")', p: [
    ['Si', 'Pas de parenthèses obligatoires.'],
    ['Deux-points', 'Annoncent le bloc : ne les oublie pas.'],
    ['Décalage', '4 espaces : c’est lui qui délimite le bloc.'],
    ['Sinon si', 'En un seul mot : elif.'],
    ['Sinon', 'Sans condition, avec :']],
    r: 'Deux-points, puis 4 espaces.' },
  'py-for': { t: 'Une boucle Python', c: 'cumul = ⟦0⟧\n⟦for⟧ k ⟦in⟧ ⟦range(1, 6)⟧⟦:⟧\n    cumul ⟦+=⟧ k', p: [
    ['Départ', 'La somme commence à 0, avant la boucle.'],
    ['Pour chaque', 'k prend chaque valeur.'],
    ['Dans', 'La suite à parcourir.'],
    ['La suite', '1, 2, 3, 4, 5 : la fin est exclue.'],
    ['Deux-points', 'Annoncent le bloc.'],
    ['Accumuler', 'Ajoute à la valeur, au lieu de la remplacer.']],
    r: 'range(a, b) s’arrête avant b.' },
  'py-def': { t: 'Une fonction Python', c: '⟦def⟧ ⟦surface⟧(longueur, ⟦largeur=1⟧)⟦:⟧\n    ⟦return⟧ longueur * largeur\nprint(⟦surface(5, 3)⟧)', p: [
    ['Définir', 'def, pas function.'],
    ['Nom', 'En minuscules, avec des _.'],
    ['Valeur par défaut', 'Utilisée si on ne la donne pas.'],
    ['Deux-points', 'Puis le corps décalé.'],
    ['Retour', 'Rend le résultat.'],
    ['Appel', 'Avec les parenthèses et les valeurs.']],
    r: 'def nom(…): puis return, décalé.' },
  'py-liste': { t: 'Une liste Python', c: 'prix = ⟦[100, 250]⟧\nprix⟦.append(50)⟧\nfor p ⟦in prix⟧:\n    print(p)\nmoyenne = ⟦sum(prix)⟧ / ⟦len(prix)⟧\npoint = ⟦(6.3, 2.4)⟧', p: [
    ['Liste', 'Entre crochets, modifiable.'],
    ['Ajouter', 'À la fin.'],
    ['Parcourir', 'Un élément à chaque tour.'],
    ['Somme', 'Le total.'],
    ['Longueur', 'Le nombre d’éléments.'],
    ['Tuple', 'Entre parenthèses, ne change pas.']],
    r: 'Indices de 0 à len - 1 : au-delà, IndexError.' },
  'py-dict': { t: 'Un dictionnaire', c: 'fiche = ⟦{⟧⟦"nom"⟧: ⟦"Awa"⟧, "age": 20⟦}⟧\nfiche⟦["ville"]⟧ = "Porto-Novo"\nfor cle, val in fiche⟦.items()⟧:\n    print(cle, val)', p: [
    ['Début', 'Accolade.'],
    ['Clé', 'Entre guillemets.'],
    ['Valeur', 'Après les deux-points.'],
    ['Fin', 'Accolade.'],
    ['Ajouter ou lire', 'La clé entre crochets.'],
    ['Paires', 'Donne la clé et la valeur ensemble.']],
    r: 'Une clé absente provoque KeyError.' },
  'py-chaine': { t: 'Nettoyer un texte', c: 'net = ⟦message⟧⟦.strip()⟧⟦.lower()⟧\nmots = net⟦.split()⟧\n⟦len(mots)⟧', p: [
    ['Le texte', 'La chaîne de départ.'],
    ['Espaces', 'Retire ceux du début et de la fin.'],
    ['Casse', 'lower, upper, title, capitalize.'],
    ['Découper', 'Une liste de mots.'],
    ['Compter', 'Combien de mots.']],
    r: 'Chaque méthode rend un nouveau texte : range-le.' },
  'py-fichier': { t: 'Écrire et relire un fichier', c: '⟦with⟧ ⟦open(⟧"liste.txt", ⟦"w"⟧) ⟦as f⟧:\n    f⟦.write("pain\\n")⟧\nwith open("liste.txt") as f:\n    print(f⟦.read()⟧)', p: [
    ['Avec', 'Ferme le fichier tout seul à la fin.'],
    ['Ouvrir', 'Le nom du fichier.'],
    ['Mode', '"w" écrit (et efface), "r" lit, "a" ajoute.'],
    ['Surnom', 'f représente le fichier.'],
    ['Écrire', '\\n passe à la ligne.'],
    ['Lire', 'Tout le contenu.']],
    r: '"w" efface tout : "a" pour ajouter.' },
  'py-try': { t: 'Rattraper une erreur', c: '⟦try⟧:\n    n = ⟦int(reponse)⟧\n⟦except ValueError⟧:\n    print(⟦"Écris un nombre."⟧)', p: [
    ['Essayer', 'Le code risqué, décalé.'],
    ['Le risque', 'int("abc") échoue.'],
    ['Rattraper', 'Nomme l’erreur attendue.'],
    ['Expliquer', 'Un message utile pour la personne.']],
    r: 'try, except + le nom de l’erreur, un message clair.' },
  'py-traceback': { t: 'Lire une erreur Python', c: '⟦Traceback (most recent call last):⟧\n  File "main.py", ⟦line 4⟧\n    ⟦print(totale)⟧\n⟦NameError⟧: ⟦name \'totale\' is not defined⟧', p: [
    ['Le chemin', 'Le trajet jusqu’à l’erreur.'],
    ['La ligne', 'Va voir cette ligne.'],
    ['Le code', 'La ligne fautive.'],
    ['Le type', 'La famille d’erreur.'],
    ['La cause', 'La dernière ligne est la plus utile.']],
    r: 'Une erreur Python se lit de bas en haut.' },
  'sql-table': { t: 'Une table', g: 'couches', p: [
    ['Table', 'Un sujet : ici des produits.', 'produits'],
    ['Colonnes', 'Les informations, avec leur type.', 'id | nom | prix'],
    ['Ligne', 'Un produit précis.', '1 | riz | 500'],
    ['Autre ligne', 'Un autre produit.', '2 | huile | 1500']],
    r: 'Table = sujet, colonne = information, ligne = un cas.' },
  'sql-select': { t: 'Lire avec SELECT', c: '⟦SELECT⟧ ⟦nom, prix⟧ ⟦FROM⟧ ⟦produits⟧⟦;⟧', p: [
    ['Choisir', 'La demande de lecture.'],
    ['Quoi', 'Les colonnes, séparées par des virgules. * = toutes.'],
    ['D’où', 'FROM, pas FORM.'],
    ['La table', 'Son nom exact.'],
    ['Fin', 'Point-virgule entre deux requêtes.']],
    r: 'SELECT quoi FROM où ; (DISTINCT enlève les doublons).' },
  'sql-create': { t: 'Créer une table', c: '⟦CREATE TABLE⟧ produits⟦(⟧\n  id INTEGER ⟦PRIMARY KEY⟧,\n  nom ⟦TEXT⟧ ⟦NOT NULL⟧⟦,⟧\n  prix INTEGER\n⟦)⟧;', p: [
    ['Créer', 'Une nouvelle table.'],
    ['Ouvrir', 'La liste des colonnes.'],
    ['Clé primaire', 'Le numéro unique de chaque ligne.'],
    ['Type', 'TEXT, INTEGER, REAL.'],
    ['Obligatoire', 'Refuse une case vide.'],
    ['Virgule', 'Entre les colonnes, pas après la dernière.'],
    ['Fermer', 'Puis le point-virgule.']],
    r: 'Une virgule entre les colonnes, aucune à la fin.' },
  'sql-insert': { t: 'Ajouter des lignes', c: '⟦INSERT INTO⟧ produits ⟦(nom, prix)⟧\n⟦VALUES⟧ (⟦\'riz\'⟧, ⟦500⟧), (\'sel\', 100);', p: [
    ['Ajouter', 'Dans quelle table.'],
    ['Colonnes', 'Dans quel ordre on donne les valeurs.'],
    ['Valeurs', 'Une parenthèse par ligne.'],
    ['Texte', 'Entre apostrophes.'],
    ['Nombre', 'Sans apostrophes.']],
    r: 'Autant de valeurs que de colonnes, dans le même ordre.' },
  'sql-where': { t: 'Filtrer avec WHERE', c: 'SELECT * FROM produits ⟦WHERE⟧ ⟦prix⟧ ⟦>⟧ ⟦300⟧;', p: [
    ['Seulement si', 'Placé après FROM.'],
    ['La colonne', 'Ce qu’on teste.'],
    ['La comparaison', '=, <, >, <=, >=, <>.'],
    ['La valeur', 'Un texte irait entre apostrophes.']],
    r: 'En SQL, l’égalité s’écrit avec un seul =.' },
  'sql-order': { t: 'Trier et limiter', c: 'SELECT nom FROM produits ⟦ORDER BY⟧ prix ⟦DESC⟧ ⟦LIMIT 3⟧;', p: [
    ['Trier', 'Après FROM et WHERE.'],
    ['Sens', 'DESC : du plus grand au plus petit. ASC : l’inverse.'],
    ['Limiter', 'Toujours à la fin.']],
    r: 'FROM, WHERE, ORDER BY, LIMIT : cet ordre.' },
  'sql-update': { t: 'Modifier et supprimer', c: '⟦UPDATE⟧ produits ⟦SET⟧ prix = 600 ⟦WHERE⟧ nom = \'riz\';\n⟦DELETE FROM⟧ produits ⟦WHERE⟧ prix < 50;', p: [
    ['Modifier', 'Quelle table.'],
    ['Nouvelle valeur', 'colonne = valeur.'],
    ['Quelles lignes', 'Sans lui, TOUTES les lignes changent.'],
    ['Supprimer', 'Des lignes entières.'],
    ['Quelles lignes', 'Sans lui, la table est vidée.']],
    r: 'Jamais de UPDATE ou DELETE sans WHERE.' },
  'sql-cles': { t: 'Relier deux tables', g: 'couches', p: [
    ['Table « un »', 'Chaque fournisseur a un numéro unique.', 'fournisseurs(id PRIMARY KEY, nom)'],
    ['Le lien', 'La colonne qui désigne une ligne de l’autre table.', 'fournisseur_id REFERENCES fournisseurs'],
    ['Table « plusieurs »', 'Chaque produit a un fournisseur.', 'produits(id, nom, fournisseur_id)']],
    r: 'La clé étrangère se met du côté « plusieurs ».' },
  'sql-join': { t: 'Une jointure', c: 'SELECT ⟦produits.nom⟧, fournisseurs.nom\nFROM produits\n⟦JOIN⟧ fournisseurs\n⟦ON⟧ ⟦fournisseurs.id⟧ = ⟦produits.fournisseur_id⟧;', p: [
    ['table.colonne', 'Précise de quelle table vient la colonne.'],
    ['Coller', 'La deuxième table.'],
    ['Condition', 'Comment les lignes se correspondent.'],
    ['Clé primaire', 'Le numéro dans la première.'],
    ['Clé étrangère', 'Le même numéro, dans l’autre.']],
    r: 'Pas de JOIN sans ON.' },
  'sql-group': { t: 'Grouper et compter', c: 'SELECT ville, ⟦COUNT(*)⟧, ⟦SUM(montant)⟧\nFROM ventes\n⟦GROUP BY⟧ ville\n⟦ORDER BY⟧ SUM(montant) DESC;', p: [
    ['Compter', 'Le nombre de lignes du groupe.'],
    ['Additionner', 'Le total du groupe.'],
    ['Faire les paquets', 'Un résultat par ville.'],
    ['Classer', 'Après le groupement.']],
    r: 'Ce qui n’est pas calculé va dans GROUP BY.' },
  'app-idee': { t: 'Cadrer une application', g: 'couches', p: [
    ['Problème', 'La difficulté réelle, en une ou deux phrases.', 'Problème :'],
    ['Utilisateurs', 'Qui la vit, précisément.', 'Utilisateurs :'],
    ['Solution', 'Ce que ton application change.', 'Solution :'],
    ['Limites', 'Ce que tu ne feras pas dans cette version.', 'Hors périmètre :']],
    r: 'Un problème, des personnes, une réponse, des limites.' },
  cahier: { t: 'Un cahier des charges', g: 'couches', p: [
    ['Objectif', 'Ce qui doit être réussi à la fin.', 'Objectif :'],
    ['Public', 'Pour qui, avec quel téléphone.', 'Public :'],
    ['Contraintes', 'Temps, réseau, budget, langue.', 'Contraintes :'],
    ['Écrans', 'Un par tiret, avec ce qu’on y fait.', '- Écran …']],
    r: 'Écrit avant le code : il évite de tout refaire.' },
  taches: { t: 'Une liste de tâches', c: 'Priorité : ⟦la saisie d’abord⟧\n⟦- [ ]⟧ ⟦Créer le champ « prix »⟧\n- [⟦x⟧] Dessiner l’écran', p: [
    ['Priorité', 'Ce qui passe en premier.'],
    ['Case vide', 'À faire.'],
    ['Tâche', 'Petite, précise, avec un verbe.'],
    ['Case cochée', 'Terminée et vérifiée.']],
    r: 'Une tâche se fait en une séance, sinon découpe.' },
  stockage: { t: 'Garder des données', c: '⟦localStorage.setItem⟧("panier", ⟦JSON.stringify(panier)⟧);\n⟦try⟧ {\n  panier = JSON.parse(⟦localStorage.getItem("panier")⟧) ⟦|| []⟧;\n} ⟦catch⟧ { panier = []; }', p: [
    ['Enregistrer', 'Sous un nom.'],
    ['En texte', 'Le stockage ne garde que du texte.'],
    ['Essayer', 'Les données peuvent être abîmées.'],
    ['Relire', 'Avec le même nom.'],
    ['Valeur de secours', 'La première fois, il n’y a rien.'],
    ['Rattraper', 'La page continue de marcher.']],
    r: 'stringify pour ranger, parse pour reprendre, try pour survivre.' },
  fetch: { t: 'Demander des données', c: '⟦try⟧ {\n  const rep = ⟦await⟧ ⟦fetch(adresse)⟧;\n  if (⟦!rep.ok⟧) throw new Error("Refusé");\n  const infos = await ⟦rep.json()⟧;\n} ⟦catch⟧ (e) { message.textContent = "Réseau indisponible."; }', p: [
    ['Essayer', 'Le réseau peut tomber.'],
    ['Attendre', 'Dans une fonction async.'],
    ['La demande', 'Envoie la requête.'],
    ['Vérifier', 'Une réponse n’est pas forcément bonne.'],
    ['Lire', 'Transforme le JSON en objet.'],
    ['Échec', 'Toujours un message pour la personne.']],
    r: 'await, vérifier ok, lire, prévoir la panne.' },
  separer: { t: 'Séparer les rôles', g: 'couches', p: [
    ['Affichage', 'Met la page à jour avec le résultat reçu.', 'afficher(total)'],
    ['Logique', 'Calcule et retourne. Ne touche pas à la page.', 'calculer(articles)'],
    ['Données', 'La matière première.', 'const articles = [ … ]']],
    r: 'Une fonction calcule, une autre affiche.' },
  securite: { t: 'Traiter une saisie sans danger', c: 'const texte = champ.value⟦.trim()⟧⟦.slice(0, 200)⟧;\nsortie⟦.textContent⟧ = texte;\n⟦// jamais : sortie.innerHTML = texte⟧', p: [
    ['Nettoyer', 'Retire les espaces inutiles.'],
    ['Limiter', 'Pas de texte sans fin.'],
    ['Afficher en texte', 'Les balises tapées restent des caractères.'],
    ['Le piège', 'innerHTML exécuterait le code d’un inconnu.']],
    r: 'Ce que tape une personne n’est jamais sûr.' },
  test: { t: 'Un test', c: '⟦console.assert(⟧⟦double(4)⟧ ⟦=== 8⟧, ⟦"double de 4"⟧);', p: [
    ['Affirmer', 'Ne dit rien si c’est vrai.'],
    ['Essayer', 'La fonction avec une valeur connue.'],
    ['Attendu', 'Le bon résultat.'],
    ['Message', 'Affiché seulement si c’est faux.']],
    r: 'Teste le cas normal et le cas limite (0, vide).' },
  'git-commit': { t: 'Enregistrer avec Git', c: '⟦git init⟧\n⟦git status⟧\n⟦git add .⟧\n⟦git commit -m "Ajoute la page d’accueil"⟧\n⟦git log⟧', p: [
    ['Démarrer', 'Une seule fois par projet.'],
    ['Regarder', 'Ce qui a changé.'],
    ['Préparer', 'Choisir ce qui part.'],
    ['Enregistrer', 'Avec un message qui explique.'],
    ['Historique', 'Tous les enregistrements.']],
    r: 'add prépare, commit enregistre.' },
  'git-branche': { t: 'Travailler sur une branche', c: '⟦git switch -c panier⟧\ngit add . && git commit -m "Ajoute le panier"\n⟦git switch main⟧\n⟦git merge panier⟧', p: [
    ['Créer et y aller', 'Une copie de travail à part.'],
    ['Revenir', 'Sur la branche principale.'],
    ['Fusionner', 'Ramène le travail dans main.']],
    r: 'Je fusionne depuis la branche qui reçoit.' },
  refactor: { t: 'Ne plus se répéter', c: '⟦const notes = [8, 12, 15];⟧\n⟦const sur100 = n => n * 5;⟧\nfor (⟦const n of notes⟧) console.log(sur100(n));', p: [
    ['Les données ensemble', 'Un tableau au lieu de trois variables.'],
    ['Le calcul une fois', 'Une fonction.'],
    ['La répétition', 'Une boucle.']],
    r: 'Copié trois fois = il manque une fonction ou une boucle.' },
  readme: { t: 'Un README', c: '⟦# Carnet de ventes⟧\n⟦## Installation⟧\nOuvre index.html dans un navigateur.\n⟦## Utilisation⟧\nAjoute une vente puis valide.\n⟦- [x]⟧ Testé sur téléphone', p: [
    ['Titre', 'Le nom du projet.'],
    ['Installer', 'Comment le lancer.'],
    ['Utiliser', 'Ce qu’on peut faire.'],
    ['Vérifié', 'Ce que tu as réellement testé.']],
    r: 'Quelqu’un d’autre doit réussir sans toi.' },
  besoin: { t: 'Un besoin fonctionnel', c: '⟦En tant que⟧ ⟦vendeuse⟧, ⟦je veux⟧ ⟦voir le total du jour⟧', p: [
    ['Formule', 'Commence le besoin.'],
    ['Qui', 'Une personne précise.'],
    ['Volonté', 'Ce qui est attendu.'],
    ['Action', 'Vérifiable : on peut dire oui ou non.']],
    r: 'Qui veut quoi, et comment le vérifier.' },
  maquette: { t: 'Dessiner un écran', g: 'couches', p: [
    ['Titre de l’écran', 'On sait où l’on est.', 'Écran : Accueil'],
    ['Contenu', 'Ce qu’on lit.', '- liste des ventes'],
    ['Saisie', 'Ce qu’on remplit.', '- champ montant'],
    ['Action', 'Le bouton principal.', '- bouton Ajouter']],
    r: 'Un écran, un but principal.' },
  'erreur-throw': { t: 'Lever et rattraper', c: 'function retirer(solde, m) {\n  if (m > solde) ⟦throw⟧ ⟦new Error("Solde insuffisant")⟧;\n  return solde - m;\n}\n⟦try⟧ { retirer(500, 900); }\n⟦catch⟧ (e) { message.textContent = ⟦e.message⟧; }', p: [
    ['Lever', 'Arrête tout ici.'],
    ['L’erreur', 'Avec une phrase compréhensible.'],
    ['Essayer', 'Le code qui peut échouer.'],
    ['Rattraper', 'La page ne plante pas.'],
    ['Montrer', 'La phrase arrive jusqu’à la personne.']],
    r: 'throw signale, catch explique.' },
  recherche: { t: 'Chercher pendant la frappe', c: 'champ.addEventListener(⟦"input"⟧, () => {\n  const mot = champ.value⟦.toLowerCase()⟧;\n  const vus = produits⟦.filter⟧(p => p.nom.toLowerCase()⟦.includes(mot)⟧);\n  ⟦afficher(vus)⟧;\n});', p: [
    ['À chaque frappe', 'input, pas submit.'],
    ['Sans majuscules', 'On compare tout en minuscules.'],
    ['Trier sur le volet', 'Garde les éléments qui répondent oui.'],
    ['Contient', 'Vrai si le mot est dedans.'],
    ['Montrer', 'Redessine la liste.']],
    r: 'filter garde, includes cherche.' },
  bilan: { t: 'Raconter son projet', g: 'couches', p: [
    ['Problème', 'Pourquoi ce projet.', 'Problème :'],
    ['Solution', 'Ce que tu as construit.', 'Solution :'],
    ['Technologies', 'Avec quoi.', 'Technologies :'],
    ['Difficultés', 'Ce qui t’a bloqué et comment tu as fait.', 'Difficultés :'],
    ['Suite', 'Ce que tu ferais ensuite.', 'Prochaines étapes :']],
    r: 'Une difficulté bien racontée vaut un long discours.' },
};

// Les planches de chaque jour. Pour les jours 1 à 30, « 2:nom » place la planche dans la 3e partie du cours.
const JOURS_ANATOMIES = {
  1: ['1:page', '2:element'], 2: ['0:trois-langages', '2:console'], 3: ['0:dossier', '3:relier'], 4: ['0:arbre', '2:attribut'],
  5: ['0:titres', '2:lien'], 6: ['0:image', '1:chemins'], 7: ['0:liste', '1:tableau'], 8: ['0:formulaire'], 9: ['0:semantique', '1:accessibilite'],
  10: ['1:debogage'], 11: ['0:regle-css', '1:selecteurs'], 12: ['0:couleur', '3:variable-css'], 13: ['0:boite', '2:raccourci'], 14: ['0:flex', '1:grid'],
  15: ['1:media'], 16: ['1:calcul-texte', '2:erreur-js'], 17: ['0:variable', '2:gabarit'], 18: ['0:types', '2:conversion'], 19: ['0:selection', '1:textcontent'],
  20: ['0:operateurs', '2:calcul'], 21: ['0:condition'], 22: ['0:comparaison'], 23: ['0:boucle-for', '1:boucle-while'], 24: ['0:fonction', '2:portee'],
  25: ['1:parametres'], 26: ['0:tableau-js'], 27: ['0:objet', '2:json'], 28: ['1:creer-element'], 29: ['0:evenement', '1:formulaire-js'], 30: ['0:decouper', '2:debogage'],
  31: ['py-print'], 32: ['py-script'], 33: ['py-input'], 34: ['py-types'], 35: ['py-conversion'], 36: ['py-if'], 37: ['py-for'], 38: ['py-def'],
  39: ['py-liste'], 40: ['py-dict'], 41: ['py-chaine'], 42: ['py-fichier'], 43: ['py-try'], 44: ['py-traceback', 'debogage'], 45: ['py-dict', 'py-def'],
  46: ['sql-table', 'sql-select'], 47: ['sql-table', 'sql-select'], 48: ['sql-create'], 49: ['sql-insert'], 50: ['sql-select'], 51: ['sql-where'],
  52: ['sql-order'], 53: ['sql-update'], 54: ['sql-cles', 'sql-create'], 55: ['sql-cles', 'sql-insert'], 56: ['sql-join'], 57: ['sql-group'], 58: ['sql-cles', 'sql-join'],
  59: ['app-idee'], 60: ['cahier'], 61: ['taches'], 62: ['formulaire-js'], 63: ['stockage'], 64: ['fetch'], 65: ['json'], 66: ['separer'], 67: ['securite'],
  68: ['test'], 69: ['git-commit'], 70: ['git-branche'], 71: ['accessibilite', 'media'], 72: ['erreur-js', 'debogage'], 73: ['creer-element', 'stockage'],
  74: ['refactor'], 75: ['readme'], 76: ['app-idee'], 77: ['besoin'], 78: ['maquette'], 79: ['semantique'], 80: ['variable-css', 'flex'], 81: ['formulaire'],
  82: ['evenement', 'creer-element'], 83: ['formulaire-js', 'securite'], 84: ['objet', 'tableau-js'], 85: ['stockage'], 86: ['erreur-throw'], 87: ['recherche'],
  88: ['test', 'securite'], 89: ['readme'], 90: ['bilan'],
};

/* ---------- dessin des planches ---------- */
const Anatomie = (() => {
  const net = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function code(a) {
    let n = 0;
    return a.c.split(/(⟦[\s\S]*?⟧)/).map(bout => {
      if (!bout.startsWith('⟦')) return net(bout);
      n++;
      return `<span class="seg" data-i="${n}" data-n="${n}">${net(bout.slice(1, -1))}</span>`;
    }).join('');
  }
  const roles = a => `<ol class="roles">${a.p.map(([nom, role], i) => `<li data-i="${i + 1}"><b>${i + 1}</b><span class="terme">${net(nom)}</span><span class="role">${net(role)}</span></li>`).join('')}</ol>`;

  function planche(a) {
    if (a.g === 'couches') {
      return `<ol class="couches">${a.p.map(([nom, role, texte], i) => `<li data-i="${i + 1}" style="--rang:${i}"><code class="plaque">${net(texte)}</code><div class="note"><span class="terme">${net(nom)}</span><span class="role">${net(role)}</span></div></li>`).join('')}</ol>`;
    }
    if (a.g === 'boite') {
      const dedans = a.p.slice().reverse().reduce((html, [nom], i) => `<div class="niveau-boite n${a.p.length - i}"><span class="terme">${net(nom)}</span>${html}</div>`, '');
      return `<div class="boites">${dedans}</div>${roles(a)}`;
    }
    return `<div class="planche${a.c.includes('\n') ? ' compacte bloc-code' : ''}">
      <div class="zone haut" aria-hidden="true"></div><code class="spec">${code(a)}</code><div class="zone bas" aria-hidden="true"></div>
      <svg class="fils" aria-hidden="true"></svg></div>${roles(a)}`;
  }

  // Une planche complète. numero : « FIG_001 » ; titre remplaçable.
  function figure(cle, numero = 1) {
    if (!Object.hasOwn(ANATOMIES, cle)) return '';
    const a = ANATOMIES[cle];
    return `<figure class="anatomie">
      <figcaption><span class="fig">FIG_${String(numero).padStart(3, '0')}</span><b>Anatomie : ${net(a.t)}</b></figcaption>
      ${planche(a)}
      <p class="retenir"><b>À retenir</b> ${net(a.r)}</p>
    </figure>`;
  }

  // Les fils relient chaque étiquette à sa pièce. Sans assez de place, on garde les numéros.
  function tracer(boite) {
    if (boite.classList.contains('bloc-code') || !boite.clientWidth) return;
    const spec = boite.querySelector('.spec'), haut = boite.querySelector('.haut'), bas = boite.querySelector('.bas'), svg = boite.querySelector('.fils');
    const segs = [...spec.querySelectorAll('.seg')];
    boite.classList.remove('compacte');
    haut.textContent = bas.textContent = svg.textContent = '';
    haut.style.height = bas.style.height = '';
    const compacter = () => { boite.classList.add('compacte'); haut.textContent = bas.textContent = ''; haut.style.height = bas.style.height = ''; };
    const largeur = haut.clientWidth;
    if (largeur < 500 || spec.getClientRects().length === 0 || spec.scrollWidth > spec.clientWidth + 1) return compacter();
    const noms = [...boite.parentElement.querySelectorAll('.roles .terme')].map(e => e.textContent);
    const zones = [[haut, []], [bas, []]];
    segs.forEach((seg, i) => {
      const e = document.createElement('span');
      e.className = 'etiq';
      e.dataset.i = i + 1;
      e.textContent = noms[i];
      zones[i % 2][0].append(e);
      zones[i % 2][1].push({ seg, e });
    });
    for (const [zone, liste] of zones) {
      const ecart = 10, gauche = zone.getBoundingClientRect().left;
      let fin = -ecart;
      for (const x of liste) {
        const r = x.seg.getBoundingClientRect();
        x.l = x.e.offsetWidth;
        x.x = Math.max(fin + ecart, Math.min(largeur - x.l, r.left + r.width / 2 - gauche - x.l / 2), 0);
        fin = x.x + x.l;
      }
      // On repousse vers la gauche ce qui dépasse à droite.
      let limite = largeur;
      for (let k = liste.length - 1; k >= 0; k--) { liste[k].x = Math.min(liste[k].x, limite - liste[k].l); limite = liste[k].x - ecart; }
      if (liste.length && liste[0].x < 0) return compacter();
      for (const x of liste) x.e.style.left = x.x + 'px';
      zone.style.height = Math.max(0, ...liste.map(x => x.e.offsetHeight)) + 'px';
    }
    const cadre = boite.getBoundingClientRect(), ns = 'http://www.w3.org/2000/svg';
    zones.forEach(([, liste], rang) => liste.forEach(({ seg, e }) => {
      const s = seg.getBoundingClientRect(), t = e.getBoundingClientRect(), dessus = rang === 0;
      const x1 = s.left + s.width / 2 - cadre.left, y1 = (dessus ? s.top : s.bottom) - cadre.top;
      const x2 = t.left + t.width / 2 - cadre.left, y2 = (dessus ? t.bottom : t.top) - cadre.top;
      const trait = document.createElementNS(ns, 'path'), point = document.createElementNS(ns, 'circle');
      trait.setAttribute('d', `M${x1} ${y1} L${x1} ${y1 + (dessus ? -7 : 7)} L${x2} ${y2}`);
      point.setAttribute('cx', x1); point.setAttribute('cy', y1); point.setAttribute('r', 2.6);
      trait.dataset.i = point.dataset.i = e.dataset.i;
      svg.append(trait, point);
    }));
  }

  // À appeler après avoir inséré des planches dans la page.
  const largeurs = new WeakMap();
  const guetteur = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(entrees => {
    for (const { target } of entrees) {
      if (largeurs.get(target) === target.clientWidth) continue;
      largeurs.set(target, target.clientWidth);
      requestAnimationFrame(() => tracer(target));
    }
  });
  function brancher(racine) {
    for (const b of racine.querySelectorAll('.planche')) {
      tracer(b);
      largeurs.set(b, b.clientWidth);
      guetteur?.observe(b);
      document.fonts?.ready.then(() => tracer(b));
    }
    // Toucher ou survoler une pièce l'allume partout (code, étiquette, explication).
    for (const f of racine.querySelectorAll('.anatomie')) {
      const allumer = e => {
        const i = e.target.closest?.('[data-i]')?.dataset.i;
        f.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('allume', x.dataset.i === i));
      };
      f.addEventListener('pointerover', allumer);
      f.addEventListener('click', allumer);
    }
  }
  return { figure, brancher };
})();
if (typeof module !== 'undefined') module.exports = { ANATOMIES, JOURS_ANATOMIES, Anatomie };
