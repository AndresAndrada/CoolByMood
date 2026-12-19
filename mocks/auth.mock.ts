import "server-only";
import type { AuthUser } from "@/types/auth";

const seeds: AuthUser[] = [
  { id: "cliente", role: "customer", name: "Cliente de prueba", phone: "3515550100", address: "Córdoba 100" },
  { id: "admin", role: "admin", name: "Administración", phone: "3515550200", address: "Córdoba 200" },
];

function createMock() {
  return {
    users: new Map(seeds.map(user => [user.id, user])),
    sessions: new Map<string, { id: string; expires: number }>(),
  };
}

const scope = globalThis as typeof globalThis & { coolbymoodAuth?: ReturnType<typeof createMock> };
export const authMock = scope.coolbymoodAuth ??= createMock();
