"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2, X } from "lucide-react";
import type { AccentTheme, ServiceCategory, ServiceRecord } from "@/types/cms";

const EMPTY_SERVICE = {
  slug: "",
  title: "",
  shortTitle: "",
  tagline: "",
  summary: "",
  description: "",
  category: "web" as ServiceCategory,
  icon: "Code2",
  accentColor: "blue" as AccentTheme,
  href: "",
  featuresText: "",
  deliverablesText: "",
  technologiesText: "Next.js, TypeScript, Node.js, MongoDB",
  startingPrice: "$3,000+",
  timelineEstimate: "4–8 Weeks",
  featured: true,
  isActive: true,
  order: 10,
};

export default function AdminServicesTab({
  services,
  onServicesChange,
  onToast,
}: {
  services: ServiceRecord[];
  onServicesChange: (next: ServiceRecord[]) => void;
  onToast: (msg: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_SERVICE);

  function openNew() {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setShowForm(true);
  }

  function openEdit(srv: ServiceRecord) {
    setEditingId(srv.id);
    setForm({
      slug: srv.slug,
      title: srv.title,
      shortTitle: srv.shortTitle,
      tagline: srv.tagline,
      summary: srv.summary,
      description: srv.description,
      category: srv.category,
      icon: srv.icon,
      accentColor: srv.accentColor,
      href: srv.href,
      featuresText: srv.features.join("\n"),
      deliverablesText: srv.deliverables.join("\n"),
      technologiesText: srv.technologies.join(", "),
      startingPrice: srv.startingPrice,
      timelineEstimate: srv.timelineEstimate,
      featured: srv.featured,
      isActive: srv.isActive,
      order: srv.order,
    });
    setShowForm(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const slug = form.slug.trim().toLowerCase();
    const payload = {
      slug,
      title: form.title.trim(),
      shortTitle: form.shortTitle.trim() || form.title.trim(),
      tagline: form.tagline.trim(),
      summary: form.summary.trim(),
      description: form.description.trim() || form.summary.trim(),
      category: form.category,
      icon: form.icon,
      accentColor: form.accentColor,
      href: form.href.trim() || `/services/${slug}`,
      features: form.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      deliverables: form.deliverablesText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: form.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      startingPrice: form.startingPrice.trim(),
      timelineEstimate: form.timelineEstimate.trim(),
      featured: form.featured,
      isActive: form.isActive,
      order: Number(form.order) || 10,
    };

    const url = editingId
      ? `/api/admin/services/${editingId}`
      : "/api/admin/services";
    const method = editingId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Failed to save service");
      return;
    }

    if (editingId) {
      onServicesChange(
        services.map((s) => (s.id === editingId ? data.service : s))
      );
      onToast("Service updated");
    } else {
      onServicesChange([...services, data.service]);
      onToast("Service created and published at " + data.service.href);
    }
    setShowForm(false);
  }

  async function toggleActive(srv: ServiceRecord) {
    const res = await fetch(`/api/admin/services/${srv.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !srv.isActive }),
    });
    const data = await res.json();
    if (res.ok) {
      onServicesChange(
        services.map((s) => (s.id === srv.id ? data.service : s))
      );
      onToast("Service status updated");
    }
  }

  async function removeService(id: string) {
    const res = await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    if (res.ok) {
      onServicesChange(services.filter((s) => s.id !== id));
      onToast("Service removed");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Dynamic Services Catalog ({services.length})
          </h2>
          <p className="text-xs text-slate-400">
            New services automatically appear in the Navbar, Homepage, and /services/[slug].
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="glass-panel space-y-4 rounded-2xl border border-cyan-400/35 p-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">
              {editingId ? "Edit Service" : "Create New Service"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <input
              required
              placeholder="Service Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="slug-name"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Short Nav Title"
              value={form.shortTitle}
              onChange={(e) => setForm({ ...form, shortTitle: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Tagline"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Starting Price (e.g. $3,500+)"
              value={form.startingPrice}
              onChange={(e) =>
                setForm({ ...form, startingPrice: e.target.value })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Timeline (e.g. 4–8 Weeks)"
              value={form.timelineEstimate}
              onChange={(e) =>
                setForm({ ...form, timelineEstimate: e.target.value })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <select
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value as ServiceCategory,
                })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            >
              <option value="web">Web</option>
              <option value="mobile">Mobile</option>
              <option value="ai">AI</option>
              <option value="erp-crm">ERP &amp; CRM</option>
              <option value="digital-marketing">Digital Marketing</option>
              <option value="cloud">Cloud / DevOps</option>
            </select>
            <select
              value={form.icon}
              onChange={(e) => setForm({ ...form, icon: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            >
              <option value="Globe">Globe</option>
              <option value="Smartphone">Smartphone</option>
              <option value="BrainCircuit">BrainCircuit</option>
              <option value="Layers">Layers</option>
              <option value="TrendingUp">TrendingUp</option>
              <option value="Cloud">Cloud</option>
              <option value="Code2">Code2</option>
              <option value="Rocket">Rocket</option>
            </select>
            <input
              placeholder="Route href (defaults to /services/<slug>)"
              value={form.href}
              onChange={(e) => setForm({ ...form, href: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <textarea
            required
            rows={2}
            placeholder="Card Summary..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
          <textarea
            required
            rows={2}
            placeholder="Full Architecture Description..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <textarea
              rows={3}
              placeholder="Features (one per line)"
              value={form.featuresText}
              onChange={(e) =>
                setForm({ ...form, featuresText: e.target.value })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <textarea
              rows={3}
              placeholder="Deliverables (one per line)"
              value={form.deliverablesText}
              onChange={(e) =>
                setForm({ ...form, deliverablesText: e.target.value })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <input
            placeholder="Technologies comma-separated"
            value={form.technologiesText}
            onChange={(e) =>
              setForm({ ...form, technologiesText: e.target.value })
            }
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950"
            >
              {editingId ? "Update Service" : "Publish Service"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((srv) => (
          <div key={srv.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-[11px] text-amber-300">
                  {srv.href} • Order #{srv.order}
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {srv.title}
                </h3>
                <p className="text-xs text-cyan-300">
                  {srv.startingPrice} • {srv.timelineEstimate}
                </p>
              </div>
              <button
                type="button"
                onClick={() => removeService(srv.id)}
                title="Delete Service"
                className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 text-rose-300"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 line-clamp-2 text-xs text-slate-300">
              {srv.summary}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => toggleActive(srv)}
                className={`text-xs font-semibold ${
                  srv.isActive ? "text-emerald-300" : "text-slate-400"
                }`}
              >
                {srv.isActive ? "● Active on Site" : "○ Hidden"}
              </button>
              <button
                type="button"
                onClick={() => openEdit(srv)}
                className="text-xs font-semibold text-cyan-300 hover:underline"
              >
                Edit Service
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
