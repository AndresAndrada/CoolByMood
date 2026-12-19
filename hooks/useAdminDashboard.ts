"use client";

import { createContext, useContext } from "react";
import type { AdminDashboard } from "@/types/auth";

export const DashboardContext = createContext<AdminDashboard | null>(null);

export function useAdminDashboard() {
  const data = useContext(DashboardContext);
  if (!data) throw new Error("Missing admin dashboard provider");
  return data;
}
