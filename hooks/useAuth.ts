"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authStore } from "@/stores/auth-store/authStore";
import { currentUser, signIn, signOut, saveProfile } from "@/services/authService";

let checking: Promise<void> | undefined;

export function useAuth() {
  const { verified, identity, accept } = authStore();
  const router = useRouter();
  useEffect(() => {
    if (!verified) checking ??= currentUser().catch(() => null).then(user => {
      if (!authStore.getState().verified) accept(user);
    }).finally(() => { checking = undefined; });
  }, [verified, accept]);

  async function login(id: string, password: string) {
    const result = await signIn(id, password);
    if (result.ok) {
      accept(result.user);
      router.replace(result.user.role === "admin" ? "/admin" : "/profile");
    }
    return result;
  }

  async function logout() {
    await signOut();
    accept(null);
    router.replace("/");
  }

  return { user: verified ? identity : null, login, logout, saveProfile };
}
