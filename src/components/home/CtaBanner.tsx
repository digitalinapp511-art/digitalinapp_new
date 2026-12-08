import Link from "next/link";
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { formatWhatsAppUrl } from "@/lib/utils";

export default function CtaBanner({
  whatsappNumber,
  eyebrow = "Ready to Launch?",
  title = "Let's Engineer Your Next Digital Breakthrough",
  description = "Partner with Dehradun's premier software & 3D digital agency. Receive a tailored technical roadmap, timeline, and investment estimate within 24 hours.",
}: {
  whatsappNumber: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const waHref = formatWhatsAppUrl(
    whatsappNumber,
    "Hi Digital In App! I'd like to schedule a consultation for a digital project."
  );

  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-fuchsia-500/35 p-8 sm:p-14">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#f000ff]/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-indigo-600/35 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-fuchsia-200 uppercase">
                <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/contact"
                className="btn-logo-gradient inline-flex items-center justify-center gap-2 rounded-2xl px-7 py-4 text-sm font-bold transition hover:scale-[1.02]"
              >
                Book Free Strategy Call <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-7 py-4 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" /> Instant WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
