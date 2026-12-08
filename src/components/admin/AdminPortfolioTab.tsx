"use client";

import { useState, type FormEvent } from "react";
import { Plus, Star, Trash2, X } from "lucide-react";
import type {
  AccentTheme,
  PortfolioCategory,
  PortfolioProjectRecord,
} from "@/types/cms";

const EMPTY_FORM = {
  slug: "",
  title: "",
  client: "",
  location: "Dehradun / Global",
  category: "web" as PortfolioCategory,
  summary: "",
  challenge: "",
  solution: "",
  impact: "",
  metricsText: "Conversion: +180%, Load Time: 0.6s, Rating: 4.9/5",
  technologiesText: "Next.js, TypeScript, Three.js, Node.js, MongoDB",
  liveUrl: "https://digitalinapp.com",
  accentTheme: "blue" as AccentTheme,
  featured: true,
  isPublished: true,
  order: 10,
  year: "2026",
};

export default function AdminPortfolioTab({
  projects,
  onProjectsChange,
  onToast,
}: {
  projects: PortfolioProjectRecord[];
  onProjectsChange: (next: PortfolioProjectRecord[]) => void;
  onToast: (msg: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  function openNew() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  }

  function openEdit(proj: PortfolioProjectRecord) {
    setEditingId(proj.id);
    setForm({
      slug: proj.slug,
      title: proj.title,
      client: proj.client,
      location: proj.location,
      category: proj.category,
      summary: proj.summary,
      challenge: proj.challenge,
      solution: proj.solution,
      impact: proj.impact,
      metricsText: proj.metrics.map((m) => `${m.label}: ${m.value}`).join(", "),
      technologiesText: proj.technologies.join(", "),
      liveUrl: proj.liveUrl,
      accentTheme: proj.accentTheme,
      featured: proj.featured,
      isPublished: proj.isPublished,
      order: proj.order,
      year: proj.year,
    });
    setShowForm(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const metrics = form.metricsText
      .split(",")
      .map((pair) => {
        const [label, ...rest] = pair.split(":");
        const value = rest.join(":").trim();
        if (!label?.trim() || !value) return null;
        return { label: label.trim(), value };
      })
      .filter(Boolean);

    const technologies = form.technologiesText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      slug: form.slug.trim().toLowerCase(),
      title: form.title.trim(),
      client: form.client.trim(),
      location: form.location.trim(),
      category: form.category,
      summary: form.summary.trim(),
      challenge: form.challenge.trim(),
      solution: form.solution.trim(),
      impact: form.impact.trim(),
      metrics,
      technologies,
      liveUrl: form.liveUrl.trim(),
      accentTheme: form.accentTheme,
      featured: form.featured,
      isPublished: form.isPublished,
      order: Number(form.order) || 10,
      year: form.year.trim() || "2026",
    };

    const url = editingId
      ? `/api/admin/portfolio/${editingId}`
      : "/api/admin/portfolio";
    const method = editingId ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Could not save project");
      return;
    }

    if (editingId) {
      onProjectsChange(
        projects.map((p) => (p.id === editingId ? data.project : p))
      );
      onToast("Portfolio project updated");
    } else {
      onProjectsChange([...projects, data.project]);
      onToast("Portfolio project added");
    }
    setShowForm(false);
  }

  async function toggleFlag(
    proj: PortfolioProjectRecord,
    field: "featured" | "isPublished"
  ) {
    const res = await fetch(`/api/admin/portfolio/${proj.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !proj[field] }),
    });
    const data = await res.json();
    if (res.ok) {
      onProjectsChange(
        projects.map((p) => (p.id === proj.id ? data.project : p))
      );
      onToast("Updated project visibility");
    }
  }

  async function removeProject(id: string) {
    const res = await fetch(`/api/admin/portfolio/${id}`, { method: "DELETE" });
    if (res.ok) {
      onProjectsChange(projects.filter((p) => p.id !== id));
      onToast("Project deleted");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Portfolio Case Studies ({projects.length})
          </h2>
          <p className="text-xs text-slate-400">
            Changes sync immediately to the Homepage and /portfolio page.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-4 py-2.5 text-xs font-bold text-slate-950"
        >
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="glass-panel space-y-4 rounded-2xl border border-cyan-400/35 p-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-bold text-white">
              {editingId ? "Edit Project" : "New Portfolio Project"}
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
              placeholder="Project Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="slug-like-this"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              required
              placeholder="Client Name"
              value={form.client}
              onChange={(e) => setForm({ ...form, client: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <select
              value={form.category}
              onChange={(e) =>
                setForm({
                  ...form,
                  category: e.target.value as PortfolioCategory,
                })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            >
              <option value="web">Web Platform</option>
              <option value="mobile">Mobile App</option>
              <option value="ai">AI System</option>
              <option value="erp-crm">ERP &amp; CRM</option>
              <option value="digital-marketing">Digital Marketing</option>
            </select>
            <select
              value={form.accentTheme}
              onChange={(e) =>
                setForm({
                  ...form,
                  accentTheme: e.target.value as AccentTheme,
                })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            >
              <option value="blue">Electric Blue</option>
              <option value="gold">Liquid Gold</option>
              <option value="purple">Cosmic Purple</option>
            </select>
          </div>

          <textarea
            required
            rows={2}
            placeholder="Executive summary..."
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <textarea
              rows={2}
              placeholder="Challenge..."
              value={form.challenge}
              onChange={(e) => setForm({ ...form, challenge: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <textarea
              rows={2}
              placeholder="Solution..."
              value={form.solution}
              onChange={(e) => setForm({ ...form, solution: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <textarea
              rows={2}
              placeholder="Business Impact..."
              value={form.impact}
              onChange={(e) => setForm({ ...form, impact: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Metrics (e.g. Conversion: +210%, Speed: 0.7s)"
              value={form.metricsText}
              onChange={(e) => setForm({ ...form, metricsText: e.target.value })}
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
            <input
              placeholder="Technologies comma-separated"
              value={form.technologiesText}
              onChange={(e) =>
                setForm({ ...form, technologiesText: e.target.value })
              }
              className="rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-5 text-xs text-slate-300">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Featured on Home
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) =>
                    setForm({ ...form, isPublished: e.target.checked })
                  }
                />
                Published
              </label>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950"
            >
              {editingId ? "Update Project" : "Create Project"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((proj) => (
          <div key={proj.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-amber-300 uppercase">
                  <span>{proj.category}</span>
                  <span>•</span>
                  <span>{proj.year}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {proj.title}
                </h3>
                <p className="text-xs text-cyan-300">
                  {proj.client} ({proj.location})
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleFlag(proj, "featured")}
                  title="Toggle Featured"
                  className={`rounded-lg border p-2 ${
                    proj.featured
                      ? "border-amber-400/50 bg-amber-400/15 text-amber-300"
                      : "border-white/10 bg-white/5 text-slate-400"
                  }`}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeProject(proj.id)}
                  title="Delete Project"
                  className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mt-2.5 line-clamp-2 text-xs text-slate-300">
              {proj.summary}
            </p>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => toggleFlag(proj, "isPublished")}
                className={`text-xs font-semibold ${
                  proj.isPublished ? "text-emerald-300" : "text-slate-400"
                }`}
              >
                {proj.isPublished ? "● Published" : "○ Draft"}
              </button>
              <button
                type="button"
                onClick={() => openEdit(proj)}
                className="text-xs font-semibold text-cyan-300 hover:underline"
              >
                Edit Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
