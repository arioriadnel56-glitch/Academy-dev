# EX-TC-008 : les frais de livraison

Une boutique fictive livre dans trois villes. Complète la fonction `fraisDeLivraison(montant, ville)` dans `depart.js`. Elle **renvoie** un nombre de francs CFA, sans rien afficher.

| Ville | Frais |
|---|---|
| "Cotonou" | 500 |
| "Abomey-Calavi" | 1000 |
| "Porto-Novo" | 1500 |

Règles, dans cet ordre :
1. Si `montant` n'est pas un nombre fini positif ou nul, renvoie `null` (aucune réponse possible).
2. Si la ville n'est pas dans le tableau, renvoie `null`.
3. À partir de 20000 F d'achat (20000 compris), la livraison est gratuite : renvoie `0`.
4. Sinon, renvoie les frais de la ville.

Ne change ni le nom de la fonction ni l'ordre des paramètres.
