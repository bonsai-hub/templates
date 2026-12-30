import 'dotenv/config';
import { defineConfig } from 'prisma/config';

// `prisma generate` (lancé à l'installation) ne se connecte pas à la base : une URL de
// remplacement suffit quand DATABASE_URL n'est pas défini. Les migrations, elles, exigent la vraie URL.
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url:
      process.env.DATABASE_URL ??
      'postgresql://generation:generation@localhost:5432/generation',
  },
});
