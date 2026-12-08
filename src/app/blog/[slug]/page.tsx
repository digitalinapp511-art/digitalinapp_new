import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/teamData";
import CtaBanner from "@/components/home/CtaBanner";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article | Digital In App" };
  return {
    title: `${post.title} | Digital In App`,
    description: post.shortDescription,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const settings = await getSiteSettings();

  return (
    <div className="pt-28 pb-10">
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Insights
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono font-semibold text-amber-300">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> {post.publishDate}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {post.readTime} min read
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-slate-300">{post.shortDescription}</p>

        <div className="glass-panel mt-8 space-y-5 rounded-3xl p-7 text-base leading-relaxed text-slate-200 sm:p-10">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-cyan-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      <CtaBanner whatsappNumber={settings.whatsappNumber} />
    </div>
  );
}
