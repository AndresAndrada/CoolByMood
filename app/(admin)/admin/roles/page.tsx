"use client";

import RolesComponent from "@/components/admin/dashboard/roles/roles";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function Roles() {
  const { users } = useAdminDashboard();
  const admins = users.filter(user => user.role === "admin").length;
  const customers = users.filter(user => user.role === "customer").length;

  return (
    <section>
      <RolesComponent admins={admins} customers={customers} />
    </section>
  );
}
