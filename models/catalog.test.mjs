import test from 'node:test';
import assert from 'node:assert/strict';
import sequelizePackage from 'sequelize';
import { defineCatalog } from './catalog.cjs';
import { connectionOptions, runtimeInstance } from '../lib/catalog-connection.cjs';
import { categories, products, variants, initializePrices } from '../lib/catalog-initial-state.cjs';

// No pg driver: even an accidental connection cannot reach PostgreSQL.
const db = new sequelizePackage.Sequelize('fixture', 'fixture', 'fixture', { dialect: 'postgres', dialectModule: {}, logging: false });
const catalog = defineCatalog(db);
const { Category, Product, ProductVariant } = catalog;

test('defineCatalog synchronously returns the three models registered on the supplied instance', () => {
  assert.deepEqual(Object.keys(catalog), ['Category', 'Product', 'ProductVariant']);
  for (const [name, model] of Object.entries(catalog)) {
    assert.equal(model, db.model(name));
    assert.equal(model.sequelize, db);
  }
});

test('catalog preserves columns, types, nullability, primary keys and defaults', () => {
  function check(model, table, columns) {
    assert.equal(model.getTableName(), table);
    assert.deepEqual(model.primaryKeyAttributes, ['id']);
    const attributes = model.getAttributes();
    assert.equal(attributes.id.autoIncrement, true);
    const actual = {};
    for (const [name, attr] of Object.entries(attributes)) {
      actual[name] = [attr.field, attr.type.key, attr.allowNull];
      assert.equal(attr.defaultValue, name === 'quantityPricingActive' ? false : undefined);
    }
    assert.deepEqual(actual, {
      id: ['id', 'INTEGER', false],
      ...columns,
      createdAt: ['created_at', 'DATE', false],
      updatedAt: ['updated_at', 'DATE', false],
    });
  }
  check(Category, 'categories', {
    slug: ['slug', 'TEXT', false],
    name: ['name', 'TEXT', false],
    minQuantity: ['min_quantity', 'INTEGER', true],
    quantityPricingActive: ['quantity_pricing_active', 'BOOLEAN', false],
  });
  check(Product, 'products', {
    slug: ['slug', 'TEXT', false],
    name: ['name', 'TEXT', false],
    categoryId: ['category_id', 'INTEGER', false],
    img: ['img', 'TEXT', true],
    shortDescription: ['short_description', 'TEXT', false],
    price: ['price', 'INTEGER', false],
    priceQuantity: ['price_quantity', 'INTEGER', false],
    stock: ['stock', 'INTEGER', true],
    promoPrice: ['promo_price', 'INTEGER', undefined],
  });
  check(ProductVariant, 'product_variants', {
    productId: ['product_id', 'INTEGER', false],
    key: ['key', 'TEXT', false],
    label: ['label', 'TEXT', false],
    stock: ['stock', 'INTEGER', true],
  });
});

test('slugs are unique and variant keys are unique only within a product', () => {
  for (const model of Object.values(catalog)) {
    const unique = Object.values(model.getAttributes()).filter(attr => attr.unique);
    assert.deepEqual(unique.map(attr => attr.field), model === ProductVariant ? [] : ['slug']);
  }
  assert.deepEqual(Category.options.indexes, []);
  assert.deepEqual(Product.options.indexes, []);
  assert.deepEqual(ProductVariant.options.indexes.map(({ name, unique, fields }) => ({ name, unique, fields })), [
    { name: 'product_variants_product_id_key', unique: true, fields: ['product_id', 'key'] },
  ]);
});

test('both catalog relationships retain their aliases, directions and foreign keys', () => {
  for (const [source, alias, type, target, key] of [
    [Category, 'Products', 'HasMany', Product, 'categoryId'],
    [Product, 'Category', 'BelongsTo', Category, 'categoryId'],
    [Product, 'ProductVariants', 'HasMany', ProductVariant, 'productId'],
    [ProductVariant, 'Product', 'BelongsTo', Product, 'productId'],
  ]) {
    const association = source.associations[alias];
    assert.equal(association.associationType, type);
    assert.equal(association.source, source);
    assert.equal(association.target, target);
    assert.equal(association.foreignKey, key);
  }
});

