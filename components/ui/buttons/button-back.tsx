import Link from "next/link";
import { ReactNode } from "react";

export default function ButtonBack({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-ink/70 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
      >
        <span aria-hidden="true">←</span>
        {children}
      </Link>
  )
}