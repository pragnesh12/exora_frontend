"use client";

import { Loader2, Plus, Save, Trash2 } from "lucide-react";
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
import type { ServiceRow } from "@/lib/admin-types";

export function ServicesTab({
  services,
  onSaveService,
  onDeleteService,
}: {
  services: ServiceRow[];
  onSaveService: (service: ServiceRow, isNew: boolean) => Promise<void>;
  onDeleteService: (id: string) => Promise<void>;
}) {
  const [drafts, setDrafts] = useState<ServiceRow[]>(services);
  const [newIds, setNewIds] = useState<Set<string>>(new Set());
  const [busyId, setBusyId] = useState<string | null>(null);

  function addService() {
    const id = slugifyId("service", "svc");
    const nextOrder = drafts.reduce((m, r) => Math.max(m, r.sort_order), 0) + 1;
    setDrafts((prev) => [
      ...prev,
      {
        id,
        name: "New Service",
        description: "",
        status: "coming-soon",
        is_active: true,
        sort_order: nextOrder,
      },
    ]);
    setNewIds((prev) => new Set(prev).add(id));
  }

  function updateDraft(id: string, patch: Partial<ServiceRow>) {
    setDrafts((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }

  async function save(svc: ServiceRow) {
    setBusyId(svc.id);
    try {
      await onSaveService(svc, newIds.has(svc.id));
      setNewIds((prev) => {
        const next = new Set(prev);
        next.delete(svc.id);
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
    if (!window.confirm("Delete this service?")) return;
    setBusyId(id);
    try {
      await onDeleteService(id);
      setDrafts((prev) => prev.filter((row) => row.id !== id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminCard
      title="Services & Vision Roadmap"
      description="Flip any service from Coming soon to Available when you launch it."
      actions={
        <AdminButton variant="outline" size="sm" onClick={addService}>
          <Plus className="size-4" />
          Add service
        </AdminButton>
      }
    >
      <div className="space-y-4">
        {drafts.map((svc) => {
          const isBusy = busyId === svc.id;
          return (
            <div key={svc.id} className="rounded-2xl border border-gold/25 bg-navy/50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-ivory">{svc.name}</h3>
                  <StatusBadge tone={svc.status === "available" ? "gold" : "neutral"}>
                    {svc.status === "available" ? "Available" : "Coming soon"}
                  </StatusBadge>
                  {newIds.has(svc.id) && <StatusBadge tone="amber">Unsaved</StatusBadge>}
                </div>
                <div className="flex gap-2">
                  <AdminButton size="sm" disabled={isBusy} onClick={() => save(svc)}>
                    {isBusy ? <Loader2 className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                    Save
                  </AdminButton>
                  <AdminButton variant="danger" size="sm" disabled={isBusy} onClick={() => remove(svc.id)}>
                    <Trash2 className="size-3.5" />
                  </AdminButton>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-[1fr_10rem_6rem]">
                <AdminField label="Service Name">
                  <AdminInput value={svc.name} onChange={(e) => updateDraft(svc.id, { name: e.target.value })} />
                </AdminField>
                <AdminField label="Status">
                  <AdminSelect
                    value={svc.status}
                    onChange={(e) =>
                      updateDraft(svc.id, { status: e.target.value as ServiceRow["status"] })
                    }
                  >
                    <option value="available">Available</option>
                    <option value="coming-soon">Coming soon</option>
                  </AdminSelect>
                </AdminField>
                <AdminField label="Order">
                  <AdminInput
                    type="number"
                    value={svc.sort_order}
                    onChange={(e) => updateDraft(svc.id, { sort_order: Number(e.target.value) || 0 })}
                  />
                </AdminField>
                <AdminField label="Description" className="md:col-span-3">
                  <AdminInput
                    value={svc.description}
                    onChange={(e) => updateDraft(svc.id, { description: e.target.value })}
                  />
                </AdminField>
                <div className="md:col-span-3">
                  <AdminToggle
                    checked={svc.is_active}
                    onChange={(checked) => updateDraft(svc.id, { is_active: checked })}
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
