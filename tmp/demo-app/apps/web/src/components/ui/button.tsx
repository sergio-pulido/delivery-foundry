import type { ButtonHTMLAttributes, ReactNode } from "react";
import classNames from "classnames";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({ children, variant = "primary", className, ...props }: Props) {
  return (
    <button
      className={classNames("ui-button", `ui-button--${variant}`, className)}
      {...props}
    >
      {children}
    </button>
  );
}
