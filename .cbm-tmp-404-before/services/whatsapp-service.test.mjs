import test from "node:test";
import assert from "node:assert/strict";

import {
  WHATSAPP_LIMITS,
  buildOrderMessage,
  buildWhatsAppUrl,
  fitsMessageGuard,
  normalizePhoneDigits,
} from "./whatsapp-service.ts";
import { formatARS } from "../lib/format-ars.ts";

const DESTINATION = "5490000000000";

const summary = {
  lines: [
    {
      productName: "Remera oversize estampada",
      variantLabel: "M",
      quantity: 2,
      notes: "Estampa de ñandú 🦄",
      lineTotal: 37800,
    },
    {
      productName: "Taza de cerámica ilustrada",
      quantity: 1,
      lineTotal: 9800,
    },
  ],
  orderTotal: 47600,
};

const customer = {
  fullName: "Ana Pérez",
  phone: "+54 9 351 123-4567",
  address: "Av. Colón 123",
  locality: "Córdoba",
  email: "ana@example.com",
  deliveryNotes: "Timbre 2B",
};

test("normalizes an already-valid destination to digits only", () => {
  assert.equal(normalizePhoneDigits("+54 900-000 0000"), "549000000000");
  assert.equal(normalizePhoneDigits(DESTINATION), DESTINATION);
});

test("message includes store, customer, items, totals and coordination lines", () => {
  const message = buildOrderMessage(summary, customer, formatARS);

  assert.match(message, /coolbymood/);
  assert.match(message, /Ana Pérez/);
  assert.match(message, /\+54 9 351 123-4567/);
  assert.match(message, /Av\. Colón 123/);
  assert.match(message, /Córdoba/);

  assert.match(message, /Remera oversize estampada \(M\) x 2/);
  assert.match(message, /Taza de cerámica ilustrada x 1/);
  assert.ok(message.includes("Estampa de ñandú 🦄"));
  assert.ok(message.includes(formatARS(37800)));
  assert.ok(message.includes(formatARS(9800)));
  assert.ok(message.includes(formatARS(summary.orderTotal)));
  assert.match(message, /Total: \$47\.600/);

  assert.match(message, /El envío se coordina por este chat\./);
  assert.match(message, /El pago se coordina por alias en este chat\./);
});

test("message is deterministic for the same input", () => {
  const first = buildOrderMessage(summary, customer, formatARS);
  const second = buildOrderMessage(summary, customer, formatARS);

  assert.equal(first, second);
});

test("omits email when absent and includes it when present", () => {
  const withoutEmail = buildOrderMessage(
    summary,
    { ...customer, email: undefined },
    formatARS,
  );
  assert.equal(withoutEmail.includes("ana@example.com"), false);
  assert.equal(withoutEmail.includes("Correo:"), false);

  const withEmail = buildOrderMessage(summary, customer, formatARS);
  assert.ok(withEmail.includes("Correo: ana@example.com"));
});

test("omits delivery notes when absent and includes them when present", () => {
  const withoutNotes = buildOrderMessage(
    summary,
    { ...customer, deliveryNotes: undefined },
    formatARS,
  );
  assert.equal(withoutNotes.includes("Timbre 2B"), false);
  assert.equal(withoutNotes.includes("Notas de entrega:"), false);

  const withNotes = buildOrderMessage(summary, customer, formatARS);
  assert.ok(withNotes.includes("Notas de entrega: Timbre 2B"));
});

test("template has no emoji, while user notes keep their emoji", () => {
  const noNotesSummary = {
    lines: [
      {
        productName: "Remera oversize estampada",
        variantLabel: "M",
        quantity: 1,
        lineTotal: 18900,
      },
    ],
    orderTotal: 18900,
  };

  const templateMessage = buildOrderMessage(
    noNotesSummary,
    { ...customer, email: undefined, deliveryNotes: undefined },
    formatARS,
  );
  assert.equal(/\p{Extended_Pictographic}/u.test(templateMessage), false);

  const userMessage = buildOrderMessage(summary, customer, formatARS);
  assert.match(userMessage, /\p{Extended_Pictographic}/u);
  assert.ok(userMessage.includes("🦄"));
});

test("never includes an alias value, secret or the destination number", () => {
  const message = buildOrderMessage(summary, customer, formatARS);

  assert.equal((message.match(/alias/gi) ?? []).length, 1);
  assert.equal(/alias\s*[:=]/i.test(message), false);
  assert.equal(message.includes(DESTINATION), false);
  assert.equal(/secret|token|password/i.test(message), false);
});

test("builds a wa.me URL and encodes accents, dollar signs, newlines and emoji", () => {
  const message = buildOrderMessage(summary, customer, formatARS);
  const url = buildWhatsAppUrl(DESTINATION, message);

  assert.ok(url.startsWith(`https://wa.me/${DESTINATION}?text=`));
  assert.ok(url.includes("%C3%B1")); // ñ
  assert.ok(url.includes("%24")); // $
  assert.ok(url.includes("%0A")); // newline
  assert.ok(url.includes(encodeURIComponent("🦄")));
  assert.equal(url.includes(" "), false);
});

test("guard rejects a message body over the limit", () => {
  const result = fitsMessageGuard("x".repeat(1501), DESTINATION);

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.code, "MESSAGE_TOO_LONG");
    assert.match(result.message, /demasiado largo/);
  }
});

test("guard rejects an emoji-heavy message whose encoded URL is too long", () => {
  const message = "😀".repeat(200);

  assert.ok(message.length <= WHATSAPP_LIMITS.messageBody);

  const result = fitsMessageGuard(message, DESTINATION);
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.equal(result.code, "URL_TOO_LONG");
    assert.match(result.message, /demasiado largo/);
  }
});

test("guard accepts a normal message", () => {
  const message = buildOrderMessage(summary, customer, formatARS);

  assert.deepEqual(fitsMessageGuard(message, DESTINATION), { ok: true });
});
