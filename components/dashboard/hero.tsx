import LinkPrimary from "@/components/ui/links/link-primary";
import StickerCluster from "./stickers-cluster";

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
              className={`text-white hover:bg-blue-800 bg-ink ${focusRing}`}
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

