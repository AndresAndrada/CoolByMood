import test from "node:test";
import assert from "node:assert/strict";

import {
  CART_STORAGE_VERSION,
  checkAvailability,
  computeLineTotal,
  computeOrderTotal,
  normalizeCart,
  readVersionedCart,
  validateCartAgainstCatalog,
  wrapVersionedCart,
} from "./cart-service.ts";
import { formatARS } from "../lib/format-ars.ts";

const limits = { maxLines: 50, maxLineNotes: 500, maxTotalNotes: 5000 };

const catalog = [
  {
    id: 1,
    name: "Remera oversize",
    price: 18900,
    stock: 5,
    variants: [
      { id: "size-s", label: "S", stock: 3 },
      { id: "size-m", label: "M" },
    ],
  },
  {
    id: 2,
    name: "Taza de cerámica",
    price: 9800,
    stock: 0,
  },
  {
    id: 3,
    name: "Botella térmica",
    price: 15400,
    variants: [{ id: "capacity-12oz", label: "12 oz" }],
  },
  {
    id: 4,
    name: "Planner semanal",
    price: 7600,
  },
];

test("computes integer ARS line totals and formats them", () => {
  assert.equal(computeLineTotal(18900, 2), 37800);
  assert.equal(formatARS(computeLineTotal(18900, 2)), "$37.800");
  assert.equal(computeLineTotal(12500.6, 1), 12501);
  assert.equal(computeLineTotal(Number.NaN, 1), 0);
  assert.equal(computeLineTotal(100, Number.POSITIVE_INFINITY), 0);
});

test("computes order totals that ignore non-finite values and stay non-negative", () => {
  assert.equal(computeOrderTotal([100, 200]), 300);
  assert.equal(
    computeOrderTotal([100, Number.NaN, Number.POSITIVE_INFINITY, 200]),
    300,
  );
  assert.equal(computeOrderTotal([-100, 50]), 0);
  assert.equal(computeOrderTotal([]), 0);
});

test("returns an empty partial-valid result for an empty cart", () => {
  const result = validateCartAgainstCatalog([], catalog, formatARS);

  assert.deepEqual(result.lines, []);
  assert.equal(result.orderTotal, 0);
  assert.equal(result.orderTotalFormatted, "$0");
  assert.equal(result.currency, "ARS");
  assert.equal(result.hasInvalidLines, false);
});

test("prices a valid line with catalog name, variant label and totals", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 1, variantId: "size-s", quantity: 2, notes: "Hola" }],
    catalog,
    formatARS,
  );

  assert.equal(result.hasInvalidLines, false);
  assert.equal(result.orderTotal, 37800);
  assert.equal(result.orderTotalFormatted, "$37.800");

  const line = result.lines[0];
  assert.equal(line.valid, true);
  if (line.valid) {
    assert.equal(line.productName, "Remera oversize");
    assert.equal(line.variantLabel, "S");
    assert.equal(line.quantity, 2);
    assert.equal(line.notes, "Hola");
    assert.equal(line.unitPrice, 18900);
    assert.equal(line.unitPriceFormatted, "$18.900");
    assert.equal(line.lineTotal, 37800);
    assert.equal(line.lineTotalFormatted, "$37.800");
  }
});

test("order total sums only the valid lines", () => {
  const result = validateCartAgainstCatalog(
    [
      { productId: 4, quantity: 1 },
      { productId: 999, quantity: 2 },
    ],
    catalog,
    formatARS,
  );

  assert.equal(result.hasInvalidLines, true);
  assert.equal(result.orderTotal, 7600);
  assert.equal(result.orderTotalFormatted, "$7.600");

  const invalid = result.lines[1];
  assert.equal(invalid.valid, false);
  if (!invalid.valid) {
    assert.equal(invalid.error.code, "UNKNOWN_PRODUCT");
  }
});

test("merges only identical product, variant and notes lines", () => {
  const result = normalizeCart(
    [
      { productId: 1, variantId: "  size-s ", quantity: 1, notes: "  Hola " },
      { productId: 1, variantId: "size-s", quantity: 2, notes: "Hola" },
      { productId: 1, variantId: "size-s", quantity: 1, notes: "Otra nota" },
      { productId: 1, variantId: "size-m", quantity: 1, notes: "Hola" },
    ],
    limits,
  );

  assert.equal(result.ok, true);
  if (!result.ok) {
    return;
  }

  assert.equal(result.lines.length, 3);

  const merged = result.lines.find(
    (line) => line.variantId === "size-s" && line.notes === "Hola",
  );
  assert.ok(merged);
  assert.equal(merged.quantity, 3);

  assert.ok(
    result.lines.some(
      (line) => line.variantId === "size-s" && line.notes === "Otra nota",
    ),
  );
  assert.ok(
    result.lines.some(
      (line) => line.variantId === "size-m" && line.notes === "Hola",
    ),
  );
});

