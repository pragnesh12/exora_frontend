import { Suspense } from "react";
import { CursorTrail } from "@/components/motion/cursor-trail";
import { MotionProvider } from "@/components/motion/motion-provider";
import { RingTransition } from "@/components/motion/ring-transition";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Intro } from "@/components/sections/intro";
import { Navbar } from "@/components/sections/navbar";
import { OccasionMarquee } from "@/components/sections/occasion-marquee";
import { Packages } from "@/components/sections/packages";
import { ReelShowcase } from "@/components/sections/reel-showcase";
import { Vision } from "@/components/sections/vision";
import { WhatsAppFloat } from "@/components/sections/whatsapp-float";
import { WhyExora } from "@/components/sections/why-exora";
import { site } from "@/content/site";
import { getAssets } from "@/lib/assets";
import { siteUrl } from "@/lib/links";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  description: site.seo.description,
  url: siteUrl(),
  image: `${siteUrl()}/opengraph-image.png`,
  telephone: site.whatsapp,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "IN",
  },
  areaServed: site.city,
  sameAs: [site.instagram.url, site.facebook.url],
  makesOffer: site.services
    .filter((service) => service.status === "available")
    .map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
      },
    })),
};

export default function Page() {
  const { logoForDark, logoAnimation, reels } = getAssets();

  return (
    <MotionProvider>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[90] -translate-y-24 rounded-full bg-gold px-5 py-3 font-medium text-navy focus:translate-y-0"
      >
        Skip to content
      </a>
      <Intro />
      <SmoothScroll />
      <CursorTrail />
      <Navbar logo={logoForDark} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero reels={reels} logoAnimation={logoAnimation} />
        {/* Each boundary lets React wake these sections up one at a time. */}
        <Suspense>
          <OccasionMarquee />
          <ReelShowcase reels={reels} />
        </Suspense>
        <Suspense>
          <RingTransition to="ivory" />
          <HowItWorks />
          <WhyExora />
        </Suspense>
        <Suspense>
          <RingTransition to="navy" />
          <Packages />
          <Vision />
        </Suspense>
        <Suspense>
          <RingTransition to="ivory" />
          <Faq />
        </Suspense>
        <Suspense>
          <RingTransition to="navy" />
          <FinalCta />
        </Suspense>
        <WhatsAppFloat />
      </main>
      <Footer logo={logoForDark} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </MotionProvider>
  );
}
