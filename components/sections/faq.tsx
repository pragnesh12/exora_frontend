import { WhatsAppIcon } from "@/components/brand/social-icons";
import { Heading } from "@/components/motion/heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import type { Faq as FaqItem } from "@/content/site";
import { whatsappLink } from "@/lib/links";
import type { SiteData } from "@/lib/site-types";

export function Faq({
  section,
  faqs,
  deliveryTime,
  city,
  whatsapp,
  whatsappMessage,
}: {
  section: SiteData["faqSection"];
  faqs: FaqItem[];
  deliveryTime: string;
  city: string;
  whatsapp: string;
  whatsappMessage: string;
}) {
  const { heading, intro, cta, reviewLabel } = section;
  const fill = (text: string) =>
    text.replaceAll("[DELIVERY TIME]", deliveryTime).replaceAll("[CITY]", city);

  return (
    <section id="faq" className="on-ivory section-y bg-ivory pt-[clamp(3rem,6vw,5rem)] pb-[clamp(2.5rem,4vw,3.5rem)] text-navy">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
        <div className="self-start lg:sticky lg:top-32">
          <Heading text={heading} tone="ivory" className="max-w-[8ch]" />
          <p className="mt-5 max-w-[34ch] text-lg text-navy/85">{intro}</p>
          <Button asChild variant="navy" className="mt-7">
            <a href={whatsappLink(whatsappMessage, whatsapp)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {cta}
            </a>
          </Button>
        </div>

        <Accordion type="single" collapsible className="border-t border-gold-deep/30">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[62ch] text-lg text-navy/90">{fill(faq.answer)}</p>
                {faq.needsReview && (
                  <p className="mt-4 inline-block rounded-md border border-dashed border-gold-deep px-3 py-1 text-sm text-gold-deep">
                    {reviewLabel}
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
