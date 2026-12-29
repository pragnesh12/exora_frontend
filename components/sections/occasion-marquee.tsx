"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Spark } from "@/components/brand/spark";
import { cn } from "@/lib/utils";

function Names({ occasions, hidden }: { occasions: string[]; hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className={cn(
        "flex shrink-0 items-center motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center",
        hidden && "motion-reduce:hidden",
      )}
    >
      {occasions.map((name, index) => (
        <li key={`${name}-${index}`} className="flex items-center">
          <span className="px-6 py-1 font-serif text-3xl leading-snug whitespace-nowrap md:px-10 md:text-5xl md:leading-snug">
            {name}
          </span>
          <Spark className="size-4 text-gold md:size-5" />
        </li>
      ))}
    </ul>
  );
}

export function OccasionMarquee({ occasions }: { occasions: string[] }) {
  const [paused, setPaused] = useState(false);

  if (occasions.length === 0) return null;

  return (
    <section
      aria-label="Functions we shoot"
      className={cn(
        "marquee relative border-y border-gold/30 py-6 md:py-7",
        paused && "marquee-paused",
      )}
    >
      <div className="overflow-hidden mask-x-from-90% mask-x-to-100%">
        <div className="marquee-track flex w-max motion-reduce:w-full">
          <Names occasions={occasions} />
          <Names occasions={occasions} hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Resume moving text" : "Pause moving text"}
        className="absolute right-3 bottom-0 grid size-11 translate-y-1/2 place-items-center rounded-full border border-gold/40 bg-navy text-gold motion-reduce:hidden md:right-8"
      >
        {paused ? (
          <Play aria-hidden="true" className="size-3.5 fill-current" />
        ) : (
          <Pause aria-hidden="true" className="size-3.5 fill-current" />
        )}
      </button>
    </section>
  );
}
