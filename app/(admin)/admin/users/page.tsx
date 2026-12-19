"use client";

import { useAdminDashboard } from "@/hooks/useAdminDashboard";

export default function UsersPage() {
  const { users } = useAdminDashboard();
  return <section><h1 className="font-display text-4xl">Usuarios</h1>
    <ul className="mt-6 divide-y divide-ink/20">{users.map(user => <li className="py-3" key={user.id}>
      {user.name} · {user.role === "admin" ? "Administración" : "Cliente"}
    </li>)}</ul>
  </section>;
}
