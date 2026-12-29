"use client";

import { m } from "motion/react";
import { Fragment } from "react";
import { cn } from "@/lib/utils";

type Word = { text: string; accent: boolean };

/** Splits "Press *play* now" into words, noting which sit between asterisks. */
export function parseAccent(value: string): Word[] {
  return value
    .split(/(\*[^*]+\*[^\s*]*)/)
    .filter(Boolean)
    .flatMap((part) => {
      const accent = part.startsWith("*");
      return part
        .replaceAll("*", "")
        .split(/\s+/)
        .filter(Boolean)
        .map((text) => ({ text, accent }));
    });
}

/** Section heading whose words rise out of a mask the first time it is seen. */
export function Heading({
  text,
  tone = "navy",
  className,
}: {
  text: string;
  /** The background it sits on. Decides which gold is readable. */
  tone?: "navy" | "ivory";
  className?: string;
}) {
  const words = parseAccent(text);

  return (
    <m.h2
      className={cn("text-heading", className)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className="text-mask">
            <m.span
              data-reveal
              className={cn(
                "inline-block",
                word.accent && "italic",
                word.accent && (tone === "navy" ? "text-gold" : "text-gold-deep"),
              )}
              variants={{ hidden: { y: "120%" }, shown: { y: "0%" } }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {word.text}
            </m.span>
          </span>{" "}
        </Fragment>
      ))}
    </m.h2>
  );
}
