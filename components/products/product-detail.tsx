import { formatARS } from "@/lib/format-ars";
import type { Product } from "@/lib/mock-products";

import { PersonalizationNotes } from "./personalization-notes";
import { VariantSelector } from "./variant-selector";
import ButtonPrimary from "../ui/buttons/button-primary";

export function ProductDetail({ product }: { product: Product }) {
  const hasVariants = product.variants && product.variants.length > 0;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        <img src={product.img} alt={product.name} className="w-full h-auto rounded-xl" />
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

        {hasVariants && product.variants ? (
          <div className="mt-8 border-t border-ink/10 pt-6">
            <VariantSelector variants={product.variants} />
          </div>
        ) : null}
      </div>

      <div className="border border-ink/10 bg-white p-5 sm:p-6">
        <PersonalizationNotes />
      </div>

      <div>
        <ButtonPrimary className="bg-yellow-300 py-2 px-4 rounded-xl border border-black hover:border-gray-300 transition-colors duration-300 cursor-pointer">Comprar</ButtonPrimary>
      </div>
    </div>
  );
}
