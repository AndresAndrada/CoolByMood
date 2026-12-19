import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser } from "@/types/auth";

type SessionState = {
  identity: Pick<AuthUser, "id" | "role"> | null;
  verified: boolean;
  accept: (user: AuthUser | null) => void;
};

export const authStore = create<SessionState>()(persist(set => ({
  identity: null,
  verified: false,
  accept: user => set({ identity: user && { id: user.id, role: user.role }, verified: true }),
}), { name: "cbm-auth", partialize: ({ identity }) => ({ identity }),
  merge: (saved, state) => ({ ...state, identity: (saved as Partial<SessionState>)?.identity ?? null }),
}));
