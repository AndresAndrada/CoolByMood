"use client";

import { useEffect, useRef, useState } from "react";

import type { CheckoutInput } from "@/lib/validation/checkout";
import type {
  CartLine,
  CartValidationResult,
} from "@/services/cart-service";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export type CheckoutHandoffProps = {
  customer: CheckoutInput;
  cartLines: readonly CartLine[];
  orderTotalFormatted: string;
};

type HandoffState =
  | { status: "idle" }
  | { status: "pending" }
  | {
      status: "success";
      whatsappUrl: string;
      summary: CartValidationResult | null;
      customer: CheckoutInput | null;
    }
  | { status: "error"; message: string; errors: string[] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseErrors(payload: unknown): string[] {
  if (!isRecord(payload) || !Array.isArray(payload.errors)) {
    return [];
  }

  return payload.errors
    .filter(
      (item): item is { message: string } =>
        isRecord(item) && typeof item.message === "string",
    )
    .map((item) => item.message);
}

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

/**
 * WhatsApp handoff (Spec 002, T08).
 *
 * Renders the normalized customer/delivery data and the server total. On
 * confirm, calls `/api/checkout` which re-validates the cart and customer
 * authoritatively and returns the `wa.me` deep link. The cart is not cleared
 * and no order is claimed; the final coordination happens in the WhatsApp
 * chat.
 */
export function CheckoutHandoff({
  customer,
  cartLines,
  orderTotalFormatted,
}: CheckoutHandoffProps) {
  const [state, setState] = useState<HandoffState>({ status: "idle" });
  const whatsappLinkRef = useRef<HTMLAnchorElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      whatsappLinkRef.current?.focus();
    } else if (state.status === "error") {
      errorRef.current?.focus();
    }
  }, [state.status]);

  async function handleConfirm() {
    setState({ status: "pending" });

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildRequestBody(cartLines, customer)),
      });

      let payload: unknown = null;

      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        const message =
          isRecord(payload) && typeof payload.message === "string"
            ? payload.message
            : "No pudimos generar el enlace de WhatsApp. Intentá de nuevo.";

        setState({
          status: "error",
          message,
          errors: parseErrors(payload),
        });
        return;
      }

      if (
        !isRecord(payload) ||
        typeof payload.whatsappUrl !== "string"
      ) {
        setState({
          status: "error",
          message: "No pudimos generar el enlace de WhatsApp. Intentá de nuevo.",
          errors: [],
        });
        return;
      }

      setState({
        status: "success",
        whatsappUrl: payload.whatsappUrl,
        summary: parseSummary(payload.summary),
        customer: parseCustomer(payload.customer),
      });
    } catch {
      setState({
        status: "error",
        message:
          "No pudimos conectar con el servidor. Revisá tu conexión e intentá de nuevo.",
        errors: [],
      });
    }
  }

  const displayedCustomer =
    state.status === "success" && state.customer ? state.customer : customer;
  const displayedTotal =
    state.status === "success" && state.summary
      ? state.summary.orderTotalFormatted
      : orderTotalFormatted;

  return (
    <section
      aria-labelledby="checkout-handoff-heading"
      className="border border-ink/10 bg-white p-5 sm:p-6"
    >
      <h2
        id="checkout-handoff-heading"
        className="font-display text-xl font-semibold tracking-tight text-ink"
      >
        Continuar por WhatsApp
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">
        Confirmá tus datos para generar el enlace de WhatsApp. La
        personalización, el envío y el pago se coordinan por ese chat.
      </p>

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-medium text-ink/60">Nombre</dt>
          <dd className="break-words text-ink">{displayedCustomer.fullName}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink/60">Teléfono</dt>
          <dd className="break-words text-ink">{displayedCustomer.phone}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-medium text-ink/60">Dirección</dt>
          <dd className="break-words text-ink">{displayedCustomer.address}</dd>
        </div>
        <div>
          <dt className="font-medium text-ink/60">Localidad</dt>
          <dd className="text-ink">{displayedCustomer.locality}</dd>
        </div>
        {displayedCustomer.email ? (
          <div>
            <dt className="font-medium text-ink/60">Correo electrónico</dt>
            <dd className="break-words text-ink">{displayedCustomer.email}</dd>
          </div>
        ) : null}
        {displayedCustomer.deliveryNotes ? (
          <div className="sm:col-span-2">
            <dt className="font-medium text-ink/60">Notas de entrega</dt>
            <dd className="whitespace-pre-line break-words text-ink">
              {displayedCustomer.deliveryNotes}
            </dd>
          </div>
        ) : null}
      </dl>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-ink/10 pt-4">
        <span className="text-sm font-medium text-ink/70">Total</span>
        <span className="font-display text-2xl font-semibold text-ink">
          {displayedTotal}
        </span>
      </div>

      {state.status === "success" ? (
        <div className="mt-5" role="status">
          <a
            ref={whatsappLinkRef}
            href={state.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 sm:w-auto ${focusRing}`}
          >
            Abrir WhatsApp
          </a>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            Tu pedido se coordina por WhatsApp. No se confirmó ningún pago
            todavía.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/60">
            Si el enlace no se abre, volvé a tocar «Abrir WhatsApp».
          </p>
        </div>
      ) : state.status === "error" ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className={`mt-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt`}
        >
          <p className="text-sm leading-relaxed text-red-700">
            {state.message}
          </p>
          {state.errors.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-red-700">
              {state.errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          ) : null}
          <button
            type="button"
            onClick={handleConfirm}
            className={`mt-4 inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 sm:w-auto ${focusRing}`}
          >
            Reintentar
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleConfirm}
          disabled={state.status === "pending"}
          className={`mt-5 inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${focusRing}`}
        >
          {state.status === "pending" ? "Generando enlace…" : "Confirmar y continuar por WhatsApp"}
        </button>
      )}
    </section>
  );
}
