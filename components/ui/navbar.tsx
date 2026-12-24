"use client"

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import img from "@/assets/coolbymood.png";
import { CartLink } from "@/components/ui/cart-link";
import { useAuth, useSessionLifecycle } from "@/hooks/useAuth";
import { isActivePath } from "@/lib/navigation";
import { RiAdminFill } from "react-icons/ri";
import { IoLogIn } from "react-icons/io5";
import { IoLogOut } from "react-icons/io5";

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

type NavLink = { href: string; label: ReactNode; exact: boolean; ariaLabel?: string };

export function Navbar() {
  useSessionLifecycle();
  const { user, logout, status, retry } = useAuth();
  const pathname = usePathname();

  const navLinks: NavLink[] = [
  { href: "/", label: "Inicio", exact: true },
  { href: "/products", label: "Productos", exact: false },
  { href: "/about-us", label: "Nosotros", exact: true },
  ...(user ? [{ href: "/profile", label: "Mi perfil", exact: true }] : []),
  ...(status === "signed-out" ? [{ href: "/auth/sign-in", label: <IoLogIn size={20} aria-hidden="true" />, exact: true, ariaLabel: "Iniciar sesión" }] : []),
  ...(user?.role === "admin" ? [{ href: "/admin", label: <RiAdminFill size={20} aria-hidden="true" />, exact: false, ariaLabel: "Administración" }] : []),
];

  return (
    <header className="border-b border-ink/10 bg-paper">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-1 py-2 sm:px-6 sm:py-0"
      >
        <Link
          href="/"
          className={`font-display justify-center items-center flex text-xl font-semibold tracking-tight text-ink transition-colors hover:text-cobalt max-h-20 ${focusRing}`}
        >
          <Image
            src={img}
            alt="coolbymood"
            width={80}
            height={80}
            className="h-32 w-32"
            loading="eager"
          />
        </Link>
        <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-1 text-sm text-ink/80">
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href, link.exact);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-label={link.ariaLabel}
                  aria-current={active ? (pathname === link.href ? "page" : "true") : undefined}
                  className={`transition-colors ${active ? "text-amber-700" : "hover:text-ink"} ${focusRing}`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          {status === "checking" && <li role="status">Verificando sesión…</li>}
          <li>
            <CartLink />
          </li>
          {user && <li><button aria-label="Cerrar sesión" onClick={logout} className={focusRing}><IoLogOut size={20} aria-hidden="true" /></button></li>}
        </ul>
      </nav>
      {status === "unavailable" && (
        <div role="alert" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 px-4 pb-2 text-sm sm:px-6">
          No pudimos verificar tu sesión.
          <button onClick={retry} className={`min-h-11 font-semibold text-cobalt underline ${focusRing}`}>Reintentar</button>
        </div>
      )}
    </header>
  );
}
