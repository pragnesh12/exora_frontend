import "server-only";
import fs from "node:fs";
import path from "node:path";
import { site, type Reel } from "@/content/site";

/**
 * Checks at build time which brand files are really in /public, so a missing
 * one falls back to a designed placeholder instead of a broken image.
 */
const publicDir = path.join(process.cwd(), "public");

function exists(file: string) {
  return fs.existsSync(path.join(publicDir, file));
}

export type LogoAsset = { src: string; width: number; height: number } | null;

function readLogo(file: string): LogoAsset {
  if (!exists(file)) return null;
  // Width and height sit at fixed positions in every PNG header.
  const header = fs.readFileSync(path.join(publicDir, file)).subarray(0, 24);
  if (header.toString("ascii", 1, 4) !== "PNG") return null;
  return {
    src: `/${file}`,
    width: header.readUInt32BE(16),
    height: header.readUInt32BE(20),
  };
}

export type ResolvedReel = Omit<Reel, "src" | "poster"> & {
  src: string | null;
  poster: string | null;
};

export function getAssets() {
  const reels: ResolvedReel[] = site.reels.map((reel) => ({
    ...reel,
    src: exists(reel.src) ? reel.src : null,
    poster: exists(reel.poster) ? reel.poster : null,
  }));

  return {
    logoForDark: readLogo("logo-transparent-for-dark-bg.png"),
    logoForLight: readLogo("logo-transparent-for-light-bg.png"),
    logoAnimation: exists("exora-logo-animation.mp4")
      ? "/exora-logo-animation.mp4"
      : null,
    reels,
  };
}
