"use client";

import Link from "next/link";
import { FaCartPlus } from "react-icons/fa6";

import { useCart } from "@/hooks/use-cart";

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt";

export function CartLink() {
  const { count } = useCart();

  const label =
    count === 0
      ? "Carrito"
      : count === 1
        ? "Carrito, 1 producto"
        : `Carrito, ${count} productos`;

  return (
    <Link
      href="/cart"
      aria-label={label}
      className={`transition-colors hover:text-ink ${focusRing} flex`}
    >
      <FaCartPlus size={20} />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-cobalt px-1.5 text-xs font-semibold text-paper"
        >
          {count}
        </span>
      ) : null}
    </Link>
  );
}
