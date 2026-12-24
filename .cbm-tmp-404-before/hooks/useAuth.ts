"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "@/stores/auth-store/authStore";
import { currentUser, signIn, signOut, saveProfile } from "@/services/authService";
import type { Identity } from "@/types/auth";

let sessionChanges: BroadcastChannel | undefined;

function checkSession(version: number) {
  const { resolve } = authStore.getState();
  if (!navigator.onLine) return resolve("unavailable", version);
  void currentUser().then(
    user => resolve(user, version),
    () => resolve("unavailable", version),
  );
}

function verify() {
  const { status, requestVersion, begin } = authStore.getState();
  // A pending check or account mutation already owns this version.
  if (status === "checking" && requestVersion !== 0) return;
  checkSession(begin());
}

// Mounted once by the root Navbar, not by each session consumer.
export function useSessionLifecycle() {
  useEffect(() => {
    function onVisibility() {
      if (document.visibilityState === "visible") verify();
    }
    function offline() {
      const { begin, resolve } = authStore.getState();
      resolve("unavailable", begin());
    }
    // Another tab's login/logout supersedes even a pending check. Never send identity.
    sessionChanges = new BroadcastChannel("cbm-session-changes");
    sessionChanges.onmessage = () => checkSession(authStore.getState().begin());
    verify();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", verify);
    window.addEventListener("online", verify);
    window.addEventListener("offline", offline);
    return () => {
      sessionChanges?.close();
      sessionChanges = undefined;
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", verify);
      window.removeEventListener("online", verify);
      window.removeEventListener("offline", offline);
    };
  }, []);
}

export function useProtectedAccess(owner: Identity) {
  const { user } = useAuth();
  const router = useRouter();
  const matches = user !== null && user.id === owner.id && user.role === owner.role;
  useEffect(() => {
    // Re-run the route's server guard with the new account's cookie.
    if (user && !matches) router.refresh();
  }, [matches, router, user]);
  return matches;
}

export function useAuth() {
  const { status, identity, begin, resolve } = authStore();
  const router = useRouter();

  async function login(id: string, password: string) {
    const version = begin();
    try {
      const result = await signIn(id, password);
      if (result.ok) sessionChanges?.postMessage("changed");
      if (authStore.getState().requestVersion !== version) return result;
      if (result.ok) {
        resolve(result.user, version);
        router.replace(result.user.role === "admin" ? "/admin" : "/profile");
      } else {
        checkSession(version);
      }
      return result;
    } catch (error) {
      resolve("unavailable", version);
      throw error;
    }
  }

  async function logout() {
    const version = begin();
    try {
      await signOut();
      sessionChanges?.postMessage("changed");
      if (authStore.getState().requestVersion !== version) return;
      resolve(null, version);
      router.replace("/");
    } catch {
      resolve("unavailable", version);
    }
  }

  return { status, user: status === "authenticated" ? identity : null, login, logout, saveProfile, retry: verify };
}
