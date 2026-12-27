import ButtonPrimary from "@/components/ui/buttons/button-primary";
import { ButtonSecondary } from "@/components/ui/buttons/button-secondary";
import TitleComponent from "@/components/ui/title/title-component";
import { formatARS } from "@/lib/format-ars";
import { Product } from "@/mocks/mock-products";
import { useState } from "react";
import { FaEdit, FaUserEdit } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa6";

export default function ProductComponent({ products }: { products: Product[] }) {
  const [editProducto, setEditProducto] = useState<Product | null>(null);
    const [ addProduct, setAddProduct] = useState(false);


  return (
    <section>
     <div className="flex min-h-16 items-center justify-between px-4">
      <TitleComponent className="text-4xl">Productos</TitleComponent>
      <div className="flex h-full items-center gap-2">
          <ButtonPrimary className="text-white hover:bg-amber-500 py-2 bg-amber-700" onClick={() => setAddProduct(!addProduct)}>
              <FaUserPlus aria-hidden="true" className="size-5" />
              <span className="sr-only">Agregar usuario</span>
          </ButtonPrimary>
          <ButtonPrimary className="text-white hover:bg-amber-500 py-2 bg-amber-700">
              <FaUserEdit aria-hidden="true" className="size-5" />
              <span className="sr-only">Editar usuario</span>
          </ButtonPrimary>
     </div>
      </div>
      <ul className="mt-6 divide-y divide-ink/20">{products.map(product => (
        <>
        <li className="flex justify-between gap-4 py-3" key={product.id}>
          <span>
            {product.name}
          </span>
          <span>
            {product.slug}
          </span>
          <span className="flex justify-center items-center gap-2">
            {product.category}
          </span>
            <p>Stock: {product.stock}</p>
          <span className="flex justify-center items-center gap-2">
            {product.priceQuantity}
          </span>
          <span>
            {product.promoPrice ? formatARS(product.promoPrice) : formatARS(product.price)} 
          </span>
          <span>
            <ButtonSecondary className="text-white py-2 px-0 bg-ink cursor-pointer" onClick={() => setEditProducto(product)}><FaEdit size={20} /></ButtonSecondary>
          </span>
        </li>
        </>
    ))}</ul>
    </section>
  )
}