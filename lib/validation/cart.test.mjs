import test from "node:test";
import assert from "node:assert/strict";

import {
  CART_LIMITS,
  cartLineSchema,
  cartRequestSchema,
} from "./cart.ts";

test("accepts a valid cart line and trims optional fields", () => {
  const parsed = cartLineSchema.parse({
    productId: 7,
    variantId: "  size-m  ",
    quantity: 2,
    notes: "  Nombre: Ana  ",
  });

  assert.deepEqual(parsed, {
    productId: 7,
    variantId: "size-m",
    quantity: 2,
    notes: "Nombre: Ana",
  });
});

test("strips forged price, total and stock fields from a line", () => {
  const parsed = cartLineSchema.parse({
    productId: 1,
    quantity: 1,
    price: 1,
    total: 1,
    stock: 999,
  });

  assert.deepEqual(parsed, { productId: 1, quantity: 1 });
  assert.equal("price" in parsed, false);
  assert.equal("total" in parsed, false);
  assert.equal("stock" in parsed, false);
});

test("strips forged top-level fields from the cart request", () => {
  const parsed = cartRequestSchema.parse({
    lines: [{ productId: 1, quantity: 1, price: 1 }],
    price: 1,
    total: 1,
    stock: 999,
  });

  assert.deepEqual(parsed, { lines: [{ productId: 1, quantity: 1 }] });
  assert.equal("price" in parsed, false);
  assert.equal("total" in parsed, false);
  assert.equal("stock" in parsed, false);
});

test("rejects a missing or empty cart", () => {
  assert.equal(cartRequestSchema.safeParse({}).success, false);
  assert.equal(cartRequestSchema.safeParse({ lines: [] }).success, false);
});

test(`rejects more than ${CART_LIMITS.maxLines} lines`, () => {
  const lines = Array.from({ length: CART_LIMITS.maxLines + 1 }, (_, index) => ({
    productId: index + 1,
    quantity: 1,
  }));

  assert.equal(cartRequestSchema.safeParse({ lines }).success, false);
});

test("accepts exactly the maximum number of lines", () => {
  const lines = Array.from({ length: CART_LIMITS.maxLines }, (_, index) => ({
    productId: index + 1,
    quantity: 1,
  }));

  assert.equal(cartRequestSchema.safeParse({ lines }).success, true);
});

test(`rejects per-line notes over ${CART_LIMITS.maxLineNotes} characters`, () => {
  const result = cartLineSchema.safeParse({
    productId: 1,
    quantity: 1,
    notes: "a".repeat(CART_LIMITS.maxLineNotes + 1),
  });

  assert.equal(result.success, false);
});

test(`rejects total notes over ${CART_LIMITS.maxTotalNotes} characters`, () => {
  const lineCount = Math.floor(CART_LIMITS.maxTotalNotes / CART_LIMITS.maxLineNotes) + 1;
  const lines = Array.from({ length: lineCount }, (_, index) => ({
    productId: index + 1,
    quantity: 1,
    notes: "a".repeat(CART_LIMITS.maxLineNotes),
  }));

  const result = cartRequestSchema.safeParse({ lines });

  assert.equal(result.success, false);
  assert.match(
    result.error.issues.map((issue) => issue.message).join(" "),
    /5\.000|5000/,
  );
});

test("accepts numeric zero, negative and non-integer quantities", () => {
  for (const quantity of [0, -1, 1.5, 2]) {
    const result = cartLineSchema.safeParse({ productId: 1, quantity });
    assert.equal(result.success, true, `quantity ${quantity} should pass`);
    assert.equal(result.data.quantity, quantity);
  }
});

test("rejects non-numeric or missing quantities", () => {
  for (const quantity of ["1", null, undefined]) {
    const result = cartLineSchema.safeParse({ productId: 1, quantity });
    assert.equal(result.success, false, `quantity ${quantity} should fail`);
  }
});

test("accepts a numeric zero quantity in the cart request", () => {
  const result = cartRequestSchema.safeParse({
    lines: [{ productId: 1, quantity: 0 }],
  });
  assert.equal(result.success, true);
  assert.equal(result.data.lines[0].quantity, 0);
});

test("rejects a string productId", () => {
  const result = cartLineSchema.safeParse({ productId: "1", quantity: 1 });
  assert.equal(result.success, false);
});

test("accepts optional variant and notes", () => {
  const withoutOptional = cartLineSchema.parse({ productId: 1, quantity: 1 });
  assert.deepEqual(withoutOptional, { productId: 1, quantity: 1 });

  const withOptional = cartLineSchema.parse({
    productId: 1,
    quantity: 1,
    variantId: "size-s",
    notes: "Con estampa",
  });
  assert.deepEqual(withOptional, {
    productId: 1,
    quantity: 1,
    variantId: "size-s",
    notes: "Con estampa",
  });
});

test("maps empty and null optional values to undefined", () => {
  const empty = cartLineSchema.parse({
    productId: 1,
    quantity: 1,
    variantId: "   ",
    notes: "",
  });
  assert.equal(empty.variantId, undefined);
  assert.equal(empty.notes, undefined);

  const nulls = cartLineSchema.parse({
    productId: 1,
    quantity: 1,
    variantId: null,
    notes: null,
  });
  assert.equal(nulls.variantId, undefined);
  assert.equal(nulls.notes, undefined);
});
