"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { CartValidationResult } from "@/services/cart-service";
import {
  serializeCartLines,
  validateCartLines,
} from "@/services/cartApiService";
import type { ApiErrorState } from "@/services/httpService";
import { useCartStore } from "@/stores/cart-store/cart-store";

/**
 * Client lifecycle for validating the tab cart against `/api/cart/validate`.
 *
 * Shared by the cart and checkout views: validates whenever the hydrated cart
 * lines change, refreshes on focus/visibility, guards against stale responses
 * with an abort controller and a request id, and exposes retry/clear/reset.
 */

export type UseCartValidationOptions = {
  hasHydrated: boolean;
  errorMessage: string;
};

export type UseCartValidationResult = {
  result: CartValidationResult | null;
  validatedSignature: string | null;
  error: ApiErrorState | null;
  isRefreshing: boolean;
  isLoading: boolean;
  retry: () => void;
  clearError: () => void;
  reset: () => void;
};

type ValidationOutcome =
  | { status: "success"; result: CartValidationResult; signature: string }
  | { status: "error"; error: ApiErrorState }
  | { status: "stale" };

export function useCartValidation(
  options: UseCartValidationOptions,
): UseCartValidationResult {
  const { hasHydrated, errorMessage } = options;
  const lines = useCartStore((state) => state.lines);

  const [result, setResult] = useState<CartValidationResult | null>(null);
  const [validatedSignature, setValidatedSignature] = useState<string | null>(
    null,
  );
  const [error, setError] = useState<ApiErrorState | null>(null);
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

      const signature = serializeCartLines(currentLines);
      const isCurrent = () =>
        !controller.signal.aborted && requestId === requestIdRef.current;

      const apiResult = await validateCartLines(currentLines, {
        signal: controller.signal,
        errorMessage,
      });

      if (!isCurrent()) {
        return { status: "stale" };
      }

      if (apiResult.status === "error") {
        return { status: "error", error: apiResult.error };
      }

      if (serializeCartLines(useCartStore.getState().lines) !== signature) {
        return { status: "stale" };
      }

      return { status: "success", result: apiResult.result, signature };
    }, [errorMessage]);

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

  const retry = useCallback(() => {
    setResult(null);
    setValidatedSignature(null);
    setError(null);
    setIsRefreshing(true);
    void requestValidation().then(applyValidationOutcome);
  }, [applyValidationOutcome, requestValidation]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const reset = useCallback(() => {
    cancelInFlight();
    setResult(null);
    setValidatedSignature(null);
    setError(null);
    setIsRefreshing(false);
  }, [cancelInFlight]);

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

  const isLoading =
    isRefreshing ||
    (hasHydrated && lines.length > 0 && result === null && error === null);

  return {
    result,
    validatedSignature,
    error,
    isRefreshing,
    isLoading,
    retry,
    clearError,
    reset,
  };
}
