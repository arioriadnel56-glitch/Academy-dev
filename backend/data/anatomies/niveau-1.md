# Jour 1 :: Une instruction en pièces
Une seule ligne de page web, démontée. C'est la brique avec laquelle tout le reste est construit.
~~~html
<h1>Salut, je code !</h1>
~~~
- `<h1>` :: La balise d'ouverture :: Elle dit au navigateur : « ici commence un grand titre ». :: Sans le « > », tout ce qui suit est avalé par la balise.
- `h1` :: Le nom de la balise :: C'est lui qui donne le rôle. h1 veut dire « titre de premier niveau ».
- `Salut, je code !` :: Le contenu :: Le texte que la personne lira. Tu peux écrire ce que tu veux.
- `</h1>` :: La balise de fermeture :: Elle dit où le titre s'arrête. :: Oubliée, la suite de la page devient un titre géant.
- `/` :: La barre oblique :: Le seul signe qui distingue la fermeture de l'ouverture.
> Une ouverture, un contenu, une fermeture.

# Jour 2 :: Les trois métiers d'une page
La même page contient trois langages, chacun avec son travail.
~~~html
<h1>Mon site</h1>
<p>Bienvenue !</p>
<style>
  h1 { color: teal; }
</style>
<script>
  console.log("Page prête");
</script>
~~~
- `<h1>Mon site</h1>⋯</p>` :: HTML, le contenu :: Il dit ce qu'il y a dans la page : un titre, un paragraphe.
- `<style>⋯</style>` :: CSS, l'apparence :: Il dit à quoi ça ressemble. Ici, le titre devient vert d'eau. :: Du CSS écrit hors de <style> s'affiche comme du texte.
- `h1 { color: teal; }` :: La règle :: Qui (h1), quoi (color), comment (teal).
- `<script>⋯</script>` :: JavaScript, le comportement :: Il dit ce que la page fait.
- `console.log("Page prête");` :: Un message secret :: Il écrit dans la console, que les visiteurs ne voient pas.
> HTML construit, CSS habille, JavaScript anime.

# Jour 3 :: Un dossier de projet bien rangé
Un projet n'est pas un fichier : c'est un dossier où chaque chose a sa place.
~~~texte
mon-site/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── photo.jpg
~~~
- `mon-site/` :: Le dossier du projet :: Tout ce qui appartient au site est dedans. :: Évite les espaces et les accents dans les noms.
- `index.html` :: La porte d'entrée :: Le navigateur et les hébergeurs cherchent ce nom en premier. :: « Index.html » avec une majuscule n'est pas le même fichier en ligne.
- `css/⋯style.css` :: Le style à part :: Toute l'apparence au même endroit.
- `js/⋯script.js` :: Le comportement à part :: Tout le JavaScript au même endroit.
- `images/⋯photo.jpg` :: Les médias :: Les images rangées ensemble, avec des noms courts.
> Un dossier par projet, un rôle par fichier.

# Jour 4 :: Le squelette d'une page
Toute page HTML a la même ossature. Apprends-la une fois.
~~~html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Mon potager</title>
</head>
<body>
  <h1>Tomates et piments</h1>
</body>
</html>
~~~
- `<!doctype html>` :: La déclaration :: Elle annonce une page moderne. Elle est toujours en première ligne.
- `lang="fr"` :: La langue :: Elle aide les lecteurs d'écran et les moteurs de recherche.
- `<head>⋯</head>` :: La tête :: Les réglages de la page. Rien de ce qui est ici ne s'affiche dans la page.
- `<meta charset="utf-8">` :: L'encodage :: Il permet d'écrire é, è, à correctement. :: Oublié, les accents deviennent « Ã© ».
- `<title>Mon potager</title>` :: Le titre de l'onglet :: Le nom affiché en haut du navigateur.
- `<body>⋯</body>` :: Le corps :: Tout ce que la personne voit.
> Head pour les réglages, body pour ce qu'on voit.

# Jour 5 :: Titres, paragraphes et liens
Une hiérarchie claire, puis un lien pour aller plus loin.
~~~html
<h1>La cuisine de Sika</h1>
<h2>Les sauces</h2>
<p>La sauce tomate se prépare vite.</p>
<a href="recettes.html">Voir les recettes</a>
~~~
- `<h1>La cuisine de Sika</h1>` :: Le titre principal :: Un seul par page : il dit de quoi parle la page.
- `<h2>Les sauces</h2>` :: Le sous-titre :: Il découpe la page en parties. :: Ne choisis pas un niveau de titre pour sa taille.
- `<p>La sauce tomate se prépare vite.</p>` :: Le paragraphe :: Un bloc de texte courant.
- `href="recettes.html"` :: La destination :: L'adresse où le lien emmène. :: Sans href, le lien ne mène nulle part.
- `Voir les recettes` :: Le texte cliquable :: Il doit dire où l'on va, pas seulement « clique ici ».
> <a href="où">quoi</a> : la destination dans href, le texte entre les balises.

