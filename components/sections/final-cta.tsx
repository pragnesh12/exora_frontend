import { Heading } from "@/components/motion/heading";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section id="book" className="section-y pt-[clamp(3rem,6vw,5rem)]">
      <div className="wrap grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Heading text={site.form.heading} className="max-w-[8ch] text-[clamp(2.8rem,1.6rem+4.8vw,6rem)] leading-[1.04]" />
          <p className="mt-6 max-w-[38ch] text-lg text-ivory/85">{site.form.intro}</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
