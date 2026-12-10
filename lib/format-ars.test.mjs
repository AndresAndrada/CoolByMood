import test from "node:test";
import assert from "node:assert/strict";

import { formatARS } from "./format-ars.ts";

test("formats zero", () => {
  assert.equal(formatARS(0), "$0");
});

test("formats a small value", () => {
  assert.equal(formatARS(500), "$500");
});

test("groups thousands with dots", () => {
  assert.equal(formatARS(12500), "$12.500");
});

test("groups millions with dots", () => {
  assert.equal(formatARS(1234567), "$1.234.567");
});

test("rounds decimals (ARS is integer-only)", () => {
  assert.equal(formatARS(12500.6), "$12.501");
});

test("handles non-finite input safely", () => {
  assert.equal(formatARS(NaN), "$0");
});
