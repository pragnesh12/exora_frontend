import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Our own text sizes, so they are not mistaken for text colours. */
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display", "heading", "title"] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** True while a value from content/site.ts is still a [PLACEHOLDER]. */
export function isPlaceholder(value: string) {
  return /\[[^\]]+\]/.test(value);
}
