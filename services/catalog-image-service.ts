/**
 * Catalog image upload contract (Spec 006, FR-14).
 *
 * The Cloudinary transport is injected by the caller. The catalog always sends
 * exactly `{ folder: 'coolbymood' }` and persists the returned HTTPS
 * `secure_url` literally, never the source path or a constructed URL.
 * No environment, network or storage access happens in this module.
 */

export const CATALOG_IMAGE_OPTIONS = Object.freeze({ folder: "coolbymood" });

export type CatalogImageUpload = (
  source: string,
  options: { folder: "coolbymood" },
) => Promise<{ secure_url?: unknown }> | { secure_url?: unknown };

export type CatalogImageTarget = {
  img?: string | null;
  set?: (field: string, value: unknown) => unknown;
  save?: (options: { fields: string[] }) => Promise<unknown>;
};

function readSecureUrl(response: unknown): string {
  if (!response || typeof response !== "object") {
    throw new Error("Catalog image upload returned no secure_url");
  }
  const secureUrl = (response as { secure_url?: unknown }).secure_url;
  if (typeof secureUrl !== "string") {
    throw new Error("Catalog image upload returned no secure_url");
  }
  let parsed: URL;
  try {
    parsed = new URL(secureUrl);
  } catch {
    throw new Error("Catalog image secure_url must be a valid HTTPS URL");
  }
  if (parsed.protocol !== "https:" || !parsed.hostname) {
    throw new Error("Catalog image secure_url must be a valid HTTPS URL");
  }
  return secureUrl;
}

export async function uploadCatalogImage(
  source: string,
  upload: CatalogImageUpload,
): Promise<string> {
  if (typeof upload !== "function") {
    throw new Error("Catalog image upload transport is required");
  }
  const response = await upload(source, CATALOG_IMAGE_OPTIONS);
  return readSecureUrl(response);
}

export async function saveCatalogImage(
  target: CatalogImageTarget,
  source: string,
  upload: CatalogImageUpload,
): Promise<string> {
  const secureUrl = await uploadCatalogImage(source, upload);
  if (!target || typeof target !== "object") {
    throw new Error("Catalog image target is required");
  }
  if (typeof target.set === "function") {
    target.set("img", secureUrl);
  } else {
    target.img = secureUrl;
  }
  if (typeof target.save === "function") {
    await target.save({ fields: ["img"] });
  }
  return secureUrl;
}
