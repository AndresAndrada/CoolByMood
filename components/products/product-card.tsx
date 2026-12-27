import Image from "next/image";
import Link from "next/link";

import { formatARS } from "@/lib/format-ars";
import type { Product } from "@/mocks/mock-products";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`group flex h-full w-full flex-col border border-ink/15 bg-paper p-4 transition-colors hover:border-ink hover:bg-white ${focusRing}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl border border-ink/10 bg-white">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(min-width: 768px) 33vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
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
  );
}
