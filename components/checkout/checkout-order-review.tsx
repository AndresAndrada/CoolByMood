import Link from "next/link";

import type { CartValidationResult } from "@/services/cart-service";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

/**
 * Read-only checkout order review (Spec 002, RF-013, RD14/RD25).
 *
 * Shows the server-validated lines and the server-formatted order total. It
 * never edits quantities or notes and never computes prices on the client.
 */
export function CheckoutOrderReview({
  result,
}: {
  result: CartValidationResult;
}) {
  return (
    <section
      aria-labelledby="checkout-review-heading"
      className="border border-ink/10 bg-white p-5 sm:p-6"
    >
      <h2
        id="checkout-review-heading"
        className="font-display text-xl font-semibold tracking-tight text-ink"
      >
        Resumen del pedido
      </h2>

      <ul className="mt-4 space-y-4">
        {result.lines.map((line, index) => (
          <li
            key={`${index}-${line.productId}-${line.variantId ?? ""}`}
            className="border-t border-ink/10 pt-4 first:border-t-0 first:pt-0"
          >
            <h3 className="break-words font-display text-base font-semibold leading-snug text-ink">
              {line.productName ?? "Producto no disponible"}
            </h3>
            {line.variantLabel ? (
              <p className="mt-1 text-sm text-ink/60">
                Variante: {line.variantLabel}
              </p>
            ) : null}
            <p className="mt-1 text-sm text-ink/70">Cantidad: {line.quantity}</p>

            {line.notes ? (
              <div className="mt-2">
                <p className="text-xs font-medium uppercase tracking-wide text-ink/50">
                  Personalización
                </p>
                <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-ink/75">
                  {line.notes}
                </p>
              </div>
            ) : null}

            {line.valid ? (
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2 text-sm">
                <span className="text-ink/60">
                  {line.unitPriceFormatted} c/u
                </span>
                <span className="font-display text-base font-semibold text-ink">
                  {line.lineTotalFormatted}
                </span>
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-sm leading-relaxed text-red-600">
                  {line.error.message}
                </p>
                <p className="mt-1 text-sm font-medium text-ink/60">
                  No disponible
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-5 border-t border-ink/10 pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm font-medium text-ink/70">Total</span>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="font-display text-2xl font-semibold text-ink"
          >
            {result.orderTotalFormatted}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          El envío se coordina por WhatsApp.
        </p>
      </div>

      <Link
        href="/cart"
        className={`mt-5 inline-flex min-h-11 items-center text-sm font-medium text-ink/70 transition-colors hover:text-ink ${focusRing}`}
      >
        Volver al carrito
      </Link>
    </section>
  );
}
