"use client";

import { Cpu, Globe, Smartphone } from "lucide-react";

export default function Hero3DFallback({
  label = "Interactive 3D Architecture",
  onRetry,
}: {
  label?: string;
  onRetry?: () => void;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl bg-[#0d0424] p-6">
      <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#f000ff]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-indigo-600/30 blur-3xl" />

      {/* Isometric CSS-3D Device Showcase Fallback */}
      <div className="relative z-10 flex w-full max-w-md flex-col items-center gap-6">
        <div className="relative flex items-center justify-center gap-4">
          {/* Stylized Laptop Card */}
          <div className="w-60 -rotate-2 rounded-2xl border border-fuchsia-400/45 bg-gradient-to-br from-[#230647] via-[#13052b] to-[#0a041a] p-4 shadow-[0_24px_60px_rgba(240,0,255,0.22)] sm:w-72">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#f000ff]" />
                <span className="h-2 w-2 rounded-full bg-purple-400" />
                <span className="h-2 w-2 rounded-full bg-indigo-400" />
              </div>
              <span className="font-mono text-[9px] text-fuchsia-300">
                DIGITAL IN APP OS
              </span>
            </div>
            <div className="mt-3 space-y-1.5 font-mono text-[10px]">
              <div className="text-fuchsia-300">Next.js 16 + Three.js</div>
              <div className="text-slate-300">AI Agents • ERP • Mobile</div>
              <div className="mt-2 flex items-center gap-2">
                <span className="rounded bg-fuchsia-500/20 px-2 py-0.5 text-fuchsia-200">
                  99.9% SLA
                </span>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-indigo-200">
                  150+ Projects
                </span>
              </div>
            </div>
          </div>

          {/* Stylized Smartphone Card */}
          <div className="-ml-8 mt-8 w-28 rotate-3 rounded-2xl border border-violet-400/50 bg-gradient-to-b from-[#f000ff]/30 via-[#1f0642] to-[#090318] p-2.5 shadow-[0_20px_50px_rgba(124,58,237,0.3)]">
            <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-black/60" />
            <div className="space-y-1.5 text-center">
              <Smartphone className="mx-auto h-5 w-5 text-fuchsia-300" />
              <div className="font-display text-[10px] font-bold text-white">
                Mobile OS
              </div>
              <div className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[8px] text-fuchsia-200">
                Live Apps
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3.5 py-1.5 font-mono text-[11px] text-fuchsia-200">
            <Globe className="h-3.5 w-3.5 text-fuchsia-300" />
            <Cpu className="h-3.5 w-3.5 text-indigo-300" />
            <span>{label}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full border border-fuchsia-400/40 bg-fuchsia-500/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-fuchsia-200 hover:bg-fuchsia-500/25"
            >
              Reload 3D
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
