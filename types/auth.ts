export type Profile = { name: string; phone: string; address: string; email?: string };
export type AuthUser = Profile & { id: string; role: "customer" | "admin" };
export type AuthResult = { ok: true; user: AuthUser } | { ok: false; message: string };

export type AdminDashboard = {
  users: Pick<AuthUser, "id" | "name" | "role">[];
  products: { id: number; name: string; price: number }[];
};
