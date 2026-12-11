import Link from "next/link";
import img from "../../assests/coolbymood.jpeg";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/about-us", label: "Nosotros" },
] as const;

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function Navbar() {
  return (
    <header className="border-b border-ink/10 bg-paper">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex max-w-6xl flex-wrap items-baseline justify-between gap-x-6 gap-y-2 px-4 py-4 sm:px-6 sm:py-5"
      >
        <Link
          href="/"
          className={`font-display text-xl font-semibold tracking-tight text-ink transition-colors hover:text-cobalt ${focusRing}`}
        >
          <img src={img.src} alt="coolbymood" className="w-24 h-16" />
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
        </ul>
      </nav>
    </header>
  );
}
