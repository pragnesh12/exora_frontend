import type Lenis from "lenis";

/** Shared handle so dialogs can pause smooth scrolling while they are open. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function lockScroll(locked: boolean) {
  if (locked) instance?.stop();
  else instance?.start();
}
