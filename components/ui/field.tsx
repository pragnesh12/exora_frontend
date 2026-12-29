import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "h-13 w-full rounded-xl border border-ivory/45 bg-navy px-4 text-base text-ivory transition-colors placeholder:text-ivory/55 hover:border-ivory/70 focus-visible:border-gold focus-visible:outline-offset-1 aria-invalid:border-gold";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(control, className)} {...props} />;
}

/** Label, control and error message. The error is announced when it appears. */
export function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      <p id={`${id}-error`} aria-live="polite" className="mt-2 text-sm text-gold empty:hidden">
        {error}
      </p>
    </div>
  );
}
