"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotionPref } from "@/lib/use-media";

const GoldDustCanvas = dynamic(() => import("./gold-dust-canvas"), {
  ssr: false,
});

/** Waits until the page has settled before loading tsParticles at all. */
export function GoldDust() {
  const reduced = useReducedMotionPref();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 3200);
    return () => window.clearTimeout(timer);
  }, []);

  if (reduced || !ready) return null;
  return <GoldDustCanvas />;
}
