import LinkPrimary from "@/components/ui/links/link-primary";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function Hero() {
  return (
    <section className="border-b border-ink/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-24">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[0.98] tracking-tight text-ink">
            Tu idea, hecha a mano en Córdoba.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75 sm:text-lg">
            Estampamos remeras, buzos y objetos con tus diseños. Elegí lo que te
            gusta, contanos tu idea y coordinamos por WhatsApp.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <LinkPrimary
              href="/products"
              className={`text-white hover:bg-blue-800 ${focusRing}`}
            >
              Ver productos
            </LinkPrimary>
            <LinkPrimary
              href="/about-us"
              className={`border border-ink bg-paper text-ink transition-colors hover:bg-sun ${focusRing}`}
            >
              Cómo trabajamos
            </LinkPrimary>
          </div>
        </div>

        <StickerCluster />
      </div>
    </section>
  );
}

/**
 * Purely decorative "sticker cluster" built from CSS chips — no images.
 * Hidden from assistive tech because it carries no information.
 */
function StickerCluster() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto grid w-full max-w-sm grid-cols-2 gap-4 p-1"
    >
      <span className="-rotate-6 border-2 border-ink bg-sun px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-3 transition duration-300 cursor-default">
        remeras
      </span>
      <span className="rotate-4 border-2 border-ink bg-red-600 px-3 py-6 text-center font-display text-lg font-semibold text-white shadow-[4px_4px_0_0_var(--ink)] hover:rotate-[-2deg] transition duration-300">
        stickers
      </span>
      <span className="rotate-2 border-2 border-ink bg-paper px-3 py-6 text-center font-display text-lg font-semibold text-ink shadow-[4px_4px_0_0_var(--ink)] hover:rotate-[-2deg] transition duration-300">
        buzos
      </span>
      <span className="-rotate-3 border-2 border-ink bg-cobalt px-3 py-6 text-center font-display text-lg font-semibold text-white shadow-[4px_4px_0_0_var(--ink)] hover:rotate-3 transition duration-300">
        botellas
      </span>
      <span className="col-span-2 rotate-[-1deg] border-2 border-ink bg-ink px-3 py-4 text-center font-display text-base font-semibold text-paper shadow-[4px_4px_0_0_var(--cobalt)] transition duration-300">
        taller propio · Córdoba
      </span>
    </div>
  );
}
