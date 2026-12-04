import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildDatabaseOptions } from './database-options.js';

const local = {
  DATABASE_URL: 'postgresql://user:pass@localhost/app',
  DATABASE_SSL: false,
  DATABASE_SSL_CA_FILE: '',
  DATABASE_POOL_MAX: 10,
};

describe('buildDatabaseOptions', () => {
  it('uses a bounded pool without SSL for local PostgreSQL', () => {
    const options = buildDatabaseOptions(local);
    expect(options.ssl).toBe(false);
    expect(options.extra.max).toBe(10);
    expect(options.synchronize).toBe(false);
  });

  it('verifies the server certificate with the supplied CA when SSL is on', () => {
    const caFile = join(mkdtempSync(join(tmpdir(), 'fixious-ca-')), 'ca.crt');
    writeFileSync(caFile, 'test-ca');

    const options = buildDatabaseOptions({
      ...local,
      DATABASE_SSL: true,
      DATABASE_SSL_CA_FILE: caFile,
    });

    expect(options.ssl).toEqual({ rejectUnauthorized: true, ca: 'test-ca' });
  });
});
