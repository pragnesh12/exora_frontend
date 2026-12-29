/**
 * Flat interlocking rings. The first ring passes over the second at one
 * crossing and under it at the other, which is what makes them look linked.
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
  // Upper crossing point between two neighbours, measured from a ring's centre.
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
      strokeWidth="2.4"
    >
      {Array.from({ length: count }, (_, index) => (
        <circle key={index} cx={cx(index)} cy="23" r={radius} />
      ))}
      {Array.from({ length: count - 1 }, (_, index) => (
        <g key={index}>
          {/* A gap in the background colour, then the ring drawn back on top. */}
          <path
            d={`M${point(index, angle + 0.26)}A${radius} ${radius} 0 0 1 ${point(index, angle - 0.26)}`}
            stroke="var(--ring-gap, var(--color-navy))"
            strokeWidth="6.5"
          />
          <path
            d={`M${point(index, angle + 0.34)}A${radius} ${radius} 0 0 1 ${point(index, angle - 0.34)}`}
          />
        </g>
      ))}
    </svg>
  );
}
