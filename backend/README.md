# Code Master Academy

Parcours de 90 jours : cours, éditeur avec lecture des erreurs, atelier « carte de développeur », certificats vérifiables.

## Mise en ligne (ou mise à jour)
1. **Base de données (Neon)** : exécuter `backend/sql/schema.sql` dans le SQL Editor. Sur une base existante, le réexécuter : il ajoute seulement ce qui manque.
2. **Vercel** : Root Directory `backend`, puis les variables ci-dessous, puis Deploy.

| Variable | Valeur |
|---|---|
| `DATABASE_URL` | chaîne « pooled » de Neon, avec `sslmode=require` |
| `JWT_SECRET` | longue chaîne aléatoire |
| `APP_URL` | adresse du site, par exemple `https://mon-academie.vercel.app` |
| `SASPAY_SECRET_KEY` | `sk_test_…` pour les essais, `sk_live_…` pour encaisser |
| `SASPAY_WEBHOOK_SECRET` | secret du webhook SasPay |
| `LEVEL_PRICE_XOF` | prix d'un niveau (1000 par défaut) |
| `CORRECTIONS_KEY` | clé des corrigés secrets (`data/corrections.enc`), facultative |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | envoi des e-mails ; facultatif, mais recommandé avec les paiements Systeme.io (voir plus bas) |
| `SYSTEMEIO_WEBHOOK_SECRET` | facultatif : la clé du webhook se règle normalement dans le menu « Paiements » |

3. **Administrateur** : créer ton compte sur le site, puis `UPDATE users SET is_admin=true WHERE email='toi@exemple.com';`. Les menus « Gestion Dico » et « Paiements » apparaissent. Aucun projet n'est à relire : le serveur vérifie et valide seul.

## Paiement SasPay
- Les clés `sk_test_` partent vers `sandbox-api.saspay.me`, les clés `sk_live_` vers `api.saspay.me`.
- Webhook à déclarer chez SasPay : `APP_URL/api/webhooks/saspay` (événement `transaction.success`).
- Les confirmations de paiement sont vérifiées côté serveur. Les paiements ne donnent toutefois aucun accès anticipé aux leçons : les niveaux suivent obligatoirement l’ordre pédagogique.
- Après la mise en ligne, envoie un webhook de test depuis SasPay. S'il est refusé avec une clé correcte, ajoute la variable Vercel `NODEJS_HELPERS=0`.

## Paiements Systeme.io (frais d'inscription et premium)
À faire une fois, après la mise en ligne. **Réexécute d'abord `sql/schema.sql`**, sinon les nouvelles fonctions restent vides.

1. **Dans Systeme.io**, crée un produit (une page de paiement) pour les frais d'inscription, et un abonnement par niveau premium (jusqu'à 6). Tu peux commencer par un seul niveau.
2. **Sur la plateforme**, menu « Paiements » → « Créer une clé ». La clé n'est montrée qu'une fois : copie-la.
3. **Dans Systeme.io**, réglages du compte → **Webhooks** → créer : colle l'adresse `APP_URL/api/webhooks/systemeio` et la même clé, coche « Nouvelle vente » et « Vente annulée ». Les webhooks des règles d'automatisation ne conviennent pas : ils ne sont pas signés et le site les refuse.
4. **Sur la plateforme**, remplis chaque offre : lien de la page de paiement, prix affiché, identifiant du tarif. Si tu ne connais pas l'identifiant, fais un achat d'essai puis choisis l'offre dans « Ventes reçues ».
5. Clique sur « Demander les frais d'inscription ». Seuls les comptes créés après ce moment doivent payer.

À savoir :
- L'acheteur doit payer avec **la même adresse e-mail** que son compte. S'il s'est trompé, « Ventes reçues » → « Rattacher à un compte ».
- Configure `GMAIL_USER` et `GMAIL_APP_PASSWORD` : les nouveaux comptes devront alors confirmer leur adresse, ce qui évite qu'une personne s'inscrive avec l'e-mail d'un autre acheteur.
- Un accès reste ouvert jusqu'à la « vente annulée » envoyée par Systeme.io. Vérifie avec un essai ce que Systeme.io envoie quand un abonnement s'arrête ou qu'un renouvellement échoue ; au besoin, donne une durée en jours à l'offre ou retire l'accès à la main.
- « Dernier message reçu », dans le menu « Paiements », dit pourquoi un message a été refusé.
- La clé est chiffrée avec `JWT_SECRET` : si tu changes `JWT_SECRET`, crée une nouvelle clé et recolle-la dans Systeme.io.
- SasPay peut rester configuré pour les paiements qui ne concernent pas la progression pédagogique. Il ne débloque plus aucun niveau et ne permet pas de sauter une leçon.

