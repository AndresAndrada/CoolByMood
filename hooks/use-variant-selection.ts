"use client";

import { useState } from "react";

import type { ProductVariant } from "@/mocks/mock-products";

/**
 * Client-side selected-variant state for a product detail view.
 *
 * Defaults to `initialVariantId` when it matches a known variant, otherwise
 * to the first variant. Pure UI state only: no JSX, no fetching, no domain
 * logic. Consumers render `selectedVariant` and call `selectVariant` on input.
 */
export function useVariantSelection(
  variants: ProductVariant[],
  initialVariantId?: string,
) {
  const fallbackId = variants[0]?.id ?? "";
  const resolvedInitialId =
    initialVariantId && variants.some((variant) => variant.id === initialVariantId)
      ? initialVariantId
      : fallbackId;

  const [selectedVariantId, setSelectedVariantId] =
    useState<string>(resolvedInitialId);

  const selectedVariant =
    variants.find((variant) => variant.id === selectedVariantId) ?? null;

  function selectVariant(variantId: string) {
    setSelectedVariantId(variantId);
  }

  return { selectedVariant, selectedVariantId, selectVariant };
}
