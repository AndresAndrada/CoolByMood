"use client";

import { useId, useState } from "react";

import { useCartHydration, useCartStore } from "@/stores/use-cart";
import { useVariantSelection } from "@/stores/use-variant-selection";
import type { Product } from "@/lib/mock-products";
import { CART_LIMITS } from "@/lib/validation/cart";
import type { CartLine } from "@/services/cart-service";

import { PersonalizationNotes } from "@/components/products/personalization-notes";
import { VariantSelector } from "@/components/products/variant-selector";
import ButtonPrimary from "@/components/ui/buttons/button-primary";

export type ProductPurchasePanelProps = {
  product: Pick<Product, "id" | "name" | "variants">;
};

/**
 * Single client owner of the PDP purchase state (Spec 002, RF-001/RF-002).
 *
 * Holds the selected variant, quantity and notes so the add-to-cart action
 * always reads the current values. Only identifiers, quantity and notes are
 * sent to the cart store; prices, totals and stock stay server-authoritative.
 */
export function ProductPurchasePanel({
  product,
}: ProductPurchasePanelProps) {
  const variants = product.variants ?? [];
  const hasVariants = variants.length > 0;
  const { selectedVariantId, selectVariant } = useVariantSelection(variants);
  const hasHydrated = useCartHydration();
  const notice = useCartStore((state) => state.notice);

  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const quantityLabelId = useId();
  const notesTooLong = notes.trim().length > CART_LIMITS.maxLineNotes;

  function handleAddToCart() {
    if (!hasHydrated || notesTooLong) {
      return;
    }

    const trimmedNotes = notes.trim();
    const line: CartLine = {
      productId: product.id,
      quantity,
    };

    if (hasVariants) {
      line.variantId = selectedVariantId;
    }

    if (trimmedNotes.length > 0) {
      line.notes = trimmedNotes;
    }

    useCartStore.getState().addLine(line);

    if (useCartStore.getState().notice) {
      setSuccessMessage(null);
      return;
    }

    setSuccessMessage(`Agregamos ${product.name} al carrito.`);
  }

  return (
    <div className="mt-8">
      {hasVariants ? (
        <div className="border-t border-ink/10 pt-6">
          <VariantSelector
            variants={variants}
            selectedVariantId={selectedVariantId}
            onSelect={selectVariant}
          />
        </div>
      ) : null}

      <div className="mt-6 border border-ink/10 bg-white p-5 sm:p-6">
        <PersonalizationNotes
          value={notes}
          onChange={setNotes}
          invalid={notesTooLong}
        />
        {notesTooLong ? (
          <p role="alert" className="mt-2 text-sm text-red-600">
            Las notas no pueden superar los {CART_LIMITS.maxLineNotes}{" "}
            caracteres.
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <span
          id={quantityLabelId}
          className="font-display text-base font-semibold text-ink"
        >
          Cantidad
        </span>
        <div
          role="group"
          aria-labelledby={quantityLabelId}
          className="mt-3 inline-flex justify-between items-center border border-ink/20 bg-white w-36"
        >
          <button
            type="button"
            onClick={() =>
              setQuantity((current) => Math.max(1, current - 1))
            }
            disabled={quantity <= 1}
            aria-label={`Disminuir cantidad de ${product.name}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-lg text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            −
          </button>
          <span
            aria-live="polite"
            aria-atomic="true"
            className="min-w-10 text-center text-sm font-medium text-ink"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((current) => current + 1)}
            aria-label={`Aumentar cantidad de ${product.name}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-lg text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
          >
            +
          </button>
        </div>
      </div>

      <ButtonPrimary
        type="button"
        onClick={handleAddToCart}
        disabled={!hasHydrated || notesTooLong}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:w-auto"
      >
        Agregar al carrito
      </ButtonPrimary>

      <div aria-live="polite" className="mt-3 text-sm">
        {notice ? (
          <p className="text-red-600">{notice}</p>
        ) : successMessage ? (
          <p className="text-ink/70">{successMessage}</p>
        ) : null}
      </div>
    </div>
  );
}
