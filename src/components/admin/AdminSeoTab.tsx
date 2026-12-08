"use client";

import { useState, type FormEvent } from "react";
import { Globe, Save } from "lucide-react";
import type { SeoConfigRecord } from "@/types/cms";

export default function AdminSeoTab({
  configs,
  onConfigsChange,
  onToast,
}: {
  configs: SeoConfigRecord[];
  onConfigsChange: (next: SeoConfigRecord[]) => void;
  onToast: (msg: string) => void;
}) {
  const [selectedRoute, setSelectedRoute] = useState(
    configs[0]?.route ?? "/"
  );
  const current =
    configs.find((c) => c.route === selectedRoute) ?? configs[0];

  const [metaTitle, setMetaTitle] = useState(current?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(
    current?.metaDescription ?? ""
  );
  const [keywordsText, setKeywordsText] = useState(
    current?.keywords.join(", ") ?? ""
  );
  const [ogTitle, setOgTitle] = useState(current?.ogTitle ?? "");
  const [ogDescription, setOgDescription] = useState(
    current?.ogDescription ?? ""
  );
  const [canonicalUrl, setCanonicalUrl] = useState(
    current?.canonicalUrl ?? ""
  );
  const [noIndex, setNoIndex] = useState(Boolean(current?.noIndex));

  function selectRoute(route: string) {
    setSelectedRoute(route);
    const match = configs.find((c) => c.route === route);
    if (match) {
      setMetaTitle(match.metaTitle);
      setMetaDescription(match.metaDescription);
      setKeywordsText(match.keywords.join(", "));
      setOgTitle(match.ogTitle);
      setOgDescription(match.ogDescription);
      setCanonicalUrl(match.canonicalUrl);
      setNoIndex(match.noIndex);
    }
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!current) return;
    const res = await fetch("/api/admin/seo", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        route: current.route,
        pageLabel: current.pageLabel,
        metaTitle,
        metaDescription,
        keywords: keywordsText
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
        ogTitle,
        ogDescription,
        canonicalUrl,
        noIndex,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      onToast(data.error || "SEO update failed");
      return;
    }
    onConfigsChange(
      configs.map((c) => (c.route === data.config.route ? data.config : c))
    );
    onToast(`Saved SEO metadata for ${data.config.route}`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="glass-panel rounded-2xl p-4 lg:col-span-4">
        <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
          Managed Routes
        </h3>
        <div className="space-y-1.5">
          {configs.map((cfg) => (
            <button
              key={cfg.route}
              type="button"
              onClick={() => selectRoute(cfg.route)}
              className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs transition ${
                selectedRoute === cfg.route
                  ? "border border-cyan-400/50 bg-cyan-400/15 text-cyan-200"
                  : "text-slate-300 hover:bg-white/5"
              }`}
            >
              <span className="font-semibold">{cfg.pageLabel}</span>
              <span className="font-mono text-[11px] text-slate-400">
                {cfg.route}
              </span>
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="glass-panel space-y-4 rounded-2xl p-6 lg:col-span-8"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              SEO Metadata: {current?.pageLabel} ({current?.route})
            </h3>
            <p className="text-xs text-slate-400">
              Updates Next.js generateMetadata() &amp; OpenGraph dynamically.
            </p>
          </div>
          <Globe className="h-5 w-5 text-cyan-300" />
        </div>

        {/* Live Search Preview */}
        <div className="rounded-xl border border-white/10 bg-[#05050d] p-4">
          <div className="font-mono text-[10px] text-slate-400 uppercase">
            Google SERP Live Preview
          </div>
          <div className="mt-1 truncate text-base font-medium text-blue-400">
            {metaTitle || "Page Title"}
          </div>
          <div className="text-xs text-emerald-400">
            https://digitalinapp.com{current?.route}
          </div>
          <div className="mt-1 line-clamp-2 text-xs text-slate-300">
            {metaDescription}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Meta Title ({metaTitle.length}/160)
          </label>
          <input
            required
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Meta Description ({metaDescription.length}/320)
          </label>
          <textarea
            required
            rows={3}
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            Keywords (comma-separated)
          </label>
          <input
            value={keywordsText}
            onChange={(e) => setKeywordsText(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              OpenGraph Title
            </label>
            <input
              value={ogTitle}
              onChange={(e) => setOgTitle(e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Canonical Path
            </label>
            <input
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">
            OpenGraph Description
          </label>
          <input
            value={ogDescription}
            onChange={(e) => setOgDescription(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-3.5 py-2.5 text-sm text-white"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={noIndex}
              onChange={(e) => setNoIndex(e.target.checked)}
            />
            Exclude from search engines (noindex)
          </label>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950"
          >
            <Save className="h-4 w-4" /> Save SEO Config
          </button>
        </div>
      </form>
    </div>
  );
}
