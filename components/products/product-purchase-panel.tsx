"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { StoreApi, UseBoundStore } from "zustand";

import { useCart } from "@/hooks/use-cart";
import { useVariantSelection } from "@/hooks/use-variant-selection";
import { useCartStore } from "@/stores/cart-store/cart-store";
import type { Product } from "@/mocks/mock-products";
import { CART_LIMITS } from "@/lib/validation/cart";
import type { CartLine } from "@/services/cart-service";

import { PersonalizationNotes } from "@/components/products/personalization-notes";
import { VariantSelector } from "@/components/products/variant-selector";
import ButtonPrimary from "@/components/ui/buttons/button-primary";
import { useUiStore as uiStore, type uiStore as UiState } from "@/stores/ui/ui-store";

const useUiStore = uiStore as UseBoundStore<StoreApi<UiState>>;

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
export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  return <PurchaseControls key={product.id} product={product} />;
}

function PurchaseControls({ product }: ProductPurchasePanelProps) {
  const variants = product.variants ?? [];
  const hasVariants = variants.length > 0;
  const { selectedVariantId, selectVariant } = useVariantSelection(variants);
  const { hasHydrated } = useCart();
  const isLoader = useUiStore((state) => state.isLoader);
  const setIsLoader = useUiStore((state) => state.setIsLoader);

  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [successId, setSuccessId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const unlockTimer = useRef<number | undefined>(undefined);
  const confirmationTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(confirmationTimer.current);
      setSuccessId(null);
      setError(null);
      if (unlockTimer.current !== undefined) {
        window.clearTimeout(unlockTimer.current);
        unlockTimer.current = undefined;
        setIsLoader(false);
      }
    };
  }, [setIsLoader]);

  const quantityLabelId = useId();
  const notesTooLong = notes.trim().length > CART_LIMITS.maxLineNotes;
  const disabled = !hasHydrated || notesTooLong || (hasVariants && !selectedVariantId);

  function handleAddToCart() {
    if (disabled || useUiStore.getState().isLoader) return;

    setIsLoader(true);
    unlockTimer.current = window.setTimeout(() => {
      unlockTimer.current = undefined;
      setIsLoader(false);
    }, 500);

    window.clearTimeout(confirmationTimer.current);
    setSuccessId(null);
    setError(null);

    const line: CartLine = { productId: product.id, quantity };
    if (hasVariants) line.variantId = selectedVariantId;
    if (notes.trim()) line.notes = notes.trim();

    try {
      useCartStore.getState().addLine(line);
    } catch {
      setError("No pudimos agregar ese producto al carrito. Volvé a intentarlo.");
      return;
    }

    const notice = useCartStore.getState().notice;
    if (notice) {
      setError(notice);
      return;
    }

    // A fresh key inserts a new live message even when the text is identical.
    confirmationTimer.current = window.setTimeout(() => setSuccessId(null), 3000);
    setSuccessId(confirmationTimer.current);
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
        disabled={disabled}
        className="mt-6 font-medium text-white transition-colors hover:bg-cobalt/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:w-auto"
        loading={isLoader}
      >
        Agregar al carrito
      </ButtonPrimary>

      <div aria-live="polite" aria-atomic="true" className="mt-3 text-sm">
        {error ? (
          <p className="text-red-600">{error}</p>
        ) : successId !== null ? (
          <p key={successId} className="text-ink/70">
            Agregamos {product.name} al carrito.
          </p>
        ) : null}
      </div>
    </div>
  );
}
