"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth, useProtectedAccess } from "@/hooks/useAuth";
import type { AuthUser, Profile } from "@/types/auth";

const fields = [
  ["name", "Nombre", "text", "name"], ["phone", "Teléfono", "tel", "tel"],
  ["address", "Dirección", "text", "street-address"], ["email", "Correo electrónico (opcional)", "email", "email"],
] as const;

export function ProfileForm({ user }: { user: AuthUser }) {
  const matches = useProtectedAccess(user);
  return matches ? <VerifiedForm user={user} /> : null;
}

function VerifiedForm({ user }: { user: AuthUser }) {
  const router = useRouter();
  const { saveProfile } = useAuth();
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return <section className="mx-auto max-w-lg p-6 py-14">
    <h1 className="font-display text-4xl">Mi perfil</h1>
    <form className="mt-6 grid gap-4" onSubmit={async event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const value = (key: keyof Profile) => String(data.get(key) ?? "");
      setBusy(true); setStatus("");
      try {
        const result = await saveProfile({ name: value("name"), phone: value("phone"), address: value("address"), email: value("email") }, user.id);
        setStatus(result.ok ? "Guardamos tus datos." : result.message);
        if (result.ok) router.refresh();
      } catch { setStatus("No pudimos guardar tus datos. Volvé a intentar."); }
      finally { setBusy(false); }
    }}>
      {fields.map(([key, label, type, autoComplete]) => <label key={key}>{label}
        <input className="block w-full rounded border p-2" name={key} type={type} autoComplete={autoComplete} required={key !== "email"} defaultValue={user[key] ?? ""} />
      </label>)}
      <button disabled={busy} className="rounded bg-cobalt p-3 text-white">Guardar cambios</button>
      <p role="status">{status}</p>
    </form>
  </section>;
}
