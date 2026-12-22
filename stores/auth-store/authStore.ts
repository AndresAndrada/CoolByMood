import { create } from "zustand";
import { persist } from "zustand/middleware";
import { resolveVerification } from "@/lib/auth-session";
import type { Identity, SessionState, VerificationOutcome } from "@/types/auth";

type AuthStore = SessionState & {
  begin: () => number;
  resolve: (outcome: VerificationOutcome, version: number) => void;
};

function cachedIdentity(saved: unknown): Identity | null {
  const identity = (saved as Partial<SessionState> | null)?.identity;
  if (!identity || typeof identity.id !== "string") return null;
  const { id, role } = identity;
  return role === "admin" || role === "customer" ? { id, role } : null;
}

export const authStore = create<AuthStore>()(persist((set, get) => ({
  identity: null,
  status: "checking",
  requestVersion: 0,
  begin: () => {
    const requestVersion = get().requestVersion + 1;
    set({ status: "checking", requestVersion });
    return requestVersion;
  },
  resolve: (outcome, version) => set(state => resolveVerification(state, outcome, version)),
}), {
  name: "cbm-auth",
  partialize: ({ identity }) => ({ identity }),
  merge: (saved, state) => ({ ...state, status: "checking", identity: cachedIdentity(saved) }),
}));
