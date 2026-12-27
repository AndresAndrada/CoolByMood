import Image from "next/image";

import { formatARS } from "@/lib/format-ars";
import type { Product } from "@/mocks/mock-products";

import { ProductPurchasePanel } from "@/components/products/product-purchase-panel";

export function ProductDetail({ product }: { product: Product }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <Image
          src={product.img}
          alt={product.name}
          width={800}
          height={800}
          className="h-auto w-full rounded-xl"
        />
      </div>
      <div>
        <p className="text-sm text-ink/60">{product.category}</p>
        <h1 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink/75">
          {product.shortDescription}
        </p>
        <p className="mt-6 text-2xl font-medium text-ink">
          {formatARS(product.price)}
        </p>

        <ProductPurchasePanel product={product} />
      </div>
    </div>
  );
}
