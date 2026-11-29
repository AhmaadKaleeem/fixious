import 'dotenv/config';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { validateEnvironment } from '../config/env.validation.js';

const environment = validateEnvironment(process.env);

export default new DataSource({
  type: 'postgres',
  url: environment.DATABASE_URL,
  entities: [],
  migrations: [join(import.meta.dirname, 'migrations', '*.js')],
  migrationsRun: false,
  synchronize: false,
});
