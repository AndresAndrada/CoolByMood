"use client";

import UserComponent from "@/components/admin/dashboard/user/user";
import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function UsersPage() {
  const { users } = useAdminDashboard();
  return <section>
    <UserComponent users={users} />
  </section>;
}
