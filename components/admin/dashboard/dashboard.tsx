"use client";

import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function Dashboard() {
  const { users, products, sales, orders } = useAdminDashboard();
  return <section><h1 className="font-display text-4xl">Estadísticas</h1>
    <dl className="mt-6 grid grid-cols-2 gap-4">
      <div><dt>Usuarios registrados</dt><dd className="text-3xl">{users.length}</dd></div>
      <div><dt>Productos en catálogo</dt><dd className="text-3xl">{products.length}</dd></div>
      <div><dt>Ventas registradas</dt><dd className="text-3xl">{sales?.length || 0}</dd></div>
      <div><dt>Ordenes registradas</dt><dd className="text-3xl">{orders?.length || 0}</dd></div>
    </dl>
  </section>;
}
