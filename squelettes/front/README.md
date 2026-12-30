# Squelettes de code front

Exemples TypeScript à copier, renommer et adapter. Ils ne sont pas compilés : ils sont hors du périmètre de build, lint et test du front.

Placeholders à remplacer :

| Placeholder | Remplacement | Exemple |
|---|---|---|
| `__Entite__` | nom PascalCase de l'entité | `Seance` |
| `__entite__` | nom kebab-case ou camelCase | `seance` |
| `__entites__` | pluriel de la route API | `seances` |
| `__ENTITE__` | nom de constante | `SEANCE` |
| `__prefixe__` | préfixe de sélecteur du front (déclaré dans le dépôt) | `bn` |
| `__Titre__` | titre affiché | `Séances` |

Les imports pointent vers des fichiers de la feature, qui suivent `front/conventions.md`. Chaque squelette ne contient aucun commentaire : les commentaires ne se recopient pas.
