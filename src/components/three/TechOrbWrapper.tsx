"use client";

import dynamic from "next/dynamic";
import { Cpu } from "lucide-react";

const TechOrbScene = dynamic(() => import("./TechOrbScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02]">
      <Cpu className="h-10 w-10 animate-pulse text-cyan-400/70" />
    </div>
  ),
});

export default function TechOrbWrapper({
  variant = "tech",
}: {
  variant?: "ai" | "tech" | "erp";
}) {
  return <TechOrbScene variant={variant} />;
}
