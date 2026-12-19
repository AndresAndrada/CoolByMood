"use client";

import { useCallback, useState } from "react";

import { CartEmptyState } from "@/components/cart/cart-empty-state";
import { CartLineCard } from "@/components/cart/cart-line";
import { CartTotals } from "@/components/cart/cart-totals";
import { ClearCartConfirmation } from "@/components/cart/clear-cart-confirmation";
import { useCartValidation } from "@/hooks/use-cart-validation";
import type { ApiErrorState } from "@/lib/api-client";
import { serializeCartLines } from "@/services/cart-validation-api";
import type { CartLineValidationResult } from "@/services/cart-service";
import { cartLineKey, useCartHydration, useCartStore } from "@/stores/use-cart";

const GENERIC_ERROR_MESSAGE =
  "No pudimos actualizar el carrito. Revisá tu conexión e intentá de nuevo.";

function CartSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-4">
      <p className="sr-only">{label}</p>
      <div className="h-28 animate-pulse rounded-lg border border-ink/10 bg-white motion-reduce:animate-none" />
      <div className="h-28 animate-pulse rounded-lg border border-ink/10 bg-white motion-reduce:animate-none" />
    </div>
  );
}

function CartErrorPanel({
  error,
  isRetrying,
  onRetry,
  onClear,
}: {
  error: ApiErrorState;
  isRetrying: boolean;
  onRetry: () => void;
  onClear: () => void;
}) {
  return (
    <div role="alert" className="border border-red-200 bg-red-50 p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold text-ink">
        No pudimos validar el carrito
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/75">{error.message}</p>
      {error.errors.length > 0 ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/75">
          {error.errors.map((item, index) => (
            <li key={`${item.code}-${item.field ?? ""}-${index}`}>
              {item.message}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRetrying ? "Reintentando…" : "Reintentar"}
        </button>
        <ClearCartConfirmation onConfirm={onClear} />
      </div>
    </div>
  );
}

export function CartView() {
  const hasHydrated = useCartHydration();
  const lines = useCartStore((state) => state.lines);
  const notice = useCartStore((state) => state.notice);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeLine = useCartStore((state) => state.removeLine);
  const clearCart = useCartStore((state) => state.clearCart);

  const {
    result,
    validatedSignature,
    error,
    isRefreshing,
    retry,
    clearError,
    reset,
  } = useCartValidation({ hasHydrated, errorMessage: GENERIC_ERROR_MESSAGE });

  const [focusEmptyHeading, setFocusEmptyHeading] = useState(false);

  const handleIncrease = useCallback(
    (line: CartLineValidationResult) => {
      clearError();
      updateQuantity(cartLineKey(line), line.quantity + 1);
    },
    [clearError, updateQuantity],
  );

  const handleDecrease = useCallback(
    (line: CartLineValidationResult) => {
      clearError();
      updateQuantity(cartLineKey(line), Math.max(1, line.quantity - 1));
    },
    [clearError, updateQuantity],
  );

  const handleRemove = useCallback(
    (line: CartLineValidationResult) => {
      clearError();
      removeLine(cartLineKey(line));
    },
    [clearError, removeLine],
  );

  const handleClear = useCallback(() => {
    reset();
    setFocusEmptyHeading(true);
    clearCart();
  }, [reset, clearCart]);

  const currentSignature = serializeCartLines(lines);
  const hasFreshResult =
    result !== null && validatedSignature === currentSignature;

  if (!hasHydrated) {
    return <CartSkeleton label="Cargando carrito…" />;
  }

  if (lines.length === 0) {
    return <CartEmptyState notice={notice} focusHeading={focusEmptyHeading} />;
  }

  return (
    <div className="space-y-6">
      {notice ? (
        <p
          role="status"
          aria-live="polite"
          className="border border-ink/10 bg-white px-4 py-3 text-sm leading-relaxed text-ink/75"
        >
          {notice}
        </p>
      ) : null}

      {error ? (
        <CartErrorPanel
          error={error}
          isRetrying={isRefreshing}
          onRetry={retry}
          onClear={handleClear}
        />
      ) : hasFreshResult && result ? (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
              Productos
            </h2>
            <ul className="mt-4 space-y-4">
              {result.lines.map((line, index) => (
                <CartLineCard
                  key={`${index}-${cartLineKey(line)}`}
                  line={line}
                  onDecrease={() => handleDecrease(line)}
                  onIncrease={() => handleIncrease(line)}
                  onRemove={() => handleRemove(line)}
                />
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <CartTotals
              hasInvalidLines={result.hasInvalidLines}
              isPending={isRefreshing}
              onClear={handleClear}
              orderTotalFormatted={result.orderTotalFormatted}
            />
          </div>
        </div>
      ) : (
        <CartSkeleton label="Actualizando el carrito…" />
      )}
    </div>
  );
}
