import {
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Layers,
  Megaphone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const ICON_MAP = {
  Globe,
  Smartphone,
  BrainCircuit,
  Layers,
  TrendingUp,
  Code2,
  Cloud,
  Cpu,
  Megaphone,
  Rocket,
  ShieldCheck,
  Sparkles,
};

export function DynamicServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] ?? Code2;
  return <Icon className={className} />;
}
