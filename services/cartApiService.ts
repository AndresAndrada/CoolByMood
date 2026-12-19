/**
 * HTTP client for `/api/cart/validate` plus the shared cart-line payload and
 * response-shape helpers used by cart and checkout views.
 */
import {
  isRecord,
  parseApiErrorState,
  postJson,
  type ApiErrorState,
} from "@/services/httpService";
import type {
  CartLine,
  CartValidationResult,
} from "@/services/cart-service";

export function serializeCartLines(lines: readonly CartLine[]): string {
  return JSON.stringify(
    lines.map((line) => ({
      productId: line.productId,
      variantId: line.variantId ?? "",
      quantity: line.quantity,
      notes: line.notes ?? "",
    })),
  );
}

function buildCartRequestBody(lines: readonly CartLine[]) {
  return {
    lines: lines.map((line) => ({
      productId: line.productId,
      ...(line.variantId !== undefined ? { variantId: line.variantId } : {}),
      quantity: line.quantity,
      ...(line.notes !== undefined ? { notes: line.notes } : {}),
    })),
  };
}

export function isCartValidationResult(
  value: unknown,
): value is CartValidationResult {
  return (
    isRecord(value) &&
    Array.isArray(value.lines) &&
    typeof value.orderTotal === "number" &&
    typeof value.orderTotalFormatted === "string" &&
    value.currency === "ARS" &&
    typeof value.hasInvalidLines === "boolean"
  );
}

export type CartValidationApiResult =
  | { status: "success"; result: CartValidationResult }
  | { status: "error"; error: ApiErrorState };

export async function validateCartLines(
  lines: readonly CartLine[],
  options: { signal?: AbortSignal; errorMessage: string },
): Promise<CartValidationApiResult> {
  const response = await postJson(
    "/api/cart/validate",
    buildCartRequestBody(lines),
    { signal: options.signal },
  );

  if (!response.ok) {
    return {
      status: "error",
      error: parseApiErrorState(response.payload, options.errorMessage),
    };
  }

  if (!isCartValidationResult(response.payload)) {
    return {
      status: "error",
      error: { message: options.errorMessage, errors: [] },
    };
  }

  return { status: "success", result: response.payload };
}
