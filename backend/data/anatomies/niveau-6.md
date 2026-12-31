# Jour 76 :: Cadrer le projet final
Un périmètre écrit, avec ce qu'on ne fera pas.
~~~texte
Projet : réservations pour un salon de coiffure
Pour qui : la gérante et ses clientes
Dans la version 1 : réserver, voir, annuler
Hors version 1 : paiement en ligne
Réussi si : une cliente réserve en 1 minute
~~~
- `Projet : réservations pour un salon de coiffure` :: Le sujet :: Concret et proche de toi.
- `Pour qui : la gérante et ses clientes` :: Les utilisateurs :: Deux profils, deux besoins.
- `Dans la version 1 : réserver, voir, annuler` :: Le périmètre :: Trois actions, pas davantage.
- `Hors version 1 : paiement en ligne` :: Ce qu'on refuse :: L'écrire évite de s'éparpiller. :: C'est la ligne la plus utile et la plus oubliée.
- `Réussi si : une cliente réserve en 1 minute` :: La mesure :: Un objectif qu'on peut vérifier.
> Dire non fait finir un projet.

# Jour 77 :: Un besoin fonctionnel
Qui veut quoi, pourquoi, et comment on le vérifie.
~~~texte
En tant que cliente,
je veux choisir un créneau libre
afin de ne pas attendre au salon.
Accepté si :
- les créneaux pris sont grisés
- une confirmation s'affiche
~~~
- `En tant que cliente,` :: Qui :: La personne concernée.
- `je veux choisir un créneau libre` :: Quoi :: L'action, sans dire comment la coder.
- `afin de ne pas attendre au salon.` :: Pourquoi :: Le bénéfice ; il aide à trancher les détails.
- `Accepté si :` :: Les critères :: Ce qui sera testé.
- `les créneaux pris sont grisés` :: Un critère observable :: Vrai ou faux à l'écran. :: « Que ce soit beau » ne se teste pas.
> Qui, quoi, pourquoi, puis comment vérifier.

# Jour 78 :: Dessiner les écrans
Le trajet de la personne, écran par écran.
~~~texte
[ Accueil ] --Réserver--> [ Créneaux ]
                              |
                          choisir 10 h
                              v
[ Accueil ] <--Retour-- [ Confirmation ]
~~~
- `[ Accueil ]` :: Le point de départ :: Ce qu'on voit en arrivant.
- `--Réserver-->` :: L'action :: Le bouton qui fait changer d'écran.
- `[ Créneaux ]` :: Le choix :: Un écran, une décision.
- `choisir 10 h` :: La sélection :: Ce que fait la personne ici.
- `[ Confirmation ]` :: La preuve :: Elle sait que c'est fait.
- `<--Retour--` :: La sortie :: Aucun écran sans issue.
> Compte les clics : moins il y en a, mieux c'est.

# Jour 79 :: La structure HTML
Le squelette complet avant le moindre style.
~~~html
<header><h1>Salon Sèna</h1></header>
<main>
  <section id="creneaux">
    <h2>Créneaux libres</h2>
    <ul id="liste"></ul>
  </section>
  <p id="message" role="status"></p>
</main>
~~~
- `<header>⋯</header>` :: L'en-tête :: Le nom de l'application.
- `<main>⋯</main>` :: Le cœur :: Tout ce avec quoi on agit.
- `<section id="creneaux">⋯</section>` :: Une zone :: Elle porte un titre et un identifiant.
- `<ul id="liste"></ul>` :: La place des données :: Vide : le JavaScript la remplira.
- `role="status"` :: L'annonce :: Les lecteurs d'écran liront les messages qui s'y affichent.
> Structure d'abord, style ensuite, comportement enfin.

# Jour 80 :: Le design CSS
Des variables pour les couleurs, et une mise en page qui s'adapte.
~~~css
:root {
  --accent: #0a7d5a;
}
button { background: var(--accent); }
#liste {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 8px;
}
~~~
- `:root` :: La racine :: Les réglages valables partout.
- `--accent: #0a7d5a;` :: Une variable CSS :: La couleur est définie une seule fois.
- `var(--accent)` :: L'utiliser :: Changer la variable change tout.
- `display: grid;` :: La grille :: Pour ranger en lignes et colonnes.
- `repeat(auto-fill, minmax(120px, 1fr))` :: Colonnes automatiques :: Autant que la largeur le permet, 120 px minimum.
- `gap: 8px;` :: L'espacement :: Entre les cases.
> Une couleur écrite une fois se change une fois.

