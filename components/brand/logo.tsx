import Image from "next/image";
import type { LogoAsset } from "@/lib/assets";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { RingChain } from "@/components/brand/rings";

/** Shows the real logo file when it exists, otherwise a simple wordmark. */
export function Logo({
  asset,
  className,
}: {
  asset: LogoAsset;
  className?: string;
}) {
  if (asset) {
    return (
      <Image
        src={asset.src}
        width={asset.width}
        height={asset.height}
        alt={site.name}
        sizes="240px"
        className={cn("h-11 w-auto max-w-[11rem] object-contain object-left", className)}
      />
    );
  }

  return (
    <span className={cn("flex h-11 items-center gap-3", className)}>
      <RingChain className="h-6 w-auto text-gold" />
      <span className="font-serif text-lg font-medium tracking-tight whitespace-nowrap sm:text-xl">
        {site.name}
      </span>
    </span>
  );
}
