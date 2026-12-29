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
import { Testimonials } from "@/components/sections/testimonials";
import { Vision } from "@/components/sections/vision";
import { WhatsAppFloat } from "@/components/sections/whatsapp-float";
import { WhyExora } from "@/components/sections/why-exora";
import { externalLink, siteUrl } from "@/lib/links";
import { getSiteData } from "@/lib/site-data";
import { isPlaceholder } from "@/lib/utils";

export const revalidate = 60;

export default async function Page() {
  const data = await getSiteData();
  const baseUrl = siteUrl(data.url);
  const sameAs = [
    externalLink(data.instagram.url),
    externalLink(data.facebook.url),
    externalLink(data.youtube.url),
    ...data.socialLinks.map((item) => externalLink(item.url)),
  ].filter((url): url is string => Boolean(url));

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: data.name,
    description: data.seo.description,
    url: baseUrl,
    image: data.ogImageUrl ?? `${baseUrl}/opengraph-image.png`,
    telephone: isPlaceholder(data.phone || data.whatsapp) ? undefined : (data.phone || data.whatsapp),
    email: !data.email || isPlaceholder(data.email) ? undefined : data.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: data.city,
      addressCountry: "IN",
    },
    areaServed: data.city,
    sameAs,
    makesOffer: data.services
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
      <Navbar
        logo={data.logoForDark}
        name={data.name}
        nav={data.nav}
        navCta={data.navCta}
        whatsapp={data.whatsapp}
        whatsappMessage={data.whatsappMessage}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          hero={data.hero}
          reels={data.reels}
          heroMedia={data.heroMedia}
          city={data.city}
          whatsapp={data.whatsapp}
          whatsappMessage={data.whatsappMessage}
        />
        {/* Each boundary lets React wake these sections up one at a time. */}
        <Suspense>
          <OccasionMarquee occasions={data.occasions} />
          <ReelShowcase reels={data.reels} section={data.reelsSection} />
          <Testimonials
            testimonials={data.testimonials}
            deliveryTime={data.deliveryTime}
            city={data.city}
            instagram={data.instagram}
          />
        </Suspense>
        <Suspense>
          <RingTransition to="ivory" />
          <HowItWorks how={data.how} deliveryTime={data.deliveryTime} />
          <WhyExora why={data.why} deliveryTime={data.deliveryTime} />
        </Suspense>
        <Suspense>
          <RingTransition to="navy" />
          <Packages
            section={data.packagesSection}
            packages={data.packages}
            whatsapp={data.whatsapp}
          />
          <Vision vision={data.vision} services={data.services} />
        </Suspense>
        <Suspense>
          <RingTransition to="ivory" />
          <Faq
            section={data.faqSection}
            faqs={data.faqs}
            deliveryTime={data.deliveryTime}
            city={data.city}
            whatsapp={data.whatsapp}
            whatsappMessage={data.whatsappMessage}
          />
        </Suspense>
        <Suspense>
          <RingTransition to="navy" />
          <FinalCta
            brandName={data.name}
            form={data.form}
            occasions={data.occasions}
            city={data.city}
            whatsapp={data.whatsapp}
          />
        </Suspense>
        <WhatsAppFloat whatsapp={data.whatsapp} whatsappMessage={data.whatsappMessage} />
      </main>
      <Footer
        logo={data.logoForDark}
        name={data.name}
        line={data.footer.line}
        city={data.city}
        email={data.email}
        phone={data.phone}
        whatsapp={data.whatsapp}
        whatsappMessage={data.whatsappMessage}
        instagram={data.instagram}
        facebook={data.facebook}
        youtube={data.youtube}
        socialLinks={data.socialLinks}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </MotionProvider>
  );
}
