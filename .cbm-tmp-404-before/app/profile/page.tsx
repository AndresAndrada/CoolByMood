import { Suspense } from "react";
import { redirect } from "next/navigation";
import { currentUser } from "@/services/authService";
import { ProfileForm } from "@/components/auth/profile-form";

async function Profile() {
  const user = await currentUser();
  if (!user) redirect("/auth/sign-in");
  return <ProfileForm key={user.id} user={user} />;
}

export default function ProfilePage() {
  return <Suspense fallback={<p>Cargando perfil…</p>}><Profile /></Suspense>;
}
