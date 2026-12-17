"use client";

import { useEffect } from "react";
import { create } from "zustand";
import {
  createJSONStorage,
  persist,
  type StateStorage,
} from "zustand/middleware";

import { CART_LIMITS } from "@/lib/validation/cart";
import {
  CART_STORAGE_VERSION,
  normalizeCart,
  readVersionedCart,
  wrapVersionedCart,
  type CartLine,
} from "@/services/cart-service";

/**
 * Client-side cart store (Spec 002, RF-003/RF-007/RF-021, RD16/RD20/RD21/RD29).
 *
 * The cart lives in the current tab's `sessionStorage`, is versioned and is
 * hydrated only after mount so the server and first client render stay
 * neutral. Only identifiers, quantities and notes are stored; prices, totals
 * and stock are always resolved by the server.
 */

const CART_STORAGE_KEY = "coolbymood-cart";

const CART_RECOVERY_NOTICE =
  "No pudimos recuperar tu carrito guardado. Volvé a agregar los productos.";

const CART_TOO_MANY_LINES_NOTICE = `El carrito admite como máximo ${CART_LIMITS.maxLines} líneas.`;

const CART_TOTAL_NOTES_NOTICE = `La personalización del carrito no puede superar los ${CART_LIMITS.maxTotalNotes.toLocaleString("es-AR")} caracteres en total.`;

const INVALID_CART_LINE_NOTICE =
  "No pudimos agregar ese producto al carrito.";

/**
 * Set when the adapter finds corrupt/outdated data during `getItem`. It is
 * consumed by `onRehydrateStorage` so the notice is only shown after mount.
 */
let pendingReadNotice = false;

function consumePendingReadNotice(): boolean {
  const pending = pendingReadNotice;
  pendingReadNotice = false;
  return pending;
}

/**
 * Versioned `sessionStorage` adapter.
 *
 * The persist middleware JSON-encodes the `{ state, version }` payload before
 * handing it to `setItem`, so this adapter reads/writes the raw string and
 * keeps the on-disk shape as `{ version: 1, lines: [...] }`.
 */
const cartStateStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") {
      return null;
    }

    let raw: string | null;

    try {
      raw = window.sessionStorage.getItem(name);
    } catch {
      return null;
    }

    const result = readVersionedCart(raw, CART_LIMITS);

    if (result.status === "ok") {
      // Re-shape valid data into the persist `StorageValue` contract.
      return JSON.stringify({
        state: { lines: result.lines },
        version: CART_STORAGE_VERSION,
      });
    }

    // A missing key is a normal empty state; corrupt/outdated data is not.
    if (result.status === "empty" && result.notice) {
      pendingReadNotice = true;

      try {
        window.sessionStorage.removeItem(name);
      } catch {
        // Ignore failures removing corrupt data.
      }
    }

    return null;
  },

  setItem: (name, value) => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const parsed = JSON.parse(value) as {
        state?: { lines?: unknown };
      };
      const normalized = normalizeCart(parsed.state?.lines, CART_LIMITS);

      if (!normalized.ok) {
        return;
      }

      window.sessionStorage.setItem(
        name,
        JSON.stringify(wrapVersionedCart(normalized.lines)),
      );
    } catch {
      // Ignore malformed payloads and unavailable storage.
    }
  },

  removeItem: (name) => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.sessionStorage.removeItem(name);
    } catch {
      // Ignore unavailable storage.
    }
  },
};

export type CartLineInput = CartLine;

export type CartStoreState = {
  lines: CartLine[];
  notice: string | null;
  hasHydrated: boolean;
  addLine: (line: CartLine) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  setNotice: (notice: string | null) => void;
  markHydrated: () => void;
};

/**
 * Collision-safe identity for a cart line. Lines merge only when product,
 * variant and notes all match (RD19).
 */
export function cartLineKey(
  line: Pick<CartLine, "productId" | "variantId" | "notes">,
): string {
  return JSON.stringify([
    line.productId,
    line.variantId ?? "",
    line.notes ?? "",
  ]);
}

