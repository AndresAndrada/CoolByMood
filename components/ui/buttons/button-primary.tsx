import { ReactNode } from "react";

export default function ButtonPrimary({ children, className }: { children: ReactNode, className?: string }) {
  return (
    <button className={`button-primary ${className}`}>
      {children}
    </button>
  )
}