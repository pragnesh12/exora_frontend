import type { Faq, Package, SceneName, Service } from "@/content/site";

export type SocialLink = {
  platform: string;
  label: string;
  url: string;
};

export type NavItem = {
  label: string;
  href: string;
};

export type HowStep = {
  id: string;
  title: string;
  text: string;
};

export type LogoAsset = {
  src: string;
  width: number | null;
  height: number | null;
} | null;

export type ResolvedReel = {
  id: string;
  title: string;
  src: string | null;
  poster: string | null;
  scene: SceneName;
  isFeaturedHero: boolean;
};

export type HeroMedia = {
  videoUrl: string | null;
  posterUrl: string | null;
  title: string | null;
  scene: SceneName | null;
  isLogoAnimation: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  city: string;
};

export type SiteData = {
  name: string;
  url: string;
  city: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappMessage: string;
  deliveryTime: string;
  instagram: { handle: string; url: string };
  facebook: { label: string; url: string };
  youtube: { label: string; url: string };
  socialLinks: SocialLink[];
  ogImageUrl: string | null;
  seo: {
    title: string;
    description: string;
    ogAlt: string;
  };
  nav: NavItem[];
  navCta: string;
  hero: {
    headline: string[];
    subline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  occasions: string[];
  reelsSection: {
    heading: string;
    intro: string;
    placeholderNote: string;
  };
  reels: ResolvedReel[];
  heroMedia: HeroMedia;
  logoForDark: LogoAsset;
  logoForLight: LogoAsset;
  how: {
    heading: string;
    steps: HowStep[];
  };
  why: {
    heading: string;
    vertical: { title: string; text: string; imageUrl?: string | null };
    story: { title: string; text: string; beats: string[]; images?: string[] };
    music: { title: string; text: string };
    delivery: { title: string; text: string };
  };
  packagesSection: {
    heading: string;
    intro: string;
  };
  packages: Package[];
  vision: {
    heading: string;
    intro: string;
    availableLabel: string;
    comingSoonLabel: string;
  };
  services: Service[];
  testimonials: Testimonial[];
  faqSection: {
    heading: string;
    intro: string;
    cta: string;
    reviewLabel: string;
  };
  faqs: Faq[];
  form: {
    heading: string;
    intro: string;
    submit: string;
    successTitle: string;
    successText: string;
    successCta: string;
    again: string;
  };
  footer: {
    line: string;
  };
  source: "supabase" | "fallback";
};
