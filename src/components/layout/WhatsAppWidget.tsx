"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { formatWhatsAppUrl } from "@/lib/utils";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

const QUICK_TOPICS = [
  {
    label: "Build a Website / 3D Portal",
    msg: "Hi Digital In App! I'm interested in Website / 3D Web Development.",
  },
  {
    label: "Mobile App (iOS & Android)",
    msg: "Hi Digital In App! I want to discuss a Mobile App Development project.",
  },
  {
    label: "AI Agents / Automation",
    msg: "Hi Digital In App! Looking to integrate custom AI Agents / Automation.",
  },
  {
    label: "Custom ERP / CRM System",
    msg: "Hi Digital In App! We need a tailored ERP / CRM platform for our team.",
  },
];

export default function WhatsAppWidget({
  whatsappNumber,
  defaultMessage,
}: {
  whatsappNumber: string;
  defaultMessage: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            className="glass-panel mb-3 w-80 rounded-2xl p-4 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-white/10 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                  <span className="font-display text-sm font-bold text-white">
                    Digital In App Concierge
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Dehradun Tech Desk • Replies in ~10 mins
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <p className="font-mono text-[11px] tracking-wider text-amber-300 uppercase">
                Select Quick Topic
              </p>
              {QUICK_TOPICS.map((topic) => (
                <a
                  key={topic.label}
                  href={formatWhatsAppUrl(whatsappNumber, topic.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent("whatsapp_click", { topic: topic.label })
                  }
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-200"
                >
                  <span>{topic.label}</span>
                  <Send className="h-3.5 w-3.5 text-emerald-400" />
                </a>
              ))}
            </div>

            <a
              href={formatWhatsAppUrl(whatsappNumber, defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { topic: "direct" })}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp Now</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open WhatsApp quick inquiry"
        className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/50 bg-gradient-to-br from-emerald-500 to-teal-600 text-slate-950 shadow-[0_0_28px_rgba(16,185,129,0.45)] transition hover:shadow-[0_0_36px_rgba(16,185,129,0.65)]"
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </motion.button>
    </div>
  );
}
