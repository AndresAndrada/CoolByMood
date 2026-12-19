import { type MouseEventHandler, ReactNode } from "react";

type ButtonPrimaryProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  title?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function ButtonPrimary({
  children,
  className,
  disabled = false,
  type = "button",
  title,
  onClick,
}: ButtonPrimaryProps) {
  const classes = [
    "button-primary",
    disabled ? "disabled:cursor-not-allowed disabled:opacity-50" : "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled}
      title={title}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
