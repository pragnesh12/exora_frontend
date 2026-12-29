"use client";

import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AdminButton,
  AdminCard,
  AdminField,
  AdminInput,
  AdminTextarea,
  AdminToggle,
  StatusBadge,
  slugifyId,
} from "@/components/admin/admin-ui";
import type { TestimonialRow } from "@/lib/admin-types";

export function TestimonialsTab({
  testimonials,
  onSaveTestimonial,
  onDeleteTestimonial,
}: {
  testimonials: TestimonialRow[];
  onSaveTestimonial: (row: TestimonialRow, isNew: boolean) => Promise<void>;
  onDeleteTestimonial: (id: string) => Promise<void>;
}) {
  const [drafts, setDrafts] = useState<TestimonialRow[]>(testimonials);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  function addItem() {
    const id = slugifyId("review", "t");
    const nextOrder = drafts.reduce((m, r) => Math.max(m, r.sort_order), 0) + 1;
    setDrafts((prev) => [
      ...prev,
      {
        id,
        quote: "",
        author: "Couple Name",
        occasion: "Wedding Day",
        city: "Ahmedabad",
        is_active: true,
        sort_order: nextOrder,
      },
    ]);
    setNewIds((prev) => new Set(prev).add(id));
  }

  function updateDraft(id: string, patch: Partial<TestimonialRow>) {
    setDrafts((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function save(row: TestimonialRow) {
    setBusyId(row.id);
    try {
      await onSaveTestimonial(row, newIds.has(row.id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (newIds.has(id)) {
      setDrafts((prev) => prev.filter((row) => row.id !== id));
      return;
    }
    if (!window.confirm("Delete this testimonial?")) return;
    setBusyId(id);
    try {
      await onDeleteTestimonial(id);
      setDrafts((prev) => prev.filter((row) => row.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminCard
      title="Testimonials"
      description="Real couple quotes build trust before booking. Replace the starter reviews anytime."
      actions={
        <AdminButton variant="outline" size="sm" onClick={addItem}>
          <Plus className="size-4" />
          Add review
        </AdminButton>
      }
    >
      <div className="space-y-4">
        {drafts.map((row) => {
          const isBusy = busyId === row.id;
          return (
            <div key={row.id} className="rounded-2xl border border-gold/25 bg-navy/50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-serif text-lg text-ivory">{row.author || "Review"}</span>
                  {newIds.has(row.id) && <StatusBadge tone="amber">Unsaved</StatusBadge>}
                  {!row.is_active && <StatusBadge tone="neutral">Hidden</StatusBadge>}
                </div>
                <div className="flex gap-2">
                  <AdminButton size="sm" disabled={isBusy} onClick={() => save(row)}>
                    {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                    Save
                  </AdminButton>
                  <AdminButton variant="danger" size="sm" disabled={isBusy} onClick={() => remove(row.id)}>
                    <Trash2 className="size-3.5" />
                  </AdminButton>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                <AdminField label="Couple / Author Name">
                  <AdminInput
                    value={row.author}
                    onChange={(e) => updateDraft(row.id, { author: e.target.value })}
                  />
                </AdminField>
                <AdminField label="Occasion">
                  <AdminInput
                    value={row.occasion}
                    onChange={(e) => updateDraft(row.id, { occasion: e.target.value })}
                    placeholder="e.g. Haldi & Sangeet"
                  />
                </AdminField>
                <AdminField label="City / Order" className="grid grid-cols-[1fr_4.5rem] gap-2">
                  <AdminInput
                    value={row.city}
                    onChange={(e) => updateDraft(row.id, { city: e.target.value })}
                  />
                  <AdminInput
                    type="number"
                    aria-label="Order"
                    value={row.sort_order}
                    onChange={(e) =>
                      updateDraft(row.id, { sort_order: Number(e.target.value) || 0 })
                    }
                  />
                </AdminField>
                <AdminField label="Quote" className="md:col-span-3">
                  <AdminTextarea
                    rows={2}
                    value={row.quote}
                    onChange={(e) => updateDraft(row.id, { quote: e.target.value })}
                  />
                </AdminField>
                <div className="md:col-span-3">
                  <AdminToggle
                    checked={row.is_active}
                    onChange={(checked) => updateDraft(row.id, { is_active: checked })}
                    label="Visible on website"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AdminCard>
  );
}
