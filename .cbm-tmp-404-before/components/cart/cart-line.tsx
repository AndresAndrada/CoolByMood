import type { CartLineValidationResult } from "@/services/cart-service";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

const controlButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center text-lg text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40";

type CartLineCardProps = {
  line: CartLineValidationResult;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
};

export function CartLineCard({
  line,
  onDecrease,
  onIncrease,
  onRemove,
}: CartLineCardProps) {
  const productLabel = line.productName ?? "este producto";

  return (
    <li className="border border-ink/10 bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-display text-lg font-semibold leading-snug text-ink">
            {line.productName ?? "Producto no disponible"}
          </h3>
          {line.variantLabel ? (
            <p className="mt-1 text-sm text-ink/60">
              Variante: {line.variantLabel}
            </p>
          ) : null}
          {line.notes ? (
            <div className="mt-3">
              <p className="text-xs font-medium uppercase tracking-wide text-ink/50">
                Personalización
              </p>
              <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-ink/75">
                {line.notes}
              </p>
            </div>
          ) : null}
          {!line.valid ? (
            <p role="alert" className="mt-3 text-sm leading-relaxed text-red-600">
              {line.error.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <div className="text-sm">
            {line.valid ? (
              <>
                <p className="text-ink/60">
                  <span className="sr-only">Precio unitario: </span>
                  {line.unitPriceFormatted} c/u
                </p>
                <p className="font-display text-base font-semibold text-ink">
                  <span className="sr-only">Total de la línea: </span>
                  {line.lineTotalFormatted}
                </p>
              </>
            ) : (
              <p className="font-medium text-ink/60">No disponible</p>
            )}
          </div>

          <div
            role="group"
            aria-label={`Cantidad de ${productLabel}`}
            className="inline-flex w-36 items-center justify-between border border-ink/20 bg-white"
          >
            <button
              type="button"
              onClick={onDecrease}
              disabled={line.quantity <= 1}
              aria-label={`Disminuir cantidad de ${productLabel}`}
              className={`${controlButton} ${focusRing}`}
            >
              −
            </button>
            <span
              aria-live="polite"
              aria-atomic="true"
              className="min-w-10 text-center text-sm font-medium text-ink"
            >
              {line.quantity}
            </span>
            <button
              type="button"
              onClick={onIncrease}
              aria-label={`Aumentar cantidad de ${productLabel}`}
              className={`${controlButton} ${focusRing}`}
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={onRemove}
            aria-label={`Quitar ${productLabel} del carrito`}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center border border-ink/20 bg-white px-3 text-sm font-medium text-ink/70 transition-colors hover:border-ink hover:text-ink ${focusRing}`}
          >
            Quitar
          </button>
        </div>
      </div>
    </li>
  );
}
