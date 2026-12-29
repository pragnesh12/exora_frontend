"use client";

import { ArrowRight, Film, HardDrive, Inbox, MessageCircleQuestion, Package, Sparkles } from "lucide-react";
import { AdminButton, AdminCard, StatusBadge } from "@/components/admin/admin-ui";
import type { EnquiryRow, FaqRow, PackageRow, ReelRow, ServiceRow, SiteSettingsRow } from "@/lib/admin-types";

export type AdminTabId =
  | "overview"
  | "brand"
  | "social"
  | "reels"
  | "copy"
  | "packages"
  | "services"
  | "testimonials"
  | "faqs"
  | "enquiries";

export function OverviewTab({
  settings,
  reels,
  packages,
  services,
  faqs,
  enquiries,
  storageUrl,
  onNavigate,
}: {
  settings: SiteSettingsRow;
  reels: ReelRow[];
  packages: PackageRow[];
  services: ServiceRow[];
  faqs: FaqRow[];
  enquiries: EnquiryRow[];
  storageUrl: string;
  onNavigate: (tab: AdminTabId) => void;
}) {
  const newEnquiries = enquiries.filter((item) => item.status === "new").length;
  const uploadedVideos = reels.filter((item) => item.video_url.startsWith("http")).length;
  const activeReels = reels.filter((item) => item.is_active).length;

  const stats = [
    {
      label: "New Enquiries",
      value: newEnquiries,
      sub: `${enquiries.length} total`,
      icon: Inbox,
      tab: "enquiries" as AdminTabId,
      highlight: newEnquiries > 0,
    },
    {
      label: "Active Reels",
      value: activeReels,
      sub: `${uploadedVideos} cloud video${uploadedVideos === 1 ? "" : "s"}`,
      icon: Film,
      tab: "reels" as AdminTabId,
      highlight: false,
    },
    {
      label: "Packages",
      value: packages.filter((item) => item.is_active).length,
      sub: `${packages.length} total`,
      icon: Package,
      tab: "packages" as AdminTabId,
      highlight: false,
    },
    {
      label: "Vision Services",
      value: services.filter((item) => item.is_active).length,
      sub: `${services.filter((item) => item.status === "available").length} live now`,
      icon: Sparkles,
      tab: "services" as AdminTabId,
      highlight: false,
    },
    {
      label: "FAQs",
      value: faqs.filter((item) => item.is_active).length,
      sub: `${faqs.filter((item) => item.needs_review).length} marked draft`,
      icon: MessageCircleQuestion,
      tab: "faqs" as AdminTabId,
      highlight: false,
    },
  ];

  const recent = enquiries.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <button
              key={stat.label}
              type="button"
              onClick={() => onNavigate(stat.tab)}
              className="group rounded-2xl border border-gold/25 bg-navy-raised/75 p-5 text-left transition-all hover:-translate-y-0.5 hover:border-gold/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-wide text-ivory/65 uppercase">
                  {stat.label}
                </span>
                <Icon
                  className={
                    stat.highlight ? "size-4 text-gold" : "size-4 text-ivory/50 group-hover:text-gold"
                  }
                />
              </div>
              <p className="mt-3 font-serif text-4xl text-ivory">{stat.value}</p>
              <p className="mt-1 text-xs text-ivory/55">{stat.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <AdminCard
          title="Recent Enquiries"
          description="Latest leads saved from the booking form."
          actions={
            <AdminButton variant="outline" size="sm" onClick={() => onNavigate("enquiries")}>
              View all
              <ArrowRight className="size-3.5" />
            </AdminButton>
          }
        >
          {recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-ivory/55">
              No enquiries yet. Submissions from your website will appear here automatically.
            </p>
          ) : (
            <ul className="divide-y divide-gold/15">
              {recent.map((item) => (
                <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium text-ivory">{item.name}</p>
                    <p className="text-xs text-ivory/60">
                      {item.occasion} · {item.event_date} · {item.city}
                    </p>
                  </div>
                  <StatusBadge
                    tone={
                      item.status === "new"
                        ? "gold"
                        : item.status === "booked"
                          ? "emerald"
                          : item.status === "contacted"
                            ? "amber"
                            : "neutral"
                    }
                  >
                    {item.status}
                  </StatusBadge>
                </li>
              ))}
            </ul>
          )}
        </AdminCard>

        <AdminCard
          title="File Storage Location"
          description="All uploaded videos, posters, and logos live in Supabase Storage."
        >
          <div className="space-y-3 text-sm text-ivory/80">
            <div className="flex items-start gap-3 rounded-xl border border-gold/20 bg-navy/60 p-3.5">
              <HardDrive className="mt-0.5 size-4 shrink-0 text-gold" />
              <div className="min-w-0">
                <p className="font-medium text-ivory">Bucket: media (public read)</p>
                <p className="mt-1 truncate text-xs text-ivory/55">{storageUrl}</p>
              </div>
            </div>
            <ul className="space-y-1.5 text-xs text-ivory/65">
              <li>• <span className="text-ivory">media/reels/</span> — Vertical MP4/WebM reel videos</li>
              <li>• <span className="text-ivory">media/posters/</span> — Still frame cover images</li>
              <li>• <span className="text-ivory">media/branding/</span> — Logos, logo animation & OG preview</li>
            </ul>
            <div className="pt-2 text-xs text-ivory/55">
              Active brand: <span className="text-ivory">{settings.name}</span>
              {settings.email && !settings.email.includes("[") && (
                <> · {settings.email}</>
              )}
            </div>
          </div>
        </AdminCard>
      </div>
    </div>
  );
}
