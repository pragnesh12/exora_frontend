import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { site, type Faq, type Package, type SceneName, type Service } from "@/content/site";
import type {
  HeroMedia,
  HowStep,
  LogoAsset,
  NavItem,
  ResolvedReel,
  SiteData,
  SocialLink,
  Testimonial,
} from "@/lib/site-types";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const publicDir = path.join(process.cwd(), "public");
const VALID_SCENES = new Set<SceneName>([
  "haldi",
  "mehendi",
  "sangeet",
  "wedding",
  "reception",
  "engagement",
]);

function isExternalUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

function publicFileExists(file: string) {
  const clean = file.replace(/^\/+/, "");
  if (!clean || clean.includes("..")) return false;
  return fs.existsSync(path.join(publicDir, clean));
}

function readLocalLogo(file: string): LogoAsset {
  if (!publicFileExists(file)) return null;
  const header = fs.readFileSync(path.join(publicDir, file)).subarray(0, 24);
  if (header.toString("ascii", 1, 4) !== "PNG") return null;
  return {
    src: `/${file}`,
    width: header.readUInt32BE(16),
    height: header.readUInt32BE(20),
  };
}

/**
 * Resolves a media path from Supabase or content/site.ts:
 * - Full https:// URLs (e.g. Supabase Storage) pass straight through.
 * - Relative /paths are verified against /public so missing files fall back cleanly.
 */
function resolveMediaUrl(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  if (isExternalUrl(trimmed)) return trimmed;
  return publicFileExists(trimmed) ? (trimmed.startsWith("/") ? trimmed : `/${trimmed}`) : null;
}

function resolveLogo(remoteUrl: string | null | undefined, localFile: string): LogoAsset {
  const trimmed = remoteUrl?.trim();
  if (trimmed) {
    if (isExternalUrl(trimmed)) {
      return { src: trimmed, width: null, height: null };
    }
    const clean = trimmed.replace(/^\/+/, "");
    return readLocalLogo(clean) ?? (publicFileExists(clean) ? { src: `/${clean}`, width: null, height: null } : null);
  }
  return readLocalLogo(localFile);
}

function nonEmpty(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : fallback;
}

function stringValue(value: unknown, fallback: string): string {
  return typeof value === "string" ? value.trim() : fallback;
}

function asStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
  return items.length > 0 ? items : fallback;
}

function asNavItems(value: unknown, fallback: NavItem[]): NavItem[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter(
    (item): item is NavItem =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as NavItem).label === "string" &&
      typeof (item as NavItem).href === "string" &&
      (item as NavItem).label.trim().length > 0 &&
      (item as NavItem).href.trim().length > 0,
  );
  return items.length > 0 ? items : fallback;
}

function asSocialLinks(value: unknown): SocialLink[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is SocialLink =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as SocialLink).url === "string" &&
      (item as SocialLink).url.trim().length > 0 &&
      typeof (item as SocialLink).label === "string" &&
      (item as SocialLink).label.trim().length > 0,
  ).map((item) => ({
    platform: typeof item.platform === "string" ? item.platform.trim().toLowerCase() : "link",
    label: item.label.trim(),
    url: item.url.trim(),
  }));
}

function asHowSteps(value: unknown, fallback: HowStep[]): HowStep[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.filter(
    (item): item is HowStep =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as HowStep).id === "string" &&
      typeof (item as HowStep).title === "string" &&
      typeof (item as HowStep).text === "string",
  );
  return items.length > 0 ? items : fallback;
}

function asObject<T extends Record<string, unknown>>(value: unknown, fallback: T): T {
  if (!value || typeof value !== "object" || Array.isArray(value)) return fallback;
  return { ...fallback, ...(value as Partial<T>) };
}

function normalizeScene(value: unknown): SceneName {
  if (typeof value === "string" && VALID_SCENES.has(value as SceneName)) {
    return value as SceneName;
  }
  return "haldi";
}