# Jour 81 :: Le formulaire de réservation
Des champs qui empêchent déjà les erreurs.
~~~html
<form id="resa">
  <label>Nom <input name="nom" required></label>
  <label>Téléphone
    <input name="tel" type="tel" pattern="[0-9 ]{8,}">
  </label>
  <label>Jour <input name="jour" type="date" required></label>
  <button>Réserver</button>
</form>
~~~
- `<label>Nom <input name="nom" required></label>` :: Étiquette englobante :: Le champ est dans le label, pas besoin de for.
- `name="nom"` :: Le nom envoyé :: La clé sous laquelle lire la valeur.
- `type="tel"` :: Clavier adapté :: Le téléphone affiche des chiffres.
- `pattern="[0-9 ]{8,}"` :: La forme attendue :: Au moins 8 chiffres ou espaces.
- `type="date"` :: Un calendrier :: Pas de date mal écrite.
- `<button>Réserver</button>` :: L'envoi :: Dans un form, un bouton envoie par défaut.
> Le bon type de champ évite la moitié des erreurs.

# Jour 82 :: Les interactions
Un seul écouteur pour toute une liste.
~~~js
liste.addEventListener("click", e => {
  const bouton = e.target.closest("button[data-id]");
  if (!bouton) return;
  reserver(Number(bouton.dataset.id));
});
~~~
- `liste.addEventListener("click"` :: La délégation :: On écoute le parent : les lignes ajoutées plus tard marchent aussi.
- `e.target` :: Ce qui a été touché :: Parfois un élément à l'intérieur du bouton.
- `closest("button[data-id]")` :: Remonter :: Jusqu'au bouton concerné.
- `if (!bouton) return;` :: Le clic à côté :: Rien à faire.
- `bouton.dataset.id` :: La donnée portée :: Vient de data-id="3". :: Elle arrive en texte.
- `reserver(Number(⋯));` :: L'action :: Avec un vrai nombre.
> Écoute le parent, identifie l'enfant.

# Jour 83 :: Valider les données
Une fonction qui dit précisément ce qui ne va pas.
~~~js
function verifier({ nom, jour }) {
  const erreurs = [];
  if (nom.trim().length < 2) erreurs.push("Nom trop court");
  if (!jour) erreurs.push("Choisis un jour");
  else if (jour < aujourdhui) erreurs.push("Jour passé");
  return erreurs;
}
~~~
- `{ nom, jour }` :: La déstructuration :: Prend ces deux propriétés de l'objet reçu.
- `const erreurs = [];` :: Le recueil :: On rassemble toutes les erreurs d'un coup.
- `nom.trim().length < 2` :: La règle du nom :: Après avoir retiré les espaces.
- `!jour` :: Champ vide :: Une chaîne vide vaut faux.
- `jour < aujourdhui` :: La date passée :: Les dates « 2027-01-05 » se comparent comme des textes.
- `return erreurs;` :: Le verdict :: Liste vide = tout va bien.
> Signale toutes les erreurs à la fois, clairement.

# Jour 84 :: Structurer les données
Choisir la forme des données avant d'écrire les fonctions.
~~~js
const reservation = {
  id: 17,
  client: { nom: "Ifè", tel: "96 00 00 00" },
  debut: "2027-01-05T10:00",
  statut: "confirmee",
};
~~~
- `id: 17` :: L'identifiant :: Pour retrouver et annuler la bonne réservation.
- `client: {⋯}` :: Un objet dans l'objet :: Ce qui appartient à la personne reste groupé.
- `"2027-01-05T10:00"` :: La date normalisée :: Année-mois-jour : elle se trie toute seule. :: « 5/1 » est ambigu.
- `statut` :: L'état :: confirmee ou annulee : on garde la trace.
- `"confirmee"` :: Une valeur fixe :: Toujours écrite pareil, sans accent.
> Une bonne structure simplifie tout le code.

# Jour 85 :: Relier au stockage
Toutes les lectures et écritures passent par un seul endroit.
~~~js
const depot = {
  lire() {
    return JSON.parse(localStorage.getItem("resa") || "[]");
  },
  ajouter(r) {
    const tout = this.lire();
    tout.push(r);
    localStorage.setItem("resa", JSON.stringify(tout));
  },
};
~~~
- `const depot` :: Le dépôt :: Le reste du code ignore où les données sont rangées.
- `lire()` :: Lire :: Rend toujours une liste.
- `|| "[]"` :: Le premier jour :: Aucune donnée : une liste vide.
- `this.lire()` :: Se relire :: this désigne l'objet depot.
- `tout.push(r);` :: Ajouter :: Sans écraser les anciennes.
- `JSON.stringify(tout)` :: Ranger :: La liste complète repart en texte.
> Un seul endroit touche aux données : facile à remplacer par un serveur.

