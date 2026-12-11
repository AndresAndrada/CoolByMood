/**
 * Brand story block. Presentation-only: no data fetching, no client state.
 */
export function BrandStory() {
  return (
    <section
      aria-labelledby="nuestra-historia"
      className="border border-ink/15 bg-paper p-6 sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-cobalt">
        Nuestro taller
      </p>
      <h2
        id="nuestra-historia"
        className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
      >
        Hecho a mano, en Córdoba
      </h2>

      <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/75">
        <p>
          coolbymood es un taller de personalización que trabaja en Córdoba, de
          forma artesanal y con atención personal. No somos una fábrica: cada
          pedido se arma de a uno, mirando los detalles que nos contás.
        </p>
        <p>
          Nos gusta la idea de que un objeto común se vuelva tuyo. Por eso
          charlamos con vos antes de estampar: qué querés decir, qué colores te
          gustan y cómo lo vas a usar. Esa charla es la parte más importante del
          trabajo.
        </p>
        <p>
          Elegís el producto, nos traés tu idea y nosotros nos ocupamos del
          resto, con el mismo cuidado en una remera que en un sticker chico.
        </p>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-ink/10 pt-5 sm:grid-cols-3">
        <div>
          <dt className="font-display text-sm font-semibold text-ink">
            Hecho a mano
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink/65">
            Cada pieza pasa por nuestras manos, no por una línea automática.
          </dd>
        </div>
        <div>
          <dt className="font-display text-sm font-semibold text-ink">
            Atención personal
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink/65">
            Coordinamos tu idea y tus referencias por WhatsApp, sin vueltas.
          </dd>
        </div>
        <div>
          <dt className="font-display text-sm font-semibold text-ink">
            Cerca tuyo
          </dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink/65">
            Somos de Córdoba y entregamos en la ciudad.
          </dd>
        </div>
      </dl>
    </section>
  );
}
