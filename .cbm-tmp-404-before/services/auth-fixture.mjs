// Node's test runner isolates each test file. Replace framework boundaries only.
import { registerHooks } from "node:module";
import { randomUUID } from "node:crypto";
import { afterEach } from "node:test";
import { createContext, useContext } from "react";

registerHooks({
  resolve(name, context, next) {
    if (name === "server-only") return { url: "data:text/javascript,export{}", shortCircuit: true };
    if (["next/headers", "next/server", "next/navigation", "react"].includes(name)) {
      return { url: import.meta.url, shortCircuit: true };
    }
    if (name.startsWith("@/")) return next(new URL(`../${name.slice(2)}.ts`, import.meta.url).href, context);
    return next(name, context);
  },
});

export const password = randomUUID();
process.env.MOCK_CUSTOMER_PASSWORD = password;
process.env.MOCK_ADMIN_PASSWORD = randomUUID();
export const jar = new Map();
export const cookies = async () => ({
  get: key => jar.get(key),
  set: (key, value, options) => jar.set(key, { value, ...options }),
  delete: key => jar.delete(key),
});
export const connection = async () => {};
export const routes = [];
export const useRouter = () => ({ replace: path => routes.push(path), refresh: () => {} });

// Run effects synchronously and read Zustand's actual snapshot without a DOM.
const cleanup = [];
export { createContext, useContext };
export const useCallback = callback => callback;
export const useDebugValue = () => {};
export const useSyncExternalStore = (_, snapshot) => snapshot();
const reactHooks = { useSyncExternalStore, useCallback, useDebugValue };
export default reactHooks;
export function useEffect(effect) {
  const dispose = effect();
  if (dispose) cleanup.push(dispose);
}

function storage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
    clear: () => values.clear(),
  };
}

globalThis.localStorage = storage();
globalThis.sessionStorage = storage();
globalThis.window = Object.assign(new EventTarget(), { sessionStorage, localStorage });
globalThis.document = Object.assign(new EventTarget(), { visibilityState: "visible" });
Object.defineProperty(navigator, "onLine", { value: true, writable: true });

const { authMock } = await import("../mocks/auth.mock.ts");
const seeds = structuredClone(authMock.users);
export function unmount() {
  for (const dispose of cleanup.splice(0)) dispose();
}
afterEach(() => {
  unmount();
  authMock.users = structuredClone(seeds);
  authMock.sessions.clear();
  jar.clear();
  routes.length = 0;
  localStorage.clear();
  sessionStorage.clear();
});
