import Image from "next/image";
import type { ReactNode } from "react";
import { Heading } from "@/components/motion/heading";
import type { SiteData } from "@/lib/site-types";
import { cn } from "@/lib/utils";

function Tile({
  title,
  text,
  className,
  children,
}: {
  title: string;
  text: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <article className={cn("flex flex-col justify-between gap-8 overflow-hidden rounded-3xl p-7 md:p-9", className)}>
      {children}
      <div>
        <h3 className="text-title">{title}</h3>
        <p className="mt-2 max-w-[44ch] opacity-85">{text}</p>
      </div>
    </article>
  );
}

// Bar heights for the soundtrack. The marked bars are the beats we cut on.
const bars = [18, 30, 24, 88, 40, 28, 52, 34, 96, 46, 30, 22, 62, 38, 92, 50, 26, 36, 58, 100, 42, 28, 20, 14];
const beats = new Set([3, 8, 14, 19]);
const storyScenes = ["reception", "wedding", "sangeet", "haldi"];

export function WhyExora({
  why,
  deliveryTime,
}: {
  why: SiteData["why"];
  deliveryTime: string;
}) {
  const { vertical, story, music, delivery, heading } = why;
  const verticalImage = vertical.imageUrl || "/scenes/engagement.svg";

  return (
    <section aria-label="Why Exora" className="on-ivory bg-ivory pb-[clamp(2.5rem,4vw,3.5rem)] text-navy">
      <div className="wrap">
        <Heading text={heading} tone="ivory" className="max-w-[15ch]" />

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
          <Tile title={vertical.title} text={vertical.text} className="bg-navy text-ivory md:row-span-2 lg:col-span-2">
            {/* The wide frame others crop from, and the tall one we shoot. */}
            <div aria-hidden="true" className="relative mx-auto grid w-full flex-1 place-items-center py-2">
              <div className="absolute aspect-video w-full border border-dashed border-ivory/40" />
              <div className="relative aspect-[9/16] w-[56%] max-w-48 overflow-hidden rounded-xl border-2 border-gold lg:w-[68%] lg:max-w-60">
                <Image src={verticalImage} alt="" fill unoptimized className="object-cover" />
              </div>
            </div>
          </Tile>

          <Tile title={story.title} text={story.text} className="border border-gold-deep/35 lg:col-span-4">
            <ol className="relative grid grid-cols-4 gap-2.5 sm:gap-4">
              {story.beats.map((beat, index) => {
                const customImg = story.images?.[index];
                const src = customImg || `/scenes/${storyScenes[index % storyScenes.length]}.svg`;
                return (
                  <li key={`${beat}-${index}`}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                      <Image src={src} alt="" fill unoptimized className="object-cover" />
                    </div>
                    <p className="mt-2 font-serif text-[0.95rem] text-gold-deep italic sm:text-lg">{beat}</p>
                  </li>
                );
              })}
            </ol>
          </Tile>

          <Tile title={music.title} text={music.text} className="bg-gold text-navy lg:col-span-2">
            <div aria-hidden="true" className="flex h-32 items-end gap-[3px] md:gap-1.5">
              {bars.map((height, index) => (
                <span
                  key={index}
                  style={{ height: `${height}%` }}
                  className={cn("flex-1 rounded-full", beats.has(index) ? "bg-navy" : "bg-navy/30")}
                />
              ))}
            </div>
          </Tile>

          <article className="flex flex-col justify-between gap-8 rounded-3xl border border-gold-deep/35 p-7 md:col-span-2 md:p-9">
            <h3 className="text-title">
              {delivery.title}{" "}
              <span className="mt-3 block text-[clamp(2.2rem,1.6rem+1.6vw,3.2rem)] leading-tight text-gold-deep italic">
                {deliveryTime}
              </span>
            </h3>
            <p className="max-w-[44ch] opacity-85">{delivery.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
