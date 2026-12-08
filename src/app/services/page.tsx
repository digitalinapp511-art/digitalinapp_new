import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, Shield, Zap } from "lucide-react";
import {
  getSiteSettings,
  listServices,
} from "@/server/repositories/cmsRepository";
import { buildPageMetadata } from "@/server/seo/metadata";
import SectionHeading from "@/components/ui/SectionHeading";
import { DynamicServiceIcon } from "@/components/ui/LucideIcon";
import { GsapStaggerGrid } from "@/components/motion/GsapEffects";
import CtaBanner from "@/components/home/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/services");
}

const ENGAGEMENT_MODELS = [
  {
    icon: Zap,
    title: "Fixed-Scope Sprint Delivery",
    ideal: "Ideal for Websites, MVPs & Growth Sprints",
    points: [
      "Locked milestone pricing & delivery timeline",
      "Weekly staging previews & Figma architecture sign-off",
      "Full IP & production source code transfer",
    ],
  },
  {
    icon: Layers,
    title: "Dedicated Engineering Pod",
    ideal: "Ideal for SaaS, Mobile Apps & Custom ERPs",
    points: [
      "Senior Architect + Full-Stack + UI/3D + QA pod",
      "Direct daily collaboration over Slack & WhatsApp",
      "Flexible roadmap prioritization each sprint",
    ],
  },
  {
    icon: Shield,
    title: "Enterprise Transformation SLA",
    ideal: "Ideal for Multi-Branch Enterprises & AI Ops",
    points: [
      "Legacy ERP/CRM migration & API unification",
      "Private RAG AI deployment with strict RBAC",
      "99.9% uptime SLA & priority security patching",
    ],
  },
];

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    listServices({ includeInactive: false }),
    getSiteSettings(),
  ]);

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Full-Spectrum Technology Studio"
            title="Services Engineered to"
            highlight="Accelerate Growth"
            description="From interactive 3D websites and cross-platform mobile apps to private AI agents, custom ERPs, and data-driven marketing—every solution is crafted for speed, security, and ROI."
          />

          <GsapStaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                data-gsap-card
                className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 group-hover:border-amber-400/40 group-hover:text-amber-300">
                      <DynamicServiceIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[11px] text-amber-300">
                        {service.startingPrice}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {service.timelineEstimate}
                      </div>
                    </div>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-white group-hover:text-cyan-200">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-xs font-medium text-amber-300/90">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {service.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-cyan-300 group-hover:text-amber-300">
                  <span>View Architecture &amp; Deliverables</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Flexible Collaboration"
            title="Engagement Models Tailored to"
            highlight="Your Stage"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model) => {
              const Icon = model.icon;
              return (
                <div key={model.title} className="glass-panel rounded-3xl p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {model.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    {model.ideal}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {model.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
