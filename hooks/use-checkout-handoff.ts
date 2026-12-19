"use client";

import { useCallback, useState } from "react";

import type { CheckoutInput } from "@/lib/validation/checkout";
import type { CartLine } from "@/services/cart-service";
import {
  requestCheckoutHandoff,
  type CheckoutHandoffSuccess,
} from "@/services/checkoutApiService";
import type { ApiErrorState } from "@/services/httpService";

/**
 * Client lifecycle for the `/api/checkout` WhatsApp handoff request.
 *
 * Owns the idle/pending/success/error state and exposes `submit` plus `reset`.
 */

export type UseCheckoutHandoffResult = {
  status: "idle" | "pending" | "success" | "error";
  data: CheckoutHandoffSuccess | null;
  error: ApiErrorState | null;
  isLoading: boolean;
  submit: (lines: readonly CartLine[], customer: CheckoutInput) => Promise<void>;
  reset: () => void;
};

type HandoffState =
  | { status: "idle" }
  | { status: "pending" }
  | { status: "success"; data: CheckoutHandoffSuccess }
  | { status: "error"; error: ApiErrorState };

export function useCheckoutHandoff(): UseCheckoutHandoffResult {
  const [state, setState] = useState<HandoffState>({ status: "idle" });

  const submit = useCallback(
    async (lines: readonly CartLine[], customer: CheckoutInput) => {
      setState({ status: "pending" });

      const apiResult = await requestCheckoutHandoff(lines, customer);

      if (apiResult.status === "success") {
        setState({ status: "success", data: apiResult.data });
        return;
      }

      setState({ status: "error", error: apiResult.error });
    },
    [],
  );

  const reset = useCallback(() => {
    setState({ status: "idle" });
  }, []);

  return {
    status: state.status,
    data: state.status === "success" ? state.data : null,
    error: state.status === "error" ? state.error : null,
    isLoading: state.status === "pending",
    submit,
    reset,
  };
}
