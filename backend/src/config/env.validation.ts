const validNodeEnvironments = new Set(['development', 'test', 'production']);

export function validateEnvironment(environment: Record<string, unknown>) {
  const databaseUrl = typeof environment.DATABASE_URL === 'string'
    ? environment.DATABASE_URL
    : '';
  const nodeEnvironment = typeof environment.NODE_ENV === 'string'
    ? environment.NODE_ENV
    : 'development';
  const port = Number(environment.PORT ?? 3000);
  const databaseSslSetting = environment.DATABASE_SSL ?? 'false';
  const databaseSsl = databaseSslSetting === 'true' || databaseSslSetting === true;
  const databaseSslCaFile = typeof environment.DATABASE_SSL_CA_FILE === 'string'
    ? environment.DATABASE_SSL_CA_FILE
    : '';
  const databasePoolMax = Number(environment.DATABASE_POOL_MAX ?? 10);
  const errors: string[] = [];

  if (!databaseUrl) {
    errors.push('DATABASE_URL is required');
  } else {
    try {
      const parsed = new URL(databaseUrl);
      if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
        errors.push('DATABASE_URL must use PostgreSQL');
      }
    } catch {
      errors.push('DATABASE_URL must be a valid PostgreSQL URL');
    }
  }

  if (!validNodeEnvironments.has(nodeEnvironment)) {
    errors.push('NODE_ENV must be development, test, or production');
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push('PORT must be an integer between 1 and 65535');
  }

  if (!['true', 'false', true, false].includes(databaseSslSetting as string | boolean)) {
    errors.push('DATABASE_SSL must be true or false');
  }

  if (nodeEnvironment === 'production' && !databaseSsl) {
    errors.push('DATABASE_SSL must be true in production');
  }

  if (databaseSslCaFile && !databaseSsl) {
    errors.push('DATABASE_SSL_CA_FILE requires DATABASE_SSL=true');
  }

  if (!Number.isInteger(databasePoolMax) || databasePoolMax < 1 || databasePoolMax > 50) {
    errors.push('DATABASE_POOL_MAX must be an integer between 1 and 50');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid environment configuration: ${errors.join('; ')}`);
  }

  return {
    ...environment,
    DATABASE_URL: databaseUrl,
    DATABASE_SSL: databaseSsl,
    DATABASE_SSL_CA_FILE: databaseSslCaFile,
    DATABASE_POOL_MAX: databasePoolMax,
    NODE_ENV: nodeEnvironment,
    PORT: port,
  };
}
