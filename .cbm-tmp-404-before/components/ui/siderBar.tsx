"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { AdminDashboard } from "@/types/auth";
import { DashboardContext, useAdminAccess } from "@/hooks/useAdminDashboard";
import { isActivePath } from "@/lib/navigation";

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function AdminSidebar({ ownerId, data, children }: { ownerId: string; data: AdminDashboard; children: ReactNode }) {
  const pathname = usePathname();
  const allowed = useAdminAccess(ownerId);
  return <DashboardContext.Provider value={allowed ? data : null}>
    {allowed && (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-[12rem_1fr]">
        <nav aria-label="Administración" className="flex flex-wrap content-start gap-4 sm:flex-col">
          {[["/admin", "Estadísticas"], ["/admin/users", "Usuarios"], ["/admin/products", "Productos"], ["/admin/orders", "Órdenes"], ["/admin/roles", "Roles"]].map(([href, label]) => {
            const active = isActivePath(pathname, href, true);
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`${active ? "font-bold text-amber-700" : "hover:text-ink"} ${focusRing}`}>{label}</Link>;
          })}
        </nav>
        {children}
      </div>
    )}
  </DashboardContext.Provider>;
}
