"use client";

import { useId } from "react";

import type { ProductVariant } from "@/mocks/mock-products";

export type VariantSelectorProps = {
  variants: ProductVariant[];
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
};

export function VariantSelector({
  variants,
  selectedVariantId,
  onSelect,
}: VariantSelectorProps) {
  const fieldId = useId();
  const legendId = `${fieldId}-legend`;
  const name = `${fieldId}-variant`;
  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) ?? null;

  return (
    <fieldset className="border-0 p-0">
      <legend
        id={legendId}
        className="font-display text-base font-semibold text-ink"
      >
        Elegí una opción
      </legend>

      <div
        role="radiogroup"
        aria-labelledby={legendId}
        className="mt-3 flex flex-wrap gap-2"
      >
        {variants.map((variant) => {
          const optionId = `${fieldId}-${variant.id}`;
          const isSelected = variant.id === selectedVariantId;

          return (
            <div key={variant.id}>
              <input
                type="radio"
                id={optionId}
                name={name}
                value={variant.id}
                checked={isSelected}
                onChange={() => onSelect(variant.id)}
                className="peer sr-only"
              />
              <label
                htmlFor={optionId}
                className="inline-flex cursor-pointer border border-ink/20 bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink peer-checked:border-cobalt peer-checked:bg-cobalt peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cobalt"
              >
                {variant.label}
              </label>
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="mt-3 text-sm text-ink/70">
        Seleccionado: {selectedVariant?.label ?? "—"}
      </p>
    </fieldset>
  );
}
