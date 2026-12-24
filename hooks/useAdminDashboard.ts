"use client";

import { createContext, useContext } from "react";
import type { AdminDashboard } from "@/types/auth";
import { useProtectedAccess } from "@/hooks/useAuth";
import { authStore } from "@/stores/auth-store/authStore";

export function useAdminAccess(serverOwnerId: string) {
  const matches = useProtectedAccess({ id: serverOwnerId, role: "admin" });
  // AdminAccess verified this owner on the server. The first begin() ends
  // that initial render window, even while the response is still pending.
  const initialRender = authStore(state => state.requestVersion === 0 && state.status === "checking");
  return matches || (initialRender && Boolean(serverOwnerId));
}

export const DashboardContext = createContext<AdminDashboard | null>(null);

export function useAdminDashboard() {
  const data = useContext(DashboardContext);
  if (!data) throw new Error("Missing admin dashboard provider");
  return data;
}
