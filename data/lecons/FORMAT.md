# Écrire un cours

Un fichier par module (`01-….md`). Chaque cours commence par `# Jour N`, puis :

| Rubrique | Contenu |
|---|---|
| `## Objectif` | une phrase |
| `## Cours : Titre` | autant de parties que nécessaire |
| `## Pratique` | étapes numérotées `1.` `2.` |
| `## Erreur : message vu à l'écran` | la cause, puis une ligne `=> ` avec la correction |
| `## Exercice` | la consigne |
| `## Départ` | le code donné à l'élève, dans un bloc de code |
| `## Contrôles` | `- consigne :: expression régulière :: nombre minimum` |
| `## Corrigé` | secret : sert à la comparaison, jamais envoyé à l’élève |
| `## Quiz` | `? question`, `+ bonne réponse`, `- mauvaise réponse` |

Après une modification : `npm test` vérifie que le code de départ ne valide pas l'exercice et que le corrigé le valide.