function resolveHeroMedia(params: {
  heroVideoUrl?: string | null;
  heroVideoPosterUrl?: string | null;
  heroVideoTitle?: string | null;
  heroFeaturedReelId?: string | null;
  logoAnimationUrl: string | null;
  reels: ResolvedReel[];
}): HeroMedia {
  const { heroVideoUrl, heroVideoPosterUrl, heroVideoTitle, heroFeaturedReelId, logoAnimationUrl, reels } = params;

  // 1. Explicit hero video override in site_settings
  const directVideo = resolveMediaUrl(heroVideoUrl);
  if (directVideo) {
    return {
      videoUrl: directVideo,
      posterUrl: resolveMediaUrl(heroVideoPosterUrl),
      title: heroVideoTitle?.trim() || null,
      scene: null,
      isLogoAnimation: false,
    };
  }

  // 2. Reel explicitly chosen via hero_featured_reel_id
  const chosenReel = heroFeaturedReelId
    ? reels.find((item) => item.id === heroFeaturedReelId && item.src)
    : undefined;

  // 3. Reel flagged is_featured_hero = true in reels table
  const flaggedReel = reels.find((item) => item.isFeaturedHero && item.src);

  // 4. First active reel with a video URL
  const firstReelWithVideo = reels.find((item) => item.src);

  const selectedReel = chosenReel ?? flaggedReel ?? firstReelWithVideo;
  if (selectedReel?.src) {
    return {
      videoUrl: selectedReel.src,
      posterUrl: selectedReel.poster,
      title: heroVideoTitle?.trim() || selectedReel.title,
      scene: selectedReel.scene,
      isLogoAnimation: false,
    };
  }

  // 5. Logo animation video (Supabase or local /exora-logo-animation.mp4)
  if (logoAnimationUrl) {
    return {
      videoUrl: logoAnimationUrl,
      posterUrl: resolveMediaUrl(heroVideoPosterUrl),
      title: heroVideoTitle?.trim() || null,
      scene: null,
      isLogoAnimation: true,
    };
  }

  // 6. Fallback: animated illustrated scenes inside HeroPhone
  return {
    videoUrl: null,
    posterUrl: null,
    title: null,
    scene: null,
    isLogoAnimation: false,
  };
}

function buildFallbackSiteData(): SiteData {
  const reels: ResolvedReel[] = site.reels.map((reel, index) => ({
    id: reel.id,
    title: reel.title,
    src: resolveMediaUrl(reel.src),
    poster: resolveMediaUrl(reel.poster),
    scene: reel.scene,
    isFeaturedHero: index === 0,
  }));

  const logoAnimationUrl = resolveMediaUrl("/exora-logo-animation.mp4");

  return {
    name: site.name,
    url: site.url,
    city: site.city,
    email: "",
    phone: "",
    whatsapp: site.whatsapp,
    whatsappMessage: site.whatsappMessage,
    deliveryTime: site.deliveryTime,
    instagram: { ...site.instagram },
    facebook: { ...site.facebook },
    youtube: { label: "YouTube", url: "" },
    socialLinks: [],
    ogImageUrl: null,
    seo: { ...site.seo },
    nav: site.nav.map((item) => ({ ...item })),
    navCta: site.navCta,
    hero: {
      headline: [...site.hero.headline],
      subline: site.hero.subline,
      primaryCta: site.hero.primaryCta,
      secondaryCta: site.hero.secondaryCta,
    },
    occasions: [...site.occasions],
    reelsSection: { ...site.reelsSection },
    reels,
    heroMedia: resolveHeroMedia({ logoAnimationUrl, reels }),
    logoForDark: readLocalLogo("logo-transparent-for-dark-bg.png"),
    logoForLight: readLocalLogo("logo-transparent-for-light-bg.png"),
    how: {
      heading: site.how.heading,
      steps: site.how.steps.map((step) => ({ ...step })),
    },
    why: {
      heading: site.why.heading,
      vertical: { ...site.why.vertical, imageUrl: null },
      story: { ...site.why.story, beats: [...site.why.story.beats] },
      music: { ...site.why.music },
      delivery: { ...site.why.delivery },
    },
    packagesSection: { ...site.packagesSection },
    packages: site.packages.map((pkg) => ({ ...pkg, inclusions: [...pkg.inclusions] })),
    vision: { ...site.vision },
    services: site.services.map((service) => ({ ...service })),
    testimonials: [],
    faqSection: { ...site.faqSection },
    faqs: site.faqs.map((faq) => ({ ...faq })),
    form: { ...site.form },
    footer: { ...site.footer },
    source: "fallback",
  };
}

/**
 * Loads live site content, videos, contact details, social links, packages,
 * services, and FAQs from Supabase. Falls back seamlessly to content/site.ts
 * whenever Supabase is not configured or a request fails.
 */
