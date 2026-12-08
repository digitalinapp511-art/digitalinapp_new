"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { PortfolioProjectRecord } from "@/types/cms";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "web", label: "Web Platforms" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ai", label: "AI Systems" },
  { id: "erp-crm", label: "ERP & CRM" },
  { id: "digital-marketing", label: "Digital Growth" },
];

const ACCENT_STYLES = {
  blue: "from-violet-600/30 via-indigo-600/18 to-purple-950/40 border-violet-400/35",
  gold: "from-[#f000ff]/25 via-purple-600/18 to-indigo-950/40 border-fuchsia-400/35",
  purple: "from-purple-600/30 via-fuchsia-600/20 to-indigo-950/45 border-[#f000ff]/35",
};

export default function PortfolioGallery({
  projects,
  enableFilters = true,
  limit,
}: {
  projects: PortfolioProjectRecord[];
  enableFilters?: boolean;
  limit?: number;
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<PortfolioProjectRecord | null>(null);

  const filtered = useMemo(() => {
    let list = projects;
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q) ||
          p.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }
    return limit ? list.slice(0, limit) : list;
  }, [projects, activeCategory, search, limit]);

  return (
    <div>
      {enableFilters && (
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm",
                  activeCategory === cat.id
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_rgba(0,212,255,0.18)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stack or client..."
              className="w-full rounded-xl border border-white/12 bg-[#080716]/90 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center text-slate-400">
          No projects match the current filter. Try clearing the search query.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between overflow-hidden rounded-3xl p-6"
            >
              <div>
                {/* Futuristic visual header */}
                <div
                  className={cn(
                    "relative mb-5 overflow-hidden rounded-2xl border bg-gradient-to-br p-5",
                    ACCENT_STYLES[project.accentTheme]
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg border border-white/15 bg-black/40 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                      {project.category.replace("-", " ")}
                    </span>
                    <span className="font-mono text-xs text-slate-300">
                      {project.year}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {project.metrics.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/10 bg-black/35 p-2 backdrop-blur-sm sm:p-2.5"
                      >
                        <div className="font-display text-sm font-bold text-white sm:text-base">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-[10px] leading-tight text-slate-300">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-cyan-300">
                    {project.client}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> {project.location}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200">
                  {project.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 transition hover:text-amber-200"
                >
                  <Sparkles className="h-4 w-4" /> View Case Study
                </button>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Build Similar <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs tracking-wider text-amber-300 uppercase">
                    {selected.client} • {selected.location} • {selected.year}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study modal"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {selected.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 p-4 text-center"
                  >
                    <div className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-300">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
                {selected.challenge && (
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
                      The Challenge
                    </h4>
                    <p className="mt-1">{selected.challenge}</p>
                  </div>
                )}
                {selected.solution && (
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      Architecture &amp; Solution
                    </h4>
                    <p className="mt-1">{selected.solution}</p>
                  </div>
                )}
                {selected.impact && (
                  <div>
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-purple-300 uppercase">
                      Business Impact
                    </h4>
                    <p className="mt-1">{selected.impact}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selected.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
                  >
                    Live Showcase <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <Link
                  href="/contact"
                  onClick={() => setSelected(null)}
                  className="btn-logo-gradient ml-auto inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold"
                >
                  Discuss a Similar Build <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
