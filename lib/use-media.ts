"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Subscribes to a media query. Always false on the server. */
export function useMedia(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotionPref = () =>
  useMedia("(prefers-reduced-motion: reduce)");

export const useFinePointer = () =>
  useMedia("(hover: hover) and (pointer: fine)");
