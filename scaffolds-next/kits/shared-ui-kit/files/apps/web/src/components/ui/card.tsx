import type { ReactNode } from "react";
import classNames from "classnames";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "premium";
}

export function Card({ children, className, variant = "default" }: CardProps) {
  return (
    <div
      className={classNames(
        "rounded-2xl border transition-all",
        variant === "default" && "bg-background border-border shadow-sm hover:shadow-md",
        variant === "premium" && "bg-gradient-to-br from-primary/[0.03] to-primary/[0.01] border-primary/10",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={classNames("p-6", className)}>{children}</div>;
}

export function CardContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={classNames("px-6 pb-6 pt-0", className)}>{children}</div>;
}
