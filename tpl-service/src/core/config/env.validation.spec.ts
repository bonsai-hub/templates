import { validateEnv } from './env.validation.js';

const validDatabase = {
  DB_NAME: 'exemple',
  DB_HOST: 'localhost',
  DB_PORT: '5432',
  DB_USERNAME: 'exemple',
  DB_PASSWORD: 'exemple',
  DATABASE_URL: 'postgresql://exemple:exemple@localhost:5432/exemple',
};

describe('validateEnv', () => {
  it('applique les valeurs par défaut quand seule la base est fournie', () => {
    expect(validateEnv(validDatabase)).toMatchObject({
      NODE_ENV: 'development',
      APP_HOST: 'localhost',
      APP_PORT: 3000,
      APP_GLOBAL_PREFIX: 'api',
      APP_LOG_LEVEL: 'log',
      APP_CORS_ORIGIN: 'http://localhost:4200',
    });
  });

  it('convertit le port en nombre et ignore les variables inconnues', () => {
    const env = validateEnv({ ...validDatabase, APP_PORT: '8080', PATH: '/x' });

    expect(env.APP_PORT).toBe(8080);
    expect(env).not.toHaveProperty('PATH');
  });

  it.each([['0'], ['70000'], ['abc']])(
    'rejette le port applicatif invalide %s',
    (port) => {
      expect(() => validateEnv({ ...validDatabase, APP_PORT: port })).toThrow(
        'APP_PORT',
      );
    },
  );

  it('rejette un NODE_ENV inconnu', () => {
    expect(() =>
      validateEnv({ ...validDatabase, NODE_ENV: 'staging' }),
    ).toThrow('NODE_ENV');
  });

  it('rejette une DATABASE_URL qui ne correspond pas aux variables DB_*, sans afficher de mot de passe', () => {
    const error = (() => {
      try {
        validateEnv({
          ...validDatabase,
          DATABASE_URL: 'postgresql://autre:secret@localhost:5432/exemple',
        });
      } catch (e) {
        return e as Error;
      }
      return undefined;
    })();

    expect(error?.message).toContain('DB_USERNAME');
    expect(error?.message).not.toContain('secret');
  });
});
