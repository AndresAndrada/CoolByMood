import type { MouseEventHandler, ReactNode } from "react";
import { Loader } from "@/components/ui/loader";

type ButtonPrimaryProps = {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  title?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  loading?: boolean;
};

export default function ButtonPrimary({
  children,
  className,
  disabled = false,
  type = "button",
  title,
  onClick,
  loading = false,
}: ButtonPrimaryProps) {
  const classes = [
    "button-primary",
    disabled || loading ? "disabled:cursor-not-allowed disabled:opacity-50" : "cursor-pointer",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      disabled={disabled || loading}
      title={title}
      onClick={onClick}
      className={`${classes} inline-flex w-full items-center justify-center border border-cobalt ${className ? "" : "bg-cobalt"} px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt sm:w-auto`}
    >
      {loading ? (
        <>
          <span className="sr-only">{children}</span>
          <Loader className="size-5 motion-reduce:animate-none" />
        </>
      ) : children}
    </button>
  );
}
