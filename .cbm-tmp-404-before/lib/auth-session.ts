import type { SessionState, VerificationOutcome } from "@/types/auth";

export function isSessionActive<T extends { expires: number }>(
  session: T | null | undefined,
  today: number,
): session is T {
  return session != null && session.expires > today;
}

export function resolveVerification(
  state: SessionState,
  outcome: VerificationOutcome,
  requestVersion: number,
): SessionState {
  if (requestVersion !== state.requestVersion) return state;
  if (outcome === "unavailable") return { ...state, status: "unavailable" };
  if (outcome === null) return { requestVersion, status: "signed-out", identity: null };

  const { id, role } = outcome;
  return { requestVersion, status: "authenticated", identity: { id, role } };
}
