"use client";

import {
  CheckCircle2,
  ExternalLink,
  Film,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircleQuestion,
  Package,
  Quote,
  RefreshCw,
  Share2,
  Sparkles,
  Type,
  X,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ComponentType } from "react";
import { AdminButton, triggerRevalidate } from "@/components/admin/admin-ui";
import { BrandContactTab } from "@/components/admin/tabs/brand-contact-tab";
import { CopySectionsTab } from "@/components/admin/tabs/copy-sections-tab";
import { EnquiriesTab } from "@/components/admin/tabs/enquiries-tab";
import { FaqsTab } from "@/components/admin/tabs/faqs-tab";
import { OverviewTab, type AdminTabId } from "@/components/admin/tabs/overview-tab";
import { PackagesTab } from "@/components/admin/tabs/packages-tab";
import { ReelsVideosTab } from "@/components/admin/tabs/reels-videos-tab";
import { ServicesTab } from "@/components/admin/tabs/services-tab";
import { SocialNavTab } from "@/components/admin/tabs/social-nav-tab";
import { TestimonialsTab } from "@/components/admin/tabs/testimonials-tab";
import { BrandMark } from "@/components/brand/rings";
import type {
  AdminInitialData,
  EnquiryStatus,
  FaqRow,
  PackageRow,
  ReelRow,
  ServiceRow,
  SiteSettingsRow,
  TestimonialRow,
} from "@/lib/admin-types";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type NavEntry = {
  id: AdminTabId;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

const NAV_ITEMS: NavEntry[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "reels", label: "Reels & Videos", icon: Film },
  { id: "brand", label: "Brand & Contact", icon: Globe },
  { id: "social", label: "Social & Nav", icon: Share2 },
  { id: "copy", label: "Page Copy", icon: Type },
  { id: "packages", label: "Packages", icon: Package },
  { id: "testimonials", label: "Reviews", icon: Quote },
  { id: "services", label: "Services", icon: Sparkles },
  { id: "faqs", label: "FAQs", icon: MessageCircleQuestion },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
];

type Toast = { type: "success" | "error"; message: string } | null;

