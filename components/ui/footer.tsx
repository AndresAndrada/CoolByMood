import Link from "next/link";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
  { href: "/about-us", label: "Nosotros" },
] as const;

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-lg font-semibold tracking-tight text-ink">
            coolbymood
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Taller de personalización en Córdoba: estampas sobre textiles,
            objetos, planners y stickers.
          </p>
        </div>

        <nav aria-label="Navegación del pie" className="text-sm">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-ink/80">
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
      </div>

      <div className="border-t border-ink/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-sm text-ink/70 sm:px-6">
          Envíos a domicilio en Córdoba. Coordinamos por WhatsApp.
        </p>
      </div>
    </footer>
  );
}
