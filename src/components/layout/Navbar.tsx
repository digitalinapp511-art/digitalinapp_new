"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  FileText,
  Images,
  Menu,
  Tags,
  Users,
  X,
} from "lucide-react";
import type { ServiceRecord } from "@/types/cms";
import { DynamicServiceIcon } from "@/components/ui/LucideIcon";
import { GOOGLE_CALENDAR_URL } from "@/data/teamData";
import { cn } from "@/lib/utils";

const MORE_LINKS = [
  { label: "Our Team (14+ Experts)", href: "/team", icon: Users },
  { label: "Pricing Plans (INR/USD)", href: "/pricing", icon: Tags },
  { label: "Insights & Blog", href: "/blog", icon: FileText },
  { label: "Studio Gallery", href: "/gallery", icon: Images },
];

export default function Navbar({
  services,
}: {
  services: ServiceRecord[];
}) {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-6"
      >
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-fuchsia-400/50 bg-[#1a0538] shadow-[0_0_24px_rgba(240,0,255,0.42)]">
            <Image
              src="/logo.png"
              alt="Digital In App Logo"
              width={44}
              height={44}
              className="h-11 w-11 object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
              Digital <span className="text-gradient-futuristic">In App</span>
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-fuchsia-300/90 uppercase sm:block">
              We Build Digital Future
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/"
                ? "bg-white/10 text-cyan-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/about"
                ? "bg-white/10 text-cyan-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setServicesOpen(true);
              setMoreOpen(false);
            }}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                pathname.startsWith("/services") ||
                  pathname.includes("-development") ||
                  pathname === "/digital-marketing"
                  ? "bg-white/10 text-cyan-300"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  servicesOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="glass-panel absolute top-full left-1/2 mt-3 w-[560px] -translate-x-1/2 rounded-2xl p-4"
                >
                  <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="font-mono text-xs tracking-wider text-amber-300 uppercase">
                      Engineering &amp; Growth Capabilities
                    </span>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      All Services <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {services.map((srv) => (
                      <Link
                        key={srv.id}
                        href={srv.href}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-cyan-400/30 hover:bg-white/5"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-purple-950/60 text-cyan-300 group-hover:border-amber-400/40 group-hover:text-amber-300">
                          <DynamicServiceIcon name={srv.icon} className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-white group-hover:text-cyan-200">
                            {srv.title}
                          </div>
                          <div className="line-clamp-1 text-xs text-slate-400">
                            {srv.tagline}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-3">
                    {[
                      { label: "School ERP", href: "/school-erp" },
                      { label: "eCommerce", href: "/ecommerce" },
                      { label: "Cloud & DevOps", href: "/cloud-devops" },
                      { label: "Pricing", href: "/pricing" },
                    ].map((quick) => (
                      <Link
                        key={quick.href}
                        href={quick.href}
                        onClick={() => setServicesOpen(false)}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
                      >
                        {quick.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/portfolio"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/portfolio"
                ? "bg-white/10 text-cyan-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            Portfolio
          </Link>

          {/* More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => {
              setMoreOpen(true);
              setServicesOpen(false);
            }}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={cn(
                "flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                ["/team", "/pricing", "/blog", "/gallery"].some((r) =>
                  pathname.startsWith(r)
                )
                  ? "bg-white/10 text-cyan-300"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              )}
            >
              <span>Studio</span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 transition-transform duration-200",
                  moreOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="glass-panel absolute top-full left-0 mt-3 w-64 rounded-2xl p-2.5"
                >
                  {MORE_LINKS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMoreOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-200"
                      >
                        <Icon className="h-4 w-4 text-amber-300" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/contact"
            className={cn(
              "rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
              pathname === "/contact"
                ? "bg-white/10 text-cyan-300"
                : "text-slate-300 hover:bg-white/5 hover:text-white"
            )}
          >
            Contact
          </Link>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-fuchsia-400/40 hover:text-fuchsia-200"
          >
            <CalendarDays className="h-3.5 w-3.5 text-fuchsia-300" />
            Book Call
          </a>
          <Link
            href="/contact"
            className="btn-logo-gradient group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all hover:scale-[1.02]"
          >
            <span>Get Proposal</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mx-auto mt-2 max-h-[82vh] max-w-7xl overflow-y-auto rounded-2xl p-5 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Our Team", href: "/team" },
                { label: "Pricing Plans", href: "/pricing" },
                { label: "Blog & Insights", href: "/blog" },
                { label: "Studio Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-medium",
                    pathname === item.href
                      ? "bg-white/10 text-cyan-300"
                      : "text-slate-200 hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              ))}

              <div className="my-2 border-t border-white/10 pt-3">
                <div className="mb-2 flex items-center justify-between px-2">
                  <span className="font-mono text-[11px] tracking-wider text-amber-300 uppercase">
                    Core Services
                  </span>
                  <Link
                    href="/services"
                    onClick={() => setMobileOpen(false)}
                    className="text-xs text-cyan-300"
                  >
                    View All
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {services.map((srv) => (
                    <Link
                      key={srv.id}
                      href={srv.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                    >
                      <DynamicServiceIcon
                        name={srv.icon}
                        className="h-4 w-4 text-cyan-300"
                      />
                      <span>{srv.title}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3 sm:flex-row">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-600 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Get Proposal
                </Link>
                <a
                  href={GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-sm font-medium text-fuchsia-200"
                >
                  Book a Call
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
