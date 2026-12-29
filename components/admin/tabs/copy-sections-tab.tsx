"use client";

import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { AdminButton, AdminCard, AdminField, AdminInput, AdminTextarea } from "@/components/admin/admin-ui";
import { MediaUploader } from "@/components/admin/media-uploader";
import type { SiteSettingsRow } from "@/lib/admin-types";
import type { HowStep } from "@/lib/site-types";

export function CopySectionsTab({
  settings,
  onSave,
  saving,
  onError,
}: {
  settings: SiteSettingsRow;
  onSave: (patch: Partial<SiteSettingsRow>) => Promise<void>;
  saving: boolean;
  onError: (msg: string) => void;
}) {
  const [heroHeadline, setHeroHeadline] = useState((settings.hero_headline ?? []).join("\n"));
  const [heroSubline, setHeroSubline] = useState(settings.hero_subline);
  const [heroPrimaryCta, setHeroPrimaryCta] = useState(settings.hero_primary_cta);
  const [heroSecondaryCta, setHeroSecondaryCta] = useState(settings.hero_secondary_cta);
  const [occasions, setOccasions] = useState((settings.occasions ?? []).join(", "));

  const [reelsHeading, setReelsHeading] = useState(settings.reels_heading);
  const [reelsIntro, setReelsIntro] = useState(settings.reels_intro);
  const [reelsPlaceholderNote, setReelsPlaceholderNote] = useState(settings.reels_placeholder_note);

  const [howHeading, setHowHeading] = useState(settings.how_heading);
  const [howSteps, setHowSteps] = useState<HowStep[]>(settings.how_steps ?? []);

  const [whyHeading, setWhyHeading] = useState(settings.why_heading);
  const [whyVertical, setWhyVertical] = useState({
    title: settings.why_vertical?.title ?? "",
    text: settings.why_vertical?.text ?? "",
    image_url: settings.why_vertical?.image_url ?? "",
  });
  const [whyStory, setWhyStory] = useState({
    title: settings.why_story?.title ?? "",
    text: settings.why_story?.text ?? "",
    beats: (settings.why_story?.beats ?? []).join(", "),
  });
  const [whyMusic, setWhyMusic] = useState({
    title: settings.why_music?.title ?? "",
    text: settings.why_music?.text ?? "",
  });
  const [whyDelivery, setWhyDelivery] = useState({
    title: settings.why_delivery?.title ?? "",
    text: settings.why_delivery?.text ?? "",
  });

  const [packagesHeading, setPackagesHeading] = useState(settings.packages_heading);
  const [packagesIntro, setPackagesIntro] = useState(settings.packages_intro);

  const [visionHeading, setVisionHeading] = useState(settings.vision_heading);
  const [visionIntro, setVisionIntro] = useState(settings.vision_intro);
  const [visionAvailableLabel, setVisionAvailableLabel] = useState(settings.vision_available_label);
  const [visionComingSoonLabel, setVisionComingSoonLabel] = useState(settings.vision_coming_soon_label);

  const [faqHeading, setFaqHeading] = useState(settings.faq_heading);
  const [faqIntro, setFaqIntro] = useState(settings.faq_intro);
  const [faqCta, setFaqCta] = useState(settings.faq_cta);
  const [faqReviewLabel, setFaqReviewLabel] = useState(settings.faq_review_label);

  const [formHeading, setFormHeading] = useState(settings.form_heading);
  const [formIntro, setFormIntro] = useState(settings.form_intro);
  const [formSubmit, setFormSubmit] = useState(settings.form_submit);
  const [formSuccessTitle, setFormSuccessTitle] = useState(settings.form_success_title);
  const [formSuccessText, setFormSuccessText] = useState(settings.form_success_text);
  const [formSuccessCta, setFormSuccessCta] = useState(settings.form_success_cta);
  const [formAgain, setFormAgain] = useState(settings.form_again);

  async function save() {
    await onSave({
      hero_headline: heroHeadline
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      hero_subline: heroSubline,
      hero_primary_cta: heroPrimaryCta,
      hero_secondary_cta: heroSecondaryCta,
      occasions: occasions
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      reels_heading: reelsHeading,
      reels_intro: reelsIntro,
      reels_placeholder_note: reelsPlaceholderNote,
      how_heading: howHeading,
      how_steps: howSteps,
      why_heading: whyHeading,
      why_vertical: {
        title: whyVertical.title,
        text: whyVertical.text,
        image_url: whyVertical.image_url.trim() || null,
      },
      why_story: {
        title: whyStory.title,
        text: whyStory.text,
        beats: whyStory.beats
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      },
      why_music: whyMusic,
      why_delivery: whyDelivery,
      packages_heading: packagesHeading,
      packages_intro: packagesIntro,
      vision_heading: visionHeading,
      vision_intro: visionIntro,
      vision_available_label: visionAvailableLabel,
      vision_coming_soon_label: visionComingSoonLabel,
      faq_heading: faqHeading,
      faq_intro: faqIntro,
      faq_cta: faqCta,
      faq_review_label: faqReviewLabel,
      form_heading: formHeading,
      form_intro: formIntro,
      form_submit: formSubmit,
      form_success_title: formSuccessTitle,
      form_success_text: formSuccessText,
      form_success_cta: formSuccessCta,
      form_again: formAgain,
    });
  }

  return (
    <div className="space-y-6">
      <AdminCard
        title="Hero & Occasions"
        description="Wrap any word in *asterisks* to style it in italic gold."
        actions={
          <AdminButton onClick={save} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save all copy
          </AdminButton>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField
            label="Hero Headline (one line per row)"
            className="md:col-span-2"
            hint="Example: line 1: Your moments, — line 2: *reel* ready."
          >
            <AdminTextarea
              rows={2}
              value={heroHeadline}
              onChange={(e) => setHeroHeadline(e.target.value)}
            />
          </AdminField>
          <AdminField label="Hero Subline" className="md:col-span-2">
            <AdminInput value={heroSubline} onChange={(e) => setHeroSubline(e.target.value)} />
          </AdminField>
          <AdminField label="Primary Button">
            <AdminInput
              value={heroPrimaryCta}
              onChange={(e) => setHeroPrimaryCta(e.target.value)}
            />
          </AdminField>
          <AdminField label="Secondary Button">
            <AdminInput
              value={heroSecondaryCta}
              onChange={(e) => setHeroSecondaryCta(e.target.value)}
            />
          </AdminField>
          <AdminField
            label="Occasions (comma separated)"
            className="md:col-span-2"
            hint="Shown in the moving marquee and the booking form dropdown."
          >
            <AdminInput value={occasions} onChange={(e) => setOccasions(e.target.value)} />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard title="Reels Section Copy">
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Heading">
            <AdminInput value={reelsHeading} onChange={(e) => setReelsHeading(e.target.value)} />
          </AdminField>
          <AdminField label="Placeholder Note (when video URL is empty)">
            <AdminInput
              value={reelsPlaceholderNote}
              onChange={(e) => setReelsPlaceholderNote(e.target.value)}
            />
          </AdminField>
          <AdminField label="Intro" className="md:col-span-2">
            <AdminTextarea
              rows={2}
              value={reelsIntro}
              onChange={(e) => setReelsIntro(e.target.value)}
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="How It Works"
        actions={
          <AdminButton
            variant="outline"
            size="sm"
            onClick={() =>
              setHowSteps((prev) => [...prev, { id: "book", title: "", text: "" }])
            }
          >
            <Plus className="size-3.5" />
            Add step
          </AdminButton>
        }
      >
        <div className="space-y-4">
          <AdminField label="Section Heading">
            <AdminInput value={howHeading} onChange={(e) => setHowHeading(e.target.value)} />
          </AdminField>
          {howSteps.map((step, idx) => (
            <div
              key={idx}
              className="grid gap-3 rounded-xl border border-gold/20 bg-navy/45 p-3.5 md:grid-cols-[10rem_1fr_auto]"
            >
              <AdminInput
                placeholder="Step title"
                value={step.title}
                onChange={(e) =>
                  setHowSteps((prev) =>
                    prev.map((row, i) => (i === idx ? { ...row, title: e.target.value } : row)),
                  )
                }
              />
              <AdminInput
                placeholder="Step description"
                value={step.text}
                onChange={(e) =>
                  setHowSteps((prev) =>
                    prev.map((row, i) => (i === idx ? { ...row, text: e.target.value } : row)),
                  )
                }
              />
              <AdminButton
                variant="danger"
                size="sm"
                onClick={() => setHowSteps((prev) => prev.filter((_, i) => i !== idx))}
                aria-label="Remove step"
              >
                <Trash2 className="size-3.5" />
              </AdminButton>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Why Exora Section">
        <div className="space-y-5">
          <AdminField label="Section Heading">
            <AdminInput value={whyHeading} onChange={(e) => setWhyHeading(e.target.value)} />
          </AdminField>
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Vertical Card Title">
              <AdminInput
                value={whyVertical.title}
                onChange={(e) => setWhyVertical((p) => ({ ...p, title: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Vertical Card Text">
              <AdminInput
                value={whyVertical.text}
                onChange={(e) => setWhyVertical((p) => ({ ...p, text: e.target.value }))}
              />
            </AdminField>
            <div className="md:col-span-2">
              <MediaUploader
                label="Vertical Card Image (optional override)"
                value={whyVertical.image_url}
                onChange={(v) => setWhyVertical((p) => ({ ...p, image_url: v }))}
                folder="posters"
                kind="image"
                onError={onError}
              />
            </div>
            <AdminField label="Story Card Title">
              <AdminInput
                value={whyStory.title}
                onChange={(e) => setWhyStory((p) => ({ ...p, title: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Story Beats (comma separated)">
              <AdminInput
                value={whyStory.beats}
                onChange={(e) => setWhyStory((p) => ({ ...p, beats: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Story Card Text" className="md:col-span-2">
              <AdminInput
                value={whyStory.text}
                onChange={(e) => setWhyStory((p) => ({ ...p, text: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Music Card Title">
              <AdminInput
                value={whyMusic.title}
                onChange={(e) => setWhyMusic((p) => ({ ...p, title: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Music Card Text">
              <AdminInput
                value={whyMusic.text}
                onChange={(e) => setWhyMusic((p) => ({ ...p, text: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Delivery Card Title">
              <AdminInput
                value={whyDelivery.title}
                onChange={(e) => setWhyDelivery((p) => ({ ...p, title: e.target.value }))}
              />
            </AdminField>
            <AdminField label="Delivery Card Text">
              <AdminInput
                value={whyDelivery.text}
                onChange={(e) => setWhyDelivery((p) => ({ ...p, text: e.target.value }))}
              />
            </AdminField>
          </div>
        </div>
      </AdminCard>

      <AdminCard title="Packages, Vision & FAQ Headers">
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Packages Heading">
            <AdminInput
              value={packagesHeading}
              onChange={(e) => setPackagesHeading(e.target.value)}
            />
          </AdminField>
          <AdminField label="Packages Intro">
            <AdminInput value={packagesIntro} onChange={(e) => setPackagesIntro(e.target.value)} />
          </AdminField>
          <AdminField label="Vision Heading">
            <AdminInput value={visionHeading} onChange={(e) => setVisionHeading(e.target.value)} />
          </AdminField>
          <AdminField label="Vision Intro">
            <AdminInput value={visionIntro} onChange={(e) => setVisionIntro(e.target.value)} />
          </AdminField>
          <AdminField label="Available Label">
            <AdminInput
              value={visionAvailableLabel}
              onChange={(e) => setVisionAvailableLabel(e.target.value)}
            />
          </AdminField>
          <AdminField label="Coming Soon Label">
            <AdminInput
              value={visionComingSoonLabel}
              onChange={(e) => setVisionComingSoonLabel(e.target.value)}
            />
          </AdminField>
          <AdminField label="FAQ Heading">
            <AdminInput value={faqHeading} onChange={(e) => setFaqHeading(e.target.value)} />
          </AdminField>
          <AdminField label="FAQ Intro">
            <AdminInput value={faqIntro} onChange={(e) => setFaqIntro(e.target.value)} />
          </AdminField>
          <AdminField label="FAQ Button">
            <AdminInput value={faqCta} onChange={(e) => setFaqCta(e.target.value)} />
          </AdminField>
          <AdminField label="Draft Answer Badge">
            <AdminInput
              value={faqReviewLabel}
              onChange={(e) => setFaqReviewLabel(e.target.value)}
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="Booking Form Copy"
        actions={
          <AdminButton onClick={save} disabled={saving} size="sm">
            {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
            Save all copy
          </AdminButton>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Form Heading">
            <AdminInput value={formHeading} onChange={(e) => setFormHeading(e.target.value)} />
          </AdminField>
          <AdminField label="Submit Button Label">
            <AdminInput value={formSubmit} onChange={(e) => setFormSubmit(e.target.value)} />
          </AdminField>
          <AdminField label="Form Intro" className="md:col-span-2">
            <AdminInput value={formIntro} onChange={(e) => setFormIntro(e.target.value)} />
          </AdminField>
          <AdminField label="Success Title">
            <AdminInput
              value={formSuccessTitle}
              onChange={(e) => setFormSuccessTitle(e.target.value)}
            />
          </AdminField>
          <AdminField label="Success Button">
            <AdminInput
              value={formSuccessCta}
              onChange={(e) => setFormSuccessCta(e.target.value)}
            />
          </AdminField>
          <AdminField label="Success Description" className="md:col-span-2">
            <AdminTextarea
              rows={2}
              value={formSuccessText}
              onChange={(e) => setFormSuccessText(e.target.value)}
            />
          </AdminField>
          <AdminField label="Reset / Edit Details Button">
            <AdminInput value={formAgain} onChange={(e) => setFormAgain(e.target.value)} />
          </AdminField>
        </div>
      </AdminCard>
    </div>
  );
}
