import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/products/product-detail";
import { mockProducts } from "@/lib/mock-products";
import ButtonBack from "@/components/ui/buttons/button-back";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

function findProduct(slug: string) {
  return mockProducts.find((product) => product.slug === slug);
}

export async function generateStaticParams() {
  return mockProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    return {
      title: "Producto no encontrado — coolbymood",
      description:
        "No encontramos el producto que buscabas. Volvé al catálogo para ver todas las opciones personalizables.",
    };
  }

  return {
    title: `${product.name} — coolbymood`,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = findProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <ButtonBack>
        Volver a productos
      </ButtonBack>

      <div className="mt-8">
        <ProductDetail product={product} />
      </div>
    </div>
  );
}
