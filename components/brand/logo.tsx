import Image from "next/image";
import { BrandMark } from "@/components/brand/rings";
import type { LogoAsset } from "@/lib/site-types";
import { cn } from "@/lib/utils";

/**
 * Renders the pure Exora Events brand emblem (zero dead whitespace, no text
 * stacked below), or a custom uploaded logo image when set in Supabase.
 */
export function Logo({
  asset,
  name = "Exora Events",
  tone = "dark",
  idPrefix = "exora-logo",
  className,
}: {
  asset: LogoAsset;
  name?: string;
  tone?: "dark" | "light";
  idPrefix?: string;
  className?: string;
}) {
  if (asset) {
    if (asset.width && asset.height) {
      return (
        <Image
          src={asset.src}
          width={asset.width}
          height={asset.height}
          alt={name}
          sizes="160px"
          className={cn("h-10 w-auto max-w-[10rem] object-contain object-left", className)}
        />
      );
    }

    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset.src}
        alt={name}
        className={cn("h-10 w-auto max-w-[10rem] object-contain object-left", className)}
      />
    );
  }

  return (
    <BrandMark
      tone={tone}
      idPrefix={idPrefix}
      className={cn("h-10 w-auto", className)}
    />
  );
}

/**
 * Optically balanced side-by-side lockup: tight emblem + inline brand name
 * aligned to the visual center of the rings (not the tall tip of the star).
 */
export function BrandLockup({
  asset,
  name = "Exora Events",
  size = "md",
  idPrefix = "lockup-logo",
  className,
}: {
  asset: LogoAsset;
  name?: string;
  size?: "sm" | "md" | "lg";
  idPrefix?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        size === "sm" && "gap-2",
        size === "md" && "gap-2.5",
        size === "lg" && "gap-3",
        className,
      )}
    >
      <Logo
        asset={asset}
        name={name}
        idPrefix={idPrefix}
        className={cn(
          "transition-transform duration-500 ease-luxe group-hover:scale-[1.03]",
          size === "sm" && "h-8",
          size === "md" && "h-9 sm:h-10",
          size === "lg" && "h-12 sm:h-14",
        )}
      />
      {!asset && (
        <span
          className={cn(
            "font-serif leading-none font-medium tracking-[-0.015em] whitespace-nowrap text-ivory",
            // Slight downward optical offset centers the text with the interlocking rings.
            size === "sm" && "translate-y-[0.06em] text-base",
            size === "md" && "translate-y-[0.07em] text-[1.15rem] sm:text-[1.28rem]",
            size === "lg" && "translate-y-[0.08em] text-2xl sm:text-[1.75rem]",
          )}
        >
          {name}
        </span>
      )}
    </span>
  );
}
