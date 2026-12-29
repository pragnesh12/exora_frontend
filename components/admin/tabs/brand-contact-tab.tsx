"use client";

import { Loader2, Save } from "lucide-react";
import { useState } from "react";
import { AdminButton, AdminCard, AdminField, AdminInput, AdminTextarea } from "@/components/admin/admin-ui";
import { MediaUploader } from "@/components/admin/media-uploader";
import type { SiteSettingsRow } from "@/lib/admin-types";

export function BrandContactTab({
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
  const [form, setForm] = useState({
    name: settings.name,
    url: settings.url,
    city: settings.city,
    email: settings.email,
    phone: settings.phone,
    whatsapp: settings.whatsapp,
    whatsapp_message: settings.whatsapp_message,
    delivery_time: settings.delivery_time,
    footer_line: settings.footer_line,
    seo_title: settings.seo_title,
    seo_description: settings.seo_description,
    seo_og_alt: settings.seo_og_alt,
    logo_dark_url: settings.logo_dark_url ?? "",
    logo_light_url: settings.logo_light_url ?? "",
    logo_animation_url: settings.logo_animation_url ?? "",
    og_image_url: settings.og_image_url ?? "",
  });

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function save() {
    await onSave({
      ...form,
      logo_dark_url: form.logo_dark_url.trim() || null,
      logo_light_url: form.logo_light_url.trim() || null,
      logo_animation_url: form.logo_animation_url.trim() || null,
      og_image_url: form.og_image_url.trim() || null,
    });
  }

  return (
    <div className="space-y-6">
      <AdminCard
        title="Brand & Contact Details"
        description="Updates navbar, footer, booking defaults, and WhatsApp links across the entire site."
        actions={
          <AdminButton onClick={save} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save changes
          </AdminButton>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Brand Name">
            <AdminInput value={form.name} onChange={(e) => update("name", e.target.value)} />
          </AdminField>
          <AdminField label="Live Website URL" hint="Example: https://exoraevents.com (no trailing slash)">
            <AdminInput value={form.url} onChange={(e) => update("url", e.target.value)} />
          </AdminField>
          <AdminField label="City / Location">
            <AdminInput value={form.city} onChange={(e) => update("city", e.target.value)} />
          </AdminField>
          <AdminField label="Delivery Time" hint="Shown in How It Works, Why Exora & FAQs">
            <AdminInput
              value={form.delivery_time}
              onChange={(e) => update("delivery_time", e.target.value)}
              placeholder="e.g. 48 hours"
            />
          </AdminField>
          <AdminField label="Contact Email">
            <AdminInput
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="hello@exoraevents.com"
            />
          </AdminField>
          <AdminField label="Display Phone (optional)" hint="Only shown separately if different from WhatsApp">
            <AdminInput
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+91 98765 43210"
            />
          </AdminField>
          <AdminField label="WhatsApp Number" hint="Include country code, e.g. +91 98765 43210">
            <AdminInput
              value={form.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
            />
          </AdminField>
          <AdminField label="Footer Tagline">
            <AdminInput
              value={form.footer_line}
              onChange={(e) => update("footer_line", e.target.value)}
            />
          </AdminField>
          <AdminField label="Default WhatsApp Prefilled Message" className="md:col-span-2">
            <AdminTextarea
              rows={2}
              value={form.whatsapp_message}
              onChange={(e) => update("whatsapp_message", e.target.value)}
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="Logos & Brand Media"
        description="Upload directly to Supabase Storage (media/branding/) or paste an image/video URL."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MediaUploader
            label="Logo (for dark navy background)"
            value={form.logo_dark_url}
            onChange={(v) => update("logo_dark_url", v)}
            folder="branding"
            kind="image"
            hint="Used in Navbar, mobile menu, and Footer."
            onError={onError}
          />
          <MediaUploader
            label="Logo (for light background)"
            value={form.logo_light_url}
            onChange={(v) => update("logo_light_url", v)}
            folder="branding"
            kind="image"
            onError={onError}
          />
          <MediaUploader
            label="Logo Animation Video (fallback for hero phone)"
            value={form.logo_animation_url}
            onChange={(v) => update("logo_animation_url", v)}
            folder="branding"
            kind="video"
            hint="Plays in the hero phone if no reel video is featured."
            onError={onError}
          />
          <MediaUploader
            label="Social Share / OG Image"
            value={form.og_image_url}
            onChange={(v) => update("og_image_url", v)}
            folder="branding"
            kind="image"
            hint="Recommended 1200×630 PNG/JPG for WhatsApp & Instagram previews."
            onError={onError}
          />
        </div>
      </AdminCard>

      <AdminCard
        title="SEO Metadata"
        description="Controls how Exora Events appears on Google and link previews."
        actions={
          <AdminButton onClick={save} disabled={saving} size="sm">
            {saving ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
            Save all
          </AdminButton>
        }
      >
        <div className="grid gap-4">
          <AdminField label="Page Title">
            <AdminInput
              value={form.seo_title}
              onChange={(e) => update("seo_title", e.target.value)}
            />
          </AdminField>
          <AdminField label="Meta Description">
            <AdminTextarea
              rows={3}
              value={form.seo_description}
              onChange={(e) => update("seo_description", e.target.value)}
            />
          </AdminField>
          <AdminField label="OG Image Alt Text">
            <AdminInput
              value={form.seo_og_alt}
              onChange={(e) => update("seo_og_alt", e.target.value)}
            />
          </AdminField>
        </div>
      </AdminCard>
    </div>
  );
}
