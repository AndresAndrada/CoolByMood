"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

export function CartEmptyState({
  notice,
  focusHeading = false,
}: {
  notice?: string | null;
  focusHeading?: boolean;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focusHeading) {
      headingRef.current?.focus();
    }
  }, [focusHeading]);

  return (
    <div className="border border-ink/10 bg-white p-6 sm:p-8">
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl font-semibold tracking-tight text-ink focus:outline-none"
      >
        Tu carrito está vacío
      </h2>
      <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
        Todavía no agregaste productos. Elegí lo que te guste, contanos tu idea y
        coordinamos la personalización por WhatsApp.
      </p>
      {notice ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 border border-ink/10 bg-paper px-4 py-3 text-sm leading-relaxed text-ink/75"
        >
          {notice}
        </p>
      ) : null}
      
      <Link
        href="/products"
        className={`mt-6 inline-flex min-h-11 items-center justify-center border border-cobalt bg-cobalt px-5 text-sm font-medium text-white transition-colors hover:bg-cobalt/90 ${focusRing}`}
      >
        Ver productos
      </Link>
    </div>
  );
}
