import { formatARS } from "@/lib/format-ars";
import { mockProducts } from "@/mocks/mock-products";
import { resolveWhatsAppPhone } from "@/lib/whatsapp-config";
import { cartRequestSchema } from "@/lib/validation/cart";
import { checkoutSchema } from "@/lib/validation/checkout";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  fitsMessageGuard,
  type WhatsAppCustomer,
} from "@/services/whatsapp-service";
import { validateCartAgainstCatalog } from "@/services/cart-service";

const MAX_BODY_BYTES = 50 * 1024;

type RouteError = {
  code: string;
  field?: string;
  message: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorResponse(
  status: number,
  message: string,
  errors: RouteError[],
): Response {
  return Response.json({ message, errors }, { status });
}

function bodyTooLargeResponse(): Response {
  return errorResponse(413, "El cuerpo de la solicitud es demasiado grande.", [
    {
      code: "BODY_TOO_LARGE",
      message: "El cuerpo de la solicitud supera el tamaño máximo permitido.",
    },
  ]);
}

function invalidJsonResponse(): Response {
  return errorResponse(400, "La solicitud no es válida.", [
    {
      code: "INVALID_JSON",
      message: "El cuerpo de la solicitud no es un JSON válido.",
    },
  ]);
}

function invalidBodyResponse(
  code: string,
  message: string,
  field?: string,
): Response {
  return errorResponse(400, "Revisá los datos del pedido.", [
    { code, ...(field ? { field } : {}), message },
  ]);
}

export async function POST(request: Request): Promise<Response> {
  try {
    const contentLength = request.headers.get("content-length");

    if (contentLength !== null && Number(contentLength) > MAX_BODY_BYTES) {
      return bodyTooLargeResponse();
    }

    let rawBody: string;

    try {
      rawBody = await request.text();
    } catch {
      return invalidJsonResponse();
    }

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
      return bodyTooLargeResponse();
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return invalidJsonResponse();
    }

    if (!isRecord(body)) {
      return invalidBodyResponse("INVALID_BODY", "La solicitud no es válida.");
    }

    // --- Validate cart lines ---
    if (!Array.isArray(body.lines)) {
      return errorResponse(400, "Revisá los datos del carrito.", [
        {
          code: "INVALID_CART",
          field: "lines",
          message: "El carrito no es válido.",
        },
      ]);
    }

    for (let index = 0; index < body.lines.length; index += 1) {
      if (!isRecord(body.lines[index])) {
        return errorResponse(400, "Revisá los datos del carrito.", [
          {
            code: "INVALID_LINE",
            field: `lines.${index}`,
            message: "La línea del carrito no es válida.",
          },
        ]);
      }
    }

    if (!isRecord(body.customer)) {
      return errorResponse(400, "Revisá los datos de entrega.", [
        {
          code: "INVALID_CUSTOMER",
          field: "customer",
          message: "Los datos de entrega no son válidos.",
        },
      ]);
    }

    const linesParsed = cartRequestSchema.safeParse(body);

    if (!linesParsed.success) {
      return errorResponse(
        400,
        "Revisá los datos del carrito.",
        linesParsed.error.issues.map((issue) => {
          const field = issue.path.join(".");

          return {
            code: issue.code,
            ...(field ? { field } : {}),
            message: issue.message,
          };
        }),
      );
    }

    // --- Validate customer fields ---
    const customerParsed = checkoutSchema.safeParse(body.customer);

    if (!customerParsed.success) {
      return errorResponse(
        400,
        "Revisá los datos de entrega.",
        customerParsed.error.issues.map((issue) => {
          const field = issue.path.length > 0
            ? `customer.${issue.path.join(".")}`
            : "customer";

          return {
            code: issue.code,
            ...(field ? { field } : {}),
            message: issue.message,
          };
        }),
      );
    }

    const customer = customerParsed.data;

    // --- Authoritative cart validation against the mock catalog ---
    const result = validateCartAgainstCatalog(
      linesParsed.data.lines,
      mockProducts,
      formatARS,
    );

    if (result.hasInvalidLines) {
      const lineErrors: RouteError[] = result.lines.flatMap((line, index) =>
        line.valid
          ? []
          : [
              {
                code: line.error.code,
                field: `lines.${index}`,
                message: line.error.message,
              },
            ],
      );

      return errorResponse(
        400,
        "Hay productos que no podemos incluir.",
        lineErrors.length > 0
          ? lineErrors
          : [
              {
                code: "INVALID_CART_LINES",
                message:
                  "Algunos productos de tu carrito no están disponibles o necesitan una corrección.",
              },
            ],
      );
    }

    // --- Resolve WhatsApp destination lazily (RD13/RD31) ---
    const phoneConfig = resolveWhatsAppPhone(
      process.env.WHATSAPP_ORDER_PHONE,
    );

    if (!phoneConfig.ok) {
      return errorResponse(
        503,
        "No podemos conectar con WhatsApp en este momento.",
        [
          {
            code:
              phoneConfig.code,
            message:
              "La configuración de WhatsApp no está disponible. Volvé a intentarlo más tarde.",
          },
        ],
      );
    }

    // --- Build the deterministic order message ---
    const whatsappCustomer: WhatsAppCustomer = {
      fullName: customer.fullName,
      phone: customer.phone,
      address: customer.address,
      locality: customer.locality,
      email: customer.email,
      deliveryNotes: customer.deliveryNotes,
    };

    const message = buildOrderMessage(
      {
        lines: result.lines
          .filter((line): line is Extract<typeof line, { valid: true }> =>
            line.valid,
          )
          .map((line) => ({
            productName: line.productName,
            variantLabel: line.variantLabel,
            quantity: line.quantity,
            notes: line.notes,
            lineTotal: line.lineTotal,
          })),
        orderTotal: result.orderTotal,
      },
      whatsappCustomer,
      formatARS,
    );

    // --- Enforce message/URL length guard (RD26) ---
    const guard = fitsMessageGuard(message, phoneConfig.phone);

    if (!guard.ok) {
      return errorResponse(400, "El pedido es demasiado grande.", [
        {
          code: guard.code,
          message: guard.message,
        },
      ]);
    }

    const whatsappUrl = buildWhatsAppUrl(phoneConfig.phone, message);

    return Response.json({
      summary: result,
      customer: customer,
      whatsappUrl,
    });
  } catch {
    return errorResponse(
      500,
      "No pudimos procesar tu pedido. Intentá de nuevo.",
      [],
    );
  }
}
