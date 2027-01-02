-- À exécuter dans Neon (SQL Editor). Ces requêtes lisent seulement, elles ne changent rien.

-- 1. Les derniers paiements reçus par le webhook
SELECT cree, email, offre, plan_nom AS montant, statut FROM ventes ORDER BY cree DESC LIMIT 20;

-- 2. Les membres et leur accès à l'inscription
SELECT u.email, u.created_at, u.is_admin,
       EXISTS(SELECT 1 FROM ventes v WHERE v.email = u.email AND v.offre = 'inscription' AND v.statut = 'active') AS paye
FROM users u ORDER BY u.created_at DESC LIMIT 50;

-- 3. Les derniers messages de SasPay (journal)
SELECT valeur FROM reglages WHERE cle = 'journal_saspay';
