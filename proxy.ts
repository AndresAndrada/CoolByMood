import { NextResponse, type NextRequest } from "next/server";

import { mockProducts } from "@/mocks/mock-products";

export const config = { matcher: "/products/:slug" };

export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split("/")[2];
  try {
    const slug = decodeURIComponent(segment);
    if (mockProducts.some((product) => product.slug === slug)) {
      return NextResponse.next();
    }
  } catch {
    // An invalid URL escape cannot identify a catalog product.
  }

  // Keep this destination unmatched so Next serves the existing Spanish 404.
  const destination = request.nextUrl.clone();
  destination.pathname = "/missing-product";
  return NextResponse.rewrite(destination);
}
