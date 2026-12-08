import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PRICING_HIGHLIGHTS, TEAM_MEMBERS } from "@/data/teamData";
import { GsapStaggerGrid } from "@/components/motion/GsapEffects";

export default function LeadershipPricingSection() {
  const founders = TEAM_MEMBERS.filter((m) => m.featured);

  return (
    <>
      {/* =====================================================================
          LEADERSHIP & DEHRADUN TEAM
      ===================================================================== */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Leadership & Studio Team"
              title="Meet the People Behind"
              highlight="Digital In App"
              description="A hands-on engineering, mobile, design, and client delivery team headquartered in Dehradun."
            />
            <Link
              href="/team"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <Users className="h-4 w-4 text-amber-300" />
              View All 14+ Specialists
            </Link>
          </div>

          <GsapStaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {founders.map((leader) => (
              <div
                key={leader.slug}
                data-gsap-card
                className="glass-panel glass-panel-hover grid items-center overflow-hidden rounded-3xl sm:grid-cols-12"
              >
                <div className="relative h-72 w-full overflow-hidden bg-gradient-to-br from-purple-950/60 via-[#0d0a20] to-cyan-950/40 sm:col-span-5 sm:h-full">
                  <span className="absolute top-3 left-3 z-10 rounded-full border border-amber-400/40 bg-black/70 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-amber-300 uppercase backdrop-blur-md">
                    {leader.badge}
                  </span>
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    width={420}
                    height={520}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="p-6 sm:col-span-7 sm:p-7">
                  <div className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                    {leader.role}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {leader.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {leader.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {leader.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link
                      href={
                        leader.slug === "vikrant-bhawani"
                          ? "/team/vikrant-bhawani"
                          : "/team"
                      }
                      className="btn-logo-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold"
                    >
                      View Profile <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
                      >
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      {/* =====================================================================
          TRANSPARENT INR & USD STARTING PRICING
      ===================================================================== */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Transparent Starting Plans"
              title="Flexible Pricing in"
              highlight="INR & USD"
              description="Clear starting packages tailored for startups, schools, retail businesses, and international enterprises."
            />
            <Link
              href="/pricing"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-5 py-3 text-sm font-semibold text-amber-200 transition hover:bg-amber-400/20"
            >
              See All 20+ Plans <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PRICING_HIGHLIGHTS.map((plan) => (
              <div
                key={plan.title}
                className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7 ${
                  plan.popular ? "border-amber-400/45 shadow-[0_0_38px_rgba(245,183,49,0.12)]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-white">
                      {plan.title}
                    </h3>
                    {plan.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono text-[10px] font-bold text-amber-300 uppercase">
                        <Sparkles className="h-3 w-3" /> Popular
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-gradient-futuristic sm:text-4xl">
                      {plan.priceInr}
                    </span>
                    <span className="font-mono text-sm text-amber-300">
                      / {plan.priceUsd}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {plan.desc}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-xs font-bold text-white transition hover:bg-gradient-to-r hover:from-[#f000ff] hover:via-purple-600 hover:to-indigo-600"
                >
                  Get Custom Proposal <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
