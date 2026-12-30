// Garde-fou d'architecture (npm run deps:check) : presentation → application → domain ← infrastructure.
// Le Domain et l'Application n'importent ni framework (hors @nestjs/common côté Application), ni client, ni ORM.
// Fichier en .cjs car package.json déclare "type": "module".

const IO_LIBRARIES = 'pg|express|axios|class-validator|class-transformer|@prisma';
const NESTJS = '@nestjs';

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'no-circular',
      severity: 'error',
      comment: 'Pas de dépendance circulaire.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'domain-no-outer-layers',
      severity: 'error',
      comment: "Le Domain ne dépend ni de l'Application, ni de l'Infrastructure, ni de la Presentation.",
      from: { path: '^src/modules/[^/]+/domain/' },
      to: { path: '^src/modules/[^/]+/(application|infrastructure|presentation)/' },
    },
    {
      name: 'domain-no-framework-or-io',
      severity: 'error',
      comment: "Le Domain n'importe ni framework (NestJS), ni client, ni ORM : classes TypeScript pures.",
      from: { path: '^src/modules/[^/]+/domain/' },
      to: { path: `^(node_modules/(${NESTJS}|${IO_LIBRARIES})(/|$)|src/core/prisma/)` },
    },
    {
      name: 'application-no-outer-layers',
      severity: 'error',
      comment: "L'Application ne dépend ni de l'Infrastructure, ni de la Presentation.",
      from: { path: '^src/modules/[^/]+/application/' },
      to: { path: '^src/modules/[^/]+/(infrastructure|presentation)/' },
    },
    {
      name: 'application-no-io',
      severity: 'error',
      comment: "L'Application n'importe ni client ni ORM (@nestjs/common reste autorisé).",
      from: { path: '^src/modules/[^/]+/application/' },
      to: { path: `^(node_modules/(${IO_LIBRARIES})(/|$)|src/core/prisma/)` },
    },
    {
      name: 'domain-application-no-http-client',
      severity: 'error',
      comment: "Le client HTTP sortant (src/core/http) est un détail d'Infrastructure.",
      from: { path: '^src/modules/[^/]+/(domain|application)/' },
      to: { path: '^src/core/http/' },
    },
    {
      name: 'shared-core-no-modules',
      severity: 'error',
      comment: 'Le transverse (src/core, src/shared) ne dépend jamais de src/modules.',
      from: { path: '^src/(core|shared)/' },
      to: { path: '^src/modules/' },
    },
    {
      name: 'not-to-spec',
      severity: 'error',
      comment: 'Le code applicatif ne dépend jamais d un fichier de test.',
      from: { pathNot: '\\.spec\\.ts$' },
      to: { path: '\\.spec\\.ts$' },
    },
    {
      name: 'not-to-dev-dependency',
      severity: 'error',
      comment: 'Le code de production ne dépend pas d une dépendance de développement.',
      from: { path: '^src/', pathNot: '\\.spec\\.ts$' },
      to: { dependencyTypes: ['npm-dev'] },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
  },
};
