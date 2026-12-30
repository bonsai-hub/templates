import { describe, expect, it } from 'vitest';
import { type LogEntry, createLogger } from './logger';

function collect(minLevel?: 'debug' | 'info' | 'warn' | 'error') {
  const entries: LogEntry[] = [];
  const logger = createLogger('test', {
    minLevel,
    sink: (entry) => entries.push(entry),
    now: () => new Date('2026-01-01T00:00:00.000Z'),
  });
  return { logger, entries };
}

describe('Logger', () => {
  it('émet une entrée structurée avec niveau, contexte et horodatage', () => {
    const { logger, entries } = collect();

    logger.info('démarrage', { port: 4200 });

    expect(entries).toEqual([
      {
        timestamp: '2026-01-01T00:00:00.000Z',
        level: 'info',
        context: 'test',
        message: 'démarrage',
        data: { port: 4200 },
      },
    ]);
  });

  it('omet le champ data quand il n’est pas fourni', () => {
    const { logger, entries } = collect();

    logger.warn('attention');

    expect(entries[0]).not.toHaveProperty('data');
  });

  it('filtre les niveaux inférieurs au niveau minimal', () => {
    const { logger, entries } = collect('warn');

    logger.debug('bruit');
    logger.info('bruit');
    logger.warn('visible');
    logger.error('visible');

    expect(entries.map((entry) => entry.level)).toEqual(['warn', 'error']);
  });

  it('par défaut, ignore le niveau debug', () => {
    const { logger, entries } = collect();

    logger.debug('caché');

    expect(entries).toHaveLength(0);
  });
});
