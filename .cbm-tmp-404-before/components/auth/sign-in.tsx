"use client";

import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function SignInComponent() {
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <section className="mx-auto max-w-md p-6 py-14">
    <h1 className="font-display text-4xl">Iniciar sesión</h1>
    <form className="my-6 grid gap-4" onSubmit={async event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      setBusy(true); setError("");
      try {
        const result = await login(String(form.get("username")).trim(), String(form.get("password")));
        if (!result.ok) setError(result.message);
      } catch { setError("No pudimos iniciar sesión. Volvé a intentar."); }
      finally { setBusy(false); }
    }}>
      <label>Usuario<input required name="username" autoComplete="username" className="block w-full rounded border p-2" /></label>
      <label>Contraseña<input required name="password" type="password" autoComplete="current-password" className="block w-full rounded border p-2" /></label>
      {error && <p role="alert">{error}</p>}
      <button disabled={busy} className="rounded bg-cobalt p-3 text-white">{busy ? "Ingresando…" : "Ingresar"}</button>
    </form>
    <Link href="/products" className="underline">Seguir comprando sin cuenta</Link>
  </section>;
}
