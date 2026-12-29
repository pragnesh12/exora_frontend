"use client";

import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const inputBase =
  "w-full rounded-xl border border-gold/25 bg-navy/80 px-3.5 py-2.5 text-sm text-ivory placeholder:text-ivory/40 transition-colors hover:border-gold/45 focus:border-gold focus:outline-none";

export function AdminCard({
  title,
  description,
  actions,
  className,
  children,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-gold/25 bg-navy-raised/75 p-5 shadow-[0_18px_50px_-28px_rgb(0_0_0/0.7)] sm:p-6",
        className,
      )}
    >
      {(title || description || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-gold/15 pb-4">
          <div>
            {title && <h2 className="font-serif text-xl text-ivory">{title}</h2>}
            {description && <p className="mt-1 text-sm text-ivory/65">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function AdminField({
  label,
  hint,
  className,
  children,
}: {
  label: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-1.5 block text-xs font-medium tracking-wide text-ivory/85">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-xs text-ivory/50">{hint}</span>}
    </label>
  );
}

export function AdminInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(inputBase, "h-11", className)} {...props} />;
}

export function AdminTextarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(inputBase, "min-h-24 resize-y py-2.5", className)} {...props} />;
}

export function AdminSelect({
  className,
  wrapperClassName,
  children,
  ...props
}: ComponentProps<"select"> & { wrapperClassName?: string }) {
  return (
    <div className={cn("relative w-full", wrapperClassName)}>
      <select
        className={cn(
          inputBase,
          "h-11 cursor-pointer appearance-none pr-10 [color-scheme:dark]",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-gold"
      />
    </div>
  );
}

export function AdminToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-gold/20 bg-navy/50 px-3.5 py-2.5 text-left transition-colors hover:border-gold/40"
    >
      <span>
        <span className="block text-sm font-medium text-ivory">{label}</span>
        {description && <span className="block text-xs text-ivory/55">{description}</span>}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors",
          checked ? "border-gold bg-gold" : "border-ivory/30 bg-navy-raised",
        )}
      >
        <span
          className={cn(
            "inline-block size-4 rounded-full transition-transform",
            checked ? "translate-x-5.5 bg-navy" : "translate-x-1 bg-ivory/70",
          )}
        />
      </span>
    </button>
  );
}

export function AdminButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ComponentProps<"button"> & {
  variant?: "primary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md";
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-9 px-3.5 text-xs" : "h-10.5 px-5 text-sm",
        variant === "primary" && "bg-gold text-navy hover:bg-[#d8b774]",
        variant === "outline" && "border border-gold/45 text-ivory hover:border-gold hover:text-gold",
        variant === "ghost" && "text-ivory/75 hover:bg-ivory/10 hover:text-ivory",
        variant === "danger" && "border border-red-400/40 text-red-200 hover:bg-red-500/15",
        className,
      )}
      {...props}
    />
  );
}

export function StatusBadge({
  tone = "neutral",
  children,
}: {
  tone?: "gold" | "emerald" | "amber" | "neutral" | "danger";
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tone === "gold" && "border-gold/50 bg-gold/15 text-gold",
        tone === "emerald" && "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
        tone === "amber" && "border-amber-400/40 bg-amber-500/15 text-amber-200",
        tone === "danger" && "border-red-400/40 bg-red-500/15 text-red-200",
        tone === "neutral" && "border-ivory/20 bg-ivory/10 text-ivory/75",
      )}
    >
      {children}
    </span>
  );
}

export function slugifyId(text: string, prefix = "item") {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || prefix}-${suffix}`;
}

export async function triggerRevalidate(): Promise<boolean> {
  try {
    const res = await fetch("/api/admin/revalidate", { method: "POST" });
    return res.ok;
  } catch {
    return false;
  }
}
