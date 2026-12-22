export type Profile = { name: string; phone: string; address: string; email?: string };
export type AuthUser = Profile & { id: string; role: "customer" | "admin" };
export type AuthResult = { ok: true; user: AuthUser } | { ok: false; message: string };

export type Identity = Pick<AuthUser, "id" | "role">;
export type SessionState = {
  identity: Identity | null;
  status: "checking" | "authenticated" | "signed-out" | "unavailable";
  requestVersion: number;
};
export type VerificationOutcome = Identity | null | "unavailable";

export type AdminDashboard = {
  users: Pick<AuthUser, "id" | "name" | "role">[];
  products: { id: number; name: string; price: number }[];
};
