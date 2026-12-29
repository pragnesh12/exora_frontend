"use client";

import { useEffect, useRef } from "react";
import { SPARK_PATH } from "@/components/brand/spark";
import { useFinePointer, useReducedMotionPref } from "@/lib/use-media";

const POOL = 14;
const SPACING = 34;

/** Small gold sparks that fall away behind the mouse. Never shown on touch. */
export function CursorTrail() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const ref = useRef<HTMLDivElement>(null);
  const enabled = fine && !reduced;

  useEffect(() => {
    const root = ref.current;
    if (!enabled || !root) return;

    const sparks = Array.from(root.children) as HTMLElement[];
    let next = 0;
    let lastX = -999;
    let lastY = -999;

    function onMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = event;
      if (Math.hypot(x - lastX, y - lastY) < SPACING) return;
      lastX = x;
      lastY = y;

      const spark = sparks[next];
      next = (next + 1) % POOL;
      const drift = (Math.random() - 0.5) * 24;
      const size = 0.5 + Math.random() * 0.7;
      spark.getAnimations().forEach((animation) => animation.cancel());
      spark.animate(
        [
          { opacity: 0.9, transform: `translate(${x}px, ${y}px) scale(${size})` },
          {
            opacity: 0,
            transform: `translate(${x + drift}px, ${y + 34}px) rotate(70deg) scale(0)`,
          },
        ],
        { duration: 900, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {Array.from({ length: POOL }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="absolute -top-1.5 -left-1.5 size-3 fill-gold opacity-0"
        >
          <path d={SPARK_PATH} />
        </svg>
      ))}
    </div>
  );
}
