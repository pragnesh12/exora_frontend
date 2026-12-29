"use client";

import { Loader2, Plus, Save, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminSelect,
  AdminToggle,
  StatusBadge,
  slugifyId,
} from "@/components/admin/admin-ui";
import { MediaUploader } from "@/components/admin/media-uploader";
import { SCENE_OPTIONS, type ReelRow, type SiteSettingsRow } from "@/lib/admin-types";
import type { SceneName } from "@/content/site";

export function ReelsVideosTab({
  settings,
  reels,
  onSaveSettings,
  onSaveReel,
  onDeleteReel,
  saving,
  onError,
}: {
  settings: SiteSettingsRow;
  reels: ReelRow[];
  onSaveSettings: (patch: Partial<SiteSettingsRow>) => Promise<void>;
  onSaveReel: (reel: ReelRow, isNew: boolean) => Promise<void>;
  onDeleteReel: (id: string) => Promise<void>;
  saving: boolean;
  onError: (msg: string) => void;
}) {
  const [heroVideoUrl, setHeroVideoUrl] = useState(settings.hero_video_url ?? "");
  const [heroVideoPosterUrl, setHeroVideoPosterUrl] = useState(
    settings.hero_video_poster_url ?? "",
  );
  const [heroVideoTitle, setHeroVideoTitle] = useState(settings.hero_video_title ?? "");
  const [heroFeaturedReelId, setHeroFeaturedReelId] = useState(
    settings.hero_featured_reel_id ?? "",
  );

  const [drafts, setDrafts] = useState<ReelRow[]>(reels);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  function addReel() {
    const id = slugifyId("reel", "reel");
    const nextOrder =
      drafts.reduce((max, item) => Math.max(max, item.sort_order), 0) + 1;
    const created: ReelRow = {
      id,
      title: "New Reel",
      video_url: "",
      poster_url: "",
      scene: "haldi",
      is_featured_hero: false,
      is_active: true,
      sort_order: nextOrder,
    };
    setDrafts((prev) => [...prev, created]);
    setNewIds((prev) => new Set(prev).add(id));
  }

  function updateDraft(id: string, patch: Partial<ReelRow>) {
    setDrafts((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function saveHeroOverride() {
    await onSaveSettings({
      hero_video_url: heroVideoUrl.trim() || null,
      hero_video_poster_url: heroVideoPosterUrl.trim() || null,
      hero_video_title: heroVideoTitle.trim() || null,
      hero_featured_reel_id: heroFeaturedReelId.trim() || null,
    });
  }

  async function handleSaveReel(reel: ReelRow) {
    setBusyId(reel.id);
    try {
      await onSaveReel(reel, newIds.has(reel.id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(reel.id);
        return next;
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    if (newIds.has(id)) {
      setDrafts((prev) => prev.filter((row) => row.id !== id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      return;
    }
    if (!window.confirm("Delete this reel from Supabase?")) return;
    setBusyId(id);
    try {
      await onDeleteReel(id);
      setDrafts((prev) => prev.filter((row) => row.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <AdminCard
        title="Hero Phone Video"
        description="Pick which video plays inside the glowing phone at the top of the homepage. Direct video URL overrides the featured reel."
        actions={
          <AdminButton onClick={saveHeroOverride} disabled={saving}>
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save hero video
          </AdminButton>
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          <MediaUploader
            label="Custom Hero Video Override (optional)"
            value={heroVideoUrl}
            onChange={setHeroVideoUrl}
            folder="reels"
            kind="video"
            hint="Leave empty to play the featured reel below automatically."
            onError={onError}
          />
          <MediaUploader
            label="Custom Hero Poster (optional)"
            value={heroVideoPosterUrl}
            onChange={setHeroVideoPosterUrl}
            folder="posters"
            kind="image"
            onError={onError}
          />
          <AdminField label="Featured Reel (when no custom override)">
            <AdminSelect
              value={heroFeaturedReelId}
              onChange={(e) => setHeroFeaturedReelId(e.target.value)}
            >
              <option value="">Auto (flagged reel or first with video)</option>
              {drafts.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title} ({item.id})
                </option>
              ))}
            </AdminSelect>
          </AdminField>
          <AdminField label="Hero Phone Label Override (optional)">
            <AdminInput
              value={heroVideoTitle}
              onChange={(e) => setHeroVideoTitle(e.target.value)}
              placeholder="e.g. Highlights 2026"
            />
          </AdminField>
        </div>
      </AdminCard>

      <AdminCard
        title="All Reels & Showcase Videos"
        description="Upload vertical 9:16 MP4/WebM reels directly to Supabase Storage (media/reels/) or paste external URLs."
        actions={
          <AdminButton variant="outline" size="sm" onClick={addReel}>
            <Plus className="size-4" />
            Add reel
          </AdminButton>
        }
      >
        <div className="space-y-5">
          {drafts.map((reel) => {
            const isNew = newIds.has(reel.id);
            const isBusy = busyId === reel.id;
            return (
              <div
                key={reel.id}
                className="rounded-2xl border border-gold/25 bg-navy/50 p-4 sm:p-5"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg text-ivory">{reel.title || "Untitled"}</h3>
                    <span className="text-xs text-ivory/45">{reel.id}</span>
                    {isNew && <StatusBadge tone="amber">Unsaved</StatusBadge>}
                    {reel.is_featured_hero && (
                      <StatusBadge tone="gold">
                        <Star className="mr-1 size-3 fill-current" />
                        Hero
                      </StatusBadge>
                    )}
                    {!reel.is_active && <StatusBadge tone="neutral">Hidden</StatusBadge>}
                  </div>
                  <div className="flex items-center gap-2">
                    <AdminButton
                      size="sm"
                      disabled={isBusy}
                      onClick={() => handleSaveReel(reel)}
                    >
                      {isBusy ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <Save className="size-3.5" />
                      )}
                      Save
                    </AdminButton>
                    <AdminButton
                      variant="danger"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => handleDelete(reel.id)}
                      aria-label="Delete reel"
                    >
                      <Trash2 className="size-3.5" />
                    </AdminButton>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <AdminField label="Title">
                    <AdminInput
                      value={reel.title}
                      onChange={(e) => updateDraft(reel.id, { title: e.target.value })}
                    />
                  </AdminField>
                  <AdminField label="Fallback Illustrated Scene">
                    <AdminSelect
                      value={reel.scene}
                      onChange={(e) =>
                        updateDraft(reel.id, { scene: e.target.value as SceneName })
                      }
                    >
                      {SCENE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </AdminSelect>
                  </AdminField>
                  <AdminField label="Display Order">
                    <AdminInput
                      type="number"
                      value={reel.sort_order}
                      onChange={(e) =>
                        updateDraft(reel.id, { sort_order: Number(e.target.value) || 0 })
                      }
                    />
                  </AdminField>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <MediaUploader
                    label="Reel Video (MP4 / WebM)"
                    value={reel.video_url}
                    onChange={(v) => updateDraft(reel.id, { video_url: v })}
                    folder="reels"
                    kind="video"
                    onError={onError}
                  />
                  <MediaUploader
                    label="Poster / Cover Frame (JPG / PNG / WebP)"
                    value={reel.poster_url}
                    onChange={(v) => updateDraft(reel.id, { poster_url: v })}
                    folder="posters"
                    kind="image"
                    onError={onError}
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <AdminToggle
                    checked={reel.is_active}
                    onChange={(checked) => updateDraft(reel.id, { is_active: checked })}
                    label="Visible on website"
                    description="Turn off to hide without deleting."
                  />
                  <AdminToggle
                    checked={reel.is_featured_hero}
                    onChange={(checked) =>
                      updateDraft(reel.id, { is_featured_hero: checked })
                    }
                    label="Feature in Hero phone"
                    description="Plays in the hero if no custom override is set."
                  />
                </div>
              </div>
            );
          })}
        </div>
      </AdminCard>
    </div>
  );
}
