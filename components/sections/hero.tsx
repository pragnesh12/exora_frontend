"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent } from "react";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { GoldDust } from "@/components/motion/gold-dust";
import { parseAccent } from "@/components/motion/heading";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroPhone } from "@/components/sections/hero-phone";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import type { ResolvedReel } from "@/lib/assets";
import { whatsappLink } from "@/lib/links";
import { useReducedMotionPref } from "@/lib/use-media";
import { cn } from "@/lib/utils";

const spring = { stiffness: 60, damping: 18 };

export function Hero({
  reels,
  logoAnimation,
}: {
  reels: ResolvedReel[];
  logoAnimation: string | null;
}) {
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

      <div className="wrap relative grid items-center gap-x-8 gap-y-12 pt-28 pb-16 md:pt-32 lg:min-h-svh lg:grid-cols-[1.25fr_1fr] lg:pb-20">
        <div>
          <h1 id="hero-heading" className="text-display">
            {site.hero.headline.map((line, lineIndex) => (
              <span key={line} className="block">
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
            {site.hero.subline}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <Button asChild>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  {site.hero.primaryCta}
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="outline">
                <a href="#reels">{site.hero.secondaryCta}</a>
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
            <HeroPhone reels={reels} logoAnimation={logoAnimation} />
          </m.div>
        </div>
      </div>
    </section>
  );
}
