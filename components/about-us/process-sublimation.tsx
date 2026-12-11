/**
 * Sublimation/personalization process block (textiles + objects).
 * Presentation-only: no data fetching, no client state.
 */
const steps = [
  {
    title: "Elegís producto y variante",
    body: "Textiles como remeras, buzos, pantalones y camperas, u objetos como botellas, mugs, tazas, gorras y planners. Definís talle, modelo o capacidad según lo que elijas.",
  },
  {
    title: "Nos contás tu idea",
    body: "Diseño, texto, colores y referencias. Si tenés un archivo o una foto, mejor: así entendemos bien lo que buscás antes de empezar.",
  },
  {
    title: "Estampamos",
    body: "Pasamos tu diseño al material elegido con sublimación, cuidando que colores y detalles queden como los pensaste.",
  },
  {
    title: "Coordinamos la entrega",
    body: "Cerramos los detalles finales por WhatsApp y acordamos cuándo y cómo te llega el pedido.",
  },
] as const;

export function ProcessSublimation() {
  return (
    <section
      aria-labelledby="proceso-sublimacion"
      className="border border-ink/15 bg-white p-6 sm:p-8"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-cobalt">
        Textiles y objetos
      </p>
      <h2
        id="proceso-sublimacion"
        className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
      >
        Así personalizamos
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/75">
        El proceso es simple y siempre pasa por una charla previa. Los detalles y
        las referencias los coordinamos por WhatsApp antes de estampar.
      </p>

      <ol className="mt-6 space-y-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex gap-4 border-t border-ink/10 pt-4 first:border-t-0 first:pt-0"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-sun font-display text-sm font-semibold text-ink"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">
                {step.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
