import test from "node:test";
import assert from "node:assert/strict";

import { isActivePath } from "./navigation.ts";

test("root does not match every path", () => {
  assert.equal(isActivePath("/", "/"), true);
  assert.equal(isActivePath("/products", "/"), false);
  assert.equal(isActivePath("/admin/users", "/"), false);
});

test("prefix match includes nested product detail pages", () => {
  assert.equal(isActivePath("/products", "/products"), true);
  assert.equal(isActivePath("/products/remera-oversize", "/products"), true);
  assert.equal(isActivePath("/products-extra", "/products"), false);
});

test("admin prefix matches admin subroutes", () => {
  assert.equal(isActivePath("/admin", "/admin"), true);
  assert.equal(isActivePath("/admin/users", "/admin"), true);
  assert.equal(isActivePath("/admin/orders/42", "/admin"), true);
});

test("exact admin match ignores subroutes", () => {
  assert.equal(isActivePath("/admin", "/admin", true), true);
  assert.equal(isActivePath("/admin/users", "/admin", true), false);
});

test("unrelated paths never match", () => {
  assert.equal(isActivePath("/about-us", "/products"), false);
  assert.equal(isActivePath("/no-existe", "/admin"), false);
});
