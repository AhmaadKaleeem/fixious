import { ServiceUnavailableException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('does not report readiness when PostgreSQL is unavailable', async () => {
    const dataSource = {
      query: vi.fn().mockRejectedValue(new Error('private database details')),
    } as unknown as DataSource;
    const controller = new HealthController(dataSource);

    await expect(controller.readiness()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
    await expect(controller.readiness()).rejects.toThrow('Service unavailable.');
  });
});
