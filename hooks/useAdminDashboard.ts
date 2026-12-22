"use client";

import { createContext, useContext } from "react";
import type { AdminDashboard } from "@/types/auth";
import { useProtectedAccess } from "@/hooks/useAuth";

export function useAdminAccess(ownerId: string) {
  return useProtectedAccess({ id: ownerId, role: "admin" });
}

export const DashboardContext = createContext<AdminDashboard | null>(null);

export function useAdminDashboard() {
  const data = useContext(DashboardContext);
  if (!data) throw new Error("Missing admin dashboard provider");
  return data;
}
