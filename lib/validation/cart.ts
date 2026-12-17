/**
 * Shared cart validation schemas (Spec 002, RD18/RD22/RD23/RD24/RD26).
 *
 * This module may only import the external `zod` package so that the
 * `.mjs` unit tests can import it directly under Node type stripping.
 * Unknown fields (for example forged `price`, `total` or `stock` values)
 * are stripped by Zod's default object behavior.
 */
import { z } from "zod";

export const CART_LIMITS = {
  maxLines: 50,
  maxLineNotes: 500,
  maxTotalNotes: 5000,
} as const;

export type CartLimits = typeof CART_LIMITS;

/** Maps `null`, `undefined` and whitespace-only strings to `undefined`. */
function emptyToUndefined(value: unknown): unknown {
  if (value === null || value === undefined) {
    return undefined;
  }

  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
}

const optionalVariantIdSchema = z.preprocess(
  emptyToUndefined,
  z
    .string({ error: "La variante debe ser texto" })
    .trim()
    .min(1, "La variante no puede estar vacía")
    .optional(),
);

const optionalNotesSchema = z.preprocess(
  emptyToUndefined,
  z
    .string({ error: "Las notas deben ser texto" })
    .trim()
    .max(
      CART_LIMITS.maxLineNotes,
      `Las notas de la línea no pueden superar los ${CART_LIMITS.maxLineNotes} caracteres`,
    )
    .optional(),
);

export const cartLineSchema = z.object({
  productId: z
    .number({ error: "El producto es obligatorio" })
    .int("El producto debe ser un identificador válido")
    .positive("El producto debe ser un identificador válido"),
  variantId: optionalVariantIdSchema,
  // Positivity and integer validity are enforced by the catalog service as
  // line-scoped errors inside the 200 partial-valid response (RD25).
  quantity: z.number({ error: "La cantidad debe ser un número" }),
  notes: optionalNotesSchema,
});

export const cartRequestSchema = z
  .object({
    lines: z
      .array(cartLineSchema)
      .min(1, "Agregá al menos un producto al carrito")
      .max(
        CART_LIMITS.maxLines,
        `El carrito admite como máximo ${CART_LIMITS.maxLines} líneas`,
      ),
  })
  .superRefine((value, ctx) => {
    const totalNotes = value.lines.reduce(
      (sum, line) => sum + (line.notes?.length ?? 0),
      0,
    );

    if (totalNotes > CART_LIMITS.maxTotalNotes) {
      ctx.addIssue({
        code: "custom",
        message: `Las notas del carrito no pueden superar los ${CART_LIMITS.maxTotalNotes} caracteres en total`,
        path: ["lines"],
      });
    }
  });

export type CartLineInput = z.infer<typeof cartLineSchema>;
export type CartRequestInput = z.infer<typeof cartRequestSchema>;