# Jour 86 :: Gérer les erreurs
La panne arrive : la personne doit savoir quoi faire.
~~~js
async function envoyer(r) {
  bouton.disabled = true;
  try {
    await api.reserver(r);
    message.textContent = "Réservé !";
  } catch (err) {
    console.error(err);
    message.textContent = "Réseau indisponible. Réessaie.";
  } finally {
    bouton.disabled = false;
  }
}
~~~
- `bouton.disabled = true;` :: Anti double clic :: Évite deux réservations.
- `try {⋯}` :: La tentative :: Tout ce qui peut échouer.
- `catch (err)` :: Le filet :: Reçoit l'erreur.
- `console.error(err);` :: Le détail pour toi :: La cause technique reste dans la console.
- `message.textContent = "Réseau indisponible. Réessaie.";` :: Le message pour elle :: Simple, avec quoi faire.
- `finally {⋯}` :: Toujours :: Le bouton revient, succès ou échec.
> Détail pour le développeur, conseil pour l'utilisateur.

# Jour 87 :: Recherche et filtres
Filtrer une copie, sans toucher aux données.
~~~js
const norm = s => s.toLowerCase()
  .normalize("NFD").replace(/\p{M}/gu, "");

const visibles = reservations
  .filter(r => r.statut !== "annulee")
  .filter(r => norm(r.client.nom).includes(norm(texte)))
  .sort((a, b) => a.debut.localeCompare(b.debut));
~~~
- `toLowerCase()` :: Ignorer les majuscules :: « IFÈ » trouve « Ifè ».
- `.normalize("NFD").replace(/\p{M}/gu, "")` :: Ignorer les accents :: « ife » trouve aussi « Ifè ».
- `.filter(r => r.statut !== "annulee")` :: Premier filtre :: Retire les annulations.
- `includes(norm(texte))` :: La recherche :: Contient le texte tapé.
- `.sort(⋯b.debut))` :: Le tri :: Par date. sort modifie la copie créée par filter.
- `localeCompare` :: Comparer des textes :: Rend négatif, zéro ou positif.
> filter rend une copie : les données restent intactes.

# Jour 88 :: Tester et sécuriser
Attaquer soi-même son application avant les autres.
~~~js
const echapper = s => s.replace(/[&<>"']/g,
  c => "&#" + c.charCodeAt(0) + ";");

const piege = "<img src=x onerror=alert(1)>";
console.assert(!echapper(piege).includes("<"));
~~~
- `echapper` :: La neutralisation :: À utiliser avant tout innerHTML.
- `/[&<>"']/g` :: Les signes dangereux :: Ceux qui ont un sens en HTML.
- `"&#" + c.charCodeAt(0) + ";"` :: Le remplacement :: Le signe s'affiche sans agir.
- `"<img src=x onerror=alert(1)>"` :: Le test d'attaque :: Une saisie malveillante classique.
- `console.assert` :: La preuve :: Le test échoue si la protection saute.
> Teste avec ce qu'un attaquant taperait, sur ta propre application.

# Jour 89 :: Documenter
Le README : la première page que lira quelqu'un d'autre.
~~~texte
# Salon Sèna
Réserver un créneau en une minute.

## Lancer
Ouvrir index.html dans le navigateur.

## Démo
1. Réserver 10 h  2. Annuler

## Limites
Les données restent sur l'appareil.
~~~
- `# Salon Sèna` :: Le titre :: Le nom du projet.
- `Réserver un créneau en une minute.` :: La promesse :: Ce que ça fait, en une phrase.
- `## Lancer⋯navigateur.` :: L'installation :: Les étapes exactes.
- `## Démo⋯2. Annuler` :: Le parcours :: Ce qu'on montre.
- `## Limites⋯l'appareil.` :: L'honnêteté :: Ce que ça ne fait pas encore.
> Écris pour quelqu'un qui n'a jamais vu ton projet.

# Jour 90 :: Présenter et faire le bilan
Une présentation courte qui commence par le problème.
~~~texte
1. Le problème (30 s)
2. La démonstration (2 min)
3. Un choix technique (1 min)
4. Une difficulté surmontée (1 min)
5. La suite (30 s)
~~~
- `Le problème (30 s)` :: L'accroche :: Pourquoi ça compte.
- `La démonstration (2 min)` :: La preuve :: Montrer vaut mieux qu'expliquer. :: Prépare des données avant de commencer.
- `Un choix technique (1 min)` :: Ta réflexion :: Ce que tu as choisi et pourquoi.
- `Une difficulté surmontée (1 min)` :: Ton progrès :: Ouvre « Ma mémoire » : tes fiches sont là.
- `La suite (30 s)` :: La vision :: La prochaine version.
> Problème, démo, choix, difficulté, suite.
