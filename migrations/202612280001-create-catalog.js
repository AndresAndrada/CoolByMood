/* eslint-disable @typescript-eslint/no-require-imports */
// Inspect the live schema first; create, apply only the approved category
// transition, or abort without changes when the structure is not recognized.
const { planCatalogMigration } = require('../lib/catalog-migration.cjs');

async function readCatalogSnapshot(sequelize, transaction) {
  const query = (sql) => sequelize.query(sql, { transaction });
  const [relations] = await query(`
    SELECT c.relname, c.relkind
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = current_schema()
      AND c.relname IN ('categories', 'products', 'product_variants')`);
  const [columns] = await query(`
    SELECT table_name, column_name, udt_name, is_nullable, column_default
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name IN ('categories', 'products', 'product_variants')
    ORDER BY table_name, ordinal_position`);
  const [constraints] = await query(`
    SELECT rel.relname AS table_name, con.contype AS type,
      ARRAY(
        SELECT a.attname
        FROM unnest(COALESCE(con.conkey, '{}'::smallint[])) WITH ORDINALITY AS k(attnum, ord)
        JOIN pg_attribute a ON a.attrelid = con.conrelid AND a.attnum = k.attnum
        ORDER BY k.ord
      ) AS columns,
      frel.relname AS ref_table,
      ARRAY(
        SELECT a.attname
        FROM unnest(COALESCE(con.confkey, '{}'::smallint[])) WITH ORDINALITY AS k(attnum, ord)
        JOIN pg_attribute a ON a.attrelid = con.confrelid AND a.attnum = k.attnum
        ORDER BY k.ord
      ) AS ref_columns,
      pg_get_constraintdef(con.oid) AS definition
    FROM pg_constraint con
    JOIN pg_class rel ON rel.oid = con.conrelid
    JOIN pg_namespace n ON n.oid = rel.relnamespace
    LEFT JOIN pg_class frel ON frel.oid = con.confrelid
    WHERE n.nspname = current_schema()
      AND rel.relname IN ('categories', 'products', 'product_variants')
      AND con.contype IN ('p', 'u', 'f', 'c')
    ORDER BY rel.relname, con.contype, con.conname`);

  const snapshot = { categories: null, products: null, product_variants: null };
  for (const row of relations) {
    snapshot[row.relname] = { kind: row.relkind === 'r' ? 'table' : 'other', columns: [], constraints: [] };
  }
  for (const row of columns) {
    const entry = snapshot[row.table_name];
    if (!entry || entry.kind !== 'table') continue;
    entry.columns.push({
      name: row.column_name,
      type: row.udt_name,
      nullable: row.is_nullable === 'YES',
      default: row.column_default,
    });
  }
  for (const row of constraints) {
    const entry = snapshot[row.table_name];
    if (!entry || entry.kind !== 'table') continue;
    entry.constraints.push({
      type: row.type,
      columns: row.columns,
      refTable: row.ref_table ?? undefined,
      refColumns: row.ref_columns ?? undefined,
      definition: row.definition,
    });
  }
  return snapshot;
}

module.exports = {
  up(queryInterface) {
    const { sequelize } = queryInterface;
    return sequelize.transaction(async transaction => {
      const snapshot = await readCatalogSnapshot(sequelize, transaction);
      const plan = planCatalogMigration(snapshot);
      for (const statement of plan.statements) {
        await sequelize.query(statement, { transaction });
      }
    });
  },
  down() { throw new Error('Destructive catalog rollback is not supported'); },
};
