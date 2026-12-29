"use client";

import { useEffect, type RefObject } from "react";

type Gsap = typeof import("gsap").gsap;
type Trigger = typeof import("gsap/ScrollTrigger").ScrollTrigger;
type Loaded = { gsap: Gsap; ScrollTrigger: Trigger };

let loading: Promise<Loaded> | null = null;

/** Loads GSAP once, in its own chunk, the first time something needs it. */
export function loadGsap(): Promise<Loaded> {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
    ([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);
      return { gsap, ScrollTrigger };
    },
  );
  return loading;
}

/**
 * Runs a GSAP setup scoped to an element and reverts it on unmount. Skipped
 * entirely for reduced motion, so the markup must look finished without it.
 * Pass a `setup` defined outside the component so it stays stable.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (gsap: Gsap, root: HTMLElement) => void,
) {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let context: ReturnType<Gsap["context"]> | undefined;

    loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      context = gsap.context(() => setup(gsap, root), root);
    });

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, [scope, setup]);
}
