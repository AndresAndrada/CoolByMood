import { ReactNode } from "react";

export function ButtonSecondary({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const classes = ["bg-ink/10 text-ink px-3 py-1 rounded-md", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
