import test from "node:test";
import assert from "node:assert/strict";
import { isSessionActive, resolveVerification } from "./auth-session.ts";

const today = 1_800_000_000_000;
const identity = { id: "admin", role: "admin" };
const checking = { identity, status: "checking", requestVersion: 2 };

test("expiry is exclusive at millisecond precision", () => {
  for (const session of [null, undefined, { expires: today - 1 }, { expires: today }]) {
    assert.equal(isSessionActive(session, today), false);
  }
  assert.equal(isSessionActive({ expires: today + 1 }, today), true);
});

test("failure retains unverified identity; only confirmed absence clears it", () => {
  const failed = resolveVerification(checking, "unavailable", 2);
  assert.deepEqual(failed, { ...checking, status: "unavailable" });
  assert.deepEqual(resolveVerification(checking, null, 2), {
    ...checking, identity: null, status: "signed-out",
  });
});

test("no superseded result can change the current account", () => {
  const current = resolveVerification(checking, { id: "cliente", role: "customer", name: "Ana" }, 2);
  assert.deepEqual(current.identity, { id: "cliente", role: "customer" });
  for (const outcome of [identity, null, "unavailable"]) {
    assert.equal(resolveVerification(current, outcome, 1), current);
  }
});
