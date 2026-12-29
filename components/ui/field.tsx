import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const control =
  "h-13 w-full rounded-xl border border-ivory/45 bg-navy px-4 text-base text-ivory transition-colors placeholder:text-ivory/55 hover:border-ivory/70 focus-visible:border-gold focus-visible:outline-offset-1 aria-invalid:border-gold";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative w-full">
      <select
        className={cn(control, "cursor-pointer appearance-none pr-11 [color-scheme:dark]", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-gold"
      />
    </div>
  );
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(control, "min-h-24 resize-y py-3", className)}
      {...props}
    />
  );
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
