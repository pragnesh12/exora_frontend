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
import type { FaqRow } from "@/lib/admin-types";

export function FaqsTab({
  faqs,
  onSaveFaq,
  onDeleteFaq,
}: {
  faqs: FaqRow[];
  onSaveFaq: (faq: FaqRow, isNew: boolean) => Promise<void>;
  onDeleteFaq: (id: string) => Promise<void>;
}) {
  const [drafts, setDrafts] = useState<FaqRow[]>(faqs);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  function addFaq() {
    const id = slugifyId("faq", "faq");
    const nextOrder = drafts.reduce((m, r) => Math.max(m, r.sort_order), 0) + 1;
    setDrafts((prev) => [
      ...prev,
      {
        id,
        question: "New question?",
        answer: "",
        needs_review: false,
        is_active: true,
        sort_order: nextOrder,
      },
    ]);
    setNewIds((prev) => new Set(prev).add(id));
  }

  function updateDraft(id: string, patch: Partial<FaqRow>) {
    setDrafts((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function save(faq: FaqRow) {
    setBusyId(faq.id);
    try {
      await onSaveFaq(faq, newIds.has(faq.id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(faq.id);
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
    if (!window.confirm("Delete this FAQ?")) return;
    setBusyId(id);
    try {
      await onDeleteFaq(id);
      setDrafts((prev) => prev.filter((row) => row.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminCard
      title="FAQs"
      description="Use [DELIVERY TIME] or [CITY] in answers to auto-fill from Brand & Contact."
      actions={
        <AdminButton variant="outline" size="sm" onClick={addFaq}>
          <Plus className="size-4" />
          Add FAQ
        </AdminButton>
      }
    >
      <div className="space-y-4">
        {drafts.map((faq) => {
          const isBusy = busyId === faq.id;
          return (
            <div key={faq.id} className="rounded-2xl border border-gold/25 bg-navy/50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-ivory/45">#{faq.sort_order}</span>
                  {faq.needs_review && <StatusBadge tone="amber">Draft badge on</StatusBadge>}
                  {newIds.has(faq.id) && <StatusBadge tone="gold">Unsaved</StatusBadge>}
                  {!faq.is_active && <StatusBadge tone="neutral">Hidden</StatusBadge>}
                </div>
                <div className="flex gap-2">
                  <AdminButton size="sm" disabled={isBusy} onClick={() => save(faq)}>
                    {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                    Save
                  </AdminButton>
                  <AdminButton variant="danger" size="sm" disabled={isBusy} onClick={() => remove(faq.id)}>
                    <Trash2 className="size-3.5" />
                  </AdminButton>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-[1fr_6rem]">
                <AdminField label="Question">
                  <AdminInput
                    value={faq.question}
                    onChange={(e) => updateDraft(faq.id, { question: e.target.value })}
                  />
                </AdminField>
                <AdminField label="Order">
                  <AdminInput
                    type="number"
                    value={faq.sort_order}
                    onChange={(e) => updateDraft(faq.id, { sort_order: Number(e.target.value) || 0 })}
                  />
                </AdminField>
                <AdminField label="Answer" className="md:col-span-2">
                  <AdminTextarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => updateDraft(faq.id, { answer: e.target.value })}
                  />
                </AdminField>
                <div className="grid gap-3 sm:grid-cols-2 md:col-span-2">
                  <AdminToggle
                    checked={faq.is_active}
                    onChange={(checked) => updateDraft(faq.id, { is_active: checked })}
                    label="Visible on website"
                  />
                  <AdminToggle
                    checked={faq.needs_review}
                    onChange={(checked) => updateDraft(faq.id, { needs_review: checked })}
                    label="Show draft review badge"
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
