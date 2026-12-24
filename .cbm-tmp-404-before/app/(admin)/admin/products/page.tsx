"use client";

import { useAdminDashboard } from "@/hooks/useAdminDashboard";
import { formatARS } from "@/lib/format-ars";

export default function ProductsPage() {
  const { products } = useAdminDashboard();
  return <section><h1 className="font-display text-4xl">Productos</h1>
    <ul className="mt-6 divide-y divide-ink/20">{products.map(product => <li className="flex justify-between gap-4 py-3" key={product.id}>
      <span>{product.name}</span><span>{formatARS(product.price)}</span>
    </li>)}</ul>
  </section>;
}