export function AdminShell({
  initialData,
  adminEmail,
  storageUrl,
}: {
  initialData: AdminInitialData;
  adminEmail: string;
  storageUrl: string;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AdminTabId>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [settings, setSettings] = useState(initialData.settings);
  const [reels, setReels] = useState(initialData.reels);
  const [packages, setPackages] = useState(initialData.packages);
  const [services, setServices] = useState(initialData.services);
  const [faqs, setFaqs] = useState(initialData.faqs);
  const [testimonials, setTestimonials] = useState(initialData.testimonials);
  const [enquiries, setEnquiries] = useState(initialData.enquiries);

  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<Toast>(null);

  function notify(type: "success" | "error", message: string) {
    setToast({ type, message });
    window.setTimeout(() => {
      setToast((current) => (current?.message === message ? null : current));
    }, 3500);
  }

  async function saveSettings(patch: Partial<SiteSettingsRow>) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return notify("error", "Supabase is not configured.");
    setSaving(true);
    try {
      const nextPayload = { ...patch, id: 1 };
      const { data, error } = await supabase
        .from("site_settings")
        .upsert(nextPayload)
        .select("*")
        .single();
      if (error) return notify("error", error.message);
      if (data) setSettings(data as SiteSettingsRow);
      await triggerRevalidate();
      notify("success", "Settings saved and live site refreshed.");
    } finally {
      setSaving(false);
    }
  }

  async function saveReel(reel: ReelRow, isNew: boolean) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return notify("error", "Supabase is not configured.");

    // Keep at most one reel flagged as featured hero.
    if (reel.is_featured_hero) {
      await supabase.from("reels").update({ is_featured_hero: false }).neq("id", reel.id);
    }

    const payload = {
      id: reel.id,
      title: reel.title.trim() || "Untitled",
      video_url: reel.video_url.trim(),
      poster_url: reel.poster_url.trim(),
      scene: reel.scene,
      is_featured_hero: reel.is_featured_hero,
      is_active: reel.is_active,
      sort_order: reel.sort_order,
    };

    const { error } = isNew
      ? await supabase.from("reels").insert(payload)
      : await supabase.from("reels").upsert(payload);

    if (error) return notify("error", error.message);

    setReels((prev) => {
      const updated = prev
        .filter((item) => item.id !== reel.id)
        .map((item) =>
          reel.is_featured_hero ? { ...item, is_featured_hero: false } : item,
        );
      return [...updated, payload].sort((a, b) => a.sort_order - b.sort_order);
    });
    await triggerRevalidate();
    notify("success", `Saved "${payload.title}" reel.`);
  }

  async function deleteReel(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("reels").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setReels((prev) => prev.filter((item) => item.id !== id));
    await triggerRevalidate();
    notify("success", "Reel deleted.");
  }

  async function savePackage(pkg: PackageRow, isNew: boolean) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const payload = {
      id: pkg.id,
      name: pkg.name.trim() || "Package",
      summary: pkg.summary.trim(),
      price: pkg.price.trim(),
      inclusions: pkg.inclusions.map((i) => i.trim()).filter(Boolean),
      cta: pkg.cta.trim() || "Book Now",
      message: pkg.message.trim(),
      is_active: pkg.is_active,
      sort_order: pkg.sort_order,
    };
    const { error } = isNew
      ? await supabase.from("packages").insert(payload)
      : await supabase.from("packages").upsert(payload);
    if (error) return notify("error", error.message);
    setPackages((prev) =>
      [...prev.filter((i) => i.id !== pkg.id), payload].sort((a, b) => a.sort_order - b.sort_order),
    );
    await triggerRevalidate();
    notify("success", `Saved "${payload.name}".`);
  }

  async function deletePackage(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("packages").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setPackages((prev) => prev.filter((i) => i.id !== id));
    await triggerRevalidate();
    notify("success", "Package deleted.");
  }

  async function saveService(svc: ServiceRow, isNew: boolean) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const payload = {
      id: svc.id,
      name: svc.name.trim() || "Service",
      description: svc.description.trim(),
      status: svc.status,
      is_active: svc.is_active,
      sort_order: svc.sort_order,
    };
    const { error } = isNew
      ? await supabase.from("services").insert(payload)
      : await supabase.from("services").upsert(payload);
    if (error) return notify("error", error.message);
    setServices((prev) =>
      [...prev.filter((i) => i.id !== svc.id), payload].sort((a, b) => a.sort_order - b.sort_order),
    );
    await triggerRevalidate();
    notify("success", `Saved "${payload.name}".`);
  }

  async function deleteService(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("services").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setServices((prev) => prev.filter((i) => i.id !== id));
    await triggerRevalidate();
    notify("success", "Service deleted.");
  }

  async function saveFaq(faq: FaqRow, isNew: boolean) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const payload = {
      id: faq.id,
      question: faq.question.trim(),
      answer: faq.answer.trim(),
      needs_review: faq.needs_review,
      is_active: faq.is_active,
      sort_order: faq.sort_order,
    };
    const { error } = isNew
      ? await supabase.from("faqs").insert(payload)
      : await supabase.from("faqs").upsert(payload);
    if (error) return notify("error", error.message);
    setFaqs((prev) =>
      [...prev.filter((i) => i.id !== faq.id), payload].sort((a, b) => a.sort_order - b.sort_order),
    );
    await triggerRevalidate();
    notify("success", "FAQ saved.");
  }

  async function deleteFaq(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("faqs").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setFaqs((prev) => prev.filter((i) => i.id !== id));
    await triggerRevalidate();
    notify("success", "FAQ deleted.");
  }

  async function saveTestimonial(row: TestimonialRow, isNew: boolean) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const payload = {
      id: row.id,
      quote: row.quote.trim(),
      author: row.author.trim(),
      occasion: row.occasion.trim(),
      city: row.city.trim(),
      is_active: row.is_active,
      sort_order: row.sort_order,
    };
    const { error } = isNew
      ? await supabase.from("testimonials").insert(payload)
      : await supabase.from("testimonials").upsert(payload);
    if (error) return notify("error", error.message);
    setTestimonials((prev) =>
      [...prev.filter((i) => i.id !== row.id), payload].sort((a, b) => a.sort_order - b.sort_order),
    );
    await triggerRevalidate();
    notify("success", `Saved review from "${payload.author}".`);
  }

  async function deleteTestimonial(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("testimonials").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setTestimonials((prev) => prev.filter((i) => i.id !== id));
    await triggerRevalidate();
    notify("success", "Review deleted.");
  }

  async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
    if (error) return notify("error", error.message);
    setEnquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    notify("success", `Marked as ${status}.`);
  }

  async function deleteEnquiry(id: string) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) return notify("error", error.message);
    setEnquiries((prev) => prev.filter((row) => row.id !== id));
    notify("success", "Enquiry deleted.");
  }

  async function manualRefresh() {
    setRefreshing(true);
    const ok = await triggerRevalidate();
    setRefreshing(false);
    notify(ok ? "success" : "error", ok ? "Live site cache refreshed." : "Could not refresh cache.");
  }

  async function signOut() {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    router.refresh();
  }

  const newEnquiryCount = enquiries.filter((item) => item.status === "new").length;
  const activeEntry = NAV_ITEMS.find((item) => item.id === tab) ?? NAV_ITEMS[0];

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-gold/20 px-5 py-5">
        <div className="flex items-center gap-2.5">
          <BrandMark idPrefix="admin-nav-mark" className="h-9 w-auto" />
          <div className="translate-y-[0.06em]">
            <p className="font-serif text-[1.1rem] leading-none text-ivory">{settings.name}</p>
            <p className="mt-1 text-[10px] leading-none tracking-[0.2em] text-gold uppercase">
              Admin Studio
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="grid size-8 place-items-center rounded-full text-ivory/70 hover:text-gold lg:hidden"
          aria-label="Close navigation"
        >
          <X className="size-4" />
        </button>
      </div>

      <nav aria-label="Admin sections" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map((entry) => {
          const Icon = entry.icon;
          const active = entry.id === tab;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => {
                setTab(entry.id);
                setMobileMenuOpen(false);
              }}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all",
                active
                  ? "bg-gold text-navy shadow-[0_6px_20px_-8px_rgb(201_164_92/0.8)]"
                  : "text-ivory/75 hover:bg-navy-raised hover:text-ivory",
              )}
            >
              <span className="flex items-center gap-3">
                <Icon className="size-4" />
                {entry.label}
              </span>
              {entry.id === "enquiries" && newEnquiryCount > 0 && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                    active ? "bg-navy text-gold" : "bg-gold/20 text-gold",
                  )}
                >
                  {newEnquiryCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-3 border-t border-gold/20 p-4">
        <div className="rounded-xl border border-gold/15 bg-navy/60 px-3 py-2.5">
          <p className="text-[11px] text-ivory/50">Signed in as</p>
          <p className="truncate text-xs font-medium text-ivory">{adminEmail}</p>
        </div>
        <AdminButton variant="outline" size="sm" className="w-full" onClick={signOut}>
          <LogOut className="size-3.5" />
          Sign out
        </AdminButton>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh bg-navy text-ivory">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 border-r border-gold/20 bg-[#0d152b] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-72 border-r border-gold/25 bg-[#0d152b]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-gold/20 bg-navy/90 px-4 backdrop-blur-lg sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
              className="grid size-9 place-items-center rounded-full border border-gold/30 text-ivory lg:hidden"
            >
              <Menu className="size-4" />
            </button>
            <h1 className="font-serif text-xl text-ivory sm:text-2xl">{activeEntry.label}</h1>
          </div>

          <div className="flex items-center gap-2">
            <AdminButton
              variant="ghost"
              size="sm"
              onClick={manualRefresh}
              disabled={refreshing}
            >
              <RefreshCw className={cn("size-3.5", refreshing && "animate-spin")} />
              <span className="hidden sm:inline">Refresh site</span>
            </AdminButton>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-gold/40 px-3.5 text-xs font-medium text-gold transition-colors hover:bg-gold hover:text-navy"
            >
              Live site
              <ExternalLink className="size-3.5" />
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {tab === "overview" && (
            <OverviewTab
              settings={settings}
              reels={reels}
              packages={packages}
              services={services}
              faqs={faqs}
              enquiries={enquiries}
              storageUrl={storageUrl}
              onNavigate={setTab}
            />
          )}
          {tab === "brand" && (
            <BrandContactTab
              settings={settings}
              onSave={saveSettings}
              saving={saving}
              onError={(msg) => notify("error", msg)}
            />
          )}
          {tab === "social" && (
            <SocialNavTab
              settings={settings}
              onSave={saveSettings}
              saving={saving}
            />
          )}
          {tab === "reels" && (
            <ReelsVideosTab
              settings={settings}
              reels={reels}
              onSaveSettings={saveSettings}
              onSaveReel={saveReel}
              onDeleteReel={deleteReel}
              saving={saving}
              onError={(msg) => notify("error", msg)}
            />
          )}
          {tab === "copy" && (
            <CopySectionsTab
              settings={settings}
              onSave={saveSettings}
              saving={saving}
              onError={(msg) => notify("error", msg)}
            />
          )}
          {tab === "packages" && (
            <PackagesTab
              packages={packages}
              onSavePackage={savePackage}
              onDeletePackage={deletePackage}
            />
          )}
          {tab === "testimonials" && (
            <TestimonialsTab
              testimonials={testimonials}
              onSaveTestimonial={saveTestimonial}
              onDeleteTestimonial={deleteTestimonial}
            />
          )}
          {tab === "services" && (
            <ServicesTab
              services={services}
              onSaveService={saveService}
              onDeleteService={deleteService}
            />
          )}
          {tab === "faqs" && (
            <FaqsTab
              faqs={faqs}
              onSaveFaq={saveFaq}
              onDeleteFaq={deleteFaq}
            />
          )}
          {tab === "enquiries" && (
            <EnquiriesTab
              enquiries={enquiries}
              brandName={settings.name}
              onUpdateStatus={updateEnquiryStatus}
              onDelete={deleteEnquiry}
            />
          )}
        </main>
      </div>

      {/* Floating toast notification */}
      {toast && (
        <div
          role="status"
          className={cn(
            "fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-md",
            toast.type === "success"
              ? "border-gold/55 bg-navy-raised/95 text-ivory"
              : "border-red-400/50 bg-[#2b1420]/95 text-red-100",
          )}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="size-4 shrink-0 text-gold" />
          ) : (
            <AlertCircle className="size-4 shrink-0 text-red-300" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