function normalizeLine(line: CartLine): CartLine | null {
  if (!Number.isInteger(line.productId) || line.productId <= 0) {
    return null;
  }

  if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
    return null;
  }

  const variantId =
    typeof line.variantId === "string" ? line.variantId.trim() : "";
  const notes = typeof line.notes === "string" ? line.notes.trim() : "";

  return {
    productId: line.productId,
    quantity: line.quantity,
    ...(variantId.length > 0 ? { variantId } : {}),
    ...(notes.length > 0 ? { notes } : {}),
  };
}

function sanitizeQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return 1;
  }

  return Math.max(1, Math.floor(quantity));
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      lines: [],
      notice: null,
      hasHydrated: false,

      addLine: (line) => {
        const normalized = normalizeLine(line);

        if (!normalized) {
          set({ notice: INVALID_CART_LINE_NOTICE });
          return;
        }

        const key = cartLineKey(normalized);
        const existing = get().lines.find(
          (candidate) => cartLineKey(candidate) === key,
        );

        if (existing) {
          set((state) => ({
            lines: state.lines.map((candidate) =>
              cartLineKey(candidate) === key
                ? {
                    ...candidate,
                    quantity: candidate.quantity + normalized.quantity,
                  }
                : candidate,
            ),
            notice: null,
          }));
          return;
        }

        if (get().lines.length >= CART_LIMITS.maxLines) {
          set({ notice: CART_TOO_MANY_LINES_NOTICE });
          return;
        }

        const currentTotalNotes = get().lines.reduce(
          (sum, candidate) => sum + (candidate.notes?.length ?? 0),
          0,
        );

        if (
          currentTotalNotes + (normalized.notes?.length ?? 0) >
          CART_LIMITS.maxTotalNotes
        ) {
          set({ notice: CART_TOTAL_NOTES_NOTICE });
          return;
        }

        set((state) => ({
          lines: [...state.lines, normalized],
          notice: null,
        }));
      },

      updateQuantity: (key, quantity) => {
        const safeQuantity = sanitizeQuantity(quantity);

        set((state) => ({
          lines: state.lines.map((line) =>
            cartLineKey(line) === key
              ? { ...line, quantity: safeQuantity }
              : line,
          ),
        }));
      },

      removeLine: (key) => {
        set((state) => ({
          lines: state.lines.filter((line) => cartLineKey(line) !== key),
        }));
      },

      clearCart: () => {
        set({ lines: [], notice: null });
        // `set` persists an empty cart first, then remove the stored key so a
        // cleared cart leaves no payload behind (RF-003).
        cartStateStorage.removeItem(CART_STORAGE_KEY);
      },

      setNotice: (notice) => {
        set({ notice });
      },

      markHydrated: () => {
        set({ hasHydrated: true });
      },
    }),
    {
      name: CART_STORAGE_KEY,
      version: CART_STORAGE_VERSION,
      storage: createJSONStorage(() => cartStateStorage),
      partialize: (state) => ({ lines: state.lines }),
      skipHydration: true,
      onRehydrateStorage: () => () => {
        const recovered = consumePendingReadNotice();

        useCartStore.setState({
          hasHydrated: true,
          ...(recovered ? { notice: CART_RECOVERY_NOTICE } : {}),
        });
      },
    },
  ),
);

/**
 * Module-level in-flight guard so multiple consumers mount a single
 * rehydration and cannot overwrite a line added after hydration.
 */
let hydrationInFlight = false;

/**
 * Hydrates the cart once the consumer is mounted. Returns `hasHydrated` so
 * callers can render a neutral shell until the tab storage has been read.
 * Rehydration only runs while the store is not hydrated yet.
 */
export function useCartHydration(): boolean {
  const hasHydrated = useCartStore((state) => state.hasHydrated);

  useEffect(() => {
    if (hasHydrated || hydrationInFlight) {
      return;
    }

    hydrationInFlight = true;

    try {
      Promise.resolve(useCartStore.persist.rehydrate())
        .catch(() => {
          // A failed read leaves the neutral empty cart in place.
        })
        .finally(() => {
          hydrationInFlight = false;
        });
    } catch {
      hydrationInFlight = false;
    }
  }, [hasHydrated]);

  return hasHydrated;
}
