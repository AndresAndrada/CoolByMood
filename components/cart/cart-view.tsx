"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { CartEmptyState } from "@/components/cart/cart-empty-state";
import { CartLineCard } from "@/components/cart/cart-line";
import { CartTotals } from "@/components/cart/cart-totals";
import { ClearCartConfirmation } from "@/components/cart/clear-cart-confirmation";
import { cartLineKey, useCartHydration, useCartStore } from "@/stores/use-cart";
import type {
  CartLine,
  CartLineValidationResult,
  CartValidationResult,
} from "@/services/cart-service";

const GENERIC_ERROR_MESSAGE =
  "No pudimos actualizar el carrito. Revisá tu conexión e intentá de nuevo.";

type CartErrorItem = {
  code: string;
  field?: string;
  message: string;
};

type CartErrorState = {
  message: string;
  errors: CartErrorItem[];
};

type ValidationOutcome =
  | { status: "success"; result: CartValidationResult; signature: string }
  | { status: "error"; error: CartErrorState }
  | { status: "stale" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function serializeLines(lines: readonly CartLine[]): string {
  return JSON.stringify(
    lines.map((line) => ({
      productId: line.productId,
      variantId: line.variantId ?? "",
      quantity: line.quantity,
      notes: line.notes ?? "",
    })),
  );
}

function buildRequestBody(lines: readonly CartLine[]) {
  return {
    lines: lines.map((line) => ({
      productId: line.productId,
      ...(line.variantId !== undefined ? { variantId: line.variantId } : {}),
      quantity: line.quantity,
      ...(line.notes !== undefined ? { notes: line.notes } : {}),
    })),
  };
}

function toErrorState(payload: unknown): CartErrorState {
  if (!isRecord(payload) || typeof payload.message !== "string") {
    return { message: GENERIC_ERROR_MESSAGE, errors: [] };
  }

  const errors: CartErrorItem[] = [];

  if (Array.isArray(payload.errors)) {
    for (const item of payload.errors) {
      if (!isRecord(item) || typeof item.message !== "string") {
        continue;
      }

      errors.push({
        code: typeof item.code === "string" ? item.code : "UNKNOWN",
        ...(typeof item.field === "string" ? { field: item.field } : {}),
        message: item.message,
      });
    }
  }

  return { message: payload.message, errors };
}

function isCartValidationResult(
  value: unknown,
): value is CartValidationResult {
  return (
    isRecord(value) &&
    Array.isArray(value.lines) &&
    typeof value.orderTotal === "number" &&
    typeof value.orderTotalFormatted === "string" &&
    value.currency === "ARS" &&
    typeof value.hasInvalidLines === "boolean"
  );
}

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
  error: CartErrorState;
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
  console.log("🚀 ~ CartView ~ updateQuantity:", updateQuantity)
  const removeLine = useCartStore((state) => state.removeLine);
  const clearCart = useCartStore((state) => state.clearCart);

  const [result, setResult] = useState<CartValidationResult | null>(null);
  const [validatedSignature, setValidatedSignature] = useState<string | null>(
    null,
  );
  const [error, setError] = useState<CartErrorState | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [focusEmptyHeading, setFocusEmptyHeading] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);

  const cancelInFlight = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    requestIdRef.current += 1;
  }, []);

  const requestValidation = useCallback(async (): Promise<ValidationOutcome> => {
    const currentLines = useCartStore.getState().lines;

    if (currentLines.length === 0) {
      return { status: "stale" };
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;

    const signature = serializeLines(currentLines);
    const isCurrent = () =>
      !controller.signal.aborted && requestId === requestIdRef.current;

    try {
      const response = await fetch("/api/cart/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRequestBody(currentLines)),
        signal: controller.signal,
      });
      console.log("🚀 ~ CartView ~ response:", response)

      if (!isCurrent()) {
        return { status: "stale" };
      }

      if (!response.ok) {
        let payload: unknown = null;

        payload = await response.json();

        if (!isCurrent()) {
          return { status: "stale" };
        }

        return { status: "error", error: toErrorState(payload) };
      }

      let payload: unknown;

      try {
        payload = await response.json();
      } catch {
        if (!isCurrent()) {
          return { status: "stale" };
        }

        return {
          status: "error",
          error: { message: GENERIC_ERROR_MESSAGE, errors: [] },
        };
      }

      if (!isCurrent()) {
        return { status: "stale" };
      }

      if (serializeLines(useCartStore.getState().lines) !== signature) {
        return { status: "stale" };
      }

      if (!isCartValidationResult(payload)) {
        return {
          status: "error",
          error: { message: GENERIC_ERROR_MESSAGE, errors: [] },
        };
      }

      return { status: "success", result: payload, signature };
    } catch {
      if (!isCurrent()) {
        return { status: "stale" };
      }

      return {
        status: "error",
        error: { message: GENERIC_ERROR_MESSAGE, errors: [] },
      };
    }
  }, []);

  const applyValidationOutcome = useCallback((outcome: ValidationOutcome) => {
    if (outcome.status === "stale") {
      return;
    }

    setIsRefreshing(false);

    if (outcome.status === "success") {
      setResult(outcome.result);
      setValidatedSignature(outcome.signature);
      setError(null);
      return;
    }

    setResult(null);
    setValidatedSignature(null);
    setError(outcome.error);
  }, []);

  const handleFocusRefresh = useCallback(() => {
    if (useCartStore.getState().lines.length === 0) {
      return;
    }

    setIsRefreshing(true);
    void requestValidation().then(applyValidationOutcome);
  }, [applyValidationOutcome, requestValidation]);

  const handleRetry = useCallback(() => {
    setResult(null);
    setValidatedSignature(null);
    setError(null);
    void requestValidation().then(applyValidationOutcome);
  }, [applyValidationOutcome, requestValidation]);

  const handleIncrease = useCallback(
    (line: CartLineValidationResult) => {
      setError(null);
      updateQuantity(cartLineKey(line), line.quantity + 1);
    },
    [updateQuantity],
  );

  const handleDecrease = useCallback(
    (line: CartLineValidationResult) => {
      setError(null);
      updateQuantity(cartLineKey(line), Math.max(1, line.quantity - 1));
      console.log("🚀 ~ CartView ~ updateQuantity:", typeof updateQuantity)
    },
    [updateQuantity],
  );

  const handleRemove = useCallback(
    (line: CartLineValidationResult) => {
      setError(null);
      removeLine(cartLineKey(line));
    },
    [removeLine],
  );

  const handleClear = useCallback(() => {
    cancelInFlight();
    setResult(null);
    setValidatedSignature(null);
    setError(null);
    setIsRefreshing(false);
    setFocusEmptyHeading(true);
    clearCart();
  }, [cancelInFlight, clearCart]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    if (lines.length === 0) {
      cancelInFlight();
      return;
    }

    void requestValidation().then(applyValidationOutcome);

    return () => {
      abortRef.current?.abort();
    };
  }, [
    hasHydrated,
    lines,
    cancelInFlight,
    requestValidation,
    applyValidationOutcome,
  ]);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        handleFocusRefresh();
      }
    }

    window.addEventListener("focus", handleFocusRefresh);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("focus", handleFocusRefresh);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [hasHydrated, handleFocusRefresh]);

  useEffect(() => {
    return () => {
      cancelInFlight();
    };
  }, [cancelInFlight]);

  const currentSignature = serializeLines(lines);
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
          onRetry={handleRetry}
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
