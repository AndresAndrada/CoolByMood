import type { Metadata } from "next";

import { ProductFilters } from "@/components/products/product-filters";
import { ProductGrid } from "@/components/products/product-grid";
import { mockProducts } from "@/mocks/mock-products";

export const metadata: Metadata = {
  title: "Productos — coolbymood",
  description:
    "Remeras, buzos, objetos, planners y stickers personalizados en Córdoba. Elegí tu idea y coordinamos los detalles por WhatsApp.",
};

export default function ProductsPage() {
  return (
    <>
      <section
        aria-labelledby="productos"
        className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6 sm:pt-16"
      >
        <h1
          id="productos"
          className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        >
          Productos
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">
          Todo lo que ves se personaliza a tu gusto: elegí un producto, contanos
          tu idea y coordinamos los detalles y el pago por WhatsApp.
        </p>
      </section>

      <ProductFilters />

      <section aria-label="Catálogo" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProductGrid products={mockProducts} />
      </section>
    </>
  );
}
