"use client";

import Link from "next/link";

import { CheckoutForm } from "@/components/checkout/checkout-form";
import { CheckoutHandoff } from "@/components/checkout/checkout-handoff";
import { CheckoutOrderReview } from "@/components/checkout/checkout-order-review";
import { useCartValidation } from "@/hooks/use-cart-validation";
import { useCheckout } from "@/hooks/use-checkout";
import type { ApiErrorState } from "@/lib/api-client";
import { useCartHydration, useCartStore } from "@/stores/use-cart";

const GENERIC_ERROR_MESSAGE =
  "No pudimos validar tu pedido. Revisá tu conexión e intentá de nuevo.";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const primaryLink = `inline-flex min-h-11 items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 ${focusRing}`;

const secondaryLink = `inline-flex min-h-11 items-center justify-center border border-ink/20 bg-white px-5 text-sm font-medium text-ink transition-colors hover:border-ink ${focusRing}`;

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
  error: ApiErrorState;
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
 * form values survive cart-validation pending/error states. Submission to
 * `/api/checkout` is handled by the WhatsApp handoff panel.
 */
export function CheckoutView() {
  const hasHydrated = useCartHydration();
  const lines = useCartStore((state) => state.lines);
  const notice = useCartStore((state) => state.notice);
  const checkout = useCheckout();
  const { result, error, isRefreshing, retry } = useCartValidation({
    hasHydrated,
    errorMessage: GENERIC_ERROR_MESSAGE,
  });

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
        onRetry={retry}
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
