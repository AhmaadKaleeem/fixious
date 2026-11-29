import { validateEnvironment } from './env.validation.js';

describe('validateEnvironment', () => {
  it('accepts a PostgreSQL URL and applies the default port', () => {
    expect(
      validateEnvironment({ DATABASE_URL: 'postgresql://user:pass@localhost/app' }),
    ).toMatchObject({
      DATABASE_URL: 'postgresql://user:pass@localhost/app',
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('rejects missing or invalid database configuration', () => {
    expect(() => validateEnvironment({})).toThrow('DATABASE_URL is required');
    expect(() =>
      validateEnvironment({ DATABASE_URL: 'mysql://localhost/app' }),
    ).toThrow('DATABASE_URL must use PostgreSQL');
  });

  it('rejects an invalid port or environment name', () => {
    expect(() =>
      validateEnvironment({ DATABASE_URL: 'postgres://localhost/app', PORT: '70000' }),
    ).toThrow('PORT must be an integer');
    expect(() =>
      validateEnvironment({ DATABASE_URL: 'postgres://localhost/app', NODE_ENV: 'staging' }),
    ).toThrow('NODE_ENV must be development, test, or production');
  });
});
