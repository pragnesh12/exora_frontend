"use client";

import { RingChain } from "@/components/brand/rings";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { Spark } from "@/components/brand/spark";
import { Heading } from "@/components/motion/heading";
import { Button } from "@/components/ui/button";
import type { Package } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import type { SiteData } from "@/lib/site-types";

/**
 * Packages styled as invitation cards. One, two or three rings show the scale.
 * Selecting a package scrolls to #book and pre-fills the enquiry form so every
 * lead is captured in Supabase before opening WhatsApp.
 */
export function Packages({
  section,
  packages,
  whatsapp,
}: {
  section: SiteData["packagesSection"];
  packages: Package[];
  whatsapp: string;
}) {
  function selectPackage(pkgName: string) {
    window.dispatchEvent(
      new CustomEvent("exora:select-package", { detail: { name: pkgName } }),
    );
  }

  return (
    <section id="packages" className="section-y pt-[clamp(3rem,6vw,5rem)]">
      <div className="wrap">
        <div className="mx-auto text-center">
          <Heading text={section.heading} className="mx-auto max-w-[16ch]" />
          <p className="mx-auto mt-5 max-w-[44ch] text-lg text-ivory/80">{section.intro}</p>
        </div>

        <ul className="on-ivory mx-auto mt-12 grid max-w-md items-stretch gap-7 md:mt-16 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {packages.map((item, index) => {
            const featured = packages.length === 3 && index === 1;
            return (
              <li
                key={item.id}
                className={`group arch relative flex flex-col bg-ivory px-7 pt-20 pb-8 text-center text-navy transition-all duration-700 ease-luxe [--ring-gap:var(--color-ivory)] hover:-translate-y-2 md:px-9 ${
                  featured
                    ? "ring-2 ring-gold shadow-[0_32px_80px_-24px_rgb(201_164_92/0.45)] lg:-translate-y-2"
                    : "shadow-[0_24px_60px_-28px_rgb(0_0_0/0.55)]"
                }`}
              >
                <span aria-hidden="true" className="arch pointer-events-none absolute inset-2.5 border border-gold-deep/45" />
                {featured && (
                  <span className="absolute top-8 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-navy uppercase whitespace-nowrap">
                    Most popular
                  </span>
                )}
                <RingChain count={Math.min(index + 1, 3)} className="mx-auto h-11 text-gold-deep" />
                <h3 className="mt-6 text-3xl">{item.name}</h3>
                <p className="mx-auto mt-2 max-w-[26ch] text-navy/85">{item.summary}</p>
                <p className="mt-7 font-serif text-4xl text-gold-deep">{item.price}</p>
                <ul className="mx-auto mt-7 mb-9 space-y-3">
                  {item.inclusions.map((inclusion, inclusionIndex) => (
                    <li key={inclusionIndex} className="flex items-start gap-3 text-left">
                      <Spark className="mt-1.5 size-3.5 text-gold-deep" />
                      {inclusion}
                    </li>
                  ))}
                </ul>
                <Button asChild variant="navy" className="relative mt-auto w-full px-4">
                  <a href="#book" onClick={() => selectPackage(item.name)}>
                    {item.cta}
                  </a>
                </Button>
              </li>
            );
          })}
        </ul>

        <p className="mx-auto mt-10 max-w-[48ch] text-center text-sm text-ivory/75">
          Need a custom multi-day quote?{" "}
          <a
            href={whatsappLink(
              "Hi Exora Events, I would like a custom quote for my wedding functions.",
              whatsapp,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-gold underline decoration-gold/50 underline-offset-4 transition-colors hover:text-[#e2c280]"
          >
            <WhatsAppIcon className="size-3.5" />
            Tell us on WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
