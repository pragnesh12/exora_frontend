"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";
import { setLenis } from "@/lib/scroll-lock";
import { useReducedMotionPref } from "@/lib/use-media";

/** Lets the page become interactive first. Safari has no idle callback yet. */
function whenIdle() {
  return new Promise<void>((resolve) => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(() => resolve(), { timeout: 2000 });
    } else {
      setTimeout(resolve, 400);
    }
  });
}

/** Lenis drives the scroll and GSAP's ticker drives Lenis, so both stay in step. */
export function SmoothScroll() {
  const reduced = useReducedMotionPref();

  useEffect(() => {
    if (reduced) return;
    let cancelled = false;
    let cleanup = () => {};

    whenIdle().then(() => Promise.all([import("lenis"), loadGsap()])).then(
      ([{ default: Lenis }, { gsap, ScrollTrigger }]) => {
        if (cancelled) return;

        const lenis = new Lenis({ duration: 1.25, anchors: true });
        setLenis(lenis);
        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Opening an FAQ answer moves everything below it, so measure again.
        let timer = 0;
        let height = document.body.offsetHeight;
        const observer = new ResizeObserver(() => {
          if (Math.abs(document.body.offsetHeight - height) < 2) return;
          height = document.body.offsetHeight;
          window.clearTimeout(timer);
          timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
        });
        observer.observe(document.body);

        cleanup = () => {
          window.clearTimeout(timer);
          observer.disconnect();
          gsap.ticker.remove(tick);
          lenis.destroy();
          setLenis(null);
        };
      },
    );

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [reduced]);

  return null;
}
