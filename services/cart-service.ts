/**
 * Pure cart, pricing and availability logic (Spec 002, RF-001/RF-006/
 * RF-014/RF-015/RF-023/RF-024, RD19/RD22/RD23/RD25/RD26).
 *
 * This module intentionally has no runtime project-internal imports. The
 * catalog, the `formatARS` formatter and the limit constants are injected
 * by the caller, so the `.mjs` unit tests can import it directly under
 * Node type stripping.
 */

export const CART_STORAGE_VERSION = 1;

export type CatalogVariant = {
  id: string;
  label: string;
  stock?: number;
};

export type CatalogProduct = {
  id: number;
  name: string;
  price: number;
  stock?: number;
  variants?: CatalogVariant[];
};

export type CartLine = {
  productId: number;
  variantId?: string;
  quantity: number;
  notes?: string;
};

/**
 * Collision-safe identity for a cart line. Lines merge only when product,
 * variant and notes all match (RD19).
 */
export function cartLineKey(
  line: Pick<CartLine, "productId" | "variantId" | "notes">,
): string {
  return JSON.stringify([
    line.productId,
    line.variantId ?? "",
    line.notes ?? "",
  ]);
}

export type CartLimits = {
  maxLines: number;
  maxLineNotes: number;
  maxTotalNotes: number;
};

export type CartError = {
  code: string;
  field?: string;
  message: string;
};

export type NormalizeCartResult =
  | { ok: true; lines: CartLine[] }
  | { ok: false; errors: CartError[] };

export type VersionedCart = {
  version: number;
  lines: CartLine[];
};

export type ReadVersionedCartResult =
  | { status: "empty"; notice: boolean }
  | { status: "ok"; lines: CartLine[] };

export type AvailabilityResult = {
  available: boolean;
  availableQuantity?: number;
};

export type ValidCartLine = {
  valid: true;
  productId: number;
  variantId?: string;
  productName: string;
  variantLabel?: string;
  quantity: number;
  notes?: string;
  unitPrice: number;
  unitPriceFormatted: string;
  lineTotal: number;
  lineTotalFormatted: string;
};

export type InvalidCartLine = {
  valid: false;
  productId: number;
  variantId?: string;
  productName?: string;
  variantLabel?: string;
  quantity: number;
  notes?: string;
  error: {
    code: string;
    message: string;
  };
};

export type CartLineValidationResult = ValidCartLine | InvalidCartLine;

