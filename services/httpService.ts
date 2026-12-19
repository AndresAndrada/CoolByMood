/**
 * Pure client-side HTTP helpers and API error parsing.
 *
 * This module intentionally has no React or project-internal imports so the
 * `.mjs` unit tests can import it directly under Node type stripping.
 */

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export type ApiErrorItem = {
  code: string;
  field?: string;
  message: string;
};

export type ApiErrorState = {
  message: string;
  errors: ApiErrorItem[];
};

export function parseApiErrorState(
  payload: unknown,
  fallbackMessage: string,
): ApiErrorState {
  if (!isRecord(payload) || typeof payload.message !== "string") {
    return { message: fallbackMessage, errors: [] };
  }

  const errors: ApiErrorItem[] = [];

  if (Array.isArray(payload.errors)) {
    for (const item of payload.errors) {
      if (!isRecord(item) || typeof item.message !== "string") {
        continue;
      }

      errors.push({
        code: typeof item.code === "string" ? item.code : "UNKNOWN",
        ...(typeof item.field === "string" ? { field: item.field } : {}),
        message: item.message,
      });
    }
  }

  return { message: payload.message, errors };
}

export type PostJsonResult = {
  ok: boolean;
  status: number;
  payload: unknown;
};

/**
 * POSTs a JSON body with `fetch`. A network failure or abort is reported as
 * `status: 0` with a `null` payload; a body that is not valid JSON also yields
 * a `null` payload without hiding the HTTP status.
 */
export async function postJson(
  url: string,
  body: unknown,
  options: { signal?: AbortSignal } = {},
): Promise<PostJsonResult> {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      ...(options.signal !== undefined ? { signal: options.signal } : {}),
    });

    let payload: unknown = null;

    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    return { ok: response.ok, status: response.status, payload };
  } catch {
    return { ok: false, status: 0, payload: null };
  }
}
