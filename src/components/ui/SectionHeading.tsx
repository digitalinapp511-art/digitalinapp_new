import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  as = "h2",
  className = "",
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const HeadingTag = as;
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left",
        className
      )}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/35 bg-fuchsia-500/12 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-widest text-fuchsia-200 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#f000ff] shadow-[0_0_8px_#f000ff]" />
        {eyebrow}
      </div>
      <HeadingTag className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="text-gradient-futuristic">{highlight}</span>
        )}
      </HeadingTag>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
