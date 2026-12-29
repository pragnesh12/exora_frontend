"use client";

import { m } from "motion/react";
import { useState, type BaseSyntheticEvent } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { RingChain } from "@/components/brand/rings";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/field";
import { site } from "@/content/site";
import { enquiryMessage, today, type Enquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/links";
import { isPlaceholder } from "@/lib/utils";

const loadSchema = () => import("@/lib/enquiry-schema");
const resolver: Resolver<Enquiry> = async (...args) =>
  (await loadSchema()).enquiryResolver(...args);

const loadConfetti = () => import("canvas-confetti").then((module) => module.default);

async function goldBurst(origin: { x: number; y: number }) {
  const confetti = await loadConfetti();
  confetti({
    particleCount: 55,
    spread: 75,
    startVelocity: 32,
    gravity: 0.8,
    scalar: 0.8,
    ticks: 160,
    origin,
    shapes: ["star", "circle"],
    colors: ["#C9A45C", "#E3C584", "#F7F2E8"],
    zIndex: 90,
    disableForReducedMotion: true,
  });
}

export function EnquiryForm() {
  const [link, setLink] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      occasion: "",
      date: "",
      city: isPlaceholder(site.city) ? "" : site.city,
    },
  });

  function field(name: keyof Enquiry) {
    return {
      id: name,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? `${name}-error` : undefined,
      ...register(name),
    } as const;
  }

  function onSubmit(enquiry: Enquiry, event?: BaseSyntheticEvent) {
    const url = whatsappLink(enquiryMessage(enquiry));
    const box = (event?.target as HTMLElement | undefined)?.getBoundingClientRect();
    setLink(url);
    goldBurst({
      x: box ? (box.left + box.width / 2) / window.innerWidth : 0.5,
      y: box ? Math.min(0.9, (box.top + box.height / 2) / window.innerHeight) : 0.6,
    }).catch(() => {});

    // A short beat so the burst is seen. If the browser blocks the new tab,
    // the panel below still offers the same link as a button.
    window.setTimeout(() => {
      const opened = window.open(url, "_blank");
      if (opened) opened.opener = null;
    }, 650);
  }

  return (
    <div
      className="grid min-h-[28rem] items-center rounded-3xl border border-gold/45 bg-navy-raised/60 p-6 sm:p-9"
      onFocus={() => {
        void loadSchema();
        void loadConfetti();
      }}
    >
      {link ? (
        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="py-6 text-center"
        >
          <RingChain className="mx-auto h-14 text-gold" />
          <h3 tabIndex={-1} ref={(node) => node?.focus({ preventScroll: true })} className="mt-6 text-3xl outline-none">
            {site.form.successTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-[40ch] text-ivory/85">{site.form.successText}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {site.form.successCta}
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={() => setLink(null)}>
              {site.form.again}
            </Button>
          </div>
        </m.div>
      ) : (
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Your name" error={errors.name?.message}>
            <Input autoComplete="name" {...field("name")} />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone?.message}>
            <Input type="tel" inputMode="tel" autoComplete="tel" {...field("phone")} />
          </Field>
          <Field id="occasion" label="Function" error={errors.occasion?.message}>
            <Select {...field("occasion")}>
              <option value="">Choose one</option>
              {site.occasions.map((name) => (
                <option key={name}>{name}</option>
              ))}
              <option>More than one function</option>
              <option>Something else</option>
            </Select>
          </Field>
          <Field id="date" label="Date" error={errors.date?.message}>
            <Input
              type="date"
              className="[color-scheme:dark]"
              onFocus={(event) => {
                event.currentTarget.min = today();
              }}
              {...field("date")}
            />
          </Field>
          <Field id="city" label="City" error={errors.city?.message} className="sm:col-span-2">
            <Input autoComplete="address-level2" {...field("city")} />
          </Field>
          <Magnetic className="mt-2 sm:col-span-2">
            <Button type="submit" disabled={isSubmitting} className="w-full min-h-14">
              <WhatsAppIcon />
              {site.form.submit}
            </Button>
          </Magnetic>
        </form>
      )}
    </div>
  );
}
