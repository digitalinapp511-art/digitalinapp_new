"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import type { ServiceRecord, SiteSettingsRecord } from "@/types/cms";
import { formatWhatsAppUrl } from "@/lib/utils";
import { BRANCH_OFFICES, REAL_PHONES } from "@/data/teamData";

export default function Footer({
  services,
  settings,
}: {
  services: ServiceRecord[];
  settings: SiteSettingsRecord;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = formatWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  return (
    <footer className="relative border-t border-fuchsia-500/20 bg-[#050110]/95 pt-16 pb-20 lg:pb-12">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f000ff]/75 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-fuchsia-400/50 bg-[#1a0538] shadow-[0_0_24px_rgba(240,0,255,0.35)]">
                <Image
                  src="/logo.png"
                  alt="Digital In App Logo"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-cover"
                />
              </div>
              <div>
                <div className="font-display text-xl font-bold text-white">
                  {settings.companyName}
                </div>
                <div className="font-mono text-[11px] tracking-widest text-fuchsia-300 uppercase">
                  {settings.tagline}
                </div>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Dehradun&apos;s premier software engineering &amp; 3D digital
              agency building custom websites, mobile apps, School/Business ERPs,
              AI agents, and SEO growth campaigns.
            </p>

            <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
              <a
                href="https://www.linkedin.com/in/digitalinapp-pvt-ltd-3b067b389/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/digitalinappdevelopment/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61582783172844"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Facebook
              </a>
              <a
                href="https://www.youtube.com/@digitalinapp"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                YouTube
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                WhatsApp Concierge <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {services.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={srv.href}
                    className="transition hover:text-cyan-300"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/school-erp" className="transition hover:text-cyan-300">
                  School ERP
                </Link>
              </li>
              <li>
                <Link href="/ecommerce" className="transition hover:text-cyan-300">
                  eCommerce Solutions
                </Link>
              </li>
              <li>
                <Link href="/cloud-devops" className="transition hover:text-cyan-300">
                  Cloud &amp; DevOps
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/about" className="transition hover:text-cyan-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="transition hover:text-cyan-300">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="transition hover:text-cyan-300">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="transition hover:text-cyan-300">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-cyan-300">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition hover:text-cyan-300">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-cyan-300">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Dehradun Dual Branches */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Dehradun Branches &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {BRANCH_OFFICES.map((branch) => (
                <li key={branch.label} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <span className="block font-mono text-[11px] font-semibold text-amber-300 uppercase">
                      {branch.label}
                    </span>
                    <span className="text-xs leading-relaxed text-slate-300">
                      {branch.address}
                    </span>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                  {REAL_PHONES.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="hover:text-cyan-300"
                    >
                      {p.value}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-xs hover:text-cyan-300"
                >
                  {settings.contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row lg:pr-20">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. Engineered in
            Dehradun, Uttarakhand. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-400">
            Web • Mobile • AI • ERP &amp; CRM • Digital Growth
          </p>
        </div>
      </div>
    </footer>
  );
}
