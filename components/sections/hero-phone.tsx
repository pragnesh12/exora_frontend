"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { HeroMedia, ResolvedReel } from "@/lib/site-types";
import { useReducedMotionPref } from "@/lib/use-media";
import { cn } from "@/lib/utils";

const SCENE_MS = 3600;

/** One half of a ring that circles the phone. Back halves sit behind it. */
function RingHalf({ side, tilt, id }: { side: "front" | "back"; tilt: number; id: string }) {
  const sweep = side === "front" ? 0 : 1;
  const d = `M46 300A254 78 0 0 ${sweep} 554 300`;
  return (
    <g transform={`rotate(${tilt} 300 300)`} strokeLinecap="round">
      <path d={d} stroke={`url(#${id})`} strokeWidth="15" />
      {/* A thin highlight gives the band a polished edge. */}
      <path
        d={d}
        stroke="var(--color-ivory)"
        strokeOpacity={side === "front" ? 0.55 : 0.18}
        strokeWidth="1.6"
        transform="translate(0 -3.5)"
      />
    </g>
  );
}

function PhoneRings({ side }: { side: "front" | "back" }) {
  const id = `ring-gold-${side}`;
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-[64%] left-1/2 w-[215%] max-w-none -translate-1/2",
        side === "front" ? "z-20" : "z-0",
      )}
    >
      <defs>
        <linearGradient id={id} x1="46" y1="0" x2="554" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7a5c1e" />
          <stop offset="0.28" stopColor="#c9a45c" />
          <stop offset="0.5" stopColor="#ecd9ac" />
          <stop offset="0.74" stopColor="#c9a45c" />
          <stop offset="1" stopColor="#7a5c1e" />
        </linearGradient>
      </defs>
      {/* Same draw order front and back: that is what links the two rings. */}
      <RingHalf side={side} tilt={-17} id={id} />
      <RingHalf side={side} tilt={17} id={id} />
    </svg>
  );
}

export function HeroPhone({
  reels,
  heroMedia,
}: {
  reels: ResolvedReel[];
  heroMedia: HeroMedia;
}) {
  const reduced = useReducedMotionPref();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  const video = heroMedia.videoUrl;
  const safeIndex = reels.length > 0 ? index % reels.length : 0;
  const stopped = paused || reduced;

  useEffect(() => {
    if (video || stopped || reels.length <= 1) return;
    const timer = window.setInterval(() => {
      if (visible.current && !document.hidden) {
        setIndex((current) => (current + 1) % reels.length);
      }
    }, SCENE_MS);
    return () => window.clearInterval(timer);
  }, [video, stopped, reels.length]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      const element = videoRef.current;
      if (!element) return;
      if (entry.isIntersecting && !stopped) element.play().catch(() => {});
      else element.pause();
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [stopped, video]);

  const title = video ? heroMedia.title : reels[safeIndex]?.title ?? "";
  const fallbackScene = heroMedia.scene ?? reels[safeIndex]?.scene ?? "haldi";
  const showFallbackImage = Boolean(video && !heroMedia.posterUrl && !heroMedia.isLogoAnimation);

  return (
    <div ref={rootRef} className={cn("phone-float relative w-[min(56vw,13.5rem)] lg:w-[min(20vw,18rem)]", stopped && "is-paused")}>
      <PhoneRings side="back" />

      <div className="relative z-10 aspect-[9/18.6] rounded-[2.6rem] border border-gold/50 bg-[#0b1226] p-2 shadow-[0_40px_90px_-20px_rgb(0_0_0/0.75)]">
        <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-navy-raised">
          {showFallbackImage && (
            <Image
              src={`/scenes/${fallbackScene}.svg`}
              alt=""
              fill
              unoptimized
              preload
              className="object-cover"
            />
          )}
          {video ? (
            <video
              key={video}
              ref={videoRef}
              src={video}
              poster={heroMedia.posterUrl ?? undefined}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={
                heroMedia.isLogoAnimation
                  ? "Logo animation"
                  : `${title ?? "Featured"} reel, playing without sound`
              }
              className={cn(
                "relative size-full",
                heroMedia.isLogoAnimation ? "object-contain" : "object-cover",
              )}
            />
          ) : (
            reels.map((item, itemIndex) => (
              <div
                key={item.id}
                className={cn(
                  "absolute inset-0 transition-opacity duration-1000 ease-luxe",
                  itemIndex === safeIndex ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={item.poster ?? `/scenes/${item.scene}.svg`}
                  alt=""
                  fill
                  unoptimized
                  preload={itemIndex === 0}
                  loading={itemIndex === 0 ? undefined : "lazy"}
                  className={cn("object-cover", itemIndex === safeIndex && !reduced && "scene-drift")}
                />
              </div>
            ))
          )}

          <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-navy via-navy/70 to-transparent" />
          <div className="absolute inset-x-4 top-4">
            {!video && reels.length > 0 && (
              <div className="mb-3 flex gap-1" aria-hidden="true">
                {reels.map((item, itemIndex) => (
                  <span key={item.id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-ivory/35">
                    <span
                      key={itemIndex === safeIndex ? `on-${safeIndex}` : "off"}
                      className={cn(
                        "block h-full bg-ivory",
                        itemIndex > safeIndex && "scale-x-0",
                        itemIndex === safeIndex && !reduced && "reel-progress",
                      )}
                    />
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg">{title}</p>
              {!reduced && (
                <button
                  type="button"
                  onClick={() => setPaused((value) => !value)}
                  aria-label={paused ? "Play preview" : "Pause preview"}
                  className="-m-2 grid size-10 place-items-center rounded-full"
                >
                  {paused ? (
                    <Play aria-hidden="true" className="size-4 fill-current" />
                  ) : (
                    <Pause aria-hidden="true" className="size-4 fill-current" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <PhoneRings side="front" />
    </div>
  );
}
