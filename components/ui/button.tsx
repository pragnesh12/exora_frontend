import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  gold: "shimmer bg-gold text-navy hover:bg-[#d6b574]",
  outline:
    "border border-ivory/35 text-ivory hover:border-gold hover:text-gold",
  navy: "bg-navy text-ivory hover:bg-navy-raised",
};

type ButtonProps = ComponentProps<"button"> & {
  variant?: keyof typeof variants;
  asChild?: boolean;
};

export function Button({
  variant = "gold",
  asChild = false,
  className,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot.Root : "button";
  return (
    <Component
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-base font-medium whitespace-nowrap transition-colors duration-300 disabled:opacity-60",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
