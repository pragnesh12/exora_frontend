import { AdminLogin } from "@/components/admin/admin-login";
import { AdminShell } from "@/components/admin/admin-shell";
import type {
  AdminInitialData,
  EnquiryRow,
  FaqRow,
  PackageRow,
  ReelRow,
  ServiceRow,
  SiteSettingsRow,
  TestimonialRow,
} from "@/lib/admin-types";
import { createAuthServerClient, isAdminClaims } from "@/lib/supabase/auth-server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createAuthServerClient();
  if (!supabase) {
    return (
      <AdminLogin
        initialError="Supabase environment variables are missing. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local."
        notConfigured
      />
    );
  }

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims as Record<string, unknown> | undefined;

  if (!claims?.sub) {
    return <AdminLogin />;
  }

  if (!isAdminClaims(claims)) {
    return (
      <AdminLogin
        signedInEmail={typeof claims.email === "string" ? claims.email : undefined}
        initialError="This account is signed in, but does not have admin permission yet. Ask your administrator to set app_metadata.role = 'admin'."
        needsSignOut
      />
    );
  }

  const [settingsRes, reelsRes, packagesRes, servicesRes, faqsRes, testimonialsRes, enquiriesRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      supabase.from("reels").select("*").order("sort_order", { ascending: true }),
      supabase.from("packages").select("*").order("sort_order", { ascending: true }),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("faqs").select("*").order("sort_order", { ascending: true }),
      supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
      supabase.from("enquiries").select("*").order("created_at", { ascending: false }),
    ]);

  const initialData: AdminInitialData = {
    settings: (settingsRes.data ?? {
      id: 1,
      name: "Exora Events",
      url: "",
      city: "",
      email: "",
      phone: "",
      whatsapp: "",
      whatsapp_message: "",
      delivery_time: "",
      instagram_handle: "",
      instagram_url: "",
      facebook_label: "Facebook",
      facebook_url: "",
      youtube_label: "YouTube",
      youtube_url: "",
      social_links: [],
      logo_dark_url: null,
      logo_light_url: null,
      logo_animation_url: null,
      og_image_url: null,
      hero_video_url: null,
      hero_video_poster_url: null,
      hero_video_title: null,
      hero_featured_reel_id: null,
      seo_title: "",
      seo_description: "",
      seo_og_alt: "",
      nav_items: [],
      nav_cta: "Book a Reel",
      hero_headline: ["Your moments,", "*reel* ready."],
      hero_subline: "",
      hero_primary_cta: "Book on WhatsApp",
      hero_secondary_cta: "Watch our reels",
      occasions: [],
      reels_heading: "",
      reels_intro: "",
      reels_placeholder_note: "",
      how_heading: "",
      how_steps: [],
      why_heading: "",
      why_vertical: { title: "", text: "" },
      why_story: { title: "", text: "", beats: [] },
      why_music: { title: "", text: "" },
      why_delivery: { title: "", text: "" },
      packages_heading: "",
      packages_intro: "",
      vision_heading: "",
      vision_intro: "",
      vision_available_label: "Available now",
      vision_coming_soon_label: "Coming soon",
      faq_heading: "",
      faq_intro: "",
      faq_cta: "Ask on WhatsApp",
      faq_review_label: "Draft answer, to be reviewed",
      form_heading: "",
      form_intro: "",
      form_submit: "Send & Open WhatsApp",
      form_success_title: "Your enquiry is ready",
      form_success_text: "",
      form_success_cta: "Open WhatsApp",
      form_again: "Edit my details",
      footer_line: "",
    }) as SiteSettingsRow,
    reels: (reelsRes.data ?? []) as ReelRow[],
    packages: (packagesRes.data ?? []) as PackageRow[],
    services: (servicesRes.data ?? []) as ServiceRow[],
    faqs: (faqsRes.data ?? []) as FaqRow[],
    testimonials: (testimonialsRes.data ?? []) as TestimonialRow[],
    enquiries: (enquiriesRes.data ?? []) as EnquiryRow[],
  };

  return (
    <AdminShell
      initialData={initialData}
      adminEmail={typeof claims.email === "string" ? claims.email : "Admin"}
      storageUrl={`${process.env.NEXT_PUBLIC_SUPABASE_URL ?? ""}/storage/v1/object/public/media`}
    />
  );
}
