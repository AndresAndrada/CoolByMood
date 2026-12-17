"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import { CheckoutForm } from "@/components/checkout/checkout-form";
import { CheckoutHandoff } from "@/components/checkout/checkout-handoff";
import { CheckoutOrderReview } from "@/components/checkout/checkout-order-review";
import { useCartHydration, useCartStore } from "@/stores/use-cart";
import { useCheckout } from "@/stores/use-checkout";
import type { CartLine, CartValidationResult } from "@/services/cart-service";

const GENERIC_ERROR_MESSAGE =
  "No pudimos validar tu pedido. Revisá tu conexión e intentá de nuevo.";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const primaryLink = `inline-flex min-h-11 items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 ${focusRing}`;

const secondaryLink = `inline-flex min-h-11 items-center justify-center border border-ink/20 bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-ink ${focusRing}`;

type CheckoutErrorItem = {
  code: string;
  field?: string;
  message: string;
};

type CheckoutErrorState = {
  message: string;
  errors: CheckoutErrorItem[];
};

type ValidationOutcome =
  | { status: "success"; result: CartValidationResult }
  | { status: "error"; error: CheckoutErrorState }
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

function toErrorState(payload: unknown): CheckoutErrorState {
  if (!isRecord(payload) || typeof payload.message !== "string") {
    return { message: GENERIC_ERROR_MESSAGE, errors: [] };
  }

  const errors: CheckoutErrorItem[] = [];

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

function CheckoutSkeleton({ label }: { label: string }) {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-4">
      <p className="sr-only">{label}</p>
      <div className="h-24 animate-pulse rounded-lg border border-ink/10 bg-white motion-reduce:animate-none" />
      <div className="h-24 animate-pulse rounded-lg border border-ink/10 bg-white motion-reduce:animate-none" />
    </div>
  );
}

function CheckoutEmptyState({ notice }: { notice: string | null }) {
  return (
    <div className="border border-ink/10 bg-white p-6 sm:p-8">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
        Tu carrito está vacío
      </h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
        No hay productos para finalizar la compra. Agregá lo que te guste,
        contanos tu idea y volvé para completar los datos de entrega.
      </p>
      {notice ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 border border-ink/10 bg-paper px-4 py-3 text-sm leading-relaxed text-ink/75"
        >
          {notice}
        </p>
      ) : null}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/products" className={primaryLink}>
          Ver productos
        </Link>
        <Link href="/cart" className={secondaryLink}>
          Volver al carrito
        </Link>
      </div>
    </div>
  );
}

function InvalidCartAlert() {
  return (
    <div role="alert" className="border border-red-200 bg-red-50 p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold text-ink">
        Hay productos que no podemos incluir
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/75">
        Algunos productos de tu carrito no están disponibles o necesitan una
        corrección. Volvé al carrito para corregirlos antes de finalizar la
        compra.
      </p>
      <Link href="/cart" className={`mt-4 ${primaryLink}`}>
        Volver al carrito
      </Link>
    </div>
  );
}

function CheckoutErrorPanel({
  error,
  isRetrying,
  onRetry,
}: {
  error: CheckoutErrorState;
  isRetrying: boolean;
  onRetry: () => void;
}) {
  return (
    <div role="alert" className="border border-red-200 bg-red-50 p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold text-ink">
        No pudimos validar tu pedido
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
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className={`inline-flex min-h-11 items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
        >
          {isRetrying ? "Reintentando…" : "Reintentar"}
        </button>
        <Link href="/cart" className={secondaryLink}>
          Volver al carrito
        </Link>
      </div>
    </div>
  );
}

/**
 * Client boundary for the checkout screen (Spec 002, T07).
 *
 * Reads the tab cart, validates it against `/api/cart/validate` and renders
 * the read-only review plus the local form. `useCheckout` lives here so the
 * form values survive cart-validation pending/error states. No submission to
 * `/api/checkout` happens in this task.
 */
export function CheckoutView() {
  const hasHydrated = useCartHydration();
  const lines = useCartStore((state) => state.lines);
  const notice = useCartStore((state) => state.notice);
  const checkout = useCheckout();

  const [result, setResult] = useState<CartValidationResult | null>(null);
  const [error, setError] = useState<CheckoutErrorState | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);

  const cancelInFlight = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    requestIdRef.current += 1;
  }, []);

  const requestValidation =
    useCallback(async (): Promise<ValidationOutcome> => {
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

        if (!isCurrent()) {
          return { status: "stale" };
        }

        if (!response.ok) {
          let payload: unknown = null;

          try {
            payload = await response.json();
          } catch {
            payload = null;
          }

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

        return { status: "success", result: payload };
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
      setError(null);
      return;
    }

    setResult(null);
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
    setError(null);
    setIsRefreshing(true);
    void requestValidation().then(applyValidationOutcome);
  }, [applyValidationOutcome, requestValidation]);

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

  if (!hasHydrated) {
    return <CheckoutSkeleton label="Cargando tu pedido…" />;
  }

  if (lines.length === 0) {
    return <CheckoutEmptyState notice={notice} />;
  }

  if (error) {
    return (
      <CheckoutErrorPanel
        error={error}
        isRetrying={isRefreshing}
        onRetry={handleRetry}
      />
    );
  }

  if (!result) {
    return (
      <CheckoutSkeleton
        label={isRefreshing ? "Actualizando precios…" : "Cargando tu pedido…"}
      />
    );
  }

  const hasInvalidLines = result.hasInvalidLines;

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

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-8">
          {hasInvalidLines ? (
            <InvalidCartAlert />
          ) : (
            <>
              <CheckoutForm
                values={checkout.values}
                errors={checkout.errors}
                validationAttempted={checkout.validationAttempted}
                submitCount={checkout.submitCount}
                isRefreshing={isRefreshing}
                onChange={checkout.setField}
                onSubmit={() => {
                  if (isRefreshing) {
                    return;
                  }

                  checkout.submit();
                }}
              />
              {checkout.validatedCustomer ? (
                <CheckoutHandoff
                  customer={checkout.validatedCustomer}
                  cartLines={lines}
                  orderTotalFormatted={result.orderTotalFormatted}
                />
              ) : null}
            </>
          )}
        </div>

        <div className="min-w-0">
          <CheckoutOrderReview result={result} />
        </div>
      </div>
    </div>
  );
}
