"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { AdminDashboard } from "@/types/auth";
import { DashboardContext } from "@/hooks/useAdminDashboard";

export function AdminSidebar({ data, children }: { data: AdminDashboard; children: ReactNode }) {
  const pathname = usePathname();
  return <DashboardContext.Provider value={data}>
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-[12rem_1fr]">
      <nav aria-label="Administración" className="flex flex-wrap content-start gap-4 sm:flex-col">
        {[["/admin", "Estadísticas"], ["/admin/users", "Usuarios"], ["/admin/products", "Productos"]].map(([href, label]) =>
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className="aria-[current=page]:font-bold aria-[current=page]:text-cobalt">{label}</Link>)}
      </nav>
      {children}
    </div>
  </DashboardContext.Provider>;
}
