import 'dotenv/config';
import { DataSource } from 'typeorm';
import { validateEnvironment } from '../config/env.validation.js';
import { buildDatabaseOptions } from './database-options.js';

const environment = validateEnvironment(process.env);

export default new DataSource({
  ...buildDatabaseOptions(environment),
  entities: [],
});
