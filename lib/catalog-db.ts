import 'server-only';
import { Sequelize } from 'sequelize';
import { connectionOptions, runtimeInstance } from './catalog-connection.cjs';
import { defineCatalog } from '../models/catalog.cjs';

export function getCatalogDb(): Sequelize {
  return runtimeInstance(globalThis, () => {
    const db = new Sequelize(connectionOptions(process.env, 'runtime'));
    defineCatalog(db);
    return db;
  });
}
