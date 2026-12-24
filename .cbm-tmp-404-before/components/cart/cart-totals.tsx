import Link from "next/link";

import { ClearCartConfirmation } from "@/components/cart/clear-cart-confirmation";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

type CartTotalsProps = {
  orderTotalFormatted: string;
  hasInvalidLines: boolean;
  isPending: boolean;
  onClear: () => void;
};

export function CartTotals({
  orderTotalFormatted,
  hasInvalidLines,
  isPending,
  onClear,
}: CartTotalsProps) {
  const canCheckout = !hasInvalidLines && !isPending;
  const checkoutStatusIds = [
    hasInvalidLines ? "cart-checkout-invalid" : null,
    isPending ? "cart-checkout-pending" : null,
  ].filter((id): id is string => id !== null);
  const checkoutDescribedBy =
    checkoutStatusIds.length > 0 ? checkoutStatusIds.join(" ") : undefined;

  return (
    <section
      aria-labelledby="cart-summary-heading"
      className="border border-ink/10 bg-white p-5 sm:p-6"
    >
      <h2
        id="cart-summary-heading"
        className="font-display text-xl font-semibold tracking-tight text-ink"
      >
        Resumen
      </h2>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-ink/70">Total</span>
        <span
          aria-live="polite"
          aria-atomic="true"
          className="font-display text-2xl font-semibold text-ink"
        >
          {orderTotalFormatted}
        </span>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink/60">
        El envío se coordina por WhatsApp.
      </p>

      <div aria-live="polite" className="mt-3 space-y-2 text-sm">
        {hasInvalidLines ? (
          <p
            id="cart-checkout-invalid"
            role="status"
            className="leading-relaxed text-red-700"
          >
            Corregí los productos marcados para poder continuar con el checkout.
          </p>
        ) : null}
        {isPending ? (
          <p
            id="cart-checkout-pending"
            role="status"
            className="leading-relaxed text-ink/60"
          >
            Actualizando precios…
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        {canCheckout ? (
          <Link
            href="/checkout"
            className={`inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 ${focusRing}`}
          >
            Ir al checkout
          </Link>
        ) : (
          <button
            type="button"
            disabled
            aria-describedby={checkoutDescribedBy}
            className="inline-flex min-h-11 w-full cursor-not-allowed items-center justify-center border border-ink/20 bg-ink/10 px-5 text-sm font-medium text-ink/50"
          >
            Ir al checkout
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <ClearCartConfirmation onConfirm={onClear} />
        <Link
          href="/products"
          className={`inline-flex min-h-11 items-center text-sm font-medium text-ink/70 transition-colors hover:text-ink ${focusRing}`}
        >
          Seguir comprando
        </Link>
      </div>
    </section>
  );
}
