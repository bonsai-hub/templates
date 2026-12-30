# Squelettes de code back

Exemples TypeScript NestJS à copier, renommer et adapter, selon `back/conventions.md` et `back/architecture-hexagonale.md`. Ils ne sont pas compilés : ils sont hors du périmètre de build, lint et test.

Placeholders à remplacer :

| Placeholder | Remplacement | Exemple |
|---|---|---|
| `__Entite__` | nom PascalCase de l'agrégat | `Seance` |
| `__entite__` | nom kebab-case ou camelCase | `seance` |
| `__entites__` | pluriel de la route | `seances` |
| `__NOM__` | constante de jeton DI | `SEANCE` |

Dépendances attendues, présentes dans le squelette `tpl-service` du dépôt `templates` : `PrismaService` dans `src/core/persistence/`, un décorateur `CurrentUser` dans `src/core/auth/`. Ils ne sont pas encore écrits : à créer au premier service qui en a besoin.
