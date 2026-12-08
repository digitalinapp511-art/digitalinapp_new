import type { Metadata } from "next";
import { getSeoForRoute, getSiteSettings } from "@/server/repositories/cmsRepository";

export async function buildPageMetadata(
  route: string,
  fallback?: {
    title: string;
    description: string;
    keywords?: string[];
  }
): Promise<Metadata> {
  const [seo, settings] = await Promise.all([
    getSeoForRoute(route),
    getSiteSettings(),
  ]);

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

  const title = seo?.metaTitle || fallback?.title || settings.companyName;
  const description =
    seo?.metaDescription || fallback?.description || settings.tagline;
  const keywords = seo?.keywords?.length
    ? seo.keywords
    : fallback?.keywords ?? [];
  const canonical = seo?.canonicalUrl || route;

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical,
    },
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      type: "website",
      locale: "en_IN",
      siteName: settings.companyName,
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
    },
    robots: seo?.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    verification: settings.gscVerificationCode
      ? { google: settings.gscVerificationCode }
      : undefined,
  };
}
