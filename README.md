# Code Master Academy
## 1. Neon (base de données)
Créer un projet sur neon.tech, exécuter `backend/sql/schema.sql` dans le SQL Editor, puis copier la chaîne de connexion « pooled » (avec `sslmode=require`).
## 2. Vercel
Envoyer le dossier sur GitHub, importer le dépôt dans Vercel :
- Root Directory : `backend`
- Variables d'environnement : `DATABASE_URL` (Neon) et `JWT_SECRET` (longue chaîne aléatoire)
Puis Deploy.
## Administrateur
Créer votre compte sur le site, puis dans Neon : `UPDATE users SET is_admin=true WHERE email='vous@exemple.com';`
## En local
Dans `backend/` : copier `.env.example` en `.env`, `npm install`, `npm start`.
## Points, niveaux et paiement (SasPay)
Jour validé : 10 points ; projet validé : 100 points. Un niveau s'ouvre à 80 % des points des leçons précédentes, ou par paiement.
Variables Vercel : `SASPAY_SECRET_KEY` (clé secrète), `APP_URL` (adresse du site), `LEVEL_PRICE_XOF`.
Sur une base déjà créée, réexécuter `backend/sql/schema.sql`.

Attention : avant tout essai, vérifiez sur docs.saspay.me l’URL de test et mettez-la dans `SASPAY_BASE_URL`. Selon un client tiers de l’API, le préfixe `sk_test_` seul ne suffit pas : l’URL par défaut peut débiter de l’argent réel.
