import type { Metadata } from "next";

import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = {
  title: "Finalizar compra — coolbymood",
  description:
    "Completá tus datos de entrega a domicilio en Córdoba y coordinamos la personalización, el envío y el pago por WhatsApp.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section
      aria-labelledby="checkout"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <h1
        id="checkout"
        className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        Finalizar compra
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
        Completá tus datos para la entrega a domicilio en Córdoba. Después
        coordinamos la personalización, el envío y el pago por WhatsApp.
      </p>
      <div className="mt-8">
        <CheckoutView />
      </div>
    </section>
  );
}
