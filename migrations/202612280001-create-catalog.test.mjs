import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const migration = require('./202612280001-create-catalog.js');

const DESTRUCTIVE = /\b(DROP|TRUNCATE|DELETE|ALTER)\b/i;

function validSnapshot() {
  return {
    categories: {
      kind: 'table',
      columns: [
        { name: 'id', type: 'int4', nullable: false, default: "nextval('categories_id_seq'::regclass)" },
        { name: 'slug', type: 'text', nullable: false, default: null },
        { name: 'name', type: 'text', nullable: false, default: null },
        { name: 'min_quantity', type: 'int4', nullable: true, default: null },
        { name: 'quantity_pricing_active', type: 'bool', nullable: false, default: 'false' },
        { name: 'created_at', type: 'timestamptz', nullable: false, default: 'now()' },
        { name: 'updated_at', type: 'timestamptz', nullable: false, default: 'now()' },
      ],
      constraints: [
        { type: 'p', columns: ['id'] },
        { type: 'u', columns: ['slug'] },
        { type: 'c', columns: ['min_quantity'], definition: 'CHECK (((min_quantity >= 1) AND (min_quantity <= 9999)))' },
      ],
    },
    products: {
      kind: 'table',
      columns: [
        { name: 'id', type: 'int4', nullable: false, default: "nextval('products_id_seq'::regclass)" },
        { name: 'slug', type: 'text', nullable: false, default: null },
        { name: 'name', type: 'text', nullable: false, default: null },
        { name: 'category_id', type: 'int4', nullable: false, default: null },
        { name: 'img', type: 'text', nullable: true, default: null },
        { name: 'short_description', type: 'text', nullable: false, default: null },
        { name: 'price', type: 'int4', nullable: false, default: null },
        { name: 'price_quantity', type: 'int4', nullable: false, default: null },
        { name: 'stock', type: 'int4', nullable: true, default: null },
        { name: 'promo_price', type: 'int4', nullable: true, default: null },
        { name: 'created_at', type: 'timestamptz', nullable: false, default: 'now()' },
        { name: 'updated_at', type: 'timestamptz', nullable: false, default: 'now()' },
      ],
      constraints: [
        { type: 'p', columns: ['id'] },
        { type: 'u', columns: ['slug'] },
        { type: 'f', columns: ['category_id'], refTable: 'categories', refColumns: ['id'], definition: 'FOREIGN KEY (category_id) REFERENCES categories(id)' },
        { type: 'c', columns: ['price'], definition: 'CHECK (((price >= 1) AND (price <= 99999999)))' },
        { type: 'c', columns: ['price_quantity'], definition: 'CHECK (((price_quantity >= 1) AND (price_quantity <= 99999999)))' },
        { type: 'c', columns: ['stock'], definition: 'CHECK (((stock >= 0) AND (stock <= 999999)))' },
      ],
    },
    product_variants: {
      kind: 'table',
      columns: [
        { name: 'id', type: 'int4', nullable: false, default: "nextval('product_variants_id_seq'::regclass)" },
        { name: 'product_id', type: 'int4', nullable: false, default: null },
        { name: 'key', type: 'text', nullable: false, default: null },
        { name: 'label', type: 'text', nullable: false, default: null },
        { name: 'stock', type: 'int4', nullable: true, default: null },
        { name: 'created_at', type: 'timestamptz', nullable: false, default: 'now()' },
        { name: 'updated_at', type: 'timestamptz', nullable: false, default: 'now()' },
      ],
      constraints: [
        { type: 'p', columns: ['id'] },
        { type: 'f', columns: ['product_id'], refTable: 'products', refColumns: ['id'], definition: 'FOREIGN KEY (product_id) REFERENCES products(id)' },
        { type: 'u', columns: ['product_id', 'key'] },
        { type: 'c', columns: ['stock'], definition: 'CHECK (((stock >= 0) AND (stock <= 999999)))' },
      ],
    },
  };
}

function toRows(snapshot) {
  const relations = [];
  const columns = [];
  const constraints = [];
  for (const [table, tableSnapshot] of Object.entries(snapshot ?? {})) {
    if (!tableSnapshot || typeof tableSnapshot !== 'object') continue;
    relations.push({ relname: table, relkind: tableSnapshot.kind === 'table' ? 'r' : 'v' });
    for (const column of tableSnapshot.columns ?? []) {
      columns.push({
        table_name: table,
        column_name: column.name,
        udt_name: column.type,
        is_nullable: column.nullable ? 'YES' : 'NO',
        column_default: column.default ?? null,
      });
    }
    for (const constraint of tableSnapshot.constraints ?? []) {
      constraints.push({
        table_name: table,
        type: constraint.type,
        columns: constraint.columns,
        ref_table: constraint.refTable ?? null,
        ref_columns: constraint.refColumns ?? null,
        definition: constraint.definition ?? null,
      });
    }
  }
  return { relations, columns, constraints };
}

