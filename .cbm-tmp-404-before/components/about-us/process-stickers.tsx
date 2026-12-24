/**
 * Sticker process block. Presentation-only: no data fetching, no client state.
 * Intentionally avoids inventing specs or prices.
 */
export function ProcessStickers() {
  return (
    <section
      aria-labelledby="proceso-stickers"
      className="border border-ink/15 bg-paper p-6 sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-pink">
        Stickers
      </p>
      <h2
        id="proceso-stickers"
        className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
      >
        Stickers que aguantan
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
        Los stickers tienen su propio proceso, pensado para que se vean bien y
        duren. Trabajamos con materiales resistentes y los cortamos con la forma
        que necesites.
      </p>

      <ul className="mt-6 grid gap-4 sm:grid-cols-3">
        <li className="border-t-2 border-ink pt-3">
          <h3 className="font-display text-base font-semibold text-ink">
            Diseño
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            Partimos de tu idea, tu logo o tu ilustración y lo preparamos para
            imprimir.
          </p>
        </li>
        <li className="border-t-2 border-ink pt-3">
          <h3 className="font-display text-base font-semibold text-ink">
            Troquelado
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            Los cortamos con la forma elegida, desde recortes simples hasta
            siluetas más marcadas.
          </p>
        </li>
        <li className="border-t-2 border-ink pt-3">
          <h3 className="font-display text-base font-semibold text-ink">
            Materiales resistentes
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            Elegimos el material según dónde lo vayas a usar, para que resista el
            uso cotidiano.
          </p>
        </li>
      </ul>

      <p className="mt-6 text-sm leading-relaxed text-ink/70">
        Tamaño y terminación se definen charlando tu idea: te contamos qué
        conviene según el uso y coordinamos todo por WhatsApp.
      </p>
    </section>
  );
}
