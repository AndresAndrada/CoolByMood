/**
 * Pure resolver for the server-only WhatsApp destination (Spec 002,
 * RF-018, RD13/RD22/RD31).
 *
 * The route handler reads the `WHATSAPP_ORDER_PHONE` environment variable and
 * passes the raw value here. This module never reads the environment, uses no
 * fallback number and performs no I/O, so it is safe to unit test under Node
 * type stripping.
 */

export type WhatsAppPhoneConfigResult =
  | { ok: true; phone: string }
  | { ok: false; code: "WHATSAPP_PHONE_MISSING" }
  | { ok: false; code: "WHATSAPP_PHONE_INVALID" };

/** Optional leading `+`, then digits and common separators only. */
const WHATSAPP_PHONE_ALLOWED = /^\+?[\d\s().-]+$/;

const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 15;

/**
 * Resolves a raw WhatsApp destination into international digits only (no
 * `+`, spaces, dashes, dots or parentheses).
 *
 * Returns a `WHATSAPP_PHONE_MISSING` code for null/undefined/blank input and
 * a `WHATSAPP_PHONE_INVALID` code for disallowed characters or a digit count
 * outside 10–15. No fallback number is ever produced.
 */
export function resolveWhatsAppPhone(
  raw: string | null | undefined,
): WhatsAppPhoneConfigResult {
  if (raw === null || raw === undefined) {
    return { ok: false, code: "WHATSAPP_PHONE_MISSING" };
  }

  const trimmed = raw.trim();

  if (trimmed === "") {
    return { ok: false, code: "WHATSAPP_PHONE_MISSING" };
  }

  if (!WHATSAPP_PHONE_ALLOWED.test(trimmed)) {
    return { ok: false, code: "WHATSAPP_PHONE_INVALID" };
  }

  const digits = trimmed.replace(/\D/g, "");

  if (
    digits.length < MIN_PHONE_DIGITS ||
    digits.length > MAX_PHONE_DIGITS
  ) {
    return { ok: false, code: "WHATSAPP_PHONE_INVALID" };
  }

  return { ok: true, phone: digits };
}
