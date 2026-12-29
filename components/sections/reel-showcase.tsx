"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { m } from "motion/react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Heading } from "@/components/motion/heading";
import { ReelCard } from "@/components/sections/reel-card";
import { lockScroll } from "@/lib/scroll-lock";
import type { ResolvedReel, SiteData } from "@/lib/site-types";

const ReelViewer = dynamic(() => import("./reel-viewer"), { ssr: false });

const arrow =
  "grid size-12 place-items-center rounded-full border border-ivory/35 transition-colors duration-300 hover:border-gold hover:text-gold disabled:opacity-35 disabled:hover:border-ivory/35 disabled:hover:text-ivory";

export function ReelShowcase({
  reels,
  section,
}: {
  reels: ResolvedReel[];
  section: SiteData["reelsSection"];
}) {
  const initialIndex = reels.length > 1 ? 1 : 0;
  const [emblaRef, embla] = useEmblaCarousel({
    align: "center",
    containScroll: false,
    startIndex: initialIndex,
    duration: 34,
  });
  const [selected, setSelected] = useState(initialIndex);
  const [inView, setInView] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const [viewerLoaded, setViewerLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    embla.on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect);
      embla.off("reInit", onSelect);
    };
  }, [embla]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const open = useCallback((index: number) => {
    setViewerLoaded(true);
    setViewer(index);
    lockScroll(true);
  }, []);

  const change = useCallback(
    (index: number) => {
      setViewer(index);
      embla?.scrollTo(index, true);
    },
    [embla],
  );

  const restoreFocus = useCallback(() => {
    const slide = embla?.slideNodes()[embla.selectedScrollSnap()];
    slide?.querySelector("button")?.focus({ preventScroll: true });
  }, [embla]);

  const close = useCallback(() => {
    setViewer(null);
    lockScroll(false);
  }, []);

  if (reels.length === 0) return null;

  const safeSelected = Math.min(selected, reels.length - 1);

  return (
    <section ref={sectionRef} id="reels" aria-labelledby="reels-heading" className="section-y pb-[clamp(2.5rem,4vw,3.5rem)] overflow-hidden">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div id="reels-heading">
          <Heading text={section.heading} className="max-w-[13ch]" />
        </div>
        <p className="max-w-[36ch] text-lg text-ivory/80">{section.intro}</p>
      </div>

      <div
        ref={emblaRef}
        role="group"
        aria-roledescription="carousel"
        aria-labelledby="reels-heading"
        className="mt-12 cursor-grab active:cursor-grabbing md:mt-16"
      >
        <ul className="flex touch-pan-y">
          {reels.map((reel, index) => (
            <li
              key={reel.id}
              className="min-w-0 shrink-0 grow-0 basis-[72vw] px-2 sm:basis-[19rem] md:px-4 lg:basis-[23rem]"
              onFocus={() => embla?.scrollTo(index)}
            >
              <ReelCard
                reel={reel}
                centred={index === safeSelected}
                active={inView && viewer === null}
                onOpen={() => open(index)}
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-10 flex items-center justify-center gap-6">
        <button
          type="button"
          className={arrow}
          aria-label="Previous reel"
          disabled={safeSelected === 0}
          onClick={() => embla?.scrollPrev()}
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex gap-3" aria-hidden="true">
          {reels.map((reel, index) => (
            <span key={reel.id} className="relative size-2.5 rounded-full bg-ivory/30">
              {index === safeSelected && (
                <m.span
                  layoutId="reel-dot"
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="absolute -inset-1 rounded-full border-2 border-gold"
                />
              )}
            </span>
          ))}
        </div>
        <button
          type="button"
          className={arrow}
          aria-label="Next reel"
          disabled={safeSelected === reels.length - 1}
          onClick={() => embla?.scrollNext()}
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
        <p className="sr-only" aria-live="polite">
          {`${reels[safeSelected].title}, reel ${safeSelected + 1} of ${reels.length}`}
        </p>
      </div>

      {viewerLoaded && (
        <ReelViewer
          reels={reels}
          index={viewer}
          placeholderNote={section.placeholderNote}
          onChange={change}
          onClose={close}
          onClosed={restoreFocus}
        />
      )}
    </section>
  );
}
