import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { FULL_PRICING_CATALOG, PRICING_HIGHLIGHTS } from "@/data/teamData";
import CtaBanner from "@/components/home/CtaBanner";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pricing Plans (INR & USD) | Digital In App",
  description:
    "Transparent INR and USD starting pricing for Websites, Mobile Apps, School & Business ERPs, Digital Marketing, and Maintenance.",
};

export default async function PricingPage() {
  const settings = await getSiteSettings();
  const categories = Array.from(
    new Set(FULL_PRICING_CATALOG.map((i) => i.category))
  );

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Transparent INR & USD Pricing"
            title="Simple Starting Plans for"
            highlight="Ambitious Businesses"
            description="Choose an entry plan or combine modules for a custom enterprise quote tailored around your scope and timeline."
          />

          {/* Flagship Packages */}
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PRICING_HIGHLIGHTS.map((plan) => (
              <div
                key={plan.title}
                className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7 ${
                  plan.popular ? "border-amber-400/50" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-bold text-white">
                      {plan.title}
                    </h2>
                    {plan.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 font-mono text-[10px] font-bold text-amber-300 uppercase">
                        <Sparkles className="h-3 w-3" /> Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold text-gradient-futuristic">
                      {plan.priceInr}
                    </span>
                    <span className="font-mono text-sm text-amber-300">
                      / {plan.priceUsd}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{plan.desc}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="btn-logo-gradient mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                >
                  Get Proposal <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* Complete Rate Catalog */}
          <div className="mt-20 space-y-12">
            {categories.map((cat) => (
              <div key={cat}>
                <h2 className="mb-5 font-display text-2xl font-bold text-white">
                  {cat}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {FULL_PRICING_CATALOG.filter((i) => i.category === cat).map(
                    (item) => (
                      <div
                        key={item.name}
                        className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
                      >
                        <div>
                          <h3 className="font-display text-lg font-bold text-white">
                            {item.name}
                          </h3>
                          <div className="mt-2 font-display text-2xl font-bold text-cyan-300">
                            {item.price}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {item.desc}
                          </p>
                        </div>
                        <Link
                          href="/contact"
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline"
                        >
                          Request Scope <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
