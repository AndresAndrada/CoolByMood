/**
 * Pure WhatsApp handoff helpers (Spec 002, RF-016/RF-017/RF-018/RF-023,
 * RD14/RD17/RD22/RD26/RD30/RD31).
 *
 * This module intentionally has no runtime project-internal imports: the
 * validated summary/customer, the `formatARS` formatter and the destination
 * are injected by the caller, so the `.mjs` unit tests can import it directly
 * under Node type stripping. It never reads the environment, the clock or any
 * storage.
 */

export const WHATSAPP_LIMITS = {
  messageBody: 1500,
  url: 2000,
} as const;

export type WhatsAppLimits = {
  readonly messageBody: number;
  readonly url: number;
};

export type WhatsAppOrderLine = {
  productName: string;
  variantLabel?: string;
  quantity: number;
  notes?: string;
  lineTotal: number;
};

export type WhatsAppOrderSummary = {
  lines: WhatsAppOrderLine[];
  orderTotal: number;
};

export type WhatsAppCustomer = {
  fullName: string;
  phone: string;
  address: string;
  locality: string;
  email?: string;
  deliveryNotes?: string;
};

export type WhatsAppGuardResult =
  | { ok: true }
  | {
      ok: false;
      code: "MESSAGE_TOO_LONG" | "URL_TOO_LONG";
      message: string;
    };

const MESSAGE_TOO_LONG_COPY =
  "El mensaje del pedido es demasiado largo. Reducí la cantidad de productos o la extensión de las notas.";

const URL_TOO_LONG_COPY =
  "El enlace de WhatsApp es demasiado largo. Reducí la cantidad de productos o la extensión de las notas.";

/** Returns only the digits of an already-validated destination. */
export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

/** Returns the text when it is a non-blank string, otherwise `undefined`. */
function presentText(value: string | undefined): string | undefined {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }

  return value;
}

/**
 * Builds the deterministic Spanish plain-text order message.
 *
 * The template itself contains no emoji; user-provided notes are included
 * as-is. No alias value, secret, date, random value or internal identifier is
 * ever added. This builder never truncates; `fitsMessageGuard` enforces the
 * length limits instead.
 */
export function buildOrderMessage(
  summary: WhatsAppOrderSummary,
  customer: WhatsAppCustomer,
  formatARS: (value: number) => string,
  limits: WhatsAppLimits = WHATSAPP_LIMITS,
): string {
  // Accepted for symmetry with the guard; the builder must never truncate.
  void limits;

  const message: string[] = [
    "Pedido de coolbymood",
    "",
    "Datos de entrega:",
    `Nombre: ${customer.fullName}`,
    `Teléfono: ${customer.phone}`,
    `Dirección: ${customer.address}, ${customer.locality}`,
  ];

  const email = presentText(customer.email);
  if (email !== undefined) {
    message.push(`Correo: ${email}`);
  }

  const deliveryNotes = presentText(customer.deliveryNotes);
  if (deliveryNotes !== undefined) {
    message.push(`Notas de entrega: ${deliveryNotes}`);
  }

  message.push("", "Productos:");

  summary.lines.forEach((line, index) => {
    const variantLabel = presentText(line.variantLabel);
    const variant = variantLabel !== undefined ? ` (${variantLabel})` : "";

    message.push(
      `${index + 1}. ${line.productName}${variant} x ${line.quantity} - ${formatARS(line.lineTotal)}`,
    );

    const notes = presentText(line.notes);
    if (notes !== undefined) {
      message.push(`   Notas: ${notes}`);
    }
  });

  message.push(
    "",
    `Total: ${formatARS(summary.orderTotal)}`,
    "",
    "El envío se coordina por este chat.",
    "El pago se coordina por alias en este chat.",
  );

  return message.join("\n");
}

/**
 * Builds the `wa.me` deep link. The destination is reduced to digits so the
 * number path never contains `+`, spaces or separators, and the message is
 * URL-encoded in full (accents, `$`, newlines and user emoji included).
 */
export function buildWhatsAppUrl(
  destinationDigits: string,
  message: string,
): string {
  const phone = normalizePhoneDigits(destinationDigits);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Enforces the 1,500-character message body limit first, then the
 * 2,000-character encoded URL limit. Over-limit messages are rejected with a
 * Spanish user-facing message; nothing is truncated.
 */
export function fitsMessageGuard(
  message: string,
  destinationDigits: string,
  limits: WhatsAppLimits = WHATSAPP_LIMITS,
): WhatsAppGuardResult {
  if (message.length > limits.messageBody) {
    return {
      ok: false,
      code: "MESSAGE_TOO_LONG",
      message: MESSAGE_TOO_LONG_COPY,
    };
  }

  if (buildWhatsAppUrl(destinationDigits, message).length > limits.url) {
    return {
      ok: false,
      code: "URL_TOO_LONG",
      message: URL_TOO_LONG_COPY,
    };
  }

  return { ok: true };
}
