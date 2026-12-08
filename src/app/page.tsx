import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Rocket,
  Sparkles,
} from "lucide-react";
import {
  getSiteSettings,
  listPortfolio,
  listServices,
} from "@/server/repositories/cmsRepository";
import Hero3DWrapper from "@/components/three/Hero3DWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { DynamicServiceIcon } from "@/components/ui/LucideIcon";
import { GsapCounter, GsapStaggerGrid } from "@/components/motion/GsapEffects";
import WhyChooseUsSection from "@/components/home/WhyChooseUsSection";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import TechnologiesShowcase from "@/components/home/TechnologiesShowcase";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import LeadershipPricingSection from "@/components/home/LeadershipPricingSection";
import ProductAppsSlider from "@/components/home/ProductAppsSlider";
import CtaBanner from "@/components/home/CtaBanner";
import { GOOGLE_CALENDAR_URL } from "@/data/teamData";
import { formatWhatsAppUrl } from "@/lib/utils";
import { buildPageMetadata } from "@/server/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/");
}

const ACCENT_BORDER = {
  blue: "hover:border-fuchsia-400/55",
  gold: "hover:border-violet-400/55",
  purple: "hover:border-[#f000ff]/55",
};

export default async function HomePage() {
  const [services, projects, settings] = await Promise.all([
    listServices({ includeInactive: false }),
    listPortfolio({ includeUnpublished: false }),
    getSiteSettings(),
  ]);

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const waHref = formatWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  return (
    <div className="overflow-x-hidden">
      {/* =====================================================================
          1. FUTURISTIC 3D HERO SECTION
      ===================================================================== */}
      <section className="relative min-h-[92vh] pt-28 pb-16 sm:pt-32 sm:pb-24">
        {/* Ambient cosmic glows matched to Digital In App Logo */}
        <div className="pointer-events-none absolute top-20 left-1/4 h-96 w-96 rounded-full bg-[#f000ff]/25 blur-[140px]" />
        <div className="pointer-events-none absolute top-32 right-1/5 h-80 w-80 rounded-full bg-indigo-600/28 blur-[130px]" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Hero Copy & CTAs */}
          <div className="relative z-10 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-fuchsia-200 uppercase">
              <MapPin className="h-3.5 w-3.5 text-[#f000ff]" />
              {settings.heroBadge}
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              We Build{" "}
              <span className="text-gradient-futuristic">Digital Future.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              <strong className="font-semibold text-white">Digital In App</strong>{" "}
              is Dehradun&apos;s flagship Web, Mobile App, AI, ERP/CRM &amp;
              Growth Engineering studio—crafting ultra-fast 3D web experiences
              and enterprise software for ambitious global leaders.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                className="btn-logo-gradient inline-flex items-center gap-2 rounded-2xl px-7 py-4 text-sm font-bold transition hover:scale-[1.02]"
              >
                <Rocket className="h-4 w-4" />
                Start Your Project
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-2xl border border-fuchsia-400/30 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#f000ff]/60 hover:bg-fuchsia-500/10"
              >
                Explore Portfolio
                <ArrowUpRight className="h-4 w-4 text-fuchsia-300" />
              </Link>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-5 py-4 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>

              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/35 bg-amber-400/10 px-5 py-4 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/20"
              >
                Schedule Call
              </a>
            </div>

            {/* Live In-House Products Quick Strip on First Screen */}
            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-[11px] font-semibold text-amber-300 uppercase">
                Live Products:
              </span>
              <a
                href="#our-products"
                className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
              >
                Balaji Bhajan Digital
              </a>
              <a
                href="#our-products"
                className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
              >
                Ramayan App
              </a>
              <a
                href="#our-products"
                className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 text-slate-200 transition hover:border-purple-400/50 hover:text-purple-200"
              >
                Mantra Jyotish: Ask Astrologer
              </a>
            </div>

            {/* Trust indicators */}
            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="font-display text-2xl font-bold text-white">
                  150+
                </div>
                <div className="text-xs text-slate-400">Shipped Products</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-fuchsia-300">
                  99/100
                </div>
                <div className="text-xs text-slate-400">Performance Target</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-violet-300">
                  120+
                </div>
                <div className="text-xs text-slate-400">Happy Clients</div>
              </div>
            </div>
          </div>

          {/* Interactive 3D Hero Stage */}
          <div className="relative lg:col-span-6">
            <div className="glass-panel relative h-[410px] w-full overflow-hidden rounded-[2rem] border border-fuchsia-400/35 sm:h-[510px] lg:h-[560px]">
              <div className="pointer-events-none absolute top-4 left-5 z-10 flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-black/55 px-3 py-1 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#f000ff]" />
                <span className="font-mono text-[10px] tracking-widest text-slate-200 uppercase">
                  Interactive 3D • Move Cursor or Drag
                </span>
              </div>

              <Hero3DWrapper />

              <div className="pointer-events-none absolute right-5 bottom-4 z-10 hidden rounded-xl border border-amber-400/30 bg-black/55 px-3.5 py-2 backdrop-blur-md sm:block">
                <div className="font-mono text-[10px] text-amber-300 uppercase">
                  Full-Stack Engineering
                </div>
                <div className="text-xs font-semibold text-white">
                  3D Web • Mobile • AI • ERP
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. FEATURED LIVE APPS SLIDER (BALAJI BHAJAN, RAMAYAN, MANTRA JYOTISH)
      ===================================================================== */}
      <ProductAppsSlider whatsappNumber={settings.whatsappNumber} />

      {/* =====================================================================
          3. COMPANY INTRODUCTION (DEHRADUN ROOTS -> GLOBAL IMPACT)
      ===================================================================== */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel grid items-center gap-10 rounded-[2rem] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Who We Are
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                International Software Craftsmanship,{" "}
                <span className="text-gradient-futuristic">
                  Born in Dehradun
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Nestled at the foothills of the Himalayas in Dehradun, Digital
                In App unites senior software architects, Three.js interactive
                designers, AI researchers, and growth strategists into high-velocity
                engineering pods. We partner with ambitious startups and
                established enterprises across India, the UK, UAE, and North
                America to build digital products that dominate their categories.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Bespoke Next.js, 3D WebGL & Mobile Builds",
                  "Private RAG AI Copilots & Automation",
                  "Custom Multi-Branch ERP & CRM Software",
                  "Technical SEO & Conversion-First Funnels",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                >
                  Discover Our Story <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#080618]/90 p-5">
                <Award className="h-7 w-7 text-amber-300" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Zero Generic Templates
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Every visual, 3D scene, API schema, and growth funnel is
                  designed specifically for your brand edge.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#080618]/90 p-5">
                <Sparkles className="h-7 w-7 text-cyan-300" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  Full Lifecycle Partner
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Strategy, UX, full-stack code, DevOps, SEO, and post-launch
                  growth optimization under one roof.
                </p>
              </div>
              <div className="col-span-full rounded-2xl border border-amber-400/25 bg-gradient-to-r from-purple-950/60 via-[#0e0b24] to-cyan-950/40 p-5">
                <div className="font-mono text-[11px] text-amber-300 uppercase">
                  Headquarters • Dehradun, Uttarakhand
                </div>
                <div className="mt-1 font-display text-base font-semibold text-white">
                  {settings.address}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  Serving clients across GMT, GST, IST &amp; EST timezones
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DYNAMIC SERVICES SECTION
      ===================================================================== */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="End-to-End Capabilities"
            title="Engineering Services Built for"
            highlight="Market Leadership"
            description="Select any specialized practice below to explore technical architectures, deliverables, and live outcomes."
          />

          <GsapStaggerGrid className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={service.href}
                data-gsap-card
                className={`glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-7 ${ACCENT_BORDER[service.accentColor]}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-purple-950/70 text-cyan-300 transition group-hover:border-amber-400/40 group-hover:text-amber-300">
                      <DynamicServiceIcon name={service.icon} className="h-6 w-6" />
                    </div>
                    <span className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-amber-300">
                      {service.timelineEstimate}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white group-hover:text-cyan-200">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.features.slice(0, 3).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs text-slate-400"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-cyan-300 group-hover:text-amber-300">
                  <span>Explore {service.shortTitle}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}

            {/* Custom Enterprise Pod Card */}
            <Link
              href="/contact"
              data-gsap-card
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl border border-amber-400/30 bg-gradient-to-br from-purple-950/60 via-[#0e0a24] to-amber-500/10 p-7"
            >
              <div>
                <span className="inline-flex rounded-lg border border-amber-400/30 bg-amber-400/15 px-3 py-1 font-mono text-[11px] font-bold text-amber-300 uppercase">
                  Dedicated Pod
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  Need a Custom Hybrid Solution?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Combine 3D Web, Mobile Apps, Private AI, and ERP integration
                  with a dedicated cross-functional team managed from Dehradun.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-amber-300">
                <span>Request Custom Blueprint</span>
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Link>
          </GsapStaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          4. WHY CHOOSE US
      ===================================================================== */}
      <WhyChooseUsSection />

      {/* =====================================================================
          5. DYNAMIC PROJECTS PORTFOLIO
      ===================================================================== */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Selected Case Studies"
              title="Platforms Engineered for"
              highlight="Measurable Impact"
              description="Explore live deployments across FinTech, Healthcare AI, GCC Logistics, Manufacturing ERP, and Hospitality Growth."
            />
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              View All Projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            <PortfolioGallery
              projects={featuredProjects}
              enableFilters={false}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TECHNOLOGIES SECTION (WITH 3D CORE)
      ===================================================================== */}
      <TechnologiesShowcase />

      {/* =====================================================================
          7. STATISTICS & ACHIEVEMENTS (GSAP COUNTERS)
      ===================================================================== */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="glass-panel rounded-[2rem] border border-amber-400/20 p-8 sm:p-12">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {settings.stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-4xl font-bold text-gradient-futuristic sm:text-5xl">
                    <GsapCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-2 font-display text-lg font-semibold text-white">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CLIENT TESTIMONIALS & VIDEO STORIES
      ===================================================================== */}
      <TestimonialsSection />

      {/* =====================================================================
          9. LEADERSHIP & TRANSPARENT PRICING
      ===================================================================== */}
      <LeadershipPricingSection />

      {/* =====================================================================
          10. HIGH-CONVERSION CONTACT CTA
      ===================================================================== */}
      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
