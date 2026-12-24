import type { Metadata } from "next";

import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Carrito — coolbymood",
  description:
    "Revisá los productos de tu carrito, ajustá cantidades y continuá con el checkout para coordinar la personalización, el envío y el pago por WhatsApp.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <section
      aria-labelledby="carrito"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <h1
        id="carrito"
        className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        Tu carrito
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
        Revisá tus productos y coordinamos la personalización, el envío y el pago
        por WhatsApp.
      </p>
      <div className="mt-8">
        <CartView />
      </div>
    </section>
  );
}