## Mémoire des erreurs
- Chaque vérification ratée (critère manqué, quiz faux, erreur Python ou SQL) est notée. Quand la leçon ou le projet est validé, l'élève reçoit son **bilan** et des fiches : pourquoi il a bloqué, la règle, le réflexe, une astuce.
- Menu « Ma mémoire » : révisions espacées (1, 3, 7, 14, 30 puis 60 jours), notes personnelles, carnet à télécharger. Une erreur qui revient fait repartir la fiche au début.
- Les explications sont dans `data/causes.js`. Le lien entre un critère d'exercice et sa fiche est dans `data/notions.js` : **pour un nouveau critère, ajoute son titre** sous la bonne notion (`npm test` signale les oublis).

## Anatomies (premium)
- Une par jour de cours (90) : le code découpé en pièces, chacune expliquée, avec une vue éclatée et une question. Elles ne concernent que les cours.
- Réservées à l'abonnement du niveau concerné ; l'équipe (administrateurs) les voit toutes.
- Texte dans `data/anatomies/niveau-1.md` à `niveau-6.md`, format dans `FORMAT.md`.

## En local
Dans `backend/` : copier `.env.example` en `.env`, `npm install`, `npm start`, puis ouvrir http://localhost:4310.

## Règles
- Une leçon se fait dans l'ordre, sur trois écrans : **Cours** (puis quiz), **Pratique**, **Vérification**. Le serveur refuse de sauter une étape ou un jour.
- La vérification est automatique : le rapport dit ce qui passe, ce qui manque et propose les corrections.
- L'écran de pratique, l'atelier et les projets ont un **espace de travail** : explorateur, onglets, éditeur et terminal. Commandes : `aide`, `pwd`, `ls`, `cd`, `mkdir`, `touch`, `code`, `cat`, `echo`, `cp`, `mv`, `rm`, `tree`, `node`, `python`, `sql`, `valider`. Ce n'est pas un terminal de machine : `npm`, `pip` et `git` n'existent pas.
- La vérification porte sur `index.html` (ou `main.py`, `requetes.sql`, `document.md`) du dossier ouvert ; les fichiers CSS, JavaScript ou Python reliés sont pris en compte. Chaque leçon et projet a son espace, enregistré dans la table `espaces` (relance `backend/sql/schema.sql`).
- Le décompte de 2 h démarre au premier clic dans l'éditeur. « Annuler » le remet à zéro (le code est conservé). À la fin des 2 h, l'éditeur est verrouillé. Le collage est bloqué dans le navigateur.
- L'atelier carte et le portfolio s'ouvrent après 15 jours validés, le projet application après 30 (`PREREQUIS` dans `backend/src/server.js`).
- Chaque leçon et chaque projet validés donnent un badge. Un niveau s'ouvre uniquement lorsque toutes les leçons des niveaux précédents sont validées. Il faut obtenir la validation complète de chaque leçon ; ni le paiement ni le premium ne permettent de sauter une étape.
- Les cours détaillés couvrent les jours 1 à 30 (`backend/data/lecons/`, format dans `FORMAT.md`). Les jours 31 à 90 ont encore la version courte ; leurs exercices et critères sont dans `backend/data/exercices.js` (à relire).
- Les jours 1 à 30 et les projets sont vérifiés par `backend/src/verifier.js`. Le code Python et SQL est exécuté dans le navigateur de l'élève ; le serveur contrôle sa structure.
- `npm test` vérifie les cours, la mémoire des erreurs, les anatomies et les paiements après chaque modification. Lance-le aussi avec la clé (`CORRECTIONS_KEY=… npm test`) pour tester les corrigés secrets.
- L'atelier carte est décrit dans `backend/data/atelier.js`. La solution de référence est dans `backend/test/` : elle n'est jamais envoyée aux élèves.

## Autres dossiers
`desktop/` (studio Electron) et `learning/` (ancienne page hors ligne) n'ont pas été modifiés.
