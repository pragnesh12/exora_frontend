"use client";

import { useEffect, useRef } from "react";
import { SPARK_PATH } from "@/components/brand/spark";

/** The animation itself is CSS (see globals.css). This only adds skipping. */
export function Intro() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const skip = () => ref.current?.classList.add("is-skipped");
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((name) =>
      window.addEventListener(name, skip, { once: true, passive: true }),
    );
    return () => events.forEach((name) => window.removeEventListener(name, skip));
  }, []);

  return (
    <div ref={ref} className="intro">
      <svg viewBox="0 0 300 200" className="intro-rings" fill="none" aria-hidden="true">
        <g stroke="var(--color-gold)" strokeWidth="7" strokeLinecap="round">
          <circle className="intro-ring" pathLength="1" cx="112" cy="112" r="62" transform="rotate(-150 112 112)" />
          <circle className="intro-ring intro-ring-b" pathLength="1" cx="188" cy="112" r="62" transform="rotate(30 188 112)" />
        </g>
        <g className="intro-lock">
          <path d="M136.5 169A62 62 0 0 0 161.6 149.2" stroke="var(--color-navy)" strokeWidth="17" />
          <path d="M132.4 170.6A62 62 0 0 0 164.7 145" stroke="var(--color-gold)" strokeWidth="7" />
        </g>
        <g transform="translate(150 63)">
          {Array.from({ length: 8 }, (_, index) => (
            <path
              key={index}
              className="intro-ray"
              style={{ "--angle": `${index * 45 + 22.5}deg` } as React.CSSProperties}
              d="M0 0V-14"
              stroke="var(--color-gold)"
              strokeWidth="2"
            />
          ))}
          <g className="intro-spark">
            <path d={SPARK_PATH} transform="translate(-20 -20) scale(1.67)" fill="var(--color-ivory)" />
          </g>
        </g>
      </svg>
      <button
        type="button"
        className="absolute right-5 bottom-5 min-h-11 rounded-full px-5 text-ivory/80 underline decoration-gold/60 underline-offset-4"
        onClick={() => ref.current?.classList.add("is-skipped")}
      >
        Skip intro
      </button>
    </div>
  );
}
