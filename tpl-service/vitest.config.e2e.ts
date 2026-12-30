import { defineConfig } from 'vitest/config';

// Les tests e2e démarrent l'application complète : une base PostgreSQL doit répondre sur DATABASE_URL.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    fileParallelism: false,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    env: {
      NODE_ENV: 'test',
      APP_LOG_LEVEL: 'error',
      DB_NAME: '__NOM___test',
      DB_HOST: 'localhost',
      DB_PORT: '5432',
      DB_USERNAME: '__NOM__',
      DB_PASSWORD: '__NOM__',
      DATABASE_URL: 'postgresql://__NOM__:__NOM__@localhost:5432/__NOM___test',
    },
  },
});
