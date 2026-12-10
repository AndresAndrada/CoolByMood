const categories = [
  "Textiles",
  "Bebidas y objetos",
  "Papelería y planners",
  "Stickers",
] as const;

/**
 * Presentation-only category region. It intentionally renders static,
 * non-interactive chips: filtering behavior arrives in a later increment.
 */
export function ProductFilters() {
  return (
    <section aria-labelledby="categorias" className="border-b border-ink/10">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2
          id="categorias"
          className="font-display text-lg font-semibold tracking-tight text-ink"
        >
          Categorías
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li key={category}>
              <span className="inline-flex border border-ink/15 bg-paper px-3 py-1 text-sm text-ink/80">
                {category}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink/60">
          Muy pronto vas a poder filtrar el catálogo por categoría.
        </p>
      </div>
    </section>
  );
}
