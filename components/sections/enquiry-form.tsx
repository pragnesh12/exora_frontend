"use client";

import { m } from "motion/react";
import { useState, type BaseSyntheticEvent } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { BrandMark } from "@/components/brand/rings";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { enquiryMessage, today, type Enquiry } from "@/lib/enquiry";
import { whatsappLink } from "@/lib/links";
import type { SiteData } from "@/lib/site-types";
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

export function EnquiryForm({
  brandName,
  form,
  occasions,
  defaultCity,
  whatsapp,
}: {
  brandName: string;
  form: SiteData["form"];
  occasions: string[];
  defaultCity: string;
  whatsapp: string;
}) {
  const [link, setLink] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState<boolean | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Enquiry>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      occasion: "",
      date: "",
      city: isPlaceholder(defaultCity) ? "" : defaultCity,
      notes: "",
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

  async function onSubmit(enquiry: Enquiry, event?: BaseSyntheticEvent) {
    const url = whatsappLink(enquiryMessage(enquiry, brandName), whatsapp);
    const box = (event?.target as HTMLElement | undefined)?.getBoundingClientRect();

    // Save the enquiry to Supabase first (never blocks WhatsApp if offline/unconfigured).
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      const result = (await response.json().catch(() => null)) as { saved?: boolean } | null;
      setSavedToDb(Boolean(response.ok && result?.saved));
    } catch {
      setSavedToDb(false);
    }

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
      className="grid min-h-[28rem] items-center rounded-3xl border border-gold/40 bg-navy-raised/70 p-6 shadow-[0_32px_90px_-36px_rgb(0_0_0/0.75)] backdrop-blur-sm sm:p-9"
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
          <BrandMark idPrefix="enquiry-success-mark" className="mx-auto h-16 w-auto" />
          <h3 tabIndex={-1} ref={(node) => node?.focus({ preventScroll: true })} className="mt-6 text-3xl outline-none">
            {form.successTitle}
          </h3>
          <p className="mx-auto mt-3 max-w-[40ch] text-ivory/85">{form.successText}</p>
          {savedToDb && (
            <p className="mt-3 text-sm text-gold">We have saved your enquiry too.</p>
          )}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <a href={link} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                {form.successCta}
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setLink(null);
                setSavedToDb(null);
              }}
            >
              {form.again}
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
          <Field id="email" label="Email (optional)" error={errors.email?.message} className="sm:col-span-2">
            <Input type="email" inputMode="email" autoComplete="email" {...field("email")} />
          </Field>
          <Field id="occasion" label="Function" error={errors.occasion?.message}>
            <Select {...field("occasion")}>
              <option value="">Choose one</option>
              {occasions.map((name) => (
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
          <Field id="notes" label="Anything else to know? (optional)" error={errors.notes?.message} className="sm:col-span-2">
            <Textarea rows={3} placeholder="Venue, song ideas, or number of events..." {...field("notes")} />
          </Field>
          <Magnetic className="mt-2 sm:col-span-2">
            <Button type="submit" disabled={isSubmitting} className="w-full min-h-14">
              <WhatsAppIcon />
              {isSubmitting ? "Saving enquiry..." : form.submit}
            </Button>
          </Magnetic>
        </form>
      )}
    </div>
  );
}
