import { cn } from "@/lib/utils";

/**
 * Exact Exora Events emblem (interlocking rings + 4-point star, NO text).
 * Rendered as an inline vector SVG for instant zero-request loading and
 * razor-sharp scaling at every screen density.
 *
 * True chain interlock:
 * - Upper crossing: left (gold) ring passes OVER the right ring.
 * - Lower crossing: right ring passes OVER the left ring.
 * Uses an SVG <mask> so the crossing gaps are genuinely transparent on any
 * background (solid navy, frosted glass navbar, radial glow, or ivory).
 */
export function BrandMark({
  tone = "dark",
  className,
  idPrefix = "exora-mark",
}: {
  /** "dark" = gold + ivory (for navy bg). "light" = antique gold + deep navy (for ivory bg). */
  tone?: "dark" | "light";
  className?: string;
  /** Optional unique prefix if multiple masks need distinct IDs on screen. */
  idPrefix?: string;
}) {
  const gold = tone === "dark" ? "#C9A45C" : "#8A6721";
  const ringB = tone === "dark" ? "#F7F2E8" : "#0F1930";
  const maskTop = `${idPrefix}-${tone}-top`;
  const maskBottom = `${idPrefix}-${tone}-bottom`;

  return (
    <svg
      viewBox="40 42 180 166"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-auto shrink-0 block", className)}
    >
      <defs>
        {/* Cut a transparent gap along the left ring path at the upper crossing (130, 105.5) */}
        <mask id={maskTop} maskUnits="userSpaceOnUse" x="40" y="42" width="180" height="166">
          <rect x="40" y="42" width="180" height="166" fill="#fff" />
          <path
            d="M122 100.9 A52 52 0 0 1 139.8 114.6"
            stroke="#000"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </mask>
        {/* Cut a transparent gap along the right ring path at the lower crossing (130, 190.5) */}
        <mask id={maskBottom} maskUnits="userSpaceOnUse" x="40" y="42" width="180" height="166">
          <rect x="40" y="42" width="180" height="166" fill="#fff" />
          <path
            d="M138 195.1 A52 52 0 0 1 120.2 181.4"
            stroke="#000"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </mask>
      </defs>

      {/* Left ring (gold) with lower crossing knocked out so right ring passes over */}
      <circle
        cx="100"
        cy="148"
        r="52"
        stroke={gold}
        strokeWidth="12"
        mask={`url(#${maskBottom})`}
      />

      {/* Right ring (ivory on navy / navy on ivory) with upper crossing knocked out */}
      <circle
        cx="160"
        cy="148"
        r="52"
        stroke={ringB}
        strokeWidth="12"
        mask={`url(#${maskTop})`}
      />

      {/* 4-point antique gold diamond star centered above the upper crossing */}
      <path
        d="M130 44 Q132.8 64.6 145 70 Q132.8 75.4 130 96 Q127.2 75.4 115 70 Q127.2 64.6 130 44 Z"
        fill={gold}
      />
    </svg>
  );
}

/**
 * Flat interlocking rings (1, 2, or 3) used as scale indicators on package cards.
 */
export function RingChain({
  count = 2,
  className,
}: {
  count?: number;
  className?: string;
}) {
  const radius = 20;
  const step = 24;
  const width = radius * 2 + step * (count - 1) + 6;
  const cx = (index: number) => radius + 3 + index * step;
  const rise = Math.sqrt(radius ** 2 - (step / 2) ** 2);
  const angle = Math.atan2(rise, step / 2);
  const point = (index: number, a: number) =>
    `${(cx(index) + radius * Math.cos(a)).toFixed(2)} ${(23 - radius * Math.sin(a)).toFixed(2)}`;

  return (
    <svg
      viewBox={`0 0 ${width} 46`}
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
    >
      {Array.from({ length: count }, (_, index) => (
        <circle key={index} cx={cx(index)} cy="23" r={radius} />
      ))}
      {Array.from({ length: count - 1 }, (_, index) => (
        <g key={index}>
          <path
            d={`M${point(index, angle + 0.26)}A${radius} ${radius} 0 0 1 ${point(index, angle - 0.26)}`}
            stroke="var(--ring-gap, var(--color-navy))"
            strokeWidth="7"
          />
          <path
            d={`M${point(index, angle + 0.34)}A${radius} ${radius} 0 0 1 ${point(index, angle - 0.34)}`}
          />
        </g>
      ))}
    </svg>
  );
}
