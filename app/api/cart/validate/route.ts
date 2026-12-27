import { formatARS } from "@/lib/format-ars";
import { mockProducts } from "@/mocks/mock-products";
import { cartRequestSchema } from "@/lib/validation/cart";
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
  return errorResponse(400, "Revisá los datos del carrito.", [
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

    if (!Array.isArray(body.lines)) {
      return invalidBodyResponse(
        "INVALID_CART",
        "El carrito no es válido.",
        "lines",
      );
    }

    for (let index = 0; index < body.lines.length; index += 1) {
      if (!isRecord(body.lines[index])) {
        return invalidBodyResponse(
          "INVALID_LINE",
          "La línea del carrito no es válida.",
          `lines.${index}`,
        );
      }
    }

    const parsed = cartRequestSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        400,
        "Revisá los datos del carrito.",
        parsed.error.issues.map((issue) => {
          const field = issue.path.join(".");

          return {
            code: issue.code,
            ...(field ? { field } : {}),
            message: issue.message,
          };
        }),
      );
    }

    const result = validateCartAgainstCatalog(
      parsed.data.lines,
      mockProducts,
      formatARS,
    );

    return Response.json(result);
  } catch {
    return errorResponse(
      500,
      "No pudimos validar el carrito. Intentá de nuevo.",
      [],
    );
  }
}
