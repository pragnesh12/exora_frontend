import localFont from "next/font/local";

/** Lora and Inter are bundled, so builds never depend on Google Fonts. */
export const lora = localFont({
  src: [
    { path: "../app/fonts/lora-latin-wght-normal.woff2", weight: "400 700", style: "normal" },
    { path: "../app/fonts/lora-latin-wght-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-lora",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const inter = localFont({
  src: "../app/fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});
