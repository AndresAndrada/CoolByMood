/**
 * Shared guest-checkout validation schema (Spec 002, RF-010/RF-011/RF-024,
 * RD18/RD22/RD27/RD28).
 *
 * This module may only import the external `zod` package so that the
 * `.mjs` unit tests can import it directly under Node type stripping.
 * Unknown fields (for example forged `price`, `total` or `stock` values)
 * are stripped by Zod's default object behavior.
 */
import { z } from "zod";

export const CHECKOUT_LIMITS = {
  fullName: 80,
  phoneDigits: 15,
  addressMin: 5,
  addressMax: 200,
  email: 254,
  notes: 300,
  locality: "Córdoba",
} as const;

export type CheckoutLimits = typeof CHECKOUT_LIMITS;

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

function digitsOf(value: string): string {
  return value.replace(/\D/g, "");
}

/**
 * Normalizes an Argentine contact phone by removing spaces, dashes, dots
 * and parentheses while preserving a single leading `+`.
 *
 * The value is expected to already be trimmed; validation rejects any
 * character outside `+`, digits and the allowed separators.
 */
export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const digits = digitsOf(trimmed);
  return trimmed.startsWith("+") ? `+${digits}` : digits;
}

const PHONE_ALLOWED_PATTERN = /^\+?[\d\s().-]+$/;

const optionalEmailSchema = z.preprocess(
  emptyToUndefined,
  z
    .string({ error: "Ingresá un correo electrónico válido" })
    .trim()
    .max(
      CHECKOUT_LIMITS.email,
      `El correo electrónico no puede superar los ${CHECKOUT_LIMITS.email} caracteres`,
    )
    .email("Ingresá un correo electrónico válido")
    .optional(),
);

const optionalDeliveryNotesSchema = z.preprocess(
  emptyToUndefined,
  z
    .string({ error: "Las notas de entrega deben ser texto" })
    .trim()
    .max(
      CHECKOUT_LIMITS.notes,
      `Las notas de entrega no pueden superar los ${CHECKOUT_LIMITS.notes} caracteres`,
    )
    .optional(),
);

export const checkoutSchema = z.object({
  fullName: z
    .string({ error: "Ingresá tu nombre" })
    .trim()
    .min(1, "Ingresá tu nombre")
    .max(
      CHECKOUT_LIMITS.fullName,
      `El nombre no puede superar los ${CHECKOUT_LIMITS.fullName} caracteres`,
    ),
  phone: z
    .string({ error: "Ingresá un teléfono de contacto" })
    .trim()
    .superRefine((value, ctx) => {
      if (value.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Ingresá un teléfono de contacto",
        });
        return;
      }

      if (!PHONE_ALLOWED_PATTERN.test(value)) {
        ctx.addIssue({
          code: "custom",
          message:
            "El teléfono solo puede incluir números y separadores (+, espacios, guiones, puntos o paréntesis)",
        });
        return;
      }

      const digits = digitsOf(value);

      if (digits.length === 0) {
        ctx.addIssue({
          code: "custom",
          message: "Ingresá un teléfono de contacto",
        });
        return;
      }

      if (digits.length > CHECKOUT_LIMITS.phoneDigits) {
        ctx.addIssue({
          code: "custom",
          message: `El teléfono no puede superar los ${CHECKOUT_LIMITS.phoneDigits} dígitos`,
        });
      }
    })
    .transform((value) => normalizePhone(value)),
  address: z
    .string({ error: "Ingresá tu dirección" })
    .trim()
    .min(
      CHECKOUT_LIMITS.addressMin,
      `La dirección debe tener al menos ${CHECKOUT_LIMITS.addressMin} caracteres`,
    )
    .max(
      CHECKOUT_LIMITS.addressMax,
      `La dirección no puede superar los ${CHECKOUT_LIMITS.addressMax} caracteres`,
    ),
  locality: z
    .literal(CHECKOUT_LIMITS.locality, {
      error: "Por ahora solo entregamos en Córdoba",
    })
    .default(CHECKOUT_LIMITS.locality),
  email: optionalEmailSchema,
  deliveryNotes: optionalDeliveryNotesSchema,
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export type CheckoutFieldError = {
  field: string;
  message: string;
};

export type ValidateCheckoutResult =
  | { ok: true; data: CheckoutInput }
  | { ok: false; errors: CheckoutFieldError[] };

/**
 * Validates raw checkout input and returns normalized values or a flat
 * list of field errors (Zod issue paths joined with `.`).
 */
export function validateCheckoutInput(raw: unknown): ValidateCheckoutResult {
  const result = checkoutSchema.safeParse(raw);

  if (result.success) {
    return { ok: true, data: result.data };
  }

  return {
    ok: false,
    errors: result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  };
}
