import { Quote, Star, Video } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { GsapStaggerGrid } from "@/components/motion/GsapEffects";

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Founder, RS Traders",
    location: "Dehradun, India",
    quote:
      "Digital In App ne meri company ke liye ek bahut hi professional website design ki. Team ne har chhoti baat ka dhyan rakha aur time par delivery di. Main unki service se 100% satisfied hoon.",
    project: "B2B Web Portal",
  },
  {
    name: "Jagdish Nath Goswami",
    role: "Founder & CEO, Jrhotel Guest Place",
    location: "Uttarakhand, India",
    quote:
      "We really liked the services of Digital In App. They have done excellent work on my website, GMB page, Google Ads, Meta Ads, and SEO. Their team is professional, and we are very satisfied with the results.",
    project: "Hospitality Web, GMB & Ads",
  },
  {
    name: "Nathan Junior",
    role: "CEO, Hi-Tech Parks",
    location: "Global Partner",
    quote:
      "Digital In App team delivered a clean, modern and reliable digital solution. Their communication, design sense and support were very helpful for our business growth.",
    project: "Enterprise Digital Platform",
  },
];

const VIDEO_REVIEWS = [
  {
    name: "Digvijay Singh",
    role: "Founder, Tattoo Galaxy",
    videoSrc: "/media/videos/Video1.mp4",
    accent: "border-cyan-400/35 text-cyan-300",
  },
  {
    name: "Enock",
    role: "Founder, NIGOOT",
    videoSrc: "/media/videos/Video2.mp4",
    accent: "border-amber-400/35 text-amber-300",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Verified Client Reviews & Stories"
          title="Trusted by Founders &"
          highlight="Growing Businesses"
          description="Real feedback and video testimonials from businesses partnering with Digital In App for websites, mobile apps, ERPs, GMB, and SEO."
        />

        <GsapStaggerGrid className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.name}
              data-gsap-card
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-300">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-300" />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-cyan-400/50" />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="font-display text-base font-bold text-white">
                  {t.name}
                </div>
                <div className="text-xs text-slate-400">{t.role}</div>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                  <span className="text-cyan-300">{t.location}</span>
                  <span className="text-amber-300">{t.project}</span>
                </div>
              </div>
            </article>
          ))}
        </GsapStaggerGrid>

        {/* Real Client Video Testimonials */}
        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              <Video className="h-4 w-4 text-cyan-300" />
              Client Video Testimonials
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {VIDEO_REVIEWS.map((vid) => (
              <div
                key={vid.name}
                className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-4"
              >
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <video
                    controls
                    preload="metadata"
                    className="h-64 w-full object-cover sm:h-72"
                  >
                    <source src={vid.videoSrc} type="video/mp4" />
                  </video>
                </div>
                <div className="mt-4 flex items-center justify-between px-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {vid.name}
                    </h3>
                    <p className="text-xs text-slate-400">{vid.role}</p>
                  </div>
                  <div className="flex gap-0.5 text-amber-300">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-300" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
