"use client";

import { useEffect } from "react";

import { useCartStore } from "@/stores/cart-store/cart-store";

/**
 * Reads the persistent cart store and hydrates it once after mount.
 *
 * `count` is the sum of every line quantity, so it matches the number of
 * products in the cart rather than the number of distinct lines.
 */

/**
 * Module-level in-flight guard so multiple consumers mount a single
 * rehydration and cannot overwrite a line added after hydration.
 */
let hydrationInFlight = false;

export function useCart() {
  const hasHydrated = useCartStore((state) => state.hasHydrated);
  const lines = useCartStore((state) => state.lines);
  const notice = useCartStore((state) => state.notice);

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
    } catch {
      hydrationInFlight = false;
    } finally {
      hydrationInFlight = false;
    }
  }, [hasHydrated]);

  const count = lines.reduce((sum, line) => sum + line.quantity, 0);

  return { hasHydrated, lines, notice, count };
}
