"use client";

import { useEffect, useRef } from "react";

/**
 * Intro splash drawing the exact Exora Events brand emblem (two interlocking
 * rings: gold left + ivory right, with the 4-point gold star centered above).
 * Animation is CSS-only (see globals.css); this only handles skipping.
 */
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
      <svg viewBox="40 42 180 166" className="intro-rings" fill="none" aria-hidden="true">
        <defs>
          <mask id="intro-mask-top" maskUnits="userSpaceOnUse" x="40" y="42" width="180" height="166">
            <rect x="40" y="42" width="180" height="166" fill="#fff" />
            <path
              d="M122 100.9 A52 52 0 0 1 139.8 114.6"
              stroke="#000"
              strokeWidth="22"
              strokeLinecap="round"
            />
          </mask>
          <mask id="intro-mask-bot" maskUnits="userSpaceOnUse" x="40" y="42" width="180" height="166">
            <rect x="40" y="42" width="180" height="166" fill="#fff" />
            <path
              d="M138 195.1 A52 52 0 0 1 120.2 181.4"
              stroke="#000"
              strokeWidth="22"
              strokeLinecap="round"
            />
          </mask>
        </defs>

        {/* Left ring (gold) */}
        <circle
          className="intro-ring"
          pathLength="1"
          cx="100"
          cy="148"
          r="52"
          stroke="var(--color-gold)"
          strokeWidth="12"
          strokeLinecap="round"
          transform="rotate(-150 100 148)"
          mask="url(#intro-mask-bot)"
        />
        {/* Right ring (ivory) */}
        <circle
          className="intro-ring intro-ring-b"
          pathLength="1"
          cx="160"
          cy="148"
          r="52"
          stroke="var(--color-ivory)"
          strokeWidth="12"
          strokeLinecap="round"
          transform="rotate(30 160 148)"
          mask="url(#intro-mask-top)"
        />

        {/* Interlock highlight at upper crossing */}
        <g className="intro-lock">
          <path
            d="M122 100.9 A52 52 0 0 1 139.8 114.6"
            stroke="var(--color-gold)"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </g>

        {/* 4-point gold star centered above the upper crossing */}
        <g transform="translate(130 70)">
          {Array.from({ length: 8 }, (_, index) => (
            <path
              key={index}
              className="intro-ray"
              style={{ "--angle": `${index * 45 + 22.5}deg` } as React.CSSProperties}
              d="M0 0V-11"
              stroke="var(--color-gold)"
              strokeWidth="2"
            />
          ))}
          <g className="intro-spark">
            <path
              d="M0 -26 Q2.8 -5.4 15 0 Q2.8 5.4 0 26 Q-2.8 5.4 -15 0 Q-2.8 -5.4 0 -26 Z"
              fill="var(--color-gold)"
            />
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
