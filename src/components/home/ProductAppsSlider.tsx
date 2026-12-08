"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Pause,
  Play,
  Smartphone,
  Sparkles,
  Star,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatWhatsAppUrl } from "@/lib/utils";

export interface FeaturedAppProduct {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  category: string;
  description: string;
  features: string[];
  techStack: string[];
  playStoreUrl?: string;
  accent: "gold" | "blue" | "purple";
  screenTitle: string;
  screenSubtitle: string;
  screenMetrics: { label: string; value: string }[];
  screenCards: { title: string; tag: string }[];
}

const APP_PRODUCTS: FeaturedAppProduct[] = [
  {
    id: "balaji-bhajan-digital",
    name: "Balaji Bhajan Digital",
    subtitle: "Hanuman Chalisa, Aarti & Devotional Audio App",
    badge: "Live on Google Play",
    category: "Devotional & Audio Android App",
    description:
      "A serene, lightning-fast devotional mobile experience engineered by Digital In App featuring Hanuman Chalisa, Sundarkand, Bhajans, Aarti lyrics, and offline audio playback.",
    features: [
      "Complete Hanuman Chalisa, Bajrang Baan & Aarti collection",
      "Crystal-clear devotional audio player with background play",
      "Clean Hindi & devotional reading mode with offline access",
      "Lightweight APK optimized for smooth performance on all Android devices",
    ],
    techStack: ["Android", "Kotlin", "Offline Audio", "Material UI"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.digitalinapp.hanumanchalisaapp",
    accent: "gold",
    screenTitle: "Balaji Bhajan Digital",
    screenSubtitle: "श्री हनुमान चालीसा • भजन एवं आरती",
    screenMetrics: [
      { label: "Platform", value: "Android" },
      { label: "Studio", value: "In-House" },
      { label: "Playback", value: "Offline HD" },
    ],
    screenCards: [
      { title: "श्री हनुमान चालीसा (Audio + Lyrics)", tag: "Featured" },
      { title: "मेहंदीपुर बालाजी भजन संग्रह", tag: "Bhajans" },
      { title: "दैनिक आरती एवं मंत्र जाप", tag: "Daily Prayer" },
    ],
  },
  {
    id: "ramayan-app",
    name: "Ramayan App",
    subtitle: "Complete Ramcharitmanas & Sacred Kands Companion",
    badge: "Digital In App Product",
    category: "Spiritual Reading & Audio App",
    description:
      "A thoughtfully structured Ramayan mobile application organized across all 7 Kands with verse-by-verse readability, bookmarking, audio narration, and distraction-free spiritual UI.",
    features: [
      "All 7 Sacred Kands organized for effortless chapter navigation",
      "Clean verse & Chaupai reader with bookmark & resume support",
      "Soothing audio narration and daily reading streaks",
      "Fast offline-ready storage designed for daily devotional reading",
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Offline DB"],
    accent: "blue",
    screenTitle: "Ramayan App",
    screenSubtitle: "श्री रामचरितमानस • सप्त काण्ड दर्शन",
    screenMetrics: [
      { label: "Chapters", value: "7 Kands" },
      { label: "Access", value: "Offline" },
      { label: "Design", value: "Clean UI" },
    ],
    screenCards: [
      { title: "बालकाण्ड • अयोध्याकाण्ड • अरण्यकाण्ड", tag: "Chapters" },
      { title: "सुन्दरकाण्ड (Chaupai + Meaning)", tag: "Popular" },
      { title: "Bookmark & Daily Paath Tracker", tag: "Smart Sync" },
    ],
  },
  {
    id: "mantra-jyotish",
    name: "Mantra Jyotish: Ask Astrologer",
    subtitle: "Live Vedic Astrology Chat, Audio & Video Consultation",
    badge: "Live on Google Play",
    category: "Consultation & Marketplace App",
    description:
      "Full-featured real-time consultation platform connecting users with verified Vedic astrologers, tarot readers, numerologists, and Vastu experts via live chat, audio, and video calls.",
    features: [
      "Real-time 1-on-1 Astrologer Chat, Audio & Video Consultations",
      "Secure prepaid wallet with transparent per-minute billing",
      "Pooja booking, remedies & integrated Astro Store",
      "Multi-language interface (English, Hindi, Tamil, Telugu, Marathi & more)",
    ],
    techStack: ["React Native / Kotlin", "Live Video/Chat", "Wallet API", "Multi-Language"],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.mantrajyotish.app&referrer=utm_source%3Dwebsite%26utm_medium%3Dsite",
    accent: "purple",
    screenTitle: "Mantra Jyotish",
    screenSubtitle: "Ask Verified Astrologers Live 24×7",
    screenMetrics: [
      { label: "Modes", value: "24×7 Live" },
      { label: "Languages", value: "7+ Indian" },
      { label: "Wallet", value: "Per-Min" },
    ],
    screenCards: [
      { title: "Vedic Astrology & Kundli Guidance", tag: "Live Now" },
      { title: "Tarot, Numerology & Vastu Experts", tag: "Verified" },
      { title: "In-App Astro Store & Pooja Booking", tag: "Marketplace" },
    ],
  },
];

const ACCENT_THEME = {
  gold: {
    ring: "border-fuchsia-400/45 shadow-[0_0_50px_rgba(240,0,255,0.18)]",
    glow: "from-[#f000ff]/25 via-purple-600/15 to-indigo-950/40",
    badge: "border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200",
    pill: "border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-200",
    phoneEdge: "border-fuchsia-400/55",
    cta: "from-[#f000ff] via-purple-600 to-indigo-600 text-white",
  },
  blue: {
    ring: "border-violet-400/45 shadow-[0_0_50px_rgba(139,92,246,0.2)]",
    glow: "from-violet-500/25 via-indigo-600/15 to-purple-950/40",
    badge: "border-violet-400/45 bg-violet-500/15 text-violet-200",
    pill: "border-violet-400/35 bg-violet-500/10 text-violet-200",
    phoneEdge: "border-violet-400/55",
    cta: "from-violet-500 via-purple-600 to-indigo-600 text-white",
  },
  purple: {
    ring: "border-[#f000ff]/45 shadow-[0_0_50px_rgba(240,0,255,0.22)]",
    glow: "from-fuchsia-600/30 via-purple-600/20 to-indigo-950/45",
    badge: "border-fuchsia-400/45 bg-fuchsia-500/20 text-fuchsia-200",
    pill: "border-purple-400/35 bg-purple-500/15 text-purple-200",
    phoneEdge: "border-[#f000ff]/55",
    cta: "from-[#f000ff] via-fuchsia-600 to-indigo-600 text-white",
  },
};

export default function ProductAppsSlider({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % APP_PRODUCTS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const activeApp = APP_PRODUCTS[activeIndex];
  const theme = ACCENT_THEME[activeApp.accent];

  const prevSlide = () =>
    setActiveIndex(
      (prev) => (prev - 1 + APP_PRODUCTS.length) % APP_PRODUCTS.length
    );
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % APP_PRODUCTS.length);

  return (
    <section id="our-products" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Our Shipped Mobile Products"
            title="Flagship Apps Built &"
            highlight="Live on Google Play"
            description="Beyond client platforms, Digital In App builds and operates consumer mobile products serving thousands of daily users."
          />

          {/* Slider Controls */}
          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume slider autoplay" : "Pause slider autoplay"}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous product slide"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/15"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next product slide"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-amber-400/50 hover:bg-amber-400/15"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Product Selector Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {APP_PRODUCTS.map((app, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "border-amber-400/60 bg-amber-400/15 text-amber-200 shadow-[0_0_24px_rgba(245,183,49,0.18)]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <Smartphone className="h-4 w-4 text-cyan-300" />
                <span>{app.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main 3D Glass Product Slider Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className={`glass-panel relative mt-6 overflow-hidden rounded-[2rem] border p-6 transition-all duration-500 sm:p-10 ${theme.ring}`}
        >
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-45 ${theme.glow}`}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeApp.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.32, ease: "easeOut" }}
              className="relative z-10 grid items-center gap-10 lg:grid-cols-12"
            >
              {/* Left Product Details */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 font-mono text-[11px] font-bold uppercase ${theme.badge}`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeApp.badge}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[11px] text-slate-300">
                    {activeApp.category}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-bold text-white sm:text-4xl">
                  {activeApp.name}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-cyan-300 sm:text-sm">
                  {activeApp.subtitle}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {activeApp.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {activeApp.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-black/30 p-3 text-xs leading-relaxed text-slate-200"
                    >
                      <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-300 text-amber-300" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeApp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`rounded-lg border px-3 py-1 font-mono text-[11px] font-semibold ${theme.pill}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action CTAs */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {activeApp.playStoreUrl ? (
                    <a
                      href={activeApp.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3.5 text-sm font-bold shadow-lg transition hover:scale-[1.02] ${theme.cta}`}
                    >
                      <span>Download on Google Play</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      href="/contact"
                      className={`inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3.5 text-sm font-bold shadow-lg transition hover:scale-[1.02] ${theme.cta}`}
                    >
                      <span>Request Ramayan App Access</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}

                  <a
                    href={formatWhatsAppUrl(
                      whatsappNumber,
                      `Hi Digital In App! I saw "${activeApp.name}" on your website and want to build a similar mobile app.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Build Similar App
                  </a>
                </div>
              </div>

              {/* Right 3D Floating Smartphone Mockup */}
              <div className="flex items-center justify-center lg:col-span-5">
                <motion.div
                  whileHover={{ rotateY: -8, rotateX: 4, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                  style={{ perspective: 1000 }}
                  className={`relative w-full max-w-[320px] rounded-[2.4rem] border-2 bg-[#070514] p-3.5 shadow-[0_28px_70px_rgba(0,0,0,0.7)] ${theme.phoneEdge}`}
                >
                  {/* Dynamic Island Notch */}
                  <div className="mx-auto mb-3 h-5 w-24 rounded-full bg-black ring-1 ring-white/10" />

                  <div className="rounded-[1.75rem] border border-white/10 bg-gradient-to-b from-[#130c33] via-[#0a081b] to-[#05040d] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-display text-base font-bold text-white">
                          {activeApp.screenTitle}
                        </div>
                        <div className="text-[11px] text-amber-300">
                          {activeApp.screenSubtitle}
                        </div>
                      </div>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-cyan-300">
                        <Smartphone className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {activeApp.screenMetrics.map((m) => (
                        <div
                          key={m.label}
                          className="min-w-0 overflow-hidden rounded-xl border border-white/10 bg-black/45 p-2 text-center"
                        >
                          <div className="truncate font-mono text-[10px] font-bold text-cyan-300">
                            {m.value}
                          </div>
                          <div className="mt-0.5 truncate text-[9px] text-slate-400">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {activeApp.screenCards.map((card) => (
                        <div
                          key={card.title}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-3"
                        >
                          <span className="text-xs font-medium text-slate-100">
                            {card.title}
                          </span>
                          <span className="shrink-0 rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[9px] font-bold text-amber-300 uppercase">
                            {card.tag}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] text-slate-400">
                      <span>Engineered by Digital In App</span>
                      <span className="text-emerald-300">● Production</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Progress Dots */}
          <div className="relative z-10 mt-8 flex items-center justify-center gap-2">
            {APP_PRODUCTS.map((app, idx) => (
              <button
                key={app.id}
                type="button"
                aria-label={`Show ${app.name}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? "w-10 bg-gradient-to-r from-[#f000ff] via-purple-500 to-indigo-500"
                    : "w-2.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
