import test from 'node:test';
import assert from 'node:assert/strict';
import { planCatalogMigration } from './catalog-migration.cjs';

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

test('empty target creates the three catalog tables non-destructively with nullable img', () => {
  for (const snapshot of [{}, { categories: null, products: null, product_variants: null }]) {
    const plan = planCatalogMigration(snapshot);
    assert.equal(plan.action, 'create');
    assert.equal(plan.statements.length, 1);
    const sql = plan.statements[0];
    assert.match(sql, /CREATE TABLE categories/);
    assert.match(sql, /CREATE TABLE products/);
    assert.match(sql, /CREATE TABLE product_variants/);
    assert.match(sql, /img text,/);
    assert.doesNotMatch(sql, /img text NOT NULL/);
    assert.doesNotMatch(sql, /\b(DROP|TRUNCATE|DELETE)\b/i);
  }
});

test('recognized pre-existing schema only applies the initial category state', () => {
  const plan = planCatalogMigration(validSnapshot());
  assert.equal(plan.action, 'compatible');
  assert.equal(plan.statements.length, 1);
  const sql = plan.statements[0];
  assert.match(sql, /UPDATE categories/);
  assert.match(sql, /min_quantity = NULL/);
  assert.match(sql, /quantity_pricing_active = false/);
  assert.doesNotMatch(sql, /\b(CREATE|DROP|TRUNCATE|DELETE|INSERT|ALTER)\b/i);
  assert.doesNotMatch(sql, /\bproducts\b|\bprice\b|price_quantity/i);
});

test('unrecognized pre-existing schema aborts without returning statements', () => {
  const cases = [];
  const partial = validSnapshot();
  partial.products = null;
  partial.product_variants = null;
  cases.push(['partial tables', partial]);

  const view = validSnapshot();
  view.categories.kind = 'other';
  cases.push(['non-table relation', view]);

  const notNullImg = validSnapshot();
  notNullImg.products.columns.find(column => column.name === 'img').nullable = false;
  cases.push(['img NOT NULL', notNullImg]);

  const missingColumn = validSnapshot();
  missingColumn.products.columns = missingColumn.products.columns.filter(column => column.name !== 'promo_price');
  cases.push(['missing column', missingColumn]);

  const extraColumn = validSnapshot();
  extraColumn.categories.columns.push({ name: 'extra', type: 'text', nullable: true, default: null });
  cases.push(['extra column', extraColumn]);

  const wrongType = validSnapshot();
  wrongType.products.columns.find(column => column.name === 'price').type = 'int8';
  cases.push(['wrong type', wrongType]);

  const wrongDefault = validSnapshot();
  wrongDefault.categories.columns.find(column => column.name === 'quantity_pricing_active').default = 'true';
  cases.push(['wrong default', wrongDefault]);

  const missingConstraint = validSnapshot();
  missingConstraint.products.constraints = missingConstraint.products.constraints.filter(constraint => constraint.type !== 'u');
  cases.push(['missing unique', missingConstraint]);

  const looseCheck = validSnapshot();
  looseCheck.products.constraints.find(constraint => constraint.columns[0] === 'price').definition = 'CHECK ((price >= 1))';
  cases.push(['check without upper bound', looseCheck]);

  const wrongFk = validSnapshot();
  wrongFk.products.constraints.find(constraint => constraint.type === 'f').refTable = 'other';
  cases.push(['wrong FK target', wrongFk]);

  const extraConstraint = validSnapshot();
  extraConstraint.categories.constraints.push({ type: 'c', columns: ['name'], definition: 'CHECK ((length(name) > 0))' });
  cases.push(['extra constraint', extraConstraint]);

  for (const [label, snapshot] of cases) {
    assert.throws(() => planCatalogMigration(snapshot), /Unrecognized pre-existing catalog schema/, label);
  }
});
