"use client";

import { useEffect, useRef, useState } from "react";
import { Spark } from "@/components/brand/spark";
import { Heading } from "@/components/motion/heading";
import { StepArt, type StepId } from "@/components/sections/step-art";
import { useGsap } from "@/lib/gsap";
import type { SiteData } from "@/lib/site-types";
import { cn } from "@/lib/utils";

const VALID_STEP_IDS = new Set<StepId>(["book", "plan", "shoot", "receive"]);
const STEP_FALLBACK_IDS: StepId[] = ["book", "plan", "shoot", "receive"];

function resolveStepId(id: string, index: number): StepId {
  return VALID_STEP_IDS.has(id as StepId)
    ? (id as StepId)
    : STEP_FALLBACK_IDS[index % STEP_FALLBACK_IDS.length];
}

const drawLine: Parameters<typeof useGsap>[1] = (gsap, root) => {
  const list = root.querySelector<HTMLElement>("[data-steps]");
  if (!list) return;
  const scrollTrigger = {
    trigger: list,
    start: "top 60%",
    end: "bottom 60%",
    scrub: 0.5,
    invalidateOnRefresh: true,
  };
  gsap.fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger });
  gsap.fromTo(
    "[data-line-spark]",
    { y: 0 },
    { y: () => list.offsetHeight, ease: "none", scrollTrigger },
  );
};

export function HowItWorks({
  how,
  deliveryTime,
}: {
  how: SiteData["how"];
  deliveryTime: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useGsap(ref, drawLine);

  // Whichever step crosses the middle of the screen becomes the active one.
  useEffect(() => {
    const items = ref.current?.querySelectorAll("[data-step]");
    if (!items) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.step));
          }
        }
      },
      { rootMargin: "-50% 0px -49% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [how.steps.length]);

  return (
    <section ref={ref} id="how-it-works" className="on-ivory section-y bg-ivory text-navy">
      <div className="wrap grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="hidden lg:block">
          <div className="sticky top-28 mx-auto w-full max-w-[min(24rem,52vh)]">
            <div className="relative aspect-[300/420]">
              {how.steps.map((step, index) => (
                <StepArt
                  key={`${step.id}-${index}`}
                  id={resolveStepId(step.id, index)}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-luxe",
                    index === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        <div>
          <Heading text={how.heading} tone="ivory" className="max-w-[12ch]" />

          <div data-steps className="relative mt-12 pl-10 md:mt-20 md:pl-16">
            <span aria-hidden="true" className="absolute inset-y-0 left-2.5 w-px bg-gold-deep/25" />
            <span
              data-line
              aria-hidden="true"
              className="absolute inset-y-0 left-[9px] w-[3px] origin-top rounded-full bg-gold"
            />
            <span data-line-spark aria-hidden="true" className="absolute -top-3 -left-0.5 z-10 motion-reduce:hidden">
              <Spark className="size-6 text-gold-deep" />
            </span>

            <ol className="space-y-14 lg:space-y-0">
              {how.steps.map((step, index) => (
                <li
                  key={`${step.id}-${index}`}
                  data-step={index}
                  className="flex items-center gap-5 lg:min-h-[46vh]"
                >
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] leading-tight transition-colors duration-700",
                        index === active ? "text-navy" : "lg:text-navy/60",
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[42ch] text-lg text-navy/85">
                      {step.text.replaceAll("[DELIVERY TIME]", deliveryTime)}
                    </p>
                  </div>
                  <StepArt id={resolveStepId(step.id, index)} className="w-24 shrink-0 sm:w-36 lg:hidden" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
