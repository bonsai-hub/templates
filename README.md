# templates

Squelettes de dépôt de l'écosystème bonsai : un service NestJS, un micro-frontend Angular, et le workflow de CI/CD réutilisable.

Les règles de conventions restent dans la configuration Claude (`~/.claude/instructions/`) : `back/conventions.md` pour les services, `front/conventions.md` pour les fronts.

## Contenu

| Chemin | Rôle |
|---|---|
| `tpl-service/` | Squelette d'un service `msrv-*` (NestJS, Prisma, zod, Vitest) |
| `tpl-front/` | Squelette d'un micro-frontend `mfe-*` (Angular, Native Federation, Vitest, Playwright) |
| `squelettes/front/` | 18 squelettes de code front (`*.template.ts`, composants, services, tests, e2e) |
| `squelettes/back/` | Squelettes de code back (port, use case, contrôleur, repository Prisma) |
| `.github/workflows/ci.yml` | CI réutilisable : format, lint, dépendances, build, tests, e2e optionnels |
| `.github/workflows/deploy.yml` | Déploiement réutilisable sur `bonsai` via Tailscale et SSH (ADR 0003) |

## Utiliser un squelette

1. Copier `tpl-service/` ou `tpl-front/` dans le nouveau dépôt, à la racine.
2. Remplacer les placeholders : `__NOM__` (nom du dépôt sans préfixe), `__PREFIXE__` (préfixe de sélecteur du front, déclaré une fois pour toutes).
3. `npm install`, puis `npm run build` et `npm test`.
4. Brancher la CI : le dépôt appelant importe `ci.yml` et `deploy.yml` (exemple ci-dessous).

```yaml
jobs:
  ci:
    uses: bonsai-hub/templates/.github/workflows/ci.yml@main
    with:
      run-e2e: false
      playwright: false
```

## État

Non encore validé. Les squelettes n'ont pas été installés ni construits : les versions de dépendances sont à figer au premier `npm install`, et le builder Angular est à basculer sur Native Federation (`ng add @angular-architects/native-federation`). À corriger au premier service et au premier front réels.
