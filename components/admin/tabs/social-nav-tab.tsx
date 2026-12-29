"use client";

import { ArrowDown, ArrowUp, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import { AdminButton, AdminCard, AdminField, AdminInput, AdminSelect } from "@/components/admin/admin-ui";
import type { SiteSettingsRow } from "@/lib/admin-types";
import type { NavItem, SocialLink } from "@/lib/site-types";

export function SocialNavTab({
  settings,
  onSave,
  saving,
}: {
  settings: SiteSettingsRow;
  onSave: (patch: Partial<SiteSettingsRow>) => Promise<void>;
  saving: boolean;
}) {
  const [instagramHandle, setInstagramHandle] = useState(settings.instagram_handle);
  const [instagramUrl, setInstagramUrl] = useState(settings.instagram_url);
  const [facebookLabel, setFacebookLabel] = useState(settings.facebook_label);
  const [facebookUrl, setFacebookUrl] = useState(settings.facebook_url);
  const [youtubeLabel, setYoutubeLabel] = useState(settings.youtube_label);
  const [youtubeUrl, setYoutubeUrl] = useState(settings.youtube_url);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(settings.social_links ?? []);
  const [navItems, setNavItems] = useState<NavItem[]>(settings.nav_items ?? []);
  const [navCta, setNavCta] = useState(settings.nav_cta);

  function moveNav(index: number, delta: -1 | 1) {
    const next = [...navItems];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setNavItems(next);
  }

  async function save() {
    await onSave({
      instagram_handle: instagramHandle,
      instagram_url: instagramUrl,
      facebook_label: facebookLabel,
      facebook_url: facebookUrl,
      youtube_label: youtubeLabel,
      youtube_url: youtubeUrl,
      social_links: socialLinks.filter((item) => item.label.trim() && item.url.trim()),
      nav_items: navItems.filter((item) => item.label.trim() && item.href.trim()),
      nav_cta: navCta,
    });
  }

  return (
    <div className="space-y-6">
      <AdminCard
        title="Primary Social Links"
        description="Leave a URL blank or with [PLACEHOLDER] to keep it as plain text or hidden."
        actions={
          <AdminButton onClick={save} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save changes
          </AdminButton>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          <AdminField label="Instagram Handle">
            <AdminInput
              value={instagramHandle}
              onChange={(e) => setInstagramHandle(e.target.value)}
              placeholder="@exoraevents"
            />
          </AdminField>
          <AdminField label="Instagram URL">
            <AdminInput
              value={instagramUrl}
              onChange={(e) => setInstagramUrl(e.target.value)}
              placeholder="https://www.instagram.com/exoraevents"
            />
          </AdminField>
          <AdminField label="Facebook Label">
            <AdminInput value={facebookLabel} onChange={(e) => setFacebookLabel(e.target.value)} />
          </AdminField>
          <AdminField label="Facebook URL">
            <AdminInput
              value={facebookUrl}
              onChange={(e) => setFacebookUrl(e.target.value)}
              placeholder="https://www.facebook.com/exoraevents"
            />
          </AdminField>
          <AdminField label="YouTube Label">
            <AdminInput value={youtubeLabel} onChange={(e) => setYoutubeLabel(e.target.value)} />
          </AdminField>
          <AdminField label="YouTube URL (optional)">
            <AdminInput
              value={youtubeUrl}
              onChange={(e) => setYoutubeUrl(e.target.value)}
              placeholder="https://www.youtube.com/@exoraevents"
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="Extra Social Links"
        description="Add LinkedIn, Pinterest, Threads, Google Maps, or any extra link to the footer."
        actions={
          <AdminButton
            variant="outline"
            size="sm"
            onClick={() =>
              setSocialLinks((prev) => [...prev, { platform: "link", label: "", url: "" }])
            }
          >
            <Plus className="size-3.5" />
            Add link
          </AdminButton>
        }
      >
        {socialLinks.length === 0 ? (
          <p className="text-sm text-ivory/55">No extra social links added yet.</p>
        ) : (
          <div className="space-y-3">
            {socialLinks.map((item, idx) => (
              <div
                key={idx}
                className="grid gap-3 rounded-xl border border-gold/20 bg-navy/45 p-3.5 sm:grid-cols-[9rem_1fr_1.4fr_auto]"
              >
                <AdminSelect
                  value={item.platform}
                  onChange={(e) =>
                    setSocialLinks((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, platform: e.target.value } : row)),
                    )
                  }
                >
                  <option value="link">Website</option>
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="youtube">YouTube</option>
                  <option value="whatsapp">WhatsApp</option>
                </AdminSelect>
                <AdminInput
                  placeholder="Label (e.g. Threads)"
                  value={item.label}
                  onChange={(e) =>
                    setSocialLinks((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, label: e.target.value } : row)),
                    )
                  }
                />
                <AdminInput
                  placeholder="https://..."
                  value={item.url}
                  onChange={(e) =>
                    setSocialLinks((prev) =>
                      prev.map((row, i) => (i === idx ? { ...row, url: e.target.value } : row)),
                    )
                  }
                />
                <AdminButton
                  variant="danger"
                  size="sm"
                  aria-label="Remove link"
                  onClick={() => setSocialLinks((prev) => prev.filter((_, i) => i !== idx))}
                >
                  <Trash2 className="size-3.5" />
                </AdminButton>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <AdminCard
        title="Navigation Menu"
        description="Edit top navbar links, order, and the primary button label."
        actions={
          <AdminButton
            variant="outline"
            size="sm"
            onClick={() => setNavItems((prev) => [...prev, { label: "", href: "#" }])}
          >
            <Plus className="size-3.5" />
            Add nav item
          </AdminButton>
        }
      >
        <div className="mb-4 max-w-sm">
          <AdminField label="Primary Navbar CTA Button">
            <AdminInput value={navCta} onChange={(e) => setNavCta(e.target.value)} />
          </AdminField>
        </div>

        <div className="space-y-2.5">
          {navItems.map((item, idx) => (
            <div
              key={idx}
              className="grid gap-2.5 rounded-xl border border-gold/20 bg-navy/45 p-3 sm:grid-cols-[1fr_1fr_auto]"
            >
              <AdminInput
                placeholder="Label"
                value={item.label}
                onChange={(e) =>
                  setNavItems((prev) =>
                    prev.map((row, i) => (i === idx ? { ...row, label: e.target.value } : row)),
                  )
                }
              />
              <AdminInput
                placeholder="#reels"
                value={item.href}
                onChange={(e) =>
                  setNavItems((prev) =>
                    prev.map((row, i) => (i === idx ? { ...row, href: e.target.value } : row)),
                  )
                }
              />
              <div className="flex items-center gap-1">
                <AdminButton
                  variant="ghost"
                  size="sm"
                  onClick={() => moveNav(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                >
                  <ArrowUp className="size-3.5" />
                </AdminButton>
                <AdminButton
                  variant="ghost"
                  size="sm"
                  onClick={() => moveNav(idx, 1)}
                  disabled={idx === navItems.length - 1}
                  aria-label="Move down"
                >
                  <ArrowDown className="size-3.5" />
                </AdminButton>
                <AdminButton
                  variant="danger"
                  size="sm"
                  onClick={() => setNavItems((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove nav item"
                >
                  <Trash2 className="size-3.5" />
                </AdminButton>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}