# Jour 6 :: Une image et son chemin
Une image n'est pas dans la page : la page dit où la trouver.
~~~html
<img
  src="images/marche.jpg"
  alt="Étals de fruits au marché"
  width="320">
~~~
- `<img` :: La balise image :: Elle n'a pas de balise de fermeture. :: </img> n'existe pas.
- `src="images/marche.jpg"` :: L'adresse de l'image :: src signifie « source ».
- `images/` :: Le dossier :: Le chemin part du fichier HTML, puis entre dans le dossier. :: Un chemin comme C:\Users\… ne marche que sur ton ordinateur.
- `marche.jpg` :: Le nom du fichier :: Exactement comme dans le dossier, majuscules comprises.
- `alt="Étals de fruits au marché"` :: La description :: Lue par les lecteurs d'écran et affichée si l'image manque.
- `width="320"` :: La largeur :: Elle réserve la place avant le chargement.
> src montre, alt raconte.

# Jour 7 :: Une liste et un tableau
Une liste range des éléments ; un tableau les croise en lignes et colonnes.
~~~html
<ul>
  <li>Riz</li>
  <li>Haricots</li>
</ul>
<table>
  <tr><th>Plat</th><th>Prix</th></tr>
  <tr><td>Atassi</td><td>500</td></tr>
</table>
~~~
- `<ul>⋯</ul>` :: La liste à puces :: Pour des éléments sans ordre. Avec un ordre, utilise <ol>.
- `<li>Riz</li>` :: Un élément de liste :: Chaque ligne de la liste a son li. :: Un li doit toujours être dans un ul ou un ol.
- `<table>⋯</table>` :: Le tableau :: Il contient des lignes.
- `<tr>⋯</tr>` :: Une ligne :: tr signifie « table row ».
- `<th>Plat</th>` :: Une case d'en-tête :: Le titre d'une colonne.
- `<td>Atassi</td>` :: Une case de donnée :: Une valeur dans la ligne.
> Le parent d'abord (ul, table, tr), les enfants dedans.

# Jour 8 :: Un formulaire
Des champs étiquetés et un bouton : la page peut enfin recevoir une réponse.
~~~html
<form>
  <label for="ville">Ta ville</label>
  <input id="ville" name="ville" type="text" required>
  <button type="submit">Envoyer</button>
</form>
~~~
- `<form>⋯</form>` :: Le formulaire :: Il regroupe les champs qui partent ensemble.
- `<label for="ville">Ta ville</label>` :: L'étiquette :: La question posée. Un clic dessus place le curseur dans le champ.
- `for="ville"` :: Le lien vers le champ :: Il doit reprendre l'id du champ. :: Un for différent de l'id ne relie rien.
- `id="ville"` :: L'identifiant :: Unique dans la page.
- `type="text"` :: La sorte de champ :: text, email, number, password…
- `required` :: Champ obligatoire :: Le navigateur refuse l'envoi s'il est vide.
- `<button type="submit">Envoyer</button>` :: Le bouton d'envoi :: Il envoie le formulaire.
> Un champ = une étiquette + un type + un nom.

# Jour 9 :: Une page qui a du sens
Des balises qui disent le rôle de chaque zone, pour les humains comme pour les machines.
~~~html
<header>
  <nav><a href="#contact">Contact</a></nav>
</header>
<main>
  <article>
    <h1>Fête du quartier</h1>
  </article>
</main>
<footer id="contact">Mairie</footer>
~~~
- `<header>⋯</header>` :: L'en-tête :: Le haut de la page ou d'un bloc.
- `<nav>⋯</nav>` :: La navigation :: Les liens principaux.
- `<main>⋯</main>` :: Le contenu principal :: Un seul par page. :: N'y mets pas le menu ni le pied de page.
- `<article>⋯</article>` :: Un contenu autonome :: Il aurait un sens même tout seul.
- `<footer id="contact">Mairie</footer>` :: Le pied de page :: Contact, mentions, liens secondaires.
- `href="#contact"` :: Un lien dans la page :: Le # vise l'élément qui porte cet id.
> Choisis la balise pour ce que le contenu est.

# Jour 10 :: Un élément complet
Révision : balise, attributs, contenu et emboîtement, tout ce que tu dois savoir lire.
~~~html
<p class="info">
  Ouvert <strong>tous les jours</strong>.
</p>
~~~
- `<p class="info">⋯</p>` :: L'élément :: De l'ouverture à la fermeture, tout compris.
- `p` :: Le nom :: Il donne le rôle : paragraphe.
- `class` :: Le nom de l'attribut :: Une information en plus sur l'élément.
- `"info"` :: La valeur :: Toujours entre guillemets. :: Un guillemet oublié casse tout ce qui suit.
- `<strong>tous les jours</strong>` :: L'élément enfant :: Il est entièrement à l'intérieur du paragraphe. :: </p> avant </strong> croise les boîtes.
> La dernière balise ouverte est la première fermée.

