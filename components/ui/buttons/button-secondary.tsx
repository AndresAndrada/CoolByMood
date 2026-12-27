import { ReactNode } from "react";

export function ButtonSecondary({
  children,
  className,
  onClick
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const classes = ["bg-ink px-3 py-1 rounded-md", className]
    .filter(Boolean)
    .join(" ");

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
