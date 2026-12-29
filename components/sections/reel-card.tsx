"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ResolvedReel } from "@/lib/site-types";
import { useReducedMotionPref } from "@/lib/use-media";
import { cn } from "@/lib/utils";

/** Plays when centred or hovered. The video file is not requested before that. */
export function ReelCard({
  reel,
  centred,
  active,
  onOpen,
}: {
  reel: ResolvedReel;
  centred: boolean;
  /** False while the row is off screen or the full screen viewer is open. */
  active: boolean;
  onOpen: () => void;
}) {
  const reduced = useReducedMotionPref();
  const [hovered, setHovered] = useState(false);
  const [showing, setShowing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playing = !reduced && active && (centred || hovered);
  const isRemotePoster = Boolean(reel.poster && /^https?:\/\//i.test(reel.poster));

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => {});
    else video.pause();
  }, [playing, reel.src]);

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      aria-label={`Open the ${reel.title} reel full screen`}
      className="group block w-full text-left"
    >
      <span
        className={cn(
          "arch relative block aspect-[9/16] overflow-hidden border border-gold/50 bg-navy-raised transition-[transform,opacity] duration-700 ease-luxe",
          centred ? "scale-100" : "scale-[0.93] opacity-75 group-hover:opacity-100",
        )}
      >
        <Image
          src={reel.poster ?? `/scenes/${reel.scene}.svg`}
          alt=""
          fill
          unoptimized={!reel.poster || isRemotePoster}
          sizes="(min-width: 1024px) 22rem, 72vw"
          className="object-cover transition-transform duration-[1.6s] ease-luxe group-hover:scale-105"
        />
        {reel.src && (
          <video
            key={reel.src}
            ref={videoRef}
            src={reel.src}
            muted
            loop
            playsInline
            preload="none"
            tabIndex={-1}
            onPlaying={() => setShowing(true)}
            className={cn(
              "absolute inset-0 size-full object-cover transition-opacity duration-700",
              showing ? "opacity-100" : "opacity-0",
            )}
          />
        )}
      </span>
      <span
        className={cn(
          "mt-5 flex items-center justify-between gap-3 px-2 transition-opacity duration-700",
          !centred && "opacity-75",
        )}
      >
        <span className="font-serif text-2xl">{reel.title}</span>
        <span className="grid size-11 place-items-center rounded-full border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
          <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
        </span>
      </span>
    </button>
  );
}
