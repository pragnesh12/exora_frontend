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
import type { PackageRow } from "@/lib/admin-types";

export function PackagesTab({
  packages,
  onSavePackage,
  onDeletePackage,
}: {
  packages: PackageRow[];
  onSavePackage: (pkg: PackageRow, isNew: boolean) => Promise<void>;
  onDeletePackage: (id: string) => Promise<void>;
}) {
  const [drafts, setDrafts] = useState<PackageRow[]>(packages);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  function addPackage() {
    const id = slugifyId("package", "pkg");
    const nextOrder = drafts.reduce((m, r) => Math.max(m, r.sort_order), 0) + 1;
    setDrafts((prev) => [
      ...prev,
      {
        id,
        name: "New Package",
        summary: "",
        price: "Message us for pricing",
        inclusions: ["1 vertical highlight reel"],
        cta: "Book Package",
        message: "Hi Exora Events, I am interested in this reel package.",
        is_active: true,
        sort_order: nextOrder,
      },
    ]);
    setNewIds((prev) => new Set(prev).add(id));
  }

  function updateDraft(id: string, patch: Partial<PackageRow>) {
    setDrafts((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function save(pkg: PackageRow) {
    setBusyId(pkg.id);
    try {
      await onSavePackage(pkg, newIds.has(pkg.id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(pkg.id);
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
    if (!window.confirm("Delete this package?")) return;
    setBusyId(id);
    try {
      await onDeletePackage(id);
      setDrafts((prev) => prev.filter((row) => row.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminCard
      title="Packages"
      description="Edit pricing cards, inclusions (one per line), and prefilled WhatsApp booking messages."
      actions={
        <AdminButton variant="outline" size="sm" onClick={addPackage}>
          <Plus className="size-4" />
          Add package
        </AdminButton>
      }
    >
      <div className="space-y-5">
        {drafts.map((pkg) => {
          const isBusy = busyId === pkg.id;
          return (
            <div key={pkg.id} className="rounded-2xl border border-gold/25 bg-navy/50 p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-ivory">{pkg.name}</h3>
                  {newIds.has(pkg.id) && <StatusBadge tone="amber">Unsaved</StatusBadge>}
                  {!pkg.is_active && <StatusBadge tone="neutral">Hidden</StatusBadge>}
                </div>
                <div className="flex gap-2">
                  <AdminButton size="sm" disabled={isBusy} onClick={() => save(pkg)}>
                    {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                    Save
                  </AdminButton>
                  <AdminButton variant="danger" size="sm" disabled={isBusy} onClick={() => remove(pkg.id)}>
                    <Trash2 className="size-3.5" />
                  </AdminButton>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <AdminField label="Package Name">
                  <AdminInput value={pkg.name} onChange={(e) => updateDraft(pkg.id, { name: e.target.value })} />
                </AdminField>
                <AdminField label="Price Text">
                  <AdminInput value={pkg.price} onChange={(e) => updateDraft(pkg.id, { price: e.target.value })} />
                </AdminField>
                <AdminField label="Display Order">
                  <AdminInput
                    type="number"
                    value={pkg.sort_order}
                    onChange={(e) => updateDraft(pkg.id, { sort_order: Number(e.target.value) || 0 })}
                  />
                </AdminField>
                <AdminField label="Summary" className="md:col-span-2">
                  <AdminInput value={pkg.summary} onChange={(e) => updateDraft(pkg.id, { summary: e.target.value })} />
                </AdminField>
                <AdminField label="Button Label">
                  <AdminInput value={pkg.cta} onChange={(e) => updateDraft(pkg.id, { cta: e.target.value })} />
                </AdminField>
                <AdminField label="Inclusions (one per line)" className="md:col-span-3">
                  <AdminTextarea
                    rows={3}
                    value={(pkg.inclusions ?? []).join("\n")}
                    onChange={(e) =>
                      updateDraft(pkg.id, {
                        inclusions: e.target.value.split("\n"),
                      })
                    }
                  />
                </AdminField>
                <AdminField label="Prefilled WhatsApp Message" className="md:col-span-3">
                  <AdminInput value={pkg.message} onChange={(e) => updateDraft(pkg.id, { message: e.target.value })} />
                </AdminField>
                <div className="md:col-span-3">
                  <AdminToggle
                    checked={pkg.is_active}
                    onChange={(checked) => updateDraft(pkg.id, { is_active: checked })}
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