# Jour 11 :: Une règle CSS
Toute feuille de style n'est qu'une suite de règles comme celle-ci.
~~~css
h2 {
  color: darkslateblue;
  font-size: 22px;
}
~~~
- `h2` :: Le sélecteur :: Il désigne les éléments à habiller.
- `{⋯}` :: Le bloc :: Les accolades entourent toutes les déclarations. :: Une accolade oubliée annule les règles suivantes.
- `color` :: La propriété :: Ce que tu changes. :: Une propriété mal écrite est ignorée sans message.
- `:` :: Les deux-points :: Ils séparent la propriété de sa valeur.
- `darkslateblue` :: La valeur :: Ce que la propriété devient.
- `;` :: Le point-virgule :: Il termine chaque déclaration.
> sélecteur { propriété: valeur; }

# Jour 12 :: Couleurs, polices et unités
Trois réglages qui changent tout l'air d'une page.
~~~css
body {
  color: #1d2b24;
  background: rgb(250, 248, 240);
  font-family: Georgia, serif;
  font-size: 1.1rem;
  width: 90%;
}
~~~
- `#1d2b24` :: Couleur hexadécimale :: Rouge, vert, bleu, deux chiffres chacun.
- `rgb(250, 248, 240)` :: Couleur RVB :: Les mêmes trois quantités, de 0 à 255.
- `Georgia` :: La police voulue :: Celle que le navigateur essaie d'abord.
- `serif` :: La police de secours :: Utilisée si la première manque. :: Toujours finir par une famille générale.
- `1.1rem` :: Une taille relative :: rem suit la taille choisie par le lecteur.
- `90%` :: Une largeur relative :: 90 % de l'espace du parent.
> Préfère rem et % aux pixels pour t'adapter à tous les écrans.

# Jour 13 :: La boîte : marge, bordure, remplissage
Chaque élément est une boîte à quatre couches.
~~~css
.carte {
  margin: 20px;
  border: 2px solid #2a7;
  padding: 12px 24px;
  border-radius: 8px;
  box-sizing: border-box;
}
~~~
- `.carte` :: Le sélecteur de classe :: Le point désigne class="carte". :: Sans le point, CSS cherche une balise <carte>.
- `margin: 20px;` :: La marge :: L'espace à l'extérieur, entre les boîtes.
- `border: 2px solid #2a7;` :: La bordure :: Épaisseur, style, couleur. :: Sans « solid », aucune bordure n'apparaît.
- `padding: 12px 24px;` :: Le remplissage :: L'espace à l'intérieur : 12 en haut et en bas, 24 à gauche et à droite.
- `border-radius: 8px;` :: Les coins arrondis :: Plus la valeur est grande, plus c'est rond.
- `box-sizing: border-box;` :: Le calcul de largeur :: La largeur comprend alors bordure et remplissage.
> Margin dehors, padding dedans, border entre les deux.

# Jour 14 :: Flexbox
La propriété se met sur le parent ; ce sont les enfants qui bougent.
~~~css
.menu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
~~~
- `.menu` :: Le conteneur :: Le parent des éléments à ranger.
- `display: flex;` :: L'interrupteur :: Les enfants se placent sur une ligne. :: Mis sur un enfant, il ne range pas ses voisins.
- `justify-content: space-between;` :: Sur la ligne :: Répartit les enfants dans le sens principal.
- `align-items: center;` :: En travers :: Aligne les enfants verticalement.
- `gap: 16px;` :: L'écart :: L'espace entre les enfants.
- `flex-wrap: wrap;` :: Le retour à la ligne :: Sur petit écran, les éléments passent dessous.
> C'est le parent qui range les enfants.

# Jour 15 :: Une carte de présentation
HTML et CSS réunis dans un petit composant complet.
~~~html
<style>
  .profil {
    max-width: 280px;
    text-align: center;
  }
  .profil img { border-radius: 50%; }
</style>
<div class="profil">
  <img src="moi.jpg" alt="Portrait de Kofi">
  <h2>Kofi</h2>
  <p>Apprenti développeur</p>
</div>
~~~
- `<style>⋯</style>` :: Le style :: Il précède ce qu'il habille.
- `max-width: 280px;` :: La largeur maximale :: La carte rétrécit sur petit écran mais ne grossit pas trop.
- `.profil img` :: Le sélecteur descendant :: Seulement les images qui sont dans .profil.
- `border-radius: 50%;` :: La photo ronde :: 50 % transforme un carré en cercle.
- `<div class="profil">⋯</div>` :: La boîte :: Elle regroupe tout ce qui forme la carte.
- `class="profil"` :: Le nom commun :: Il relie le HTML au CSS. :: Les noms doivent être identiques des deux côtés.
> Une classe relie une boîte HTML à sa règle CSS.
