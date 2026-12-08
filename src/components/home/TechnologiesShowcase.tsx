"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import TechOrbWrapper from "@/components/three/TechOrbWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const TECH_GROUPS = [
  {
    id: "frontend",
    label: "Frontend & 3D Web",
    items: [
      { name: "Next.js 16", role: "SSR, App Router & Edge" },
      { name: "React 19", role: "Concurrent UI Engine" },
      { name: "Three.js / R3F", role: "Hardware-Accelerated 3D" },
      { name: "TypeScript", role: "Strict End-to-End Safety" },
      { name: "GSAP & Motion", role: "Cinema-Grade Choreography" },
      { name: "Tailwind CSS", role: "Atomic Design Systems" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    items: [
      { name: "React Native", role: "Cross-Platform iOS & Android" },
      { name: "Flutter", role: "60fps Compiled UI" },
      { name: "Swift & Kotlin", role: "Native Device Modules" },
      { name: "SQLite / Realm", role: "Offline-First Local Sync" },
      { name: "Firebase / APNs", role: "Real-Time Push Telemetry" },
      { name: "Biometric Auth", role: "FaceID & Hardware Enclave" },
    ],
  },
  {
    id: "ai",
    label: "AI & Agents",
    items: [
      { name: "OpenAI / Claude", role: "Reasoning & Tool Calling" },
      { name: "LangGraph", role: "Stateful Multi-Agent Flows" },
      { name: "Vector RAG", role: "Private Semantic Search" },
      { name: "Python / FastAPI", role: "High-Throughput Inference" },
      { name: "Computer Vision", role: "OCR & Quality Inspection" },
      { name: "Guardrails", role: "PII Redaction & Evals" },
    ],
  },
  {
    id: "backend",
    label: "Backend, ERP & Cloud",
    items: [
      { name: "Node.js", role: "Scalable Event APIs" },
      { name: "MongoDB Atlas", role: "Flexible Document Scale" },
      { name: "PostgreSQL", role: "ACID Financial Ledgers" },
      { name: "Redis", role: "Sub-ms Caching & Queues" },
      { name: "Docker & AWS", role: "Multi-Region High Availability" },
      { name: "GST & Payment APIs", role: "Razorpay, Stripe & Tax Sync" },
    ],
  },
];

export default function TechnologiesShowcase() {
  const [activeTab, setActiveTab] = useState(TECH_GROUPS[0].id);
  const current = TECH_GROUPS.find((g) => g.id === activeTab) ?? TECH_GROUPS[0];

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Future-Proof Engineering Stack"
          title="Technologies That Power"
          highlight="Global Scale"
          description="We standardize on battle-tested, ultra-fast technologies across 3D web, mobile, AI orchestration, and enterprise cloud infrastructure."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive 3D Neural Core */}
          <div className="glass-panel relative h-[340px] overflow-hidden rounded-3xl p-4 sm:h-[400px] lg:col-span-5">
            <div className="pointer-events-none absolute top-4 left-5 z-10 font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
              Interactive 3D Core • Drag to Inspect
            </div>
            <TechOrbWrapper variant="tech" />
            <div className="pointer-events-none absolute inset-x-5 bottom-4 z-10 flex items-center justify-between text-xs text-slate-400">
              <span>Zero-Latency Edge Stack</span>
              <span className="font-mono text-amber-300">99.9% SLA</span>
            </div>
          </div>

          {/* Interactive Tabs & Stack Grid */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap gap-2">
              {TECH_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveTab(group.id)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-xs font-semibold transition sm:text-sm",
                    activeTab === group.id
                      ? "border-amber-400/60 bg-amber-400/15 text-amber-200 shadow-[0_0_20px_rgba(245,183,49,0.16)]"
                      : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                  )}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {current.items.map((item) => (
                <div
                  key={item.name}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.name}
                    </h3>
                    <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00d4ff]" />
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400">{item.role}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
