# Modules métier

Architecture hexagonale obligatoire pour tout service de bonsai. Un module = un contexte (`src/modules/<module>/`), découpé en quatre couches :

```
src/modules/<module>/
  domain/             modèle et règles métier, sans framework ni I/O
    ports/outbound/   contrats dont le domaine a besoin (repository, horloge…)
  application/        cas d'usage (un par intention), DTO d'application
  infrastructure/     adapters sortants (Prisma, clients externes), mappers
  presentation/       adapters entrants (HTTP : contrôleurs, DTO de transport, mappers)
  <module>.module.ts  câblage : chaque port vers son adapter
```

Les dépendances vont toujours vers le centre : `presentation` et `infrastructure` dépendent de `application` et `domain`, jamais l'inverse. Le domaine n'importe ni NestJS, ni Prisma, ni HTTP.

Le code transverse (config, Prisma partagé, filtres d'erreurs, santé) vit dans `src/core`. Les classes de base du domaine (`DomainError`) vivent dans `src/shared`.

`npm run deps:check` vérifie ces règles. Voir aussi `docs/architecture/` du dépôt `docs`.
