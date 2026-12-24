import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { setImmediate as flush } from "node:timers/promises";
import { jar, password, routes, unmount } from "./auth-fixture.mjs";

const { signIn, signOut, currentUser } = await import("./authService.ts");
const { authStore } = await import("../stores/auth-store/authStore.ts");
const { useCartStore } = await import("../stores/cart-store/cart-store.ts");
const { useAuth, useProtectedAccess, useSessionLifecycle } = await import("../hooks/useAuth.ts");
const { useAdminAccess } = await import("../hooks/useAdminDashboard.ts");
const { authMock } = await import("../mocks/auth.mock.ts");
const today = 1_800_000_000_000;
const admin = { id: "admin", role: "admin" };

beforeEach(t => {
  t.mock.method(Date, "now", () => today);
  authStore.setState(authStore.getInitialState());
});

test("wrong password and unknown account leave no session", async () => {
  assert.equal((await signIn("cliente", "wrong")).ok, false);
  assert.equal((await signIn("unknown", password)).ok, false);
  assert.equal(jar.size, 0);
  assert.equal(await currentUser(), null);
});

test("customer login restores from HTTP-only cookie until the exact expiry", async t => {
  const result = await useAuth().login("cliente", password);
  assert.equal(result.ok, true);
  assert.deepEqual(routes, ["/profile"]);
  assert.equal(useAdminAccess("cliente"), false);
  assert.equal(useAdminAccess("admin"), false);
  const cookie = jar.get("cbm-session");
  assert.equal(cookie.httpOnly, true);
  const expiry = today + cookie.maxAge * 1000;
  t.mock.method(Date, "now", () => expiry - 1);
  assert.deepEqual(await currentUser(), result.user);
  t.mock.method(Date, "now", () => expiry);
  assert.equal(await currentUser(), null);
});

test("server-authorized initial render ends as soon as verification starts", async () => {
  await signIn("admin", process.env.MOCK_ADMIN_PASSWORD);
  const owner = await currentUser();
  assert.equal(owner.role, "admin");
  assert.equal(useAdminAccess(owner.id), true);
  assert.equal(useProtectedAccess(owner), false);
  const { begin, resolve } = authStore.getState();
  const pending = begin();
  assert.equal(useAdminAccess(owner.id), false);
  resolve(owner, pending);
  assert.equal(useAdminAccess(owner.id), true);

  resolve({ ...admin, id: "other" }, begin());
  assert.equal(useAdminAccess(owner.id), false);

  resolve({ ...admin, role: "customer" }, begin());
  assert.equal(useAdminAccess(owner.id), false);
});

test("cached admin cannot grant access; verified role and owner must match", async () => {
  localStorage.setItem("cbm-auth", JSON.stringify({ version: 0, state: {
    status: "authenticated", identity: { ...admin, email: "fake@example.org" },
  } }));
  await authStore.persist.rehydrate();
  assert.equal(await currentUser(), null);
  assert.equal(useProtectedAccess(admin), false);
  useSessionLifecycle();
  assert.equal(useAdminAccess(admin.id), false);
  await flush();
  assert.equal(authStore.getState().identity, null);
  await useAuth().login("admin", process.env.MOCK_ADMIN_PASSWORD);
  assert.deepEqual(routes, ["/admin"]);
  assert.equal(useAdminAccess("admin"), true);
  assert.equal(useAdminAccess("other"), false);
  assert.deepEqual(JSON.parse(localStorage.getItem("cbm-auth")).state, { identity: admin });
});

