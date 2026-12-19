"use client"

import Image from "next/image";
import Link from "next/link";

import img from "@/assets/coolbymood.png";
import { CartLink } from "@/components/ui/cart-link";
import { useAuth } from "@/hooks/useAuth";


const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function Navbar() {
  const { user, logout } = useAuth();
  
  const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/about-us", label: "Nosotros" },
  user ? { href: "/profile", label: "Mi perfil" } : { href: "/auth/sign-in", label: "Iniciar sesión" },
  ...(user?.role === "admin" ? [{ href: "/admin", label: "Administración" }] : []),
] as const;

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
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`transition-colors hover:text-ink ${focusRing}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <CartLink />
          </li>
          {user && <li><button onClick={logout} className={focusRing}>Cerrar sesión</button></li>}
        </ul>
      </nav>
    </header>
  );
}
