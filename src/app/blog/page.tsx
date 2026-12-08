import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/data/teamData";
import CtaBanner from "@/components/home/CtaBanner";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog & Engineering Insights | Digital In App",
  description:
    "Articles on AI automation, custom ERP software, 3D Next.js engineering, and technical SEO from Digital In App Dehradun.",
};

export default async function BlogPage() {
  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Insights & Architecture"
            title="AI, ERP & 3D Web"
            highlight="Engineering Blog"
            description="Practical guides written by our Dehradun engineering and SEO strategists."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.slug}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-200">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {post.publishDate}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {post.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime} min read
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline"
                  >
                    Read Article <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
