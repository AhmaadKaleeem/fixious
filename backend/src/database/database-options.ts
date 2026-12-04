import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';

export interface DatabaseSettings {
  DATABASE_URL: string;
  DATABASE_SSL: boolean;
  DATABASE_SSL_CA_FILE: string;
  DATABASE_POOL_MAX: number;
}

// Shared by the Nest app and the migration CLI so both connect the same way.
// Supabase is used as plain PostgreSQL (SYSTEM_DESIGN.md §17.2.1).
export function buildDatabaseOptions(settings: DatabaseSettings) {
  return {
    type: 'postgres',
    url: settings.DATABASE_URL,
    ssl: buildSsl(settings),
    // One bounded pool per process; never a connection per request.
    extra: {
      max: settings.DATABASE_POOL_MAX,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    },
    migrations: [join(import.meta.dirname, 'migrations', '*.js')],
    migrationsRun: false,
    synchronize: false,
  } satisfies DataSourceOptions;
}

function buildSsl(settings: DatabaseSettings) {
  if (!settings.DATABASE_SSL) return false;

  // Certificate verification stays on. Supabase's CA is not in Node's default
  // trust store, so supply it through DATABASE_SSL_CA_FILE.
  return {
    rejectUnauthorized: true,
    ...(settings.DATABASE_SSL_CA_FILE
      ? { ca: readFileSync(settings.DATABASE_SSL_CA_FILE, 'utf8') }
      : {}),
  };
}
