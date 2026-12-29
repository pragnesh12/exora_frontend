import type { SceneName } from "@/content/site";
import type { HowStep, NavItem, SocialLink } from "@/lib/site-types";

export type WhyVertical = {
  title: string;
  text: string;
  image_url?: string | null;
};

export type WhyStory = {
  title: string;
  text: string;
  beats: string[];
  images?: string[];
};

export type WhySimple = {
  title: string;
  text: string;
};

export type SiteSettingsRow = {
  id: number;
  name: string;
  url: string;
  city: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsapp_message: string;
  delivery_time: string;
  instagram_handle: string;
  instagram_url: string;
  facebook_label: string;
  facebook_url: string;
  youtube_label: string;
  youtube_url: string;
  social_links: SocialLink[];
  logo_dark_url: string | null;
  logo_light_url: string | null;
  logo_animation_url: string | null;
  og_image_url: string | null;
  hero_video_url: string | null;
  hero_video_poster_url: string | null;
  hero_video_title: string | null;
  hero_featured_reel_id: string | null;
  seo_title: string;
  seo_description: string;
  seo_og_alt: string;
  nav_items: NavItem[];
  nav_cta: string;
  hero_headline: string[];
  hero_subline: string;
  hero_primary_cta: string;
  hero_secondary_cta: string;
  occasions: string[];
  reels_heading: string;
  reels_intro: string;
  reels_placeholder_note: string;
  how_heading: string;
  how_steps: HowStep[];
  why_heading: string;
  why_vertical: WhyVertical;
  why_story: WhyStory;
  why_music: WhySimple;
  why_delivery: WhySimple;
  packages_heading: string;
  packages_intro: string;
  vision_heading: string;
  vision_intro: string;
  vision_available_label: string;
  vision_coming_soon_label: string;
  faq_heading: string;
  faq_intro: string;
  faq_cta: string;
  faq_review_label: string;
  form_heading: string;
  form_intro: string;
  form_submit: string;
  form_success_title: string;
  form_success_text: string;
  form_success_cta: string;
  form_again: string;
  footer_line: string;
  updated_at?: string;
};

export type ReelRow = {
  id: string;
  title: string;
  video_url: string;
  poster_url: string;
  scene: SceneName;
  is_featured_hero: boolean;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type PackageRow = {
  id: string;
  name: string;
  summary: string;
  price: string;
  inclusions: string[];
  cta: string;
  message: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type ServiceRow = {
  id: string;
  name: string;
  description: string;
  status: "available" | "coming-soon";
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type FaqRow = {
  id: string;
  question: string;
  answer: string;
  needs_review: boolean;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type TestimonialRow = {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  city: string;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type EnquiryStatus = "new" | "contacted" | "booked" | "archived";

export type EnquiryRow = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  occasion: string;
  event_date: string;
  city: string;
  package_interest: string | null;
  notes: string | null;
  status: EnquiryStatus;
  source: string;
  created_at: string;
  updated_at?: string;
};

export type AdminInitialData = {
  settings: SiteSettingsRow;
  reels: ReelRow[];
  packages: PackageRow[];
  services: ServiceRow[];
  faqs: FaqRow[];
  testimonials: TestimonialRow[];
  enquiries: EnquiryRow[];
};

export const SCENE_OPTIONS: { value: SceneName; label: string }[] = [
  { value: "haldi", label: "Haldi" },
  { value: "mehendi", label: "Mehendi" },
  { value: "sangeet", label: "Sangeet" },
  { value: "wedding", label: "Wedding" },
  { value: "reception", label: "Reception" },
  { value: "engagement", label: "Engagement" },
];
