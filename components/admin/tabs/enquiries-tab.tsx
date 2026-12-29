"use client";

import { Mail, Phone, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AdminButton,
  AdminCard,
  AdminInput,
  AdminSelect,
  StatusBadge,
} from "@/components/admin/admin-ui";
import { WhatsAppIcon } from "@/components/brand/social-icons";
import type { EnquiryRow, EnquiryStatus } from "@/lib/admin-types";
import { cn } from "@/lib/utils";

const FILTERS: { value: "all" | EnquiryStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "booked", label: "Booked" },
  { value: "archived", label: "Archived" },
];

export function EnquiriesTab({
  enquiries,
  brandName,
  onUpdateStatus,
  onDelete,
}: {
  enquiries: EnquiryRow[];
  brandName: string;
  onUpdateStatus: (id: string, status: EnquiryStatus) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        (item.email ?? "").toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.occasion.toLowerCase().includes(q)
      );
    });
  }, [enquiries, filter, query]);

  async function changeStatus(id: string, status: EnquiryStatus) {
    setBusyId(id);
    try {
      await onUpdateStatus(id, status);
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this enquiry permanently?")) return;
    setBusyId(id);
    try {
      await onDelete(id);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AdminCard
      title="Enquiries Inbox"
      description={`${enquiries.length} total lead${enquiries.length === 1 ? "" : "s"} saved directly from your website booking form.`}
    >
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => {
            const count =
              item.value === "all"
                ? enquiries.length
                : enquiries.filter((row) => row.status === item.value).length;
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-gold bg-gold text-navy"
                    : "border-gold/25 bg-navy/50 text-ivory/75 hover:border-gold/55 hover:text-ivory",
                )}
              >
                {item.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ivory/45" />
          <AdminInput
            placeholder="Search name, phone, city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-10 pl-10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-gold/15 bg-navy/40 px-6 py-12 text-center text-sm text-ivory/55">
          No enquiries match this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const digits = item.phone.replace(/\D/g, "");
            const waReply = `https://wa.me/${digits}?text=${encodeURIComponent(
              `Hi ${item.name}, thank you for contacting ${brandName} for your ${item.occasion} on ${item.event_date}!`,
            )}`;
            const isBusy = busyId === item.id;

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-gold/25 bg-navy/50 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-xl text-ivory">{item.name}</h3>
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
                    </div>
                    <p className="text-sm text-ivory/75">
                      <span className="text-gold">{item.occasion}</span> · {item.event_date} ·{" "}
                      {item.city}
                      {item.package_interest && (
                        <>
                          {" "}· <span className="text-ivory">{item.package_interest}</span>
                        </>
                      )}
                    </p>
                    <p className="text-xs text-ivory/50">
                      Submitted{" "}
                      {new Date(item.created_at).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <AdminSelect
                      aria-label={`Status for ${item.name}`}
                      value={item.status}
                      disabled={isBusy}
                      onChange={(e) => changeStatus(item.id, e.target.value as EnquiryStatus)}
                      wrapperClassName="w-36"
                      className="h-9 text-xs"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="booked">Booked</option>
                      <option value="archived">Archived</option>
                    </AdminSelect>
                    <AdminButton
                      variant="danger"
                      size="sm"
                      disabled={isBusy}
                      onClick={() => remove(item.id)}
                      aria-label="Delete enquiry"
                    >
                      <Trash2 className="size-3.5" />
                    </AdminButton>
                  </div>
                </div>

                {item.notes && (
                  <p className="mt-3 rounded-xl border border-gold/15 bg-navy-raised/60 px-3.5 py-2.5 text-sm text-ivory/85">
                    {item.notes}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={waReply}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-2 rounded-full bg-gold px-3.5 text-xs font-medium text-navy transition-colors hover:bg-[#d8b774]"
                  >
                    <WhatsAppIcon className="size-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${item.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-gold/35 px-3.5 text-xs text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <Phone className="size-3.5" />
                    {item.phone}
                  </a>
                  {item.email && (
                    <a
                      href={`mailto:${item.email}`}
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-gold/35 px-3.5 text-xs text-ivory transition-colors hover:border-gold hover:text-gold"
                    >
                      <Mail className="size-3.5" />
                      {item.email}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </AdminCard>
  );
}
