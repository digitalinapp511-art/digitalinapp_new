import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  Cpu,
  Globe2,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { buildPageMetadata } from "@/server/seo/metadata";
import { getSiteSettings } from "@/server/repositories/cmsRepository";
import SectionHeading from "@/components/ui/SectionHeading";
import TechOrbWrapper from "@/components/three/TechOrbWrapper";
import { GsapCounter, GsapStaggerGrid } from "@/components/motion/GsapEffects";
import CtaBanner from "@/components/home/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/about");
}

const VALUES = [
  {
    icon: Cpu,
    title: "Engineering Precision",
    desc: "Type-safe full-stack codebases, clean modular architectures, and sub-second performance benchmarks on every release.",
  },
  {
    icon: Compass,
    title: "Design Futurism",
    desc: "Three.js spatial interfaces, subtle glassmorphism, and motion choreography that position your brand years ahead.",
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Security",
    desc: "Role-based access, rate limiting, strict schema validation, and audit-ready MongoDB & Node.js deployments.",
  },
  {
    icon: Users,
    title: "True Partnership",
    desc: "Weekly transparent demos, clear sprint ownership, and continuous ROI alignment well after launch day.",
  },
];

const MILESTONES = [
  {
    year: "2021",
    title: "Founded in Dehradun",
    detail:
      "Launched as a boutique full-stack web & mobile engineering team along Rajpur Road with a vision to deliver international quality from Uttarakhand.",
  },
  {
    year: "2023",
    title: "Enterprise ERP & Global Expansion",
    detail:
      "Delivered multi-plant manufacturing ERPs in North India and expanded client engineering pods to London and Dubai.",
  },
  {
    year: "2025",
    title: "3D WebGL & Autonomous AI Practice",
    detail:
      "Established dedicated Three.js creative engineering and RAG AI agent labs helping enterprises automate complex workflows.",
  },
  {
    year: "2026",
    title: "140+ Shipped Digital Products",
    detail:
      "Recognized as Dehradun's premier software, mobile app, AI, ERP/CRM, and digital growth studio serving 18+ countries.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-10">
      {/* Hero */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" />
              Dehradun HQ • Global Engineering Studio
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Architecting Tomorrow&apos;s{" "}
              <span className="text-gradient-futuristic">
                Digital Enterprises
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              Digital In App was built on a bold conviction: world-class 3D
              software, AI automation, and enterprise platforms can be crafted
              right from the peaceful intellectual hub of Dehradun—and scaled
              across London, Dubai, San Francisco, and Mumbai.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-logo-gradient inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold"
              >
                Partner With Our Team <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                See Our Work
              </Link>
            </div>
          </div>

          <div className="glass-panel relative h-[340px] overflow-hidden rounded-3xl p-4 sm:h-[400px] lg:col-span-5">
            <div className="pointer-events-none absolute top-4 left-5 z-10 font-mono text-[11px] text-cyan-300 uppercase">
              Digital In App • Innovation Core
            </div>
            <TechOrbWrapper variant="ai" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="glass-panel rounded-3xl p-8">
            <span className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
              Our Mission
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              We Build Digital Future.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              To empower ambitious companies with custom software, interactive
              3D brand flagships, private AI systems, and conversion growth
              ecosystems that outperform legacy competitors by orders of
              magnitude.
            </p>
          </div>
          <div className="glass-panel rounded-3xl p-8">
            <span className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Our Vision
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              From Uttarakhand to Global Benchmarks
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              To establish Dehradun as an internationally celebrated center of
              full-stack engineering, creative WebGL craftsmanship, and applied
              enterprise AI.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel grid gap-8 rounded-3xl p-8 sm:grid-cols-2 lg:grid-cols-4">
            {settings.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-bold text-gradient-futuristic">
                  <GsapCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-semibold text-white">{s.label}</div>
                <div className="mt-1 text-xs text-slate-400">{s.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Culture */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Principles"
            title="Four Pillars of"
            highlight="Digital In App"
          />

          <GsapStaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  data-gsap-card
                  className="glass-panel glass-panel-hover rounded-3xl p-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our Trajectory"
            title="Milestones Along"
            highlight="Our Growth"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m) => (
              <div key={m.year} className="glass-panel rounded-3xl p-6">
                <div className="inline-flex items-center gap-2 font-mono text-sm font-bold text-amber-300">
                  <Award className="h-4 w-4" /> {m.year}
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="glass-panel mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <Globe2 className="mt-1 h-8 w-8 shrink-0 text-cyan-300" />
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Visit Our Dehradun Studio or Connect Worldwide
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {settings.address}, {settings.city}, {settings.state},{" "}
                  {settings.country}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> ISO-Aligned
                QA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> NDA Ready
              </span>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
