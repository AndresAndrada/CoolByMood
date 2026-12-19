"use client";

import { useEffect, useRef } from "react";

import { useCheckoutHandoff } from "@/hooks/use-checkout-handoff";
import type { CheckoutInput } from "@/lib/validation/checkout";
import type { CartLine } from "@/services/cart-service";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export type CheckoutHandoffProps = {
  customer: CheckoutInput;
  cartLines: readonly CartLine[];
  orderTotalFormatted: string;
};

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
  const { status, data, error, submit } = useCheckoutHandoff();
  const whatsappLinkRef = useRef<HTMLAnchorElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "success") {
      whatsappLinkRef.current?.focus();
    } else if (status === "error") {
      errorRef.current?.focus();
    }
  }, [status]);

  function handleConfirm() {
    void submit(cartLines, customer);
  }

  const displayedCustomer =
    status === "success" && data?.customer ? data.customer : customer;
  const displayedTotal =
    status === "success" && data?.summary
      ? data.summary.orderTotalFormatted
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

      {status === "success" && data ? (
        <div className="mt-5" role="status">
          <a
            ref={whatsappLinkRef}
            href={data.whatsappUrl}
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
      ) : status === "error" && error ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className={`mt-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt`}
        >
          <p className="text-sm leading-relaxed text-red-700">
            {error.message}
          </p>
          {error.errors.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-red-700">
              {error.errors.map((item, index) => (
                <li key={index}>{item.message}</li>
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
          disabled={status === "pending"}
          className={`mt-5 inline-flex min-h-11 w-full items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${focusRing}`}
        >
          {status === "pending" ? "Generando enlace…" : "Confirmar y continuar por WhatsApp"}
        </button>
      )}
    </section>
  );
}
