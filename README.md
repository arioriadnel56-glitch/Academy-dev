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
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | envoi des e-mails, facultatif |

3. **Administrateur** : créer ton compte sur le site, puis `UPDATE users SET is_admin=true WHERE email='toi@exemple.com';`. Le menu « Relecture » apparaît. Il ne sert plus qu'aux anciennes soumissions : la validation est automatique.

## Paiement SasPay
- Les clés `sk_test_` partent vers `sandbox-api.saspay.me`, les clés `sk_live_` vers `api.saspay.me`.
- Webhook à déclarer chez SasPay : `APP_URL/api/webhooks/saspay` (événement `transaction.success`).
- Au retour de la page de paiement, le site interroge SasPay lui-même : un niveau ne s'ouvre jamais sur la seule parole du navigateur.
- Après la mise en ligne, envoie un webhook de test depuis SasPay. S'il est refusé avec une clé correcte, ajoute la variable Vercel `NODEJS_HELPERS=0`.

## En local
Dans `backend/` : copier `.env.example` en `.env`, `npm install`, `npm start`, puis ouvrir http://localhost:4310.

## Règles
- Une leçon se fait dans l'ordre, sur trois écrans : **Cours** (puis quiz), **Pratique**, **Vérification**. Le serveur refuse de sauter une étape ou un jour.
- La vérification est automatique : le rapport dit ce qui passe, ce qui manque et propose les corrections.
- L'écran de pratique, l'atelier et les projets ont un **espace de travail** : explorateur, onglets, éditeur et terminal. Commandes : `aide`, `pwd`, `ls`, `cd`, `mkdir`, `touch`, `code`, `cat`, `echo`, `cp`, `mv`, `rm`, `tree`, `node`, `python`, `sql`, `valider`. Ce n'est pas un terminal de machine : `npm`, `pip` et `git` n'existent pas.
- La vérification porte sur `index.html` (ou `main.py`, `requetes.sql`, `document.md`) du dossier ouvert ; les fichiers CSS, JavaScript ou Python reliés sont pris en compte. Chaque leçon et projet a son espace, enregistré dans la table `espaces` (relance `backend/sql/schema.sql`).
- Le décompte de 2 h démarre au premier clic dans l'éditeur. « Annuler » le remet à zéro (le code est conservé). À la fin des 2 h, l'éditeur est verrouillé. Le collage est bloqué dans le navigateur.
- L'atelier carte et le portfolio s'ouvrent après 15 jours validés, le projet application après 30 (`PREREQUIS` dans `backend/src/server.js`).
- Chaque leçon et chaque projet validés donnent un badge. Un niveau s'ouvre à 80 % des badges des leçons précédentes, ou par paiement.
- Les cours détaillés couvrent les jours 1 à 30 (`backend/data/lecons/`, format dans `FORMAT.md`). Les jours 31 à 90 ont encore la version courte ; leurs exercices et critères sont dans `backend/data/exercices.js` (à relire).
- Les jours 1 à 30 et les projets sont vérifiés par `backend/src/verifier.js`. Le code Python et SQL est exécuté dans le navigateur de l'élève ; le serveur contrôle sa structure.
- `npm test` vérifie les cours après chaque modification. Lance-le aussi avec la clé (`CORRECTIONS_KEY=… npm test`) pour tester les corrigés secrets.
- L'atelier carte est décrit dans `backend/data/atelier.js`. La solution de référence est dans `backend/test/` : elle n'est jamais envoyée aux élèves.

## Autres dossiers
`desktop/` (studio Electron) et `learning/` (ancienne page hors ligne) n'ont pas été modifiés.
