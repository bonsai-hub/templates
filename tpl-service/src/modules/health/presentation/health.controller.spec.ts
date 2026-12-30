import { describe, expect, it } from 'vitest';
import { HealthController } from './health.controller';

describe('HealthController', () => {
  it('répond ok', () => {
    expect(new HealthController().check()).toEqual({ status: 'ok' });
  });
});
