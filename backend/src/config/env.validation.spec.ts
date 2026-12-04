import { validateEnvironment } from './env.validation.js';

describe('validateEnvironment', () => {
  it('accepts a PostgreSQL URL and applies the default port', () => {
    expect(
      validateEnvironment({ DATABASE_URL: 'postgresql://user:pass@localhost/app' }),
    ).toMatchObject({
      DATABASE_URL: 'postgresql://user:pass@localhost/app',
      NODE_ENV: 'development',
      PORT: 3000,
      DATABASE_SSL: false,
      DATABASE_SSL_CA_FILE: '',
      DATABASE_POOL_MAX: 10,
    });
  });

  it('accepts SSL and pool settings for hosted PostgreSQL', () => {
    expect(
      validateEnvironment({
        DATABASE_URL: 'postgresql://user:pass@db.example.com/app',
        NODE_ENV: 'production',
        DATABASE_SSL: 'true',
        DATABASE_SSL_CA_FILE: '/run/secrets/db-ca.crt',
        DATABASE_POOL_MAX: '5',
      }),
    ).toMatchObject({
      DATABASE_SSL: true,
      DATABASE_SSL_CA_FILE: '/run/secrets/db-ca.crt',
      DATABASE_POOL_MAX: 5,
    });
  });

  it('rejects unsafe or invalid database connection settings', () => {
    const url = 'postgres://localhost/app';
    expect(() => validateEnvironment({ DATABASE_URL: url, DATABASE_SSL: 'yes' }))
      .toThrow('DATABASE_SSL must be true or false');
    expect(() => validateEnvironment({ DATABASE_URL: url, NODE_ENV: 'production' }))
      .toThrow('DATABASE_SSL must be true in production');
    expect(() => validateEnvironment({ DATABASE_URL: url, DATABASE_SSL_CA_FILE: 'ca.crt' }))
      .toThrow('DATABASE_SSL_CA_FILE requires DATABASE_SSL=true');
    expect(() => validateEnvironment({ DATABASE_URL: url, DATABASE_POOL_MAX: '0' }))
      .toThrow('DATABASE_POOL_MAX must be an integer between 1 and 50');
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
