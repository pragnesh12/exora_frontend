"use client";

import { useRef } from "react";
import { useGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Setup = Parameters<typeof useGsap>[1];

const rise: Setup = (gsap, root) => {
  gsap.from(root.querySelectorAll("[data-ring]"), {
    yPercent: 11,
    ease: "none",
    scrollTrigger: {
      trigger: root,
      start: "top bottom",
      end: "bottom 45%",
      scrub: 0.6,
    },
  });
};

const positions = ["left-[-46vw]", "left-[-26vw]"];

/** Two huge overlapping rings rise like a horizon to bring in the next section. */
export function RingTransition({ to }: { to: "ivory" | "navy" }) {
  const ref = useRef<HTMLDivElement>(null);
  useGsap(ref, rise);

  const circle = "absolute top-0 size-[172vw] rounded-full";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "relative -mb-px h-[19vw] overflow-hidden",
        to === "ivory" ? "bg-navy" : "bg-ivory",
      )}
    >
      {positions.map((left) => (
        <div
          key={left}
          data-ring
          className={cn(circle, left, to === "ivory" ? "bg-ivory" : "bg-navy")}
        />
      ))}
      {/* Gold outlines on top, fading out before the section below begins. */}
      <div className="absolute inset-0 overflow-hidden mask-b-from-20% mask-b-to-90%">
        {positions.map((left) => (
          <div
            key={left}
            data-ring
            className={cn(
              circle,
              left,
              "border",
              to === "ivory" ? "border-gold-deep/60" : "border-gold/80",
            )}
          />
        ))}
      </div>
    </div>
  );
}
