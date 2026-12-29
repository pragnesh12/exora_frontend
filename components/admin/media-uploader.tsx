"use client";

import { Check, Copy, Loader2, Trash2, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";
import { AdminButton, AdminInput } from "@/components/admin/admin-ui";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type Folder = "reels" | "posters" | "branding";

export function MediaUploader({
  label,
  value,
  onChange,
  folder,
  kind,
  hint,
  onError,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: Folder;
  kind: "video" | "image";
  hint?: string;
  onError?: (message: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [copied, setCopied] = useState(false);

  const accept =
    kind === "video"
      ? "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
      : "image/jpeg,image/png,image/webp,image/svg+xml,image/avif,.jpg,.jpeg,.png,.webp,.svg,.avif";

  async function uploadFile(file: File) {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      onError?.("Supabase client is not available.");
      return;
    }

    const maxBytes = kind === "video" ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    if (file.size > maxBytes) {
      onError?.(
        kind === "video"
          ? "Video is larger than 50 MB. Compress it first (aim for under 10 MB for fast loading)."
          : "Image is larger than 10 MB. Please upload a smaller image.",
      );
      return;
    }

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]+/g, "-")
      .replace(/-+/g, "-");
    const objectPath = `${folder}/${Date.now()}-${safeName}`;

    setUploading(true);
    try {
      const { error: uploadError } = await supabase.storage
        .from("media")
        .upload(objectPath, file, {
          cacheControl: "31536000",
          upsert: true,
          contentType: file.type || undefined,
        });

      if (uploadError) {
        onError?.(uploadError.message);
        return;
      }

      const { data } = supabase.storage.from("media").getPublicUrl(objectPath);
      onChange(data.publicUrl);
    } catch {
      onError?.("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function copyUrl() {
    if (!value) return;
    await navigator.clipboard.writeText(value).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  const hasPreview = Boolean(value && (value.startsWith("http") || value.startsWith("/")));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium tracking-wide text-ivory/85">{label}</span>
        <span className="text-[11px] text-ivory/45">Bucket: media/{folder}/</span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files?.[0];
          if (file) void uploadFile(file);
        }}
        className={cn(
          "flex flex-col gap-3 rounded-xl border border-dashed p-3.5 transition-colors sm:flex-row sm:items-center",
          dragOver ? "border-gold bg-gold/10" : "border-gold/30 bg-navy/45",
        )}
      >
        {hasPreview && (
          <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-gold/30 bg-navy">
            {kind === "video" ? (
              <video
                key={value}
                src={value}
                muted
                playsInline
                preload="metadata"
                className="size-full object-cover"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="size-full object-cover" />
            )}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept={accept}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void uploadFile(file);
              }}
            />
            <AdminButton
              type="button"
              variant="outline"
              size="sm"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
            >
              {uploading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadCloud className="size-3.5" />
                  Upload {kind}
                </>
              )}
            </AdminButton>
            {value && (
              <>
                <AdminButton type="button" variant="ghost" size="sm" onClick={copyUrl}>
                  {copied ? <Check className="size-3.5 text-gold" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy URL"}
                </AdminButton>
                <AdminButton
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onChange("")}
                  aria-label="Clear URL"
                >
                  <Trash2 className="size-3.5 text-red-300" />
                </AdminButton>
              </>
            )}
          </div>
          <AdminInput
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              kind === "video"
                ? "Paste MP4 URL or upload above"
                : "Paste image URL or upload above"
            }
            className="h-9 text-xs"
          />
        </div>
      </div>

      {hint && <p className="text-xs text-ivory/50">{hint}</p>}
    </div>
  );
}
