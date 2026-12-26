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

3. **Administrateur** : créer ton compte sur le site, puis `UPDATE users SET is_admin=true WHERE email='toi@exemple.com';`. Le menu « Relecture » apparaît.

## Paiement SasPay
- Les clés `sk_test_` partent vers `sandbox-api.saspay.me`, les clés `sk_live_` vers `api.saspay.me`.
- Webhook à déclarer chez SasPay : `APP_URL/api/webhooks/saspay` (événement `transaction.success`).
- Au retour de la page de paiement, le site interroge SasPay lui-même : un niveau ne s'ouvre jamais sur la seule parole du navigateur.
- Après la mise en ligne, envoie un webhook de test depuis SasPay. S'il est refusé avec une clé correcte, ajoute la variable Vercel `NODEJS_HELPERS=0`.

## En local
Dans `backend/` : copier `.env.example` en `.env`, `npm install`, `npm start`, puis ouvrir http://localhost:4310.

## Règles
- Chaque leçon et chaque projet validés donnent un badge. Un niveau s'ouvre à 80 % des badges des leçons précédentes, ou par paiement.
- Les cours détaillés couvrent les jours 1 à 30 (`backend/data/lecons/`, format dans `FORMAT.md`). Les jours 31 à 90 ont encore la version courte.
- `npm test` vérifie les cours après chaque modification.
- L'atelier carte est décrit dans `backend/data/atelier.js`. La solution de référence est dans `backend/test/` : elle n'est jamais envoyée aux élèves.

## Autres dossiers
`desktop/` (studio Electron) et `learning/` (ancienne page hors ligne) n'ont pas été modifiés.
