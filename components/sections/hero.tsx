"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { GoldDust } from "@/components/motion/gold-dust";
import { parseAccent } from "@/components/motion/heading";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroPhone } from "@/components/sections/hero-phone";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/links";
import type { HeroMedia, ResolvedReel, SiteData } from "@/lib/site-types";
import { useReducedMotionPref } from "@/lib/use-media";
import { cn, isPlaceholder } from "@/lib/utils";

const spring = { stiffness: 60, damping: 18 };

export function Hero({
  hero,
  reels,
  heroMedia,
  city,
  whatsapp,
  whatsappMessage,
}: {
  hero: SiteData["hero"];
  reels: ResolvedReel[];
  heroMedia: HeroMedia;
  city: string;
  whatsapp: string;
  whatsappMessage: string;
}) {
  const showCity = Boolean(city?.trim() && !isPlaceholder(city));
  const reduced = useReducedMotionPref();
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    rotateY.set((event.clientX / window.innerWidth - 0.5) * 16);
    rotateX.set((event.clientY / window.innerHeight - 0.5) * -10);
  }

  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-hidden"
    >
      <GoldDust />

      <div className="wrap relative grid items-center gap-x-10 gap-y-12 pt-28 pb-16 md:pt-32 lg:min-h-svh lg:grid-cols-[1.25fr_1fr] lg:pb-20">
        <div>
          <p className="mb-6 inline-flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-gold uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
            {showCity ? `Wedding & Event Reels · ${city.trim()}` : "Wedding & Event Reels"}
          </p>
          <h1 id="hero-heading" className="text-display">
            {hero.headline.map((line, lineIndex) => (
              <span key={`${lineIndex}-${line}`} className="block">
                <span className="hero-line text-mask">
                  <span style={{ "--delay": `${lineIndex * 130}ms` } as React.CSSProperties}>
                    {parseAccent(line).map((word, index) => (
                      <span key={index} className={cn(word.accent && "text-gold italic")}>
                        {index > 0 && " "}
                        {word.text}
                      </span>
                    ))}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[34ch] text-lg text-ivory/85 md:text-xl">
            {hero.subline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild>
                <a
                  href={whatsappLink(whatsappMessage, whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                  {hero.primaryCta}
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline">
                <a href="#reels">{hero.secondaryCta}</a>
              </Button>
            </Magnetic>
          </div>
        </div>

        <div className="relative mx-auto [perspective:1200px]">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-[min(130vw,46rem)] -translate-1/2 bg-[radial-gradient(closest-side,rgb(201_164_92/0.42),rgb(201_164_92/0.13)_52%,transparent)]"
          />
          <m.div style={{ rotateX, rotateY }} className="[transform-style:preserve-3d]">
            <HeroPhone reels={reels} heroMedia={heroMedia} />
          </m.div>
        </div>
      </div>

      <a
        href="#reels"
        aria-label="Scroll to reels"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] tracking-[0.22em] text-ivory/50 uppercase transition-colors hover:text-gold lg:flex"
      >
        <span>Scroll</span>
        <span aria-hidden="true" className="h-8 w-px bg-gradient-to-b from-gold/70 to-transparent" />
      </a>
    </section>
  );
}
