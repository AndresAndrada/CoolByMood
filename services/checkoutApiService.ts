/**
 * HTTP client for `/api/checkout` and the WhatsApp handoff response parsing.
 */
import {
  isRecord,
  parseApiErrorState,
  postJson,
  type ApiErrorState,
} from "@/services/httpService";
import type { CheckoutInput } from "@/lib/validation/checkout";
import type {
  CartLine,
  CartValidationResult,
} from "@/services/cart-service";

export type CheckoutHandoffSuccess = {
  whatsappUrl: string;
  summary: CartValidationResult | null;
  customer: CheckoutInput | null;
};

export type CheckoutHandoffApiResult =
  | { status: "success"; data: CheckoutHandoffSuccess }
  | { status: "error"; error: ApiErrorState };

export const CHECKOUT_HANDOFF_ERROR_MESSAGE =
  "No pudimos generar el enlace de WhatsApp. Intentá de nuevo.";

const CHECKOUT_HANDOFF_NETWORK_ERROR_MESSAGE =
  "No pudimos conectar con el servidor. Revisá tu conexión e intentá de nuevo.";

function parseSummary(value: unknown): CartValidationResult | null {
  if (!isRecord(value) || typeof value.orderTotalFormatted !== "string") {
    return null;
  }

  return value as unknown as CartValidationResult;
}

function parseCustomer(value: unknown): CheckoutInput | null {
  if (
    !isRecord(value) ||
    typeof value.fullName !== "string" ||
    typeof value.phone !== "string" ||
    typeof value.address !== "string" ||
    typeof value.locality !== "string"
  ) {
    return null;
  }

  return {
    fullName: value.fullName,
    phone: value.phone,
    address: value.address,
    locality: value.locality as CheckoutInput["locality"],
    email: typeof value.email === "string" ? value.email : undefined,
    deliveryNotes:
      typeof value.deliveryNotes === "string" ? value.deliveryNotes : undefined,
  };
}

function buildRequestBody(
  lines: readonly CartLine[],
  customer: CheckoutInput,
) {
  return {
    lines: lines.map((line) => ({
      productId: line.productId,
      ...(line.variantId !== undefined ? { variantId: line.variantId } : {}),
      quantity: line.quantity,
      ...(line.notes !== undefined ? { notes: line.notes } : {}),
    })),
    customer,
  };
}

export async function requestCheckoutHandoff(
  lines: readonly CartLine[],
  customer: CheckoutInput,
): Promise<CheckoutHandoffApiResult> {
  const response = await postJson(
    "/api/checkout",
    buildRequestBody(lines, customer),
  );

  if (response.status === 0) {
    return {
      status: "error",
      error: { message: CHECKOUT_HANDOFF_NETWORK_ERROR_MESSAGE, errors: [] },
    };
  }

  if (!response.ok) {
    return {
      status: "error",
      error: parseApiErrorState(response.payload, CHECKOUT_HANDOFF_ERROR_MESSAGE),
    };
  }

  if (
    !isRecord(response.payload) ||
    typeof response.payload.whatsappUrl !== "string"
  ) {
    return {
      status: "error",
      error: { message: CHECKOUT_HANDOFF_ERROR_MESSAGE, errors: [] },
    };
  }

  return {
    status: "success",
    data: {
      whatsappUrl: response.payload.whatsappUrl,
      summary: parseSummary(response.payload.summary),
      customer: parseCustomer(response.payload.customer),
    },
  };
}
