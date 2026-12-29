import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  agentRules: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next's image optimiser has no Android build, so Termux serves files as is.
    unoptimized: process.platform === "android",
  },
};

export default nextConfig;
