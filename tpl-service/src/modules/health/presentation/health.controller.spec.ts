import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('répond ok avec le nom du service', () => {
    expect(new HealthController().check()).toEqual({ service: 'msrv-__NOM__', status: 'ok' });
  });
});
