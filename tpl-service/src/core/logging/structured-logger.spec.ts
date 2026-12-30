import { runWithCorrelationId } from '../middlewares/correlation-id.storage.js';
import { StructuredLogger } from './structured-logger.js';

function captured() {
  const stdout: string[] = [];
  const stderr: string[] = [];
  vi.spyOn(process.stdout, 'write').mockImplementation((chunk) => {
    stdout.push(String(chunk));
    return true;
  });
  vi.spyOn(process.stderr, 'write').mockImplementation((chunk) => {
    stderr.push(String(chunk));
    return true;
  });
  return { stdout, stderr };
}

const options = {
  service: 'msrv-exemple',
  environment: 'test',
  level: 'log' as const,
};

describe('StructuredLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('écrit une ligne JSON avec les champs communs', () => {
    const { stdout } = captured();

    new StructuredLogger(options).log('démarrage', 'Bootstrap');

    expect(stdout).toHaveLength(1);
    const entry = JSON.parse(stdout[0] ?? '{}') as Record<string, unknown>;
    expect(entry).toMatchObject({
      level: 'info',
      service: 'msrv-exemple',
      environment: 'test',
      message: 'démarrage',
      context: 'Bootstrap',
    });
    expect(typeof entry.timestamp).toBe('string');
  });

  it('ajoute l identifiant de corrélation de la requête courante', () => {
    const { stdout } = captured();
    const logger = new StructuredLogger(options);

    runWithCorrelationId('req-42', () => logger.log('dans la requête'));

    expect(JSON.parse(stdout[0] ?? '{}')).toMatchObject({
      correlationId: 'req-42',
    });
  });

  it('ignore les niveaux en dessous du niveau configuré', () => {
    const { stdout } = captured();

    new StructuredLogger({ ...options, level: 'warn' }).log('trop bavard');

    expect(stdout).toHaveLength(0);
  });

  it('écrit les erreurs sur stderr, avec la pile hors production', () => {
    const { stdout, stderr } = captured();

    new StructuredLogger({ ...options, environment: 'development' }).error(
      'panne',
      'Error: panne\n  at ...',
      'Ctx',
    );

    expect(stdout).toHaveLength(0);
    expect(JSON.parse(stderr[0] ?? '{}')).toMatchObject({
      level: 'error',
      stack: 'Error: panne\n  at ...',
    });
  });

  it("n'écrit jamais la pile en production", () => {
    const { stderr } = captured();

    new StructuredLogger({ ...options, environment: 'production' }).error(
      'panne',
      'Error: panne',
    );

    expect(JSON.parse(stderr[0] ?? '{}')).not.toHaveProperty('stack');
  });

  it('sérialise un message non textuel', () => {
    const { stdout } = captured();

    new StructuredLogger(options).log({ code: 'ITEM_NOT_FOUND' });

    expect(JSON.parse(stdout[0] ?? '{}')).toMatchObject({
      message: '{"code":"ITEM_NOT_FOUND"}',
    });
  });
});
