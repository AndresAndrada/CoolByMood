import Image from "next/image";
import Link from "next/link";

import img from "@/assets/coolbymood.png";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/about-us", label: "Nosotros" },
  { href: "/cart", label: "Carrito" },
] as const;

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function Navbar() {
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
                {link.href === "/cart" && (
                  <span className="bg-cobalt text-paper px-2 rounded-full ml-2">
                    {/* {cartCount} */}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
