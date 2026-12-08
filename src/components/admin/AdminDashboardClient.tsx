"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Briefcase,
  Database,
  ExternalLink,
  Globe,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
} from "lucide-react";
import type {
  AdminSessionUser,
  DbMode,
  LeadRecord,
  PortfolioProjectRecord,
  SeoConfigRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/types/cms";
import AdminLeadsTab from "./AdminLeadsTab";
import AdminPortfolioTab from "./AdminPortfolioTab";
import AdminServicesTab from "./AdminServicesTab";
import AdminSeoTab from "./AdminSeoTab";
import AdminSettingsTab from "./AdminSettingsTab";
import AdminSecurityTab from "./AdminSecurityTab";

type TabId =
  | "overview"
  | "leads"
  | "portfolio"
  | "services"
  | "seo"
  | "settings"
  | "security";

export default function AdminDashboardClient({
  user,
  dbMode,
  initialLeads,
  initialServices,
  initialPortfolio,
  initialSeo,
  initialSettings,
}: {
  user: AdminSessionUser;
  dbMode: DbMode;
  initialLeads: LeadRecord[];
  initialServices: ServiceRecord[];
  initialPortfolio: PortfolioProjectRecord[];
  initialSeo: SeoConfigRecord[];
  initialSettings: SiteSettingsRecord;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("overview");
  const [leads, setLeads] = useState(initialLeads);
  const [services, setServices] = useState(initialServices);
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [seo, setSeo] = useState(initialSeo);
  const [settings, setSettings] = useState(initialSettings);
  const [toast, setToast] = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const navItems: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "leads", label: `Leads (${leads.length})`, icon: Inbox },
    { id: "portfolio", label: `Portfolio (${portfolio.length})`, icon: Briefcase },
    { id: "services", label: `Services (${services.length})`, icon: Layers },
    { id: "seo", label: "SEO Manager", icon: Globe },
    { id: "settings", label: "Analytics & Config", icon: Settings },
    { id: "security", label: "Security & 2FA", icon: ShieldCheck },
  ];

  const newLeadsCount = leads.filter((l) => l.status === "new").length;
  const wonLeadsCount = leads.filter((l) => l.status === "won").length;

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Bar */}
        <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xl font-bold text-white">
                Digital In App{" "}
                <span className="text-gradient-futuristic">Command Center</span>
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                  dbMode === "mongodb"
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    : "border-amber-400/40 bg-amber-400/15 text-amber-200"
                }`}
              >
                <Database className="h-3 w-3" />
                {dbMode === "mongodb" ? "MongoDB Live" : "Local Persistence Mode"}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Signed in as {user.email} ({user.role})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              View Live Website <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed right-6 bottom-6 z-50 rounded-xl border border-cyan-400/40 bg-[#0d0b1e] px-4 py-3 text-xs font-semibold text-cyan-200 shadow-2xl">
            {toast}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  tab === item.id
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_rgba(0,212,255,0.16)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Views */}
        {tab === "overview" && (
          <div className="space-y-6">
            {dbMode !== "mongodb" && (
              <div className="glass-panel rounded-2xl border border-amber-400/35 bg-amber-400/5 p-5 text-xs leading-relaxed text-amber-200">
                <strong>Database Notice:</strong> Currently running in Local JSON Persistence Mode (`data/digitalinapp-db.json`) because `MONGODB_URI` is not set or MongoDB is unreachable on this machine. Add your MongoDB Atlas or local URI to `.env.local` (`MONGODB_URI=...`) to switch seamlessly to live MongoDB collections.
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass-panel rounded-2xl p-6">
                <div className="font-mono text-xs text-slate-400 uppercase">
                  Total Leads
                </div>
                <div className="mt-2 font-display text-4xl font-bold text-white">
                  {leads.length}
                </div>
                <div className="mt-1 text-xs text-cyan-300">
                  {newLeadsCount} awaiting first contact
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-6">
                <div className="font-mono text-xs text-slate-400 uppercase">
                  Won Deals
                </div>
                <div className="mt-2 font-display text-4xl font-bold text-emerald-300">
                  {wonLeadsCount}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  Tracked in CRM pipeline
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-6">
                <div className="font-mono text-xs text-slate-400 uppercase">
                  Portfolio Projects
                </div>
                <div className="mt-2 font-display text-4xl font-bold text-amber-300">
                  {portfolio.length}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {portfolio.filter((p) => p.featured).length} featured on Home
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-6">
                <div className="font-mono text-xs text-slate-400 uppercase">
                  Active Services
                </div>
                <div className="mt-2 font-display text-4xl font-bold text-cyan-300">
                  {services.filter((s) => s.isActive).length}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {seo.length} SEO route configs active
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-white">
                  Latest Inbound Leads
                </h3>
                <button
                  type="button"
                  onClick={() => setTab("leads")}
                  className="text-xs font-semibold text-cyan-300 hover:underline"
                >
                  Open Full CRM →
                </button>
              </div>
              <div className="mt-4 divide-y divide-white/10">
                {leads.slice(0, 5).map((l) => (
                  <div
                    key={l.id}
                    className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {l.name}{" "}
                        <span className="font-normal text-slate-400">
                          ({l.email})
                        </span>
                      </div>
                      <div className="text-xs text-cyan-300">
                        {l.serviceInterest} • {l.budget}
                      </div>
                    </div>
                    <span className="font-mono text-xs text-amber-300 uppercase">
                      {l.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "leads" && (
          <AdminLeadsTab
            leads={leads}
            onLeadsChange={setLeads}
            onToast={showToast}
          />
        )}

        {tab === "portfolio" && (
          <AdminPortfolioTab
            projects={portfolio}
            onProjectsChange={setPortfolio}
            onToast={showToast}
          />
        )}

        {tab === "services" && (
          <AdminServicesTab
            services={services}
            onServicesChange={setServices}
            onToast={showToast}
          />
        )}

        {tab === "seo" && (
          <AdminSeoTab
            configs={seo}
            onConfigsChange={setSeo}
            onToast={showToast}
          />
        )}

        {tab === "settings" && (
          <AdminSettingsTab
            settings={settings}
            onSettingsChange={setSettings}
            onToast={showToast}
          />
        )}

        {tab === "security" && <AdminSecurityTab onToast={showToast} />}
      </div>
    </div>
  );
}
