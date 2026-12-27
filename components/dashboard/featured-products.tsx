import Link from "next/link";

import { formatARS } from "@/lib/format-ars";
import type { Product } from "@/mocks/mock-products";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function FeaturedProducts({ products }: { products: Product[] }) {
  return (
    <section
      aria-labelledby="favoritos"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2
          id="favoritos"
          className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
        >
          Algunos favoritos
        </h2>
        <p className="text-sm text-ink/60">
          Elegí uno y coordinamos el detalle por WhatsApp.
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {products.map((product) => (
          <li key={product.id} className="flex">
            <Link
              href={`/products/${product.slug}`}
              className={`flex w-full flex-col border border-ink/15 bg-paper p-4 transition-colors hover:border-ink hover:bg-white ${focusRing}`}
            >
              <span className="text-xs text-ink/60">{product.category}</span>
              <span className="mt-2 font-display text-base font-semibold leading-snug text-ink">
                {product.name}
              </span>
              <span className="mt-1 text-sm leading-relaxed text-ink/70">
                {product.shortDescription}
              </span>
              <span className="mt-auto pt-4 text-sm font-medium text-ink">
                {formatARS(product.price)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
