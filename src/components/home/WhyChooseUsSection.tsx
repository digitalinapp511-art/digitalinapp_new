import {
  Award,
  Bot,
  Gauge,
  Globe2,
  Lock,
  Users,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GsapStaggerGrid } from "@/components/motion/GsapEffects";

const PILLARS = [
  {
    icon: Globe2,
    title: "Dehradun Hub, International Standards",
    description:
      "Senior architects, 3D specialists, and full-stack engineers delivering Silicon-Valley caliber software with optimal capital efficiency.",
    accent: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    icon: Gauge,
    title: "Obsessive Speed & Core Web Vitals",
    description:
      "Every web build targets sub-second rendering, lazy-hydrated 3D shaders, and 95–100 Lighthouse performance right out of the box.",
    accent: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  {
    icon: Bot,
    title: "AI-First Architecture",
    description:
      "We embed private RAG pipelines, intelligent automation, and conversational workflows natively into your web, mobile, and ERP platforms.",
    accent: "text-purple-300 border-purple-400/30 bg-purple-400/10",
  },
  {
    icon: Lock,
    title: "Enterprise Security & Compliance",
    description:
      "Strict Zod schema validation, RBAC permissions, encrypted payloads, rate limiting, and audit-ready Node.js & MongoDB architectures.",
    accent: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    icon: Users,
    title: "Dedicated Transparent Pods",
    description:
      "Weekly live sprint demos, direct Slack/WhatsApp channels with your lead architect, and zero surprise scope creep.",
    accent: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  {
    icon: Award,
    title: "Engineered for Lead Generation",
    description:
      "We unify 3D storytelling, technical SEO, and frictionless conversion psychology so your digital flagship generates measurable ROI.",
    accent: "text-purple-300 border-purple-400/30 bg-purple-400/10",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The Digital In App Advantage"
          title="Why Global Brands"
          highlight="Choose Us"
          description="We reject cookie-cutter templates. Every platform is custom-engineered from first principles to out-perform competitors."
        />

        <GsapStaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                data-gsap-card
                className="glass-panel glass-panel-hover rounded-3xl p-7"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${item.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            );
          })}
        </GsapStaggerGrid>
      </div>
    </section>
  );
}
