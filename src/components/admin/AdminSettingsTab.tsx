"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import type { SiteSettingsRecord } from "@/types/cms";

export default function AdminSettingsTab({
  settings,
  onSettingsChange,
  onToast,
}: {
  settings: SiteSettingsRecord;
  onSettingsChange: (next: SiteSettingsRecord) => void;
  onToast: (msg: string) => void;
}) {
  const [form, setForm] = useState(settings);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName: form.companyName,
        tagline: form.tagline,
        heroBadge: form.heroBadge,
        whatsappNumber: form.whatsappNumber,
        whatsappDefaultMessage: form.whatsappDefaultMessage,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        address: form.address,
        city: form.city,
        state: form.state,
        country: form.country,
        gaMeasurementId: form.gaMeasurementId,
        gscVerificationCode: form.gscVerificationCode,
        socialLinks: form.socialLinks,
        stats: form.stats,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "Failed to save settings");
      return;
    }
    onSettingsChange(data.settings);
    onToast("Global settings, Analytics & Search Console saved");
  }

  return (
    <form onSubmit={handleSave} className="glass-panel space-y-6 rounded-2xl p-6">
      <div className="border-b border-white/10 pb-3">
        <h2 className="font-display text-xl font-bold text-white">
          Google Analytics, Search Console, WhatsApp &amp; Brand Config
        </h2>
        <p className="text-xs text-slate-400">
          Live changes apply across the Navbar, Footer, WhatsApp Concierge, GA4 script, and Google Search Console verification tag.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Google Analytics 4 Measurement ID
          </label>
          <input
            placeholder="G-XXXXXXXXXX"
            value={form.gaMeasurementId}
            onChange={(e) =>
              setForm({ ...form, gaMeasurementId: e.target.value })
            }
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 font-mono text-sm text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Google Search Console Verification Token
          </label>
          <input
            placeholder="google-site-verification token"
            value={form.gscVerificationCode}
            onChange={(e) =>
              setForm({ ...form, gscVerificationCode: e.target.value })
            }
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 font-mono text-sm text-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            WhatsApp Business Number (Digits + Country Code)
          </label>
          <input
            required
            value={form.whatsappNumber}
            onChange={(e) =>
              setForm({ ...form, whatsappNumber: e.target.value })
            }
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 font-mono text-sm text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Contact Email (Lead Alerts &amp; Footer)
          </label>
          <input
            required
            type="email"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Contact Phone
          </label>
          <input
            required
            value={form.contactPhone}
            onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Dehradun Street Address
          </label>
          <input
            required
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Hero Authority Badge
          </label>
          <input
            value={form.heroBadge}
            onChange={(e) => setForm({ ...form, heroBadge: e.target.value })}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Default WhatsApp Pre-Filled Message
          </label>
          <input
            value={form.whatsappDefaultMessage}
            onChange={(e) =>
              setForm({ ...form, whatsappDefaultMessage: e.target.value })
            }
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>
      </div>

      <div className="flex justify-end border-t border-white/10 pt-4">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-6 py-3 text-xs font-bold text-slate-950"
        >
          <Save className="h-4 w-4" /> Save Global Settings
        </button>
      </div>
    </form>
  );
}
