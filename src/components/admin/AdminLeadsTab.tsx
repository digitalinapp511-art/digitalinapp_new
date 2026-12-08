"use client";

import { useState } from "react";
import {
  Download,
  Mail,
  MessageCircle,
  Search,
  Trash2,
} from "lucide-react";
import type { LeadRecord, LeadStatus } from "@/types/cms";
import { formatWhatsAppUrl } from "@/lib/utils";

const STATUS_OPTIONS: LeadStatus[] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "archived",
];

const STATUS_BADGE: Record<LeadStatus, string> = {
  new: "border-cyan-400/40 bg-cyan-400/15 text-cyan-200",
  contacted: "border-blue-400/40 bg-blue-400/15 text-blue-200",
  qualified: "border-purple-400/40 bg-purple-400/15 text-purple-200",
  proposal: "border-amber-400/40 bg-amber-400/15 text-amber-200",
  won: "border-emerald-400/40 bg-emerald-400/15 text-emerald-200",
  archived: "border-white/15 bg-white/5 text-slate-400",
};

export default function AdminLeadsTab({
  leads,
  onLeadsChange,
  onToast,
}: {
  leads: LeadRecord[];
  onLeadsChange: (next: LeadRecord[]) => void;
  onToast: (msg: string) => void;
}) {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});

  const filtered = leads.filter((l) => {
    if (statusFilter !== "all" && l.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.serviceInterest.toLowerCase().includes(q)
      );
    }
    return true;
  });

  async function updateLeadField(
    id: string,
    payload: { status?: LeadStatus; notes?: string }
  ) {
    const res = await fetch(`/api/admin/leads/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Update failed");
      return;
    }
    onLeadsChange(leads.map((l) => (l.id === id ? data.lead : l)));
    onToast("Lead updated");
  }

  async function removeLead(id: string) {
    const res = await fetch(`/api/admin/leads/${id}`, { method: "DELETE" });
    if (!res.ok) {
      onToast("Delete failed");
      return;
    }
    onLeadsChange(leads.filter((l) => l.id !== id));
    onToast("Lead removed");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStatusFilter("all")}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
              statusFilter === "all"
                ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                : "border-white/10 bg-white/5 text-slate-300"
            }`}
          >
            All ({leads.length})
          </button>
          {STATUS_OPTIONS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold capitalize ${
                statusFilter === st
                  ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                  : "border-white/10 bg-white/5 text-slate-300"
              }`}
            >
              {st} ({leads.filter((l) => l.status === st).length})
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter leads..."
              className="rounded-xl border border-white/12 bg-[#070614] py-2 pr-3 pl-9 text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>
          <a
            href="/api/admin/leads?format=csv"
            download="digital-in-app-leads.csv"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-3.5 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/20"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </a>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-sm text-slate-400">
          No leads found for this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((lead) => {
            const draft = notesDraft[lead.id] ?? lead.notes;
            return (
              <div key={lead.id} className="glass-panel rounded-2xl p-5">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-white">
                        {lead.name}
                      </h3>
                      <span
                        className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${STATUS_BADGE[lead.status]}`}
                      >
                        {lead.status}
                      </span>
                      <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-cyan-300">
                        {lead.serviceInterest}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                      <span>{lead.email}</span>
                      {lead.phone && <span>{lead.phone}</span>}
                      {lead.company && <span>Company: {lead.company}</span>}
                      <span>Budget: {lead.budget}</span>
                      <span>Timeline: {lead.timeline}</span>
                      <span>Source: {lead.sourcePage}</span>
                    </div>

                    <p className="mt-2 rounded-xl border border-white/10 bg-black/30 p-3 text-sm text-slate-200">
                      {lead.message}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <select
                      aria-label={`Change status for ${lead.name}`}
                      value={lead.status}
                      onChange={(e) =>
                        updateLeadField(lead.id, {
                          status: e.target.value as LeadStatus,
                        })
                      }
                      className="rounded-xl border border-white/15 bg-[#070614] px-3 py-2 text-xs font-semibold text-white capitalize focus:border-cyan-400 focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    {lead.phone && (
                      <a
                        href={formatWhatsAppUrl(
                          lead.phone,
                          `Hi ${lead.name}, thank you for contacting Digital In App regarding ${lead.serviceInterest}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Reply on WhatsApp"
                        className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-2 text-emerald-300 hover:bg-emerald-500/20"
                      >
                        <MessageCircle className="h-4 w-4" />
                      </a>
                    )}

                    <a
                      href={`mailto:${lead.email}?subject=${encodeURIComponent(`Re: ${lead.serviceInterest} — Digital In App`)}`}
                      title="Reply via Email"
                      className="rounded-xl border border-cyan-400/35 bg-cyan-400/10 p-2 text-cyan-300 hover:bg-cyan-400/20"
                    >
                      <Mail className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => removeLead(lead.id)}
                      title="Delete lead"
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) =>
                      setNotesDraft({ ...notesDraft, [lead.id]: e.target.value })
                    }
                    placeholder="Internal CRM notes (call summary, proposal link)..."
                    className="flex-1 rounded-xl border border-white/10 bg-[#070614]/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => updateLeadField(lead.id, { notes: draft })}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-white/10"
                  >
                    Save Note
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
