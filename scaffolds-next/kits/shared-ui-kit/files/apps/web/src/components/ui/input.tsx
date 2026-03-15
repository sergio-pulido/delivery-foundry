import type { InputHTMLAttributes } from "react";
import classNames from "classnames";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-foreground/80 ml-1">
          {label}
        </label>
      )}
      <input
        id={id}
        className={classNames(
          "h-11 w-full rounded-xl border border-border bg-background/50 px-4 py-2 text-sm transition-all placeholder:text-muted-foreground/60 focus-visible:border-primary/40 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/5 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/5",
          className
        )}
        {...props}
      />
      {error && <span className="text-xs font-medium text-red-500 ml-1">{error}</span>}
    </div>
  );
}
