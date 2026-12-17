import test from "node:test";
import assert from "node:assert/strict";

import { resolveWhatsAppPhone } from "./whatsapp-config.ts";

const MISSING = { ok: false, code: "WHATSAPP_PHONE_MISSING" };
const INVALID = { ok: false, code: "WHATSAPP_PHONE_INVALID" };

test("missing, undefined and blank values resolve as missing", () => {
  for (const raw of [null, undefined, "", "   ", "\n\t "]) {
    assert.deepEqual(resolveWhatsAppPhone(raw), MISSING);
  }
});

test("normalizes a valid international number to digits only", () => {
  assert.deepEqual(resolveWhatsAppPhone("+54 9 351 123-4567"), {
    ok: true,
    phone: "5493511234567",
  });
});

test("accepts spaces, dashes, dots and parentheses", () => {
  assert.deepEqual(resolveWhatsAppPhone("(54) 9 351.123.4567"), {
    ok: true,
    phone: "5493511234567",
  });
  assert.deepEqual(resolveWhatsAppPhone("54-9-351-123-4567"), {
    ok: true,
    phone: "5493511234567",
  });
});

test("accepts the 10 and 15 digit boundaries", () => {
  assert.deepEqual(resolveWhatsAppPhone("1234567890"), {
    ok: true,
    phone: "1234567890",
  });
  assert.deepEqual(resolveWhatsAppPhone("123456789012345"), {
    ok: true,
    phone: "123456789012345",
  });
});

test("rejects letters and other disallowed characters", () => {
  assert.deepEqual(resolveWhatsAppPhone("+54 9 351 ABC-4567"), INVALID);
  assert.deepEqual(resolveWhatsAppPhone("5493511234567#"), INVALID);
  assert.deepEqual(resolveWhatsAppPhone("54+93511234567"), INVALID);
  assert.deepEqual(resolveWhatsAppPhone("+54/9/351/1234567"), INVALID);
});

test("rejects digit counts outside 10-15", () => {
  assert.deepEqual(resolveWhatsAppPhone("123456789"), INVALID);
  assert.deepEqual(resolveWhatsAppPhone("1234567890123456"), INVALID);
  assert.deepEqual(resolveWhatsAppPhone("+"), INVALID);
});

test("is pure and does not read or mutate the environment", () => {
  const before = process.env.WHATSAPP_ORDER_PHONE;

  resolveWhatsAppPhone("+54 9 351 123-4567");
  resolveWhatsAppPhone(null);
  resolveWhatsAppPhone("invalid");

  assert.equal(process.env.WHATSAPP_ORDER_PHONE, before);
});
