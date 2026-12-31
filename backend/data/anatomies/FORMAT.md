# Écrire une anatomie

Un fichier par niveau (`niveau-1.md` … `niveau-6.md`). Chaque jour s'écrit ainsi :

~~~~
# Jour 4 :: Le squelette d'une page
Une phrase d'introduction.
~~~html
le code à démonter
~~~
- `<head>⋯</head>` :: La tête :: Ce que fait cette pièce. :: Le piège fréquent (facultatif)
> La phrase à retenir.
~~~~

La première valeur d'une pièce désigne sa place dans le code :

| Écriture | Désigne |
|---|---|
| `texte` | la première apparition du texte |
| `texte⟨2⟩` | la deuxième apparition |
| `début⋯fin` | tout ce qui va de « début » jusqu'au premier « fin » qui suit |

Le code s'ouvre et se ferme avec `~~~` suivi du langage. Après une modification : `npm test`.
Ces fichiers restent sur le serveur : seuls les abonnés premium du niveau les reçoivent.