test("rejects an unknown product with a Spanish line error", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 999, quantity: 1 }],
    catalog,
    formatARS,
  );

  const line = result.lines[0];
  assert.equal(line.valid, false);
  if (!line.valid) {
    assert.equal(line.error.code, "UNKNOWN_PRODUCT");
    assert.match(line.error.message, /no está disponible/);
  }
});

test("requires a variant when the product defines variants", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 1, quantity: 1 }],
    catalog,
    formatARS,
  );

  const line = result.lines[0];
  assert.equal(line.valid, false);
  if (!line.valid) {
    assert.equal(line.error.code, "VARIANT_REQUIRED");
  }
});

test("rejects an unknown variant", () => {
  const unknown = validateCartAgainstCatalog(
    [{ productId: 1, variantId: "size-xx", quantity: 1 }],
    catalog,
    formatARS,
  );
  assert.equal(unknown.lines[0].valid, false);
  if (!unknown.lines[0].valid) {
    assert.equal(unknown.lines[0].error.code, "UNKNOWN_VARIANT");
  }

  const notAllowed = validateCartAgainstCatalog(
    [{ productId: 4, variantId: "default", quantity: 1 }],
    catalog,
    formatARS,
  );
  assert.equal(notAllowed.lines[0].valid, false);
  if (!notAllowed.lines[0].valid) {
    assert.equal(notAllowed.lines[0].error.code, "UNKNOWN_VARIANT");
  }
});

test("rejects invalid quantities", () => {
  for (const quantity of [0, -1, 1.5, Number.NaN]) {
    const result = validateCartAgainstCatalog(
      [{ productId: 4, quantity }],
      catalog,
      formatARS,
    );
    const line = result.lines[0];
    assert.equal(line.valid, false, `quantity ${quantity} should fail`);
    if (!line.valid) {
      assert.equal(line.error.code, "INVALID_QUANTITY");
    }
  }
});

test("blocks a quantity above the variant stock and names the availability", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 1, variantId: "size-s", quantity: 4 }],
    catalog,
    formatARS,
  );

  const line = result.lines[0];
  assert.equal(line.valid, false);
  if (!line.valid) {
    assert.equal(line.error.code, "INSUFFICIENT_STOCK");
    assert.match(line.error.message, /3/);
  }
});

test("blocks an item whose product stock is zero", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 2, quantity: 1 }],
    catalog,
    formatARS,
  );

  const line = result.lines[0];
  assert.equal(line.valid, false);
  if (!line.valid) {
    assert.equal(line.error.code, "INSUFFICIENT_STOCK");
    assert.match(line.error.message, /No hay stock/);
  }
});

test("treats absent stock as available", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 3, variantId: "capacity-12oz", quantity: 100 }],
    catalog,
    formatARS,
  );

  assert.equal(result.lines[0].valid, true);
  assert.equal(result.hasInvalidLines, false);
});

test("falls back to product stock when the variant has no stock", () => {
  const withinStock = validateCartAgainstCatalog(
    [{ productId: 1, variantId: "size-m", quantity: 5 }],
    catalog,
    formatARS,
  );
  assert.equal(withinStock.lines[0].valid, true);

  const overStock = validateCartAgainstCatalog(
    [{ productId: 1, variantId: "size-m", quantity: 6 }],
    catalog,
    formatARS,
  );
  assert.equal(overStock.lines[0].valid, false);
});

test("checkAvailability handles absent, present and zero stock", () => {
  assert.equal(checkAvailability(catalog[3], undefined, 1).available, true);

  const exact = checkAvailability(catalog[0], catalog[0].variants[0], 3);
  assert.equal(exact.available, true);
  assert.equal(exact.availableQuantity, 3);

  const over = checkAvailability(catalog[0], catalog[0].variants[0], 4);
  assert.equal(over.available, false);
  assert.equal(over.availableQuantity, 3);

  const zero = checkAvailability(catalog[1], undefined, 1);
  assert.equal(zero.available, false);
  assert.equal(zero.availableQuantity, 0);
});

test("rejects an invalid trusted catalog price", () => {
  const result = validateCartAgainstCatalog(
    [{ productId: 99, quantity: 1 }],
    [{ id: 99, name: "Roto", price: Number.NaN }],
    formatARS,
  );

  const line = result.lines[0];
  assert.equal(line.valid, false);
  if (!line.valid) {
    assert.equal(line.error.code, "INVALID_PRICE");
  }
});

