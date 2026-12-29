"use client";

import type { Engine, ISourceOptions } from "@tsparticles/engine";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const init = async (engine: Engine) => {
  await loadSlim(engine);
};

const options: ISourceOptions = {
  fullScreen: { enable: false },
  fpsLimit: 40,
  detectRetina: true,
  pauseOnBlur: true,
  pauseOnOutsideViewport: true,
  particles: {
    number: { value: 46 },
    color: { value: ["#C9A45C", "#F7F2E8"] },
    shape: { type: "circle" },
    size: { value: { min: 0.5, max: 2 } },
    opacity: {
      value: { min: 0.05, max: 0.7 },
      animation: { enable: true, speed: 0.5, sync: false },
    },
    move: {
      enable: true,
      direction: "top",
      speed: { min: 0.1, max: 0.45 },
      random: true,
      straight: false,
      outModes: { default: "out" },
    },
  },
  responsive: [
    { maxWidth: 640, options: { particles: { number: { value: 20 } } } },
  ],
};

export default function GoldDustCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <ParticlesProvider init={init}>
        <Particles id="gold-dust" className="size-full" options={options} />
      </ParticlesProvider>
    </div>
  );
}
