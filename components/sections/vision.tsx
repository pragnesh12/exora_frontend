"use client";

import { useRef } from "react";
import { Spark } from "@/components/brand/spark";
import { Heading } from "@/components/motion/heading";
import type { Service } from "@/content/site";
import { useGsap } from "@/lib/gsap";
import type { SiteData } from "@/lib/site-types";
import { cn } from "@/lib/utils";

const drawPath: Parameters<typeof useGsap>[1] = (gsap, root) => {
  const scrollTrigger = {
    trigger: root.querySelector("[data-timeline]"),
    start: "top 78%",
    end: "bottom 62%",
    scrub: 0.6,
  };
  const wide = window.matchMedia("(min-width: 64rem)").matches;
  const axis = wide ? "xPercent" : "yPercent";
  // The mask slides in while its content slides back, so dashes never stretch.
  gsap.from("[data-path-mask]", { [axis]: -100, ease: "none", scrollTrigger });
  gsap.from("[data-path-line]", { [axis]: 100, ease: "none", scrollTrigger });
};

export function Vision({
  vision,
  services,
}: {
  vision: SiteData["vision"];
  services: Service[];
}) {
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, drawPath);

  return (
    <section ref={ref} id="vision" className="section-y pb-[clamp(2.5rem,4vw,3.5rem)] border-t border-gold/25">
      <div className="wrap">
        <div className="grid items-end gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Heading text={vision.heading} className="max-w-[17ch]" />
          <p className="max-w-[42ch] text-lg text-ivory/80">{vision.intro}</p>
        </div>

        <div data-timeline className="relative mt-14 md:mt-24">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-24 left-[0.9375rem] w-0.5 overflow-hidden lg:inset-x-0 lg:top-[0.9375rem] lg:bottom-auto lg:h-0.5 lg:w-auto"
          >
            <div data-path-mask className="size-full overflow-hidden">
              <div data-path-line className="flex size-full flex-col lg:flex-row">
                <div className="h-1/5 w-full bg-gold lg:h-full lg:w-1/5" />
                <div className="flex-1 bg-[repeating-linear-gradient(to_bottom,var(--color-gold)_0_6px,transparent_6px_16px)] opacity-60 lg:bg-[repeating-linear-gradient(to_right,var(--color-gold)_0_6px,transparent_6px_16px)]" />
              </div>
            </div>
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {services.map((service) => {
              const available = service.status === "available";
              return (
                <li
                  key={service.name}
                  className={cn(
                    "relative pl-14 transition-opacity lg:pt-16 lg:pl-0",
                    !available && "opacity-70 hover:opacity-100",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 border-gold",
                      available ? "bg-gold text-navy" : "bg-navy",
                    )}
                  >
                    {available && <Spark />}
                  </span>
                  <p className={cn("font-medium", available ? "text-gold" : "text-ivory/75")}>
                    {available ? vision.availableLabel : vision.comingSoonLabel}
                  </p>
                  <h3 className={cn("mt-1 text-title", !available && "text-ivory/85")}>{service.name}</h3>
                  <p className="mt-2 max-w-[30ch] text-ivory/75">{service.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
