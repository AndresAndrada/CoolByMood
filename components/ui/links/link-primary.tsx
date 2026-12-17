import Link from "next/link";
import { ReactNode } from "react";

export default function LinkPrimary({ children, href, className }: { children: ReactNode; href: string; className?: string }) {
  return (
    <Link href={href} className={`inline-flex items-center justify-center border-2 border-ink bg-cobalt px-6 py-3 text-sm font-medium transition-colors ${className}`}>
        {children}
    </Link>
  );
}