test('local loopback options; cloud runtime paths require pooled endpoint and trusted TLS', () => {
  const local = { HOST_DATABASE: '127.0.0.1', PORT_DATABASE: '5432', NAME_DATABASE: 'fixture', USER_DATABASE: 'fixture', PASSWORD_DATABASE: 'fixture' };
  assert.equal(connectionOptions(local, 'runtime').port, 5432);
  assert.throws(() => connectionOptions({ ...local, HOST_DATABASE: 'remote.invalid' }, 'runtime'));
  for (const mode of [{ VERCEL: '1' }, { NODE_ENV: 'production' }]) {
    const cloud = { ...mode, DATABASE_URL_POOLED: 'postgres://test:test@pool.invalid/test', DATABASE_URL_DIRECT: 'postgres://test:test@direct.invalid/test' };
    const options = connectionOptions(cloud, 'runtime');
    assert.equal(options.host, 'pool.invalid');
    assert.equal(options.pool.max, 2);
    assert.deepEqual(options.dialectOptions.ssl, { require: true, rejectUnauthorized: true, servername: 'pool.invalid' });
    assert.throws(() => connectionOptions({ ...cloud, DATABASE_URL_POOLED: undefined }, 'runtime'));
    assert.throws(() => connectionOptions({ ...cloud, DATABASE_URL_POOLED: cloud.DATABASE_URL_POOLED + '?sslmode=disable' }, 'runtime'));
  }
});

test('provisional seed leaves img pending (null) and never uses the non-public asset path', () => {
  assert.ok(products.every(product => product.img === null));
  assert.ok(products.every(product => Object.hasOwn(product, 'img')));
  assert.ok(!JSON.stringify(products).includes('assets/coolbymood.png'));
});

test('Product.img accepts pending null and preserves an exact secure_url', async () => {
  const pending = Product.build({ img: null });
  await pending.validate({ fields: ['img'] });
  assert.equal(pending.img, null);
  const secureUrl = 'https://cdn.example.test/a1b2c3/photo.png';
  const uploaded = Product.build({ img: secureUrl });
  await uploaded.validate({ fields: ['img'] });
  assert.equal(uploaded.img, secureUrl);
});

test('concurrent callers share one instance per runtime, not across runtimes', async () => {
  const runtime = {}; let calls = 0;
  const create = () => ({ sequence: ++calls });
  const results = await Promise.all(Array.from({ length: 20 }, () => Promise.resolve().then(() => runtimeInstance(runtime, create))));
  assert.equal(new Set(results).size, 1);
  assert.equal(calls, 1);
  assert.notEqual(runtimeInstance({}, create), results[0]);
});

test('catalog initial state and one-time price initialization', () => {
  assert.equal(categories.length, 4);
  assert.ok(categories.every(c => c.min_quantity === null && c.quantity_pricing_active === false));
  assert.equal(variants.length, 10);
  assert.deepEqual(products.map(initializePrices).map(p => [p.price, p.price_quantity]), [
    [18900,18900], [32500,32500], [15400,15400], [9800,6900], [7600,6900], [3200,3200],
  ]);
  const changed = { ...initializePrices(products[0]), price: 19900 };
  assert.equal(initializePrices(changed).price_quantity, 18900);
  assert.equal(initializePrices({ ...products[4], price_quantity: 6500 }).price, 7600);
});

// Stage edits in a model instance. Keep only validated data in an in-memory fixture.
for (const [model, field, low, high, nullable] of [
  [Product, 'price', 1, 99999999, false], [Product, 'priceQuantity', 1, 99999999, false],
  [Category, 'minQuantity', 1, 9999, true], [Product, 'stock', 0, 999999, true], [ProductVariant, 'stock', 0, 999999, true],
]) {
  test(`${model.name}.${field} accepts boundaries, distinguishes absent/null/zero and rejects invalid edits`, async () => {
    let saved = { [field]: low };
    async function stage(patch) {
      const row = model.build(saved);
      row.set(patch);
      await row.validate({ fields: [field] });
      saved = row.get({ plain: true });
    }
    for (const value of [low, high, ...(nullable ? [null] : [])]) {
      await stage({ [field]: value }); await stage({});
      assert.equal(saved[field], value);
    }
    await stage({ [field]: high });
    for (const value of [low - 1, high + 1, -1, 1.5, 'invalid', ...(nullable ? [] : [null])]) {
      await assert.rejects(stage({ [field]: value }));
      assert.equal(saved[field], high);
    }
  });
}

test('pausing or reactivating one category preserves its minimum and other fixture values', () => {
  const planner = Category.build({ minQuantity: 2, quantityPricingActive: true });
  const textile = Category.build({ minQuantity: 10, quantityPricingActive: true });
  const product = Product.build({ price: 7600, priceQuantity: 6900 });
  for (const active of [false, true]) {
    planner.set({ quantityPricingActive: active });
    assert.deepEqual([planner.quantityPricingActive, planner.minQuantity, textile.quantityPricingActive, textile.minQuantity, product.price, product.priceQuantity], [active, 2, true, 10, 7600, 6900]);
  }
});
