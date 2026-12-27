"use client";

import ProductComponent from "@/components/admin/dashboard/product/produtc";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import { Product } from "@/mocks/mock-products";


export default function ProductsPage() {
  const { products } = useAdminDashboard();
  return( 
    <section>
      <ProductComponent products={products as Product[]} />
    </section>
  )
}
