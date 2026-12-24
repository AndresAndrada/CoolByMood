"use server";

import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { authMock } from "@/mocks/auth.mock";
import { isSessionActive } from "@/lib/auth-session";
import { validateCheckoutInput } from "@/lib/validation/checkout";
import type { AuthResult, Profile } from "@/types/auth";

const cookieName = "cbm-session";
const lifetime = 8 * 60 * 60;

export async function currentUser() {
  await connection();
  const token = (await cookies()).get(cookieName)?.value;
  const session = token ? authMock.sessions.get(token) : undefined;
  if (!isSessionActive(session, Date.now())) return null;
  return authMock.users.get(session.id) ?? null;
}

export async function signIn(id: string, password: string): Promise<AuthResult> {
  const user = authMock.users.get(id);
  const configured = id === "admin" ? process.env.MOCK_ADMIN_PASSWORD : process.env.MOCK_CUSTOMER_PASSWORD;
  const expected = configured ?? (process.env.NODE_ENV === "development" ? "demo-local" : undefined);
  if (!user || !expected || password !== expected) return { ok: false, message: "Revisá el usuario y la contraseña." };
  const jar = await cookies();
  const today = Date.now();
  authMock.sessions.delete(jar.get(cookieName)?.value ?? "");
  for (const [key, session] of authMock.sessions) {
    if (!isSessionActive(session, today)) authMock.sessions.delete(key);
  }
  const token = randomUUID();
  authMock.sessions.set(token, { id, expires: today + lifetime * 1000 });
  jar.set(cookieName, token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: lifetime });
  return { ok: true, user };
}

export async function signOut() {
  const jar = await cookies();
  authMock.sessions.delete(jar.get(cookieName)?.value ?? "");
  jar.delete(cookieName);
}

export async function saveProfile(input: Profile, ownerId: string): Promise<AuthResult> {
  const user = await currentUser();
  if (!user) return { ok: false, message: "Iniciá sesión para editar tu perfil." };
  if (user.id !== ownerId) return { ok: false, message: "Cambió tu sesión. Volvé a abrir tu perfil." };
  const parsed = validateCheckoutInput({ ...input, fullName: input?.name });
  if (!parsed.ok) return { ok: false, message: parsed.errors[0].message };
  const { fullName: name, phone, address, email } = parsed.data;
  const updated = { ...user, name, phone, address, email };
  authMock.users.set(user.id, updated);
  return { ok: true, user: updated };
}
