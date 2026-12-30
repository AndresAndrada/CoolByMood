// Pure migration planner. No connection or I/O on import.
const ENTITY_TABLES = ['categories', 'products', 'product_variants'];

// [name, udt_name, nullable, normalized default]
const EXPECTED_COLUMNS = {
  categories: [
    ['id', 'int4', false, 'nextval'],
    ['slug', 'text', false, 'none'],
    ['name', 'text', false, 'none'],
    ['min_quantity', 'int4', true, 'none'],
    ['quantity_pricing_active', 'bool', false, 'false'],
    ['created_at', 'timestamptz', false, 'now'],
    ['updated_at', 'timestamptz', false, 'now'],
  ],
  products: [
    ['id', 'int4', false, 'nextval'],
    ['slug', 'text', false, 'none'],
    ['name', 'text', false, 'none'],
    ['category_id', 'int4', false, 'none'],
    ['img', 'text', true, 'none'],
    ['short_description', 'text', false, 'none'],
    ['price', 'int4', false, 'none'],
    ['price_quantity', 'int4', false, 'none'],
    ['stock', 'int4', true, 'none'],
    ['promo_price', 'int4', true, 'none'],
    ['created_at', 'timestamptz', false, 'now'],
    ['updated_at', 'timestamptz', false, 'now'],
  ],
  product_variants: [
    ['id', 'int4', false, 'nextval'],
    ['product_id', 'int4', false, 'none'],
    ['key', 'text', false, 'none'],
    ['label', 'text', false, 'none'],
    ['stock', 'int4', true, 'none'],
    ['created_at', 'timestamptz', false, 'now'],
    ['updated_at', 'timestamptz', false, 'now'],
  ],
};

const EXPECTED_CONSTRAINTS = {
  categories: [
    { type: 'p', columns: ['id'] },
    { type: 'u', columns: ['slug'] },
    { type: 'c', columns: ['min_quantity'], ints: [1, 9999] },
  ],
  products: [
    { type: 'p', columns: ['id'] },
    { type: 'u', columns: ['slug'] },
    { type: 'f', columns: ['category_id'], refTable: 'categories', refColumns: ['id'] },
    { type: 'c', columns: ['price'], ints: [1, 99999999] },
    { type: 'c', columns: ['price_quantity'], ints: [1, 99999999] },
    { type: 'c', columns: ['stock'], ints: [0, 999999] },
  ],
  product_variants: [
    { type: 'p', columns: ['id'] },
    { type: 'f', columns: ['product_id'], refTable: 'products', refColumns: ['id'] },
    { type: 'u', columns: ['product_id', 'key'] },
    { type: 'c', columns: ['stock'], ints: [0, 999999] },
  ],
};

const CREATE_CATALOG_SQL = `
  CREATE TABLE categories (
    id serial PRIMARY KEY, slug text NOT NULL UNIQUE, name text NOT NULL,
    min_quantity integer CHECK (min_quantity BETWEEN 1 AND 9999),
    quantity_pricing_active boolean NOT NULL DEFAULT false,
    created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE TABLE products (
    id serial PRIMARY KEY, slug text NOT NULL UNIQUE, name text NOT NULL,
    category_id integer NOT NULL REFERENCES categories(id), img text, short_description text NOT NULL,
    price integer NOT NULL CHECK (price BETWEEN 1 AND 99999999),
    price_quantity integer NOT NULL CHECK (price_quantity BETWEEN 1 AND 99999999),
    stock integer CHECK (stock BETWEEN 0 AND 999999), promo_price integer,
    created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
  );
  CREATE TABLE product_variants (
    id serial PRIMARY KEY, product_id integer NOT NULL REFERENCES products(id), key text NOT NULL,
    label text NOT NULL, stock integer CHECK (stock BETWEEN 0 AND 999999), UNIQUE(product_id, key),
    created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
  );`;

// Approved initial category state for pre-existing categories. Product rows
// (including price and price_quantity) are never touched.
const INITIAL_CATEGORY_STATE_SQL = `
  UPDATE categories
  SET min_quantity = NULL, quantity_pricing_active = false
  WHERE min_quantity IS NOT NULL OR quantity_pricing_active = true;`;

