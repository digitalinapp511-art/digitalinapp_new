"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

const SERVICE_OPTIONS = [
  "Website Development",
  "Mobile App Development",
  "AI Development",
  "ERP & CRM Development",
  "Digital Marketing",
  "Full Digital Transformation",
];

const BUDGET_OPTIONS = [
  "$1,500 – $5,000",
  "$5,000 – $10,000",
  "$10,000 – $25,000",
  "$25,000+",
  "Flexible / Need Estimate",
];

const TIMELINE_OPTIONS = [
  "Immediate (2–4 Weeks)",
  "1–3 Months",
  "3–6 Months",
  "Ongoing Partnership",
];

export default function LeadCaptureForm({
  defaultService = "Website Development",
  sourcePage = "/contact",
  compact = false,
}: {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [serviceInterest, setServiceInterest] = useState(defaultService);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    leadId: string;
    whatsappUrl: string;
    emailSent: boolean;
  } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          serviceInterest,
          budget,
          timeline,
          message,
          sourcePage,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your inquiry.");
        return;
      }

      trackEvent("generate_lead", {
        service: serviceInterest,
        budget,
        source_page: sourcePage,
      });

      setResult({
        leadId: data.leadId,
        whatsappUrl: data.whatsappUrl,
        emailSent: Boolean(data.emailNotification?.sent),
      });
    } catch {
      setError("Network error while submitting. Please try again or use WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel rounded-3xl p-8 text-center"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-white">
          Project Brief Received!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
          Reference ID <span className="font-mono text-amber-300">#{result.leadId}</span>.
          Our senior engineering architect in Dehradun will reply within 24 hours.
          {result.emailSent ? " Confirmation email dispatched." : ""}
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            Fast-Track via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setName("");
              setEmail("");
              setPhone("");
              setCompany("");
              setMessage("");
            }}
            className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/10"
          >
            Send Another Brief
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-panel rounded-3xl p-6 sm:p-8"
      noValidate
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-amber-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Free Technical Architecture Call
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
            Tell Us About Your Vision
          </h3>
        </div>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="w-full rounded-xl border border-white/12 bg-[#070614]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Work Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/12 bg-[#070614]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Phone / WhatsApp
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-white/12 bg-[#070614]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Company / Brand
          </label>
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your organization"
            className="w-full rounded-xl border border-white/12 bg-[#070614]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Service Required *
          </label>
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="w-full rounded-xl border border-white/12 bg-[#070614] px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Estimated Budget
            </label>
            <select
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-[#070614] px-4 py-3 text-sm text-white focus:border-cyan-400 focus:outline-none"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Target Timeline
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {TIMELINE_OPTIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTimeline(item)}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition ${
                  timeline === item
                    ? "border-cyan-400/70 bg-cyan-400/15 text-cyan-200"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4">
        <label className="mb-1.5 block text-xs font-medium text-slate-300">
          Project Goals &amp; Scope *
        </label>
        <textarea
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your product idea, target users, integrations, or business objectives..."
          className="w-full rounded-xl border border-white/12 bg-[#070614]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
        />
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-400">
          NDA protection available upon request • Direct engineer response
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn-logo-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Dispatching...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> Request Custom Proposal
            </>
          )}
        </button>
      </div>
    </form>
  );
}