function createFakeQueryInterface(snapshot, { failOn } = {}) {
  const rows = toRows(snapshot);
  const transaction = { id: 'fake-transaction' };
  const calls = [];
  const statements = [];
  let state = 'idle';

  const sequelize = {
    async query(sql, options) {
      assert.equal(options?.transaction, transaction, 'every query must run inside the transaction');
      calls.push(sql);
      if (sql.includes('c.relkind')) return [rows.relations];
      if (sql.includes('FROM information_schema.columns')) return [rows.columns];
      if (sql.includes('FROM pg_constraint con')) return [rows.constraints];
      statements.push(sql);
      if (failOn && failOn(sql)) throw new Error('simulated statement failure');
      return [[], 0];
    },
    async transaction(callback) {
      state = 'started';
      try {
        const result = await callback(transaction);
        state = 'committed';
        return result;
      } catch (error) {
        state = 'rolled_back';
        throw error;
      }
    },
  };

  return {
    queryInterface: { sequelize },
    calls,
    statements,
    get state() {
      return state;
    },
  };
}

test('empty target creates the catalog inside a committed transaction without destructive SQL', async () => {
  for (const snapshot of [{}, { categories: null, products: null, product_variants: null }]) {
    const fake = createFakeQueryInterface(snapshot);
    await migration.up(fake.queryInterface);
    assert.equal(fake.state, 'committed');
    assert.equal(fake.statements.length, 1);
    const [statement] = fake.statements;
    assert.match(statement, /CREATE TABLE categories/);
    assert.match(statement, /CREATE TABLE products/);
    assert.match(statement, /CREATE TABLE product_variants/);
    assert.doesNotMatch(statement, DESTRUCTIVE);
    assert.ok(fake.calls.every(sql => !DESTRUCTIVE.test(sql)));
  }
});

test('recognized schema only updates initial category state and never touches prices', async () => {
  const fake = createFakeQueryInterface(validSnapshot());
  await migration.up(fake.queryInterface);
  assert.equal(fake.state, 'committed');
  assert.equal(fake.statements.length, 1);
  const [statement] = fake.statements;
  assert.match(statement, /^\s*UPDATE categories\b/);
  assert.match(statement, /min_quantity = NULL/);
  assert.match(statement, /quantity_pricing_active = false/);
  assert.doesNotMatch(statement, /\bproducts\b|\bprice\b|price_quantity/i);
  assert.doesNotMatch(statement, DESTRUCTIVE);
  assert.ok(fake.calls.every(sql => !DESTRUCTIVE.test(sql)));
});

test('partial or unknown schema rolls back before executing any planned statement', async () => {
  const cases = [];

  const partial = validSnapshot();
  partial.products = null;
  partial.product_variants = null;
  cases.push(['partial tables', partial]);

  const wrongType = validSnapshot();
  wrongType.products.columns.find(column => column.name === 'price').type = 'int8';
  cases.push(['unknown price column type', wrongType]);

  const extraConstraint = validSnapshot();
  extraConstraint.categories.constraints.push({ type: 'c', columns: ['name'], definition: 'CHECK ((length(name) > 0))' });
  cases.push(['extra constraint', extraConstraint]);

  for (const [label, snapshot] of cases) {
    const fake = createFakeQueryInterface(snapshot);
    await assert.rejects(migration.up(fake.queryInterface), /Unrecognized pre-existing catalog schema/, label);
    assert.equal(fake.state, 'rolled_back', label);
    assert.equal(fake.statements.length, 0, label);
    assert.equal(fake.calls.length, 3, label);
    assert.ok(fake.calls.every(sql => /^\s*SELECT\b/i.test(sql)), label);
    assert.ok(fake.calls.every(sql => !DESTRUCTIVE.test(sql)), label);
  }
});

test('rolls back when a planned statement fails inside the transaction', async () => {
  const fake = createFakeQueryInterface(validSnapshot(), { failOn: () => true });
  await assert.rejects(migration.up(fake.queryInterface), /simulated statement failure/);
  assert.equal(fake.state, 'rolled_back');
  assert.equal(fake.statements.length, 1);
  assert.ok(fake.calls.every(sql => !DESTRUCTIVE.test(sql)));
});

test('down is disabled and executes no destructive SQL', () => {
  const fake = createFakeQueryInterface(validSnapshot());
  assert.throws(() => migration.down(fake.queryInterface), /Destructive catalog rollback is not supported/);
  assert.equal(fake.calls.length, 0);
  assert.equal(fake.statements.length, 0);
});
