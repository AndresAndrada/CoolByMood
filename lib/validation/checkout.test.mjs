import test from "node:test";
import assert from "node:assert/strict";

import {
  CHECKOUT_LIMITS,
  checkoutSchema,
  normalizePhone,
  validateCheckoutInput,
} from "./checkout.ts";

const baseCheckout = {
  fullName: "Ana Pérez",
  phone: "+54 9 351 123-4567",
  address: "Av. Colón 123",
};

test("accepts a valid checkout without email", () => {
  const parsed = checkoutSchema.parse(baseCheckout);

  assert.equal(parsed.fullName, "Ana Pérez");
  assert.equal(parsed.phone, "+5493511234567");
  assert.equal(parsed.address, "Av. Colón 123");
  assert.equal(parsed.locality, "Córdoba");
  assert.equal(parsed.email, undefined);
  assert.equal(parsed.deliveryNotes, undefined);
});

test("trims checkout values before validation", () => {
  const parsed = checkoutSchema.parse({
    ...baseCheckout,
    fullName: "  Ana Pérez  ",
    address: "  Av. Colón 123  ",
    email: "  ana@example.com  ",
    deliveryNotes: "  Timbre 2B  ",
  });

  assert.equal(parsed.fullName, "Ana Pérez");
  assert.equal(parsed.address, "Av. Colón 123");
  assert.equal(parsed.email, "ana@example.com");
  assert.equal(parsed.deliveryNotes, "Timbre 2B");
});

test("maps empty or whitespace email to undefined", () => {
  assert.equal(checkoutSchema.parse({ ...baseCheckout, email: "" }).email, undefined);
  assert.equal(
    checkoutSchema.parse({ ...baseCheckout, email: "   " }).email,
    undefined,
  );
});

test("rejects an invalid email", () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    email: "no-es-un-email",
  });

  assert.equal(result.success, false);
});

test(`rejects an email over ${CHECKOUT_LIMITS.email} characters`, () => {
  const email = `${"a".repeat(CHECKOUT_LIMITS.email)}@example.com`;
  const result = checkoutSchema.safeParse({ ...baseCheckout, email });

  assert.equal(result.success, false);
  assert.ok(email.length > CHECKOUT_LIMITS.email);
});

test(`rejects a full name over ${CHECKOUT_LIMITS.fullName} characters`, () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    fullName: "a".repeat(CHECKOUT_LIMITS.fullName + 1),
  });

  assert.equal(result.success, false);
});

test("accepts a full name of exactly the maximum length", () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    fullName: "a".repeat(CHECKOUT_LIMITS.fullName),
  });

  assert.equal(result.success, true);
});

test("rejects an empty or whitespace-only full name", () => {
  assert.equal(
    checkoutSchema.safeParse({ ...baseCheckout, fullName: "" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...baseCheckout, fullName: "   " }).success,
    false,
  );
});

test("address must be 5 to 200 characters after trimming", () => {
  assert.equal(
    checkoutSchema.safeParse({
      ...baseCheckout,
      address: "a".repeat(CHECKOUT_LIMITS.addressMin - 1),
    }).success,
    false,
  );

  assert.equal(
    checkoutSchema.safeParse({
      ...baseCheckout,
      address: "a".repeat(CHECKOUT_LIMITS.addressMin),
    }).success,
    true,
  );

  assert.equal(
    checkoutSchema.safeParse({
      ...baseCheckout,
      address: "a".repeat(CHECKOUT_LIMITS.addressMax),
    }).success,
    true,
  );

  assert.equal(
    checkoutSchema.safeParse({
      ...baseCheckout,
      address: "a".repeat(CHECKOUT_LIMITS.addressMax + 1),
    }).success,
    false,
  );
});

test("locality defaults to Córdoba when omitted", () => {
  const parsed = checkoutSchema.parse(baseCheckout);
  assert.equal(parsed.locality, "Córdoba");
});

test("rejects a locality other than Córdoba", () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    locality: "Rosario",
  });

  assert.equal(result.success, false);
});

test("normalizes an Argentine phone to +5493511234567", () => {
  const parsed = checkoutSchema.parse(baseCheckout);
  assert.equal(parsed.phone, "+5493511234567");
  assert.equal(normalizePhone("+54 9 351 123-4567"), "+5493511234567");
  assert.equal(normalizePhone("351.123.4567"), "3511234567");
  assert.equal(normalizePhone("(0351) 123 4567"), "03511234567");
});

test(`rejects a phone with more than ${CHECKOUT_LIMITS.phoneDigits} digits`, () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    phone: "1234567890123456",
  });

  assert.equal(result.success, false);
});

test("rejects a phone containing letters", () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    phone: "351 abc 4567",
  });

  assert.equal(result.success, false);
});

test("rejects an empty phone", () => {
  const result = checkoutSchema.safeParse({ ...baseCheckout, phone: "  " });
  assert.equal(result.success, false);
});

test(`rejects delivery notes over ${CHECKOUT_LIMITS.notes} characters`, () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    deliveryNotes: "a".repeat(CHECKOUT_LIMITS.notes + 1),
  });

  assert.equal(result.success, false);
});

test("accepts delivery notes of exactly the maximum length", () => {
  const result = checkoutSchema.safeParse({
    ...baseCheckout,
    deliveryNotes: "a".repeat(CHECKOUT_LIMITS.notes),
  });

  assert.equal(result.success, true);
});

test("strips forged price, total and stock fields", () => {
  const parsed = checkoutSchema.parse({
    ...baseCheckout,
    price: 1,
    total: 1,
    stock: 999,
  });

  assert.equal("price" in parsed, false);
  assert.equal("total" in parsed, false);
  assert.equal("stock" in parsed, false);
});

test("validateCheckoutInput returns normalized data on success", () => {
  const result = validateCheckoutInput(baseCheckout);

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.phone, "+5493511234567");
    assert.equal(result.data.locality, "Córdoba");
  }
});

test("validateCheckoutInput returns Spanish field errors on failure", () => {
  const result = validateCheckoutInput({
    fullName: "",
    phone: "",
    address: "abc",
    locality: "Rosario",
    email: "no-es-un-email",
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    const fields = result.errors.map((error) => error.field);
    assert.ok(fields.includes("fullName"));
    assert.ok(fields.includes("phone"));
    assert.ok(fields.includes("address"));
    assert.ok(fields.includes("locality"));
    assert.ok(fields.includes("email"));
    assert.ok(
      result.errors.every((error) => typeof error.message === "string"),
    );
    assert.ok(
      result.errors.some((error) => error.message === "Ingresá tu nombre"),
    );
  }
});