export type CartValidationResult = {
  lines: CartLineValidationResult[];
  orderTotal: number;
  orderTotalFormatted: string;
  currency: "ARS";
  hasInvalidLines: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

type NormalizedText =
  | { ok: true; value: string | undefined }
  | { ok: false };

function normalizeText(value: unknown): NormalizedText {
  if (value === undefined || value === null) {
    return { ok: true, value: undefined };
  }

  if (typeof value !== "string") {
    return { ok: false };
  }

  const trimmed = value.trim();
  return { ok: true, value: trimmed.length > 0 ? trimmed : undefined };
}

function identityFields(
  line: CartLine,
  variantId: string | undefined,
): {
  productId: number;
  quantity: number;
  variantId?: string;
  notes?: string;
} {
  return {
    productId: line.productId,
    quantity: line.quantity,
    ...(variantId !== undefined ? { variantId } : {}),
    ...(line.notes !== undefined ? { notes: line.notes } : {}),
  };
}

/** Integer ARS line total; non-finite inputs produce `0`. */
export function computeLineTotal(unitPrice: number, quantity: number): number {
  if (!Number.isFinite(unitPrice) || !Number.isFinite(quantity)) {
    return 0;
  }

  const total = Math.round(unitPrice * quantity);
  return Number.isFinite(total) ? total : 0;
}

/**
 * Integer ARS order total. Non-finite values are ignored and the result
 * is never negative.
 */
export function computeOrderTotal(lineTotals: readonly number[]): number {
  let sum = 0;

  for (const value of lineTotals) {
    if (Number.isFinite(value)) {
      sum += value;
    }
  }

  const rounded = Math.round(sum);
  return Number.isFinite(rounded) ? Math.max(0, rounded) : 0;
}

/**
 * Normalizes raw cart lines, merges only identical
 * `productId` + `variantId` + `notes` lines (summing quantities), and
 * enforces the cart-stage limits.
 */
export function normalizeCart(
  lines: unknown,
  limits: CartLimits,
): NormalizeCartResult {
  if (!Array.isArray(lines)) {
    return {
      ok: false,
      errors: [
        {
          code: "INVALID_CART",
          field: "lines",
          message: "El carrito no es válido.",
        },
      ],
    };
  }

  const errors: CartError[] = [];
  const normalized: CartLine[] = [];

  lines.forEach((rawLine, index) => {
    if (!isRecord(rawLine)) {
      errors.push({
        code: "INVALID_LINE",
        field: `lines.${index}`,
        message: "La línea del carrito no es válida.",
      });
      return;
    }

    const productId = rawLine.productId;

    if (
      typeof productId !== "number" ||
      !Number.isInteger(productId) ||
      productId <= 0
    ) {
      errors.push({
        code: "INVALID_PRODUCT_ID",
        field: `lines.${index}.productId`,
        message: "El producto de la línea no es válido.",
      });
      return;
    }

    const quantity = rawLine.quantity;

    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      errors.push({
        code: "INVALID_QUANTITY",
        field: `lines.${index}.quantity`,
        message: "La cantidad debe ser un número entero mayor a cero.",
      });
      return;
    }

    const variant = normalizeText(rawLine.variantId);

    if (!variant.ok) {
      errors.push({
        code: "INVALID_LINE",
        field: `lines.${index}.variantId`,
        message: "La variante de la línea no es válida.",
      });
      return;
    }

    const notes = normalizeText(rawLine.notes);

    if (!notes.ok) {
      errors.push({
        code: "INVALID_LINE",
        field: `lines.${index}.notes`,
        message: "Las notas de la línea no son válidas.",
      });
      return;
    }

    if (
      notes.value !== undefined &&
      notes.value.length > limits.maxLineNotes
    ) {
      errors.push({
        code: "NOTES_TOO_LONG",
        field: `lines.${index}.notes`,
        message: `Las notas de la línea no pueden superar los ${limits.maxLineNotes} caracteres.`,
      });
      return;
    }

    const line: CartLine = { productId, quantity };

    if (variant.value !== undefined) {
      line.variantId = variant.value;
    }

    if (notes.value !== undefined) {
      line.notes = notes.value;
    }

    const existing = normalized.find(
      (candidate) =>
        candidate.productId === line.productId &&
        candidate.variantId === line.variantId &&
        candidate.notes === line.notes,
    );

    if (existing) {
      existing.quantity += line.quantity;
    } else {
      normalized.push(line);
    }
  });

  if (normalized.length > limits.maxLines) {
    errors.push({
      code: "TOO_MANY_LINES",
      field: "lines",
      message: `El carrito admite como máximo ${limits.maxLines} líneas.`,
    });
  }

  const totalNotes = normalized.reduce(
    (sum, line) => sum + (line.notes?.length ?? 0),
    0,
  );

  if (totalNotes > limits.maxTotalNotes) {
    errors.push({
      code: "TOTAL_NOTES_TOO_LONG",
      field: "lines",
      message: `Las notas del carrito no pueden superar los ${limits.maxTotalNotes} caracteres en total.`,
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, lines: normalized };
}

/** Wraps normalized lines in the versioned session-storage payload. */
export function wrapVersionedCart(lines: readonly CartLine[]): VersionedCart {
  return {
    version: CART_STORAGE_VERSION,
    lines: lines.map((line) => ({ ...line })),
  };
}

/**
 * Safely reads a versioned cart payload. Missing data is a normal empty
 * cart (no notice); corrupt, outdated or limit-violating data is an empty
 * cart with a notice. Storage is never touched here.
 */
export function readVersionedCart(
  raw: unknown,
  limits: CartLimits,
): ReadVersionedCartResult {
  if (raw === null || raw === undefined) {
    return { status: "empty", notice: false };
  }

  if (typeof raw !== "string") {
    return { status: "empty", notice: true };
  }

  if (raw.trim() === "") {
    return { status: "empty", notice: false };
  }

  let parsed: unknown;

  try {
    parsed = JSON.parse(raw);
  } catch {
    return { status: "empty", notice: true };
  }

  if (
    !isRecord(parsed) ||
    parsed.version !== CART_STORAGE_VERSION ||
    !Array.isArray(parsed.lines)
  ) {
    return { status: "empty", notice: true };
  }

  const normalized = normalizeCart(parsed.lines, limits);

  if (!normalized.ok) {
    return { status: "empty", notice: true };
  }

  return { status: "ok", lines: normalized.lines };
}

/**
 * Availability check. When no stock is defined the item is available.
 * When stock is defined, `quantity` must not exceed it. The effective
 * available count is returned for error messages.
 */
export function checkAvailability(
  product: CatalogProduct,
  variant: CatalogVariant | undefined,
  quantity: number,
): AvailabilityResult {
  const effectiveStock =
    variant && variant.stock !== undefined ? variant.stock : product.stock;

  if (effectiveStock === undefined) {
    return { available: true };
  }

  const availableQuantity = Number.isFinite(effectiveStock)
    ? Math.max(0, Math.floor(effectiveStock))
    : 0;

  return {
    available: quantity <= availableQuantity,
    availableQuantity,
  };
}

function insufficientStockMessage(
  product: CatalogProduct,
  availableQuantity: number,
): string {
  if (availableQuantity <= 0) {
    return `No hay stock disponible de ${product.name}.`;
  }

  const unit =
    availableQuantity === 1 ? "unidad disponible" : "unidades disponibles";

  return `Solo hay ${availableQuantity} ${unit} de ${product.name}.`;
}

/**
 * Resolves normalized lines against the injected catalog. Produces a
 * partial-valid result: valid lines are priced, invalid lines carry a
 * line-scoped Spanish error, and `orderTotal` sums only valid lines.
 */
export function validateCartAgainstCatalog(
  lines: readonly CartLine[],
  catalog: readonly CatalogProduct[],
  formatARS: (value: number) => string,
): CartValidationResult {
  const results: CartLineValidationResult[] = lines.map((line) => {
    const variantId =
      typeof line.variantId === "string" && line.variantId.trim() !== ""
        ? line.variantId.trim()
        : undefined;

    const invalid = (
      code: string,
      message: string,
      product?: CatalogProduct,
      variant?: CatalogVariant,
    ): InvalidCartLine => ({
      valid: false,
      ...identityFields(line, variantId),
      ...(product ? { productName: product.name } : {}),
      ...(variant ? { variantLabel: variant.label } : {}),
      error: { code, message },
    });

    const product = catalog.find((candidate) => candidate.id === line.productId);

    if (!product) {
      return invalid("UNKNOWN_PRODUCT", "Este producto ya no está disponible.");
    }

    if (!Number.isInteger(line.quantity) || line.quantity <= 0) {
      return invalid(
        "INVALID_QUANTITY",
        "La cantidad debe ser un número entero mayor a cero.",
        product,
      );
    }

    let variant: CatalogVariant | undefined;
    const hasVariants =
      Array.isArray(product.variants) && product.variants.length > 0;

    if (hasVariants) {
      if (variantId === undefined) {
        return invalid(
          "VARIANT_REQUIRED",
          "Elegí una variante para este producto.",
          product,
        );
      }

      variant = product.variants?.find(
        (candidate) => candidate.id === variantId,
      );

      if (!variant) {
        return invalid(
          "UNKNOWN_VARIANT",
          "La variante elegida ya no está disponible.",
          product,
        );
      }
    } else if (variantId !== undefined) {
      return invalid(
        "UNKNOWN_VARIANT",
        "La variante elegida ya no está disponible.",
        product,
      );
    }

    if (!Number.isFinite(product.price) || product.price < 0) {
      return invalid(
        "INVALID_PRICE",
        "No pudimos obtener el precio de este producto.",
        product,
        variant,
      );
    }

    const availability = checkAvailability(product, variant, line.quantity);

    if (!availability.available) {
      return invalid(
        "INSUFFICIENT_STOCK",
        insufficientStockMessage(product, availability.availableQuantity ?? 0),
        product,
        variant,
      );
    }

    const unitPrice = Math.round(product.price);
    const lineTotal = computeLineTotal(unitPrice, line.quantity);

    return {
      valid: true,
      ...identityFields(line, variantId),
      productName: product.name,
      ...(variant ? { variantLabel: variant.label } : {}),
      unitPrice,
      unitPriceFormatted: formatARS(unitPrice),
      lineTotal,
      lineTotalFormatted: formatARS(lineTotal),
    };
  });

  const validLines = results.filter(
    (result): result is ValidCartLine => result.valid,
  );

  const orderTotal = computeOrderTotal(
    validLines.map((line) => line.lineTotal),
  );

  return {
    lines: results,
    orderTotal,
    orderTotalFormatted: formatARS(orderTotal),
    currency: "ARS",
    hasInvalidLines: results.some((result) => !result.valid),
  };
}