function normalizeDefault(value) {
  if (value === null || value === undefined) return 'none';
  const text = String(value).trim().toLowerCase();
  if (text.startsWith('nextval(')) return 'nextval';
  if (text === 'now()') return 'now';
  if (text === 'false') return 'false';
  return text;
}

function normalizeActualConstraint(constraint) {
  if (!constraint || typeof constraint !== 'object') throw new Error('Unrecognized pre-existing catalog schema');
  const columns = Array.isArray(constraint.columns) ? [...constraint.columns] : null;
  if (!columns) throw new Error('Unrecognized pre-existing catalog schema');
  if (constraint.type === 'p' || constraint.type === 'u') {
    return JSON.stringify({ type: constraint.type, columns });
  }
  if (constraint.type === 'f') {
    return JSON.stringify({ type: 'f', columns, refTable: constraint.refTable, refColumns: constraint.refColumns });
  }
  if (constraint.type === 'c') {
    const definition = typeof constraint.definition === 'string' ? constraint.definition : '';
    const ints = (definition.match(/\d+/g) || []).map(Number).sort((a, b) => a - b);
    return JSON.stringify({ type: 'c', columns, ints });
  }
  return JSON.stringify({ type: constraint.type, columns });
}

function normalizeExpectedConstraint(constraint) {
  if (constraint.type === 'c') {
    return JSON.stringify({ type: 'c', columns: [...constraint.columns], ints: [...constraint.ints].sort((a, b) => a - b) });
  }
  if (constraint.type === 'f') {
    return JSON.stringify({ type: 'f', columns: [...constraint.columns], refTable: constraint.refTable, refColumns: [...constraint.refColumns] });
  }
  return JSON.stringify({ type: constraint.type, columns: [...constraint.columns] });
}

function validateTable(table, actual) {
  const fail = () => { throw new Error(`Unrecognized pre-existing catalog schema: ${table}`); };
  if (!actual || typeof actual !== 'object' || actual.kind !== 'table') fail();
  if (!Array.isArray(actual.columns) || !Array.isArray(actual.constraints)) fail();

  const expectedColumns = EXPECTED_COLUMNS[table];
  if (actual.columns.length !== expectedColumns.length) fail();
  const byName = new Map();
  for (const column of actual.columns) {
    if (!column || typeof column !== 'object' || typeof column.name !== 'string' || byName.has(column.name)) fail();
    byName.set(column.name, column);
  }
  for (const [name, type, nullable, defaultValue] of expectedColumns) {
    const column = byName.get(name);
    if (!column || column.type !== type || Boolean(column.nullable) !== nullable || normalizeDefault(column.default) !== defaultValue) fail();
  }

  const expectedConstraints = EXPECTED_CONSTRAINTS[table].map(normalizeExpectedConstraint).sort();
  let actualConstraints;
  try {
    actualConstraints = actual.constraints.map(normalizeActualConstraint).sort();
  } catch {
    fail();
  }
  if (actualConstraints.length !== expectedConstraints.length) fail();
  for (let i = 0; i < expectedConstraints.length; i += 1) {
    if (actualConstraints[i] !== expectedConstraints[i]) fail();
  }
}

// Returns a non-destructive plan or throws before any statement runs.
function planCatalogMigration(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') throw new Error('Unrecognized pre-existing catalog schema');
  const present = ENTITY_TABLES.filter(table => snapshot[table] !== null && snapshot[table] !== undefined);
  if (present.length === 0) return { action: 'create', statements: [CREATE_CATALOG_SQL] };
  if (present.length !== ENTITY_TABLES.length) {
    throw new Error(`Unrecognized pre-existing catalog schema: partial tables (${present.join(', ')})`);
  }
  for (const table of ENTITY_TABLES) validateTable(table, snapshot[table]);
  return { action: 'compatible', statements: [INITIAL_CATEGORY_STATE_SQL] };
}

module.exports = { planCatalogMigration };
