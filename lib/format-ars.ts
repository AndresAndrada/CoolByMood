/**
 * Formats a value as Argentine pesos (ARS).
 *
 * ARS is integer-only, so the value is rounded with `Math.round` before
 * formatting (e.g. `12500.6 -> "$12.501"`). We intentionally avoid
 * `Intl.NumberFormat` with `style: "currency"` because it may emit the
 * "ARS" code or extra spacing; instead we group digits with
 * `toLocaleString("es-AR")` and prefix with a literal `$`.
 */
export function formatARS(value: number): string {
  // Non-finite input (NaN, ±Infinity) has no meaningful amount; fall back to 0.
  if (!Number.isFinite(value)) {
    return "$0";
  }

  const rounded = Math.round(value);
  const grouped = rounded.toLocaleString("es-AR", {
    maximumFractionDigits: 0,
  });

  return `$${grouped}`;
}
