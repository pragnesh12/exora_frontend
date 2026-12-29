"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { useEffect, useRef, useState } from "react";
import type { ResolvedReel } from "@/lib/site-types";

const control =
  "grid size-12 place-items-center rounded-full border border-ivory/35 bg-navy/70 text-ivory transition-colors hover:border-gold hover:text-gold";
const ease = [0.22, 1, 0.36, 1] as const;

function Screen({ reel, placeholderNote }: { reel: ResolvedReel; placeholderNote: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const isRemotePoster = Boolean(reel.poster && /^https?:\/\//i.test(reel.poster));

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Opening was a tap, so sound is normally allowed. If not, start muted.
    video.play().catch(() => {
      if (!video.isConnected) return;
      video.muted = true;
      setMuted(true);
      video.play().catch(() => {});
    });
  }, [reel.src]);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <>
      <Image
        src={reel.poster ?? `/scenes/${reel.scene}.svg`}
        alt=""
        fill
        unoptimized={!reel.poster || isRemotePoster}
        sizes="100vw"
        className="object-cover"
      />
      {reel.src && (
        <video
          key={reel.src}
          ref={videoRef}
          src={reel.src}
          loop
          playsInline
          aria-label={`${reel.title} reel`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={togglePlay}
          className="absolute inset-0 size-full bg-navy object-contain"
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-navy via-navy/75 to-transparent" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
        <div>
          <p className="font-serif text-2xl">{reel.title}</p>
          {!reel.src && <p className="text-ivory/85">{placeholderNote}</p>}
        </div>
        {reel.src && (
          <div className="flex gap-2">
            <button type="button" className={control} onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause aria-hidden="true" className="size-5" /> : <Play aria-hidden="true" className="size-5" />}
            </button>
            <button type="button" className={control} onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Turn sound off"}>
              {muted ? <VolumeX aria-hidden="true" className="size-5" /> : <Volume2 aria-hidden="true" className="size-5" />}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default function ReelViewer({
  reels,
  index,
  placeholderNote,
  onChange,
  onClose,
  onClosed,
}: {
  reels: ResolvedReel[];
  index: number | null;
  placeholderNote: string;
  onChange: (index: number) => void;
  onClose: () => void;
  /** Runs after the closing animation, to hand keyboard focus back. */
  onClosed: () => void;
}) {
  const reel = index === null ? null : reels[index];
  const step = (by: number) => {
    if (index !== null && reels.length > 0) {
      onChange((index + by + reels.length) % reels.length);
    }
  };

  return (
    <Dialog.Root open={reel !== null} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence onExitComplete={onClosed}>
        {reel && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <m.div
                className="fixed inset-0 z-[80] bg-[#0b1226]/95"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => event.preventDefault()}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") step(1);
                if (event.key === "ArrowLeft") step(-1);
              }}
            >
              <m.div
                className="fixed inset-0 z-[81] grid place-items-center text-ivory"
                initial={{ opacity: 0, scale: 0.94, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 16 }}
                transition={{ duration: 0.5, ease }}
                onClick={(event) => event.target === event.currentTarget && onClose()}
              >
                <Dialog.Title className="sr-only">{`${reel.title} reel`}</Dialog.Title>
                <m.div
                  key={reel.id}
                  className="relative h-dvh max-h-[177.78vw] w-full max-w-[56.25dvh] overflow-hidden bg-navy sm:h-[min(92dvh,56rem)] sm:max-w-[min(51.75dvh,31.5rem)] sm:rounded-3xl sm:border sm:border-gold/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70) step(1);
                    else if (info.offset.x > 70) step(-1);
                  }}
                >
                  <Screen reel={reel} placeholderNote={placeholderNote} />
                </m.div>
                <Dialog.Close className={`${control} absolute top-4 right-4 md:top-6 md:right-6`} aria-label="Close">
                  <X aria-hidden="true" className="size-5" />
                </Dialog.Close>
                {reels.length > 1 && (
                  <>
                    <button
                      type="button"
                      className={`${control} absolute top-1/2 left-3 -translate-y-1/2 md:left-[calc(50%-24rem)]`}
                      onClick={() => step(-1)}
                      aria-label="Previous reel"
                    >
                      <ChevronLeft aria-hidden="true" className="size-5" />
                    </button>
                    <button
                      type="button"
                      className={`${control} absolute top-1/2 right-3 -translate-y-1/2 md:right-[calc(50%-24rem)]`}
                      onClick={() => step(1)}
                      aria-label="Next reel"
                    >
                      <ChevronRight aria-hidden="true" className="size-5" />
                    </button>
                  </>
                )}
              </m.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
