import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { currentUser } from "@/services/authService";
import { authMock } from "@/mocks/auth.mock";
import { mockProducts } from "@/mocks/mock-products";
import { AdminSidebar } from "@/components/ui/siderBar";

export const metadata = { title: "Administración — coolbymood", robots: { index: false, follow: false } };

async function AdminAccess({ children }: { children: ReactNode }) {
  const user = await currentUser();
  if (!user) redirect("/auth/sign-in");
  if (user.role !== "admin") redirect("/profile");
  const users = Array.from(authMock.users.values(), ({ id, name, role }) => ({ id, name, role }));
  const products = mockProducts.map(({ id, name, price, promoPrice, category, img, slug, priceQuantity, shortDescription, variants, stock }) => (
    { 
      id, 
      name, 
      price, 
      promoPrice, 
      category, 
      img, 
      slug,
      priceQuantity, 
      shortDescription, 
      variants: variants?.map(variant => ({ id: variant.id, label: variant.label, stock: variant.stock || 0 })) || [],
      stock: stock || 0,
  }));
  return <AdminSidebar ownerId={user.id} data={{ users, products }}>{children}</AdminSidebar>
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p>Verificando acceso…</p>}><AdminAccess>{children}</AdminAccess></Suspense>;
}
