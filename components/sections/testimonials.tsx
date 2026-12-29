import { Quote } from "lucide-react";
import { Heading } from "@/components/motion/heading";
import { externalLink } from "@/lib/links";
import type { Testimonial } from "@/lib/site-types";
import { isPlaceholder } from "@/lib/utils";

/**
 * Editorial couple stories + compact trust bar between Reels and How It Works.
 * Hidden automatically if all testimonials are switched off in /role/admin.
 */
export function Testimonials({
  testimonials,
  deliveryTime,
  city,
  instagram,
}: {
  testimonials: Testimonial[];
  deliveryTime: string;
  city: string;
  instagram: { handle: string; url: string };
}) {
  const igHref = externalLink(instagram.url);
  const showCity = city && !isPlaceholder(city);
  const showDelivery = deliveryTime && !isPlaceholder(deliveryTime);

  if (testimonials.length === 0) return null;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-y pt-[clamp(2.5rem,5vw,4rem)] pb-[clamp(3.5rem,7vw,6rem)]"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-gold/20 pt-12">
          <div id="reviews-heading">
            <Heading text="Words from *couples*" className="max-w-[14ch]" />
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
            {showDelivery && (
              <div>
                <dt className="text-[11px] tracking-[0.18em] text-ivory/55 uppercase">Delivery</dt>
                <dd className="mt-1 font-serif text-xl text-gold">{deliveryTime}</dd>
              </div>
            )}
            {showCity && (
              <div>
                <dt className="text-[11px] tracking-[0.18em] text-ivory/55 uppercase">Based in</dt>
                <dd className="mt-1 font-serif text-xl text-ivory">{city}</dd>
              </div>
            )}
            {instagram.handle && !isPlaceholder(instagram.handle) && (
              <div>
                <dt className="text-[11px] tracking-[0.18em] text-ivory/55 uppercase">Instagram</dt>
                <dd className="mt-1 font-serif text-xl text-ivory">
                  {igHref ? (
                    <a
                      href={igHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-gold"
                    >
                      {instagram.handle}
                    </a>
                  ) : (
                    instagram.handle
                  )}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3 md:gap-6">
          {testimonials.map((item) => (
            <li
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-gold/25 bg-navy-raised/60 p-6 transition-colors duration-500 hover:border-gold/50 sm:p-8"
            >
              <div>
                <Quote aria-hidden="true" className="size-5 text-gold/75" />
                <blockquote className="mt-4 font-serif text-lg leading-relaxed text-ivory/95">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>
              <footer className="mt-6 border-t border-gold/15 pt-4">
                <p className="font-medium text-ivory">{item.author}</p>
                <p className="mt-0.5 text-xs tracking-wide text-gold/90">
                  {[item.occasion, item.city].filter(Boolean).join(" · ")}
                </p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