test("visible return, focus and reconnection follow the cookie; cleanup stops checks", async () => {
  await signIn("admin", process.env.MOCK_ADMIN_PASSWORD);
  useSessionLifecycle();
  await flush();
  assert.equal(useAdminAccess("admin"), true);
  await signIn("cliente", password);
  document.visibilityState = "hidden";
  document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(authStore.getState().requestVersion, 1);
  document.visibilityState = "visible";
  document.dispatchEvent(new Event("visibilitychange"));
  window.dispatchEvent(new Event("focus"));
  assert.equal(authStore.getState().requestVersion, 2);
  assert.equal(useAuth().user, null);
  await flush();
  assert.equal(useAuth().user.role, "customer");
  window.dispatchEvent(new Event("offline"));
  assert.equal(useAuth().status, "unavailable");
  window.dispatchEvent(new Event("online"));
  await flush();
  assert.equal(useAuth().user.id, "cliente");
  authMock.sessions.clear();
  window.dispatchEvent(new Event("focus"));
  await flush();
  assert.equal(useAuth().status, "signed-out");
  unmount();
  const version = authStore.getState().requestVersion;
  window.dispatchEvent(new Event("focus"));
  assert.equal(authStore.getState().requestVersion, version);
});

test("a rejected check hides admin data until manual retry succeeds", async t => {
  await useAuth().login("admin", process.env.MOCK_ADMIN_PASSWORD);
  t.mock.method(jar, "get", () => { throw new Error("unavailable"); }, { times: 1 });
  useAuth().retry();
  assert.equal(useAdminAccess("admin"), false);
  await flush();
  assert.equal(useAuth().status, "unavailable");
  assert.deepEqual(authStore.getState().identity, admin);
  assert.equal(useAdminAccess("admin"), false);
  useAuth().retry();
  await flush();
  assert.equal(useAdminAccess("admin"), true);
});

test("cross-tab logout supersedes a pending admin check before focus", { timeout: 3000 }, async t => {
  const peer = new BroadcastChannel("cbm-session-changes");
  t.after(() => peer.close());
  await signIn("admin", process.env.MOCK_ADMIN_PASSWORD);
  useSessionLifecycle();
  await flush();
  assert.equal(useAdminAccess("admin"), true);

  const stale = Promise.withResolvers();
  t.mock.method(authMock.users, "get", () => stale.promise, { times: 1 });
  window.dispatchEvent(new Event("focus"));
  await flush();
  const pending = authStore.getState().requestVersion;
  await signOut();
  const changed = new Promise(resolve => {
    const unsubscribe = authStore.subscribe(state => {
      if (state.requestVersion > pending) {
        unsubscribe();
        resolve();
      }
    });
  });
  peer.postMessage("changed");
  await changed;
  assert.equal(useAuth().status, "checking");
  assert.equal(useAdminAccess("admin"), false);
  window.dispatchEvent(new Event("focus"));
  stale.resolve(admin);
  await flush();
  assert.equal(useAdminAccess("admin"), false);
  assert.equal(useAuth().status, "signed-out");
});

test("logout revokes cookie, ignores delayed successful verification and preserves cart", async t => {
  await useAuth().login("admin", process.env.MOCK_ADMIN_PASSWORD);
  const cookie = jar.get("cbm-session");
  const lines = [
    { productId: 1, quantity: 2, variantId: "size-l", notes: "Azul" },
    { productId: 2, quantity: 3, variantId: "size-m", notes: "Verde" },
  ];
  for (const line of lines) useCartStore.getState().addLine(line);
  const stored = sessionStorage.getItem("coolbymood-cart");
  assert.deepEqual(JSON.parse(stored).lines, lines);
  const delayed = Promise.withResolvers();
  t.mock.method(authMock.users, "get", () => delayed.promise, { times: 1 });
  useAuth().retry();
  await flush();
  assert.equal(useAuth().status, "checking");
  await useAuth().logout();
  delayed.resolve(admin);
  await flush();
  assert.equal(routes.at(-1), "/");
  assert.equal(jar.size, 0);
  assert.equal(authMock.sessions.has(cookie.value), false);
  assert.equal(useAuth().status, "signed-out");
  assert.equal(authStore.getState().identity, null);
  assert.equal(useAdminAccess("admin"), false);
  assert.deepEqual(useCartStore.getState().lines, lines);
  assert.equal(sessionStorage.getItem("coolbymood-cart"), stored);
});