export const getSiteData = cache(async (): Promise<SiteData> => {
  const fallback = buildFallbackSiteData();
  const supabase = createServerSupabaseClient();
  if (!supabase) return fallback;

  try {
    const [settingsRes, reelsRes, packagesRes, servicesRes, faqsRes, testimonialsRes] = await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("reels").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("packages").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("services").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("faqs").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("testimonials").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
    ]);

    const s = settingsRes.data as Record<string, unknown> | null;

    const reels: ResolvedReel[] =
      !reelsRes.error && Array.isArray(reelsRes.data) && reelsRes.data.length > 0
        ? reelsRes.data.map((row) => ({
            id: String(row.id),
            title: nonEmpty(row.title, "Untitled"),
            src: resolveMediaUrl(typeof row.video_url === "string" ? row.video_url : null),
            poster: resolveMediaUrl(typeof row.poster_url === "string" ? row.poster_url : null),
            scene: normalizeScene(row.scene),
            isFeaturedHero: Boolean(row.is_featured_hero),
          }))
        : fallback.reels;

    const packages: Package[] =
      !packagesRes.error && Array.isArray(packagesRes.data) && packagesRes.data.length > 0
        ? packagesRes.data.map((row) => ({
            id: String(row.id),
            name: nonEmpty(row.name, "Package"),
            summary: stringValue(row.summary, ""),
            price: stringValue(row.price, ""),
            inclusions: Array.isArray(row.inclusions)
              ? row.inclusions.filter((item: unknown): item is string => typeof item === "string" && item.trim().length > 0)
              : [],
            cta: nonEmpty(row.cta, "Book Now"),
            message: stringValue(row.message, ""),
          }))
        : fallback.packages;

    const services: Service[] =
      !servicesRes.error && Array.isArray(servicesRes.data) && servicesRes.data.length > 0
        ? servicesRes.data.map((row) => ({
            name: nonEmpty(row.name, "Service"),
            description: stringValue(row.description, ""),
            status: row.status === "available" ? "available" : "coming-soon",
          }))
        : fallback.services;

    const faqs: Faq[] =
      !faqsRes.error && Array.isArray(faqsRes.data) && faqsRes.data.length > 0
        ? faqsRes.data.map((row) => ({
            question: nonEmpty(row.question, ""),
            answer: stringValue(row.answer, ""),
            needsReview: Boolean(row.needs_review),
          })).filter((faq) => faq.question.length > 0)
        : fallback.faqs;

    const testimonials: Testimonial[] =
      !testimonialsRes.error && Array.isArray(testimonialsRes.data)
        ? testimonialsRes.data
            .map((row) => ({
              id: String(row.id),
              quote: stringValue(row.quote, ""),
              author: stringValue(row.author, ""),
              occasion: stringValue(row.occasion, ""),
              city: stringValue(row.city, ""),
            }))
            .filter((item) => item.quote.length > 0 && item.author.length > 0)
        : [];

    const logoAnimationUrl =
      resolveMediaUrl(typeof s?.logo_animation_url === "string" ? s.logo_animation_url : null) ??
      resolveMediaUrl("/exora-logo-animation.mp4");

    const whyVertical = asObject(s?.why_vertical, fallback.why.vertical);
    const whyStory = asObject(s?.why_story, fallback.why.story);
    const whyMusic = asObject(s?.why_music, fallback.why.music);
    const whyDelivery = asObject(s?.why_delivery, fallback.why.delivery);

    const anyLiveData = Boolean(
      s ||
      (!reelsRes.error && reelsRes.data?.length) ||
      (!packagesRes.error && packagesRes.data?.length) ||
      (!servicesRes.error && servicesRes.data?.length) ||
      (!faqsRes.error && faqsRes.data?.length),
    );

    return {
      name: nonEmpty(s?.name, fallback.name),
      url: nonEmpty(s?.url, fallback.url),
      city: nonEmpty(s?.city, fallback.city),
      email: stringValue(s?.email, fallback.email),
      phone: stringValue(s?.phone, fallback.phone),
      whatsapp: nonEmpty(s?.whatsapp, fallback.whatsapp),
      whatsappMessage: nonEmpty(s?.whatsapp_message, fallback.whatsappMessage),
      deliveryTime: nonEmpty(s?.delivery_time, fallback.deliveryTime),
      instagram: {
        handle: nonEmpty(s?.instagram_handle, fallback.instagram.handle),
        url: stringValue(s?.instagram_url, fallback.instagram.url),
      },
      facebook: {
        label: nonEmpty(s?.facebook_label, fallback.facebook.label),
        url: stringValue(s?.facebook_url, fallback.facebook.url),
      },
      youtube: {
        label: nonEmpty(s?.youtube_label, fallback.youtube.label),
        url: stringValue(s?.youtube_url, fallback.youtube.url),
      },
      socialLinks: asSocialLinks(s?.social_links),
      ogImageUrl: resolveMediaUrl(typeof s?.og_image_url === "string" ? s.og_image_url : null),
      seo: {
        title: nonEmpty(s?.seo_title, fallback.seo.title),
        description: nonEmpty(s?.seo_description, fallback.seo.description),
        ogAlt: nonEmpty(s?.seo_og_alt, fallback.seo.ogAlt),
      },
      nav: asNavItems(s?.nav_items, fallback.nav),
      navCta: nonEmpty(s?.nav_cta, fallback.navCta),
      hero: {
        headline: asStringArray(s?.hero_headline, fallback.hero.headline),
        subline: nonEmpty(s?.hero_subline, fallback.hero.subline),
        primaryCta: nonEmpty(s?.hero_primary_cta, fallback.hero.primaryCta),
        secondaryCta: nonEmpty(s?.hero_secondary_cta, fallback.hero.secondaryCta),
      },
      occasions: asStringArray(s?.occasions, fallback.occasions),
      reelsSection: {
        heading: nonEmpty(s?.reels_heading, fallback.reelsSection.heading),
        intro: nonEmpty(s?.reels_intro, fallback.reelsSection.intro),
        placeholderNote: nonEmpty(s?.reels_placeholder_note, fallback.reelsSection.placeholderNote),
      },
      reels,
      heroMedia: resolveHeroMedia({
        heroVideoUrl: typeof s?.hero_video_url === "string" ? s.hero_video_url : null,
        heroVideoPosterUrl: typeof s?.hero_video_poster_url === "string" ? s.hero_video_poster_url : null,
        heroVideoTitle: typeof s?.hero_video_title === "string" ? s.hero_video_title : null,
        heroFeaturedReelId: typeof s?.hero_featured_reel_id === "string" ? s.hero_featured_reel_id : null,
        logoAnimationUrl,
        reels,
      }),
      logoForDark: resolveLogo(
        typeof s?.logo_dark_url === "string" ? s.logo_dark_url : null,
        "logo-transparent-for-dark-bg.png",
      ),
      logoForLight: resolveLogo(
        typeof s?.logo_light_url === "string" ? s.logo_light_url : null,
        "logo-transparent-for-light-bg.png",
      ),
      how: {
        heading: nonEmpty(s?.how_heading, fallback.how.heading),
        steps: asHowSteps(s?.how_steps, fallback.how.steps),
      },
      why: {
        heading: nonEmpty(s?.why_heading, fallback.why.heading),
        vertical: {
          title: nonEmpty(whyVertical.title, fallback.why.vertical.title),
          text: nonEmpty(whyVertical.text, fallback.why.vertical.text),
          imageUrl: resolveMediaUrl(
            typeof (whyVertical as { image_url?: string }).image_url === "string"
              ? (whyVertical as { image_url?: string }).image_url
              : null,
          ),
        },
        story: {
          title: nonEmpty(whyStory.title, fallback.why.story.title),
          text: nonEmpty(whyStory.text, fallback.why.story.text),
          beats: asStringArray(whyStory.beats, fallback.why.story.beats),
          images: Array.isArray((whyStory as { images?: unknown }).images)
            ? ((whyStory as { images: unknown[] }).images
                .filter((item): item is string => typeof item === "string")
                .map((item) => resolveMediaUrl(item) ?? ""))
            : undefined,
        },
        music: {
          title: nonEmpty(whyMusic.title, fallback.why.music.title),
          text: nonEmpty(whyMusic.text, fallback.why.music.text),
        },
        delivery: {
          title: nonEmpty(whyDelivery.title, fallback.why.delivery.title),
          text: nonEmpty(whyDelivery.text, fallback.why.delivery.text),
        },
      },
      packagesSection: {
        heading: nonEmpty(s?.packages_heading, fallback.packagesSection.heading),
        intro: nonEmpty(s?.packages_intro, fallback.packagesSection.intro),
      },
      packages,
      vision: {
        heading: nonEmpty(s?.vision_heading, fallback.vision.heading),
        intro: nonEmpty(s?.vision_intro, fallback.vision.intro),
        availableLabel: nonEmpty(s?.vision_available_label, fallback.vision.availableLabel),
        comingSoonLabel: nonEmpty(s?.vision_coming_soon_label, fallback.vision.comingSoonLabel),
      },
      services,
      testimonials,
      faqSection: {
        heading: nonEmpty(s?.faq_heading, fallback.faqSection.heading),
        intro: nonEmpty(s?.faq_intro, fallback.faqSection.intro),
        cta: nonEmpty(s?.faq_cta, fallback.faqSection.cta),
        reviewLabel: nonEmpty(s?.faq_review_label, fallback.faqSection.reviewLabel),
      },
      faqs,
      form: {
        heading: nonEmpty(s?.form_heading, fallback.form.heading),
        intro: nonEmpty(s?.form_intro, fallback.form.intro),
        submit: nonEmpty(s?.form_submit, fallback.form.submit),
        successTitle: nonEmpty(s?.form_success_title, fallback.form.successTitle),
        successText: nonEmpty(s?.form_success_text, fallback.form.successText),
        successCta: nonEmpty(s?.form_success_cta, fallback.form.successCta),
        again: nonEmpty(s?.form_again, fallback.form.again),
      },
      footer: {
        line: nonEmpty(s?.footer_line, fallback.footer.line),
      },
      source: anyLiveData ? "supabase" : "fallback",
    };
  } catch (error) {
    console.error("[getSiteData] Failed to load from Supabase, using fallback:", error);
    return fallback;
  }
});
