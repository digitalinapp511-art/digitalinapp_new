import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { PortfolioProjectRecord, ServiceRecord } from "@/types/cms";
import { DynamicServiceIcon } from "@/components/ui/LucideIcon";
import SectionHeading from "@/components/ui/SectionHeading";
import FaqAccordion, { type FaqItem } from "@/components/ui/FaqAccordion";
import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import TechOrbWrapper from "@/components/three/TechOrbWrapper";

export interface ServiceDeepDiveContent {
  badge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subheadline: string;
  orbVariant?: "ai" | "tech" | "erp";
  pillars: { title: string; description: string }[];
  architectureSteps: { phase: string; title: string; detail: string }[];
  faqs: FaqItem[];
}

export default function ServicePageTemplate({
  service,
  content,
  relatedProjects,
}: {
  service: ServiceRecord;
  content: ServiceDeepDiveContent;
  relatedProjects: PortfolioProjectRecord[];
}) {
  return (
    <div className="pt-28 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              <DynamicServiceIcon name={service.icon} className="h-3.5 w-3.5" />
              {content.badge}
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {content.headlinePrefix}{" "}
              <span className="text-gradient-futuristic">
                {content.headlineHighlight}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {content.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#service-inquiry"
                className="btn-logo-gradient inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition hover:scale-[1.02]"
              >
                Request Custom Proposal <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Live Case Studies
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="glass-panel rounded-2xl p-4">
                <div className="font-mono text-[11px] text-slate-400 uppercase">
                  Starting Investment
                </div>
                <div className="mt-1 font-display text-lg font-bold text-amber-300">
                  {service.startingPrice}
                </div>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <div className="font-mono text-[11px] text-slate-400 uppercase">
                  Typical Timeline
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-display text-lg font-bold text-cyan-300">
                  <Clock className="h-4 w-4" />
                  {service.timelineEstimate}
                </div>
              </div>
              <div className="glass-panel col-span-2 rounded-2xl p-4 sm:col-span-1">
                <div className="font-mono text-[11px] text-slate-400 uppercase">
                  Engineering Hub
                </div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  Dehradun → Global
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel relative h-[340px] overflow-hidden rounded-3xl p-4 sm:h-[420px] lg:col-span-5">
            <div className="pointer-events-none absolute top-4 left-5 z-10 font-mono text-[11px] text-amber-300 uppercase">
              3D Architecture Module
            </div>
            <TechOrbWrapper variant={content.orbVariant ?? "tech"} />
          </div>
        </div>
      </section>

      {/* Capabilities & Deliverables */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="glass-panel rounded-3xl p-7 lg:col-span-7">
              <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                Core Capabilities
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                What We Engineer in {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {service.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {content.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <h3 className="font-display text-base font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
              <div>
                <span className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  Included Deliverables
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Production Blueprint
                </h3>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{del}</span>
                    </li>
                  ))}
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-slate-300"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <div className="mb-2.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                  Primary Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Lifecycle */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Execution Methodology"
            title="How We Ship From"
            highlight="Concept to Scale"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.architectureSteps.map((step) => (
              <div
                key={step.phase}
                className="glass-panel glass-panel-hover rounded-3xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-amber-300">
                    {step.phase}
                  </span>
                  <Layers className="h-4 w-4 text-cyan-400" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Proven Outcomes"
              title="Featured"
              highlight="Case Studies"
            />
            <div className="mt-12">
              <PortfolioGallery projects={relatedProjects} enableFilters={false} />
            </div>
          </div>
        </section>
      )}

      {/* FAQs & Lead Form */}
      <section id="service-inquiry" className="py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
                <ShieldCheck className="h-4 w-4" /> Frequently Asked Questions
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-white">
                Clarity Before You Build
              </h2>
            </div>
            <FaqAccordion items={content.faqs} />
          </div>

          <div className="lg:col-span-6">
            <LeadCaptureForm
              defaultService={service.title}
              sourcePage={service.href}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