test("normalizeCart rejects invalid product ids, quantities and non-arrays", () => {
  assert.equal(normalizeCart(null, limits).ok, false);
  assert.equal(
    normalizeCart([{ productId: "1", quantity: 1 }], limits).ok,
    false,
  );
  assert.equal(
    normalizeCart([{ productId: 1, quantity: 0 }], limits).ok,
    false,
  );
});

test("normalizeCart enforces the injected limits", () => {
  const tiny = { maxLines: 2, maxLineNotes: 5, maxTotalNotes: 8 };

  const tooMany = normalizeCart(
    [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 1 },
      { productId: 3, quantity: 1 },
    ],
    tiny,
  );
  assert.equal(tooMany.ok, false);
  if (!tooMany.ok) {
    assert.ok(tooMany.errors.some((error) => error.code === "TOO_MANY_LINES"));
  }

  const lineTooLong = normalizeCart(
    [{ productId: 1, quantity: 1, notes: "123456" }],
    tiny,
  );
  assert.equal(lineTooLong.ok, false);
  if (!lineTooLong.ok) {
    assert.ok(lineTooLong.errors.some((error) => error.code === "NOTES_TOO_LONG"));
  }

  const totalTooLong = normalizeCart(
    [
      { productId: 1, quantity: 1, notes: "12345" },
      { productId: 2, quantity: 1, notes: "12345" },
    ],
    tiny,
  );
  assert.equal(totalTooLong.ok, false);
  if (!totalTooLong.ok) {
    assert.ok(
      totalTooLong.errors.some((error) => error.code === "TOTAL_NOTES_TOO_LONG"),
    );
  }
});

test("wrapVersionedCart and readVersionedCart round-trip valid lines", () => {
  const lines = [
    { productId: 1, variantId: "size-s", quantity: 2, notes: "Hola" },
    { productId: 4, quantity: 1 },
  ];

  const wrapped = wrapVersionedCart(lines);
  assert.equal(wrapped.version, CART_STORAGE_VERSION);

  const read = readVersionedCart(JSON.stringify(wrapped), limits);
  assert.equal(read.status, "ok");
  if (read.status === "ok") {
    assert.deepEqual(read.lines, lines);
  }
});

test("readVersionedCart treats missing data as a quiet empty cart", () => {
  assert.deepEqual(readVersionedCart(null, limits), {
    status: "empty",
    notice: false,
  });
  assert.deepEqual(readVersionedCart(undefined, limits), {
    status: "empty",
    notice: false,
  });
  assert.deepEqual(readVersionedCart("", limits), {
    status: "empty",
    notice: false,
  });
});

test("readVersionedCart flags corrupt JSON, wrong version and invalid lines", () => {
  assert.deepEqual(readVersionedCart("{oops", limits), {
    status: "empty",
    notice: true,
  });
  assert.deepEqual(
    readVersionedCart(JSON.stringify({ version: 0, lines: [] }), limits),
    { status: "empty", notice: true },
  );
  assert.deepEqual(
    readVersionedCart(
      JSON.stringify({ version: 1, lines: [{ productId: "x", quantity: 1 }] }),
      limits,
    ),
    { status: "empty", notice: true },
  );
  assert.deepEqual(
    readVersionedCart(
      JSON.stringify({
        version: 1,
        lines: [{ productId: 1, quantity: 1, notes: "a".repeat(501) }],
      }),
      limits,
    ),
    { status: "empty", notice: true },
  );
});

test("forged price, total and stock fields are ignored and totals are unchanged", () => {
  const baseline = validateCartAgainstCatalog(
    [{ productId: 4, quantity: 2 }],
    catalog,
    formatARS,
  );

  const forgedLine = {
    productId: 4,
    quantity: 2,
    price: 1,
    total: 1,
    stock: 0,
  };

  const forged = validateCartAgainstCatalog([forgedLine], catalog, formatARS);
  assert.equal(forged.orderTotal, baseline.orderTotal);
  assert.equal(forged.orderTotalFormatted, baseline.orderTotalFormatted);
  assert.equal(forged.lines[0].valid, true);

  const normalized = normalizeCart([forgedLine], limits);
  assert.equal(normalized.ok, true);
  if (normalized.ok) {
    assert.equal("price" in normalized.lines[0], false);
    assert.equal("total" in normalized.lines[0], false);
    assert.equal("stock" in normalized.lines[0], false);
  }
});
