import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { getSiteSettings } from "@/server/repositories/cmsRepository";
import { formatWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Vikrant Bhawani – Founder & CEO | Digital In App",
  description:
    "Vikrant Bhawani, Founder & Product Leader at Digital In App in Dehradun — focusing on cross-platform apps, clean UI/UX, and reliable enterprise delivery.",
};

export default async function VikrantProfilePage() {
  const settings = await getSiteSettings();
  const waHref = formatWhatsAppUrl(
    settings.whatsappNumber,
    "Hi Vikrant & Digital In App team! I'd like to discuss a software project."
  );

  return (
    <div className="pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Full Team
        </Link>

        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Founder &amp; CEO at Digital In App
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold text-white sm:text-5xl">
              Vikrant Bhawani
            </h1>
            <p className="mt-2 font-mono text-sm text-cyan-300">
              Founder • Product Leader • Delivery-First Engineering
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Vikrant leads product delivery and engineering strategy at Digital
              In App in Dehradun, focusing on React Native, cross-platform
              mobile apps, interactive 3D web experiences, and scalable system
              architecture built for real-world business operations.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Focus", val: "Cross-Platform Apps & Web" },
                { label: "Strength", val: "Systems & UI/UX" },
                { label: "Approach", val: "Clear Scope & Delivery" },
              ].map((item) => (
                <div key={item.label} className="glass-panel rounded-2xl p-4">
                  <div className="font-mono text-[11px] text-slate-400 uppercase">
                    {item.label}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-white">
                    {item.val}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-logo-gradient inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold"
              >
                Start a Project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <a
                href="https://www.linkedin.com/in/vikrant-bhawani-saini-415980175/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="glass-panel overflow-hidden rounded-3xl p-4 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/media/team/founder.jpeg"
                alt="Vikrant Bhawani, Founder & CEO at Digital In App"
                width={520}
                height={620}
                className="h-[460px] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
