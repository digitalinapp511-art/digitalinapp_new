import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TEAM_MEMBERS } from "@/data/teamData";
import { GsapStaggerGrid } from "@/components/motion/GsapEffects";
import CtaBanner from "@/components/home/CtaBanner";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Team | Digital In App – Dehradun Engineering & Growth Specialists",
  description:
    "Meet Founder Vikrant Bhawani, Co-Founder Ankit Kumar, and the full-stack, mobile, UI/UX, sales, and HR team at Digital In App.",
};

export default async function TeamPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="People Behind Digital In App"
            title="Meet Our Dehradun"
            highlight="Engineering & Growth Team"
            description="A collaborative 14+ member team of founders, full-stack developers, Kotlin/React Native mobile engineers, CRM specialists, and HR leaders."
          />

          <GsapStaggerGrid className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.slug}
                data-gsap-card
                className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative h-64 w-full overflow-hidden bg-gradient-to-br from-purple-950/60 via-[#0d0a20] to-cyan-950/40">
                  {member.badge && (
                    <span className="absolute top-3 left-3 z-10 rounded-full border border-amber-400/40 bg-black/75 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-amber-300 uppercase backdrop-blur-md">
                      {member.badge}
                    </span>
                  )}
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={420}
                    height={360}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      {member.role}
                    </div>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      {member.name}
                    </h2>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {member.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {member.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {member.slug === "vikrant-bhawani" && (
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <Link
                        href="/team/vikrant-bhawani"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline"
                      >
                        Full Founder Profile <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </GsapStaggerGrid>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
