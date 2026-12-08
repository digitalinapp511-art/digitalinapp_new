import {
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getSiteSettings } from "@/server/repositories/cmsRepository";
import { buildPageMetadata } from "@/server/seo/metadata";
import SectionHeading from "@/components/ui/SectionHeading";
import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import { formatWhatsAppUrl } from "@/lib/utils";
import {
  BRANCH_OFFICES,
  GOOGLE_CALENDAR_URL,
  REAL_PHONES,
} from "@/data/teamData";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/contact");
}

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const waHref = formatWhatsAppUrl(
    settings.whatsappNumber,
    settings.whatsappDefaultMessage
  );

  return (
    <div className="pt-28 pb-24">
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Let's Build Together"
            title="Start Your Digital"
            highlight="Transformation"
            description="Share your goals via our interactive project brief below, book a Google Calendar call, or chat directly on WhatsApp with our Dehradun engineering studio."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            {/* Direct Contact & Dehradun Branches */}
            <div className="space-y-6 lg:col-span-5">
              <div className="glass-panel rounded-3xl p-7">
                <span className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
                  Dehradun Offices &amp; Direct Desk
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-white">
                  Direct Channels
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  {BRANCH_OFFICES.map((branch) => (
                    <div key={branch.label} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {branch.label}
                        </div>
                        <div className="mt-0.5 text-slate-300">
                          {branch.address}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">
                        Phones &amp; Landline
                      </div>
                      <div className="mt-1 space-y-1">
                        {REAL_PHONES.map((p) => (
                          <a
                            key={p.tel}
                            href={`tel:${p.tel}`}
                            className="block text-slate-300 hover:text-cyan-300"
                          >
                            {p.value}{" "}
                            <span className="text-xs text-slate-500">
                              ({p.label})
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Email</div>
                      <a
                        href={`mailto:${settings.contactEmail}`}
                        className="mt-0.5 block text-slate-300 hover:text-cyan-300"
                      >
                        {settings.contactEmail}
                      </a>
                      <a
                        href="mailto:info@digitalinapp.in"
                        className="mt-0.5 block text-xs text-slate-400 hover:text-cyan-300"
                      >
                        info@digitalinapp.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Response SLA</div>
                      <div className="mt-0.5 text-slate-300">
                        Mon – Sat • 9:30 AM – 7:30 PM IST (24/7 Support Available)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <a
                    href={GOOGLE_CALENDAR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/15 px-4 py-3.5 text-sm font-bold text-amber-200 transition hover:bg-amber-400/25"
                  >
                    <CalendarDays className="h-4 w-4" />
                    Schedule Call
                  </a>
                </div>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 text-amber-300" />
                  <h3 className="font-display text-lg font-bold text-white">
                    What Happens Next?
                  </h3>
                </div>
                <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-300">
                  <li>
                    <strong className="text-cyan-300">1.</strong> Instant confirmation
                    &amp; architect assignment within 2 hours.
                  </li>
                  <li>
                    <strong className="text-cyan-300">2.</strong> 30-minute technical
                    discovery call (Google Meet / In-Person at Patel Nagar, Dehradun).
                  </li>
                  <li>
                    <strong className="text-cyan-300">3.</strong> Detailed architecture
                    roadmap, milestone breakdown &amp; transparent investment quote.
                  </li>
                </ol>
              </div>
            </div>

            {/* Lead Capture Form */}
            <div className="lg:col-span-7">
              <LeadCaptureForm sourcePage="/contact" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
