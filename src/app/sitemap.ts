import type { MetadataRoute } from "next";
import {
  listPortfolio,
  listServices,
} from "@/server/repositories/cmsRepository";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000"
  ).replace(/\/$/, "");

  const staticRoutes = [
    "/",
    "/about",
    "/services",
    "/website-development",
    "/mobile-app-development",
    "/ai-development",
    "/erp-crm-development",
    "/digital-marketing",
    "/portfolio",
    "/contact",
    "/team",
    "/team/vikrant-bhawani",
    "/pricing",
    "/gallery",
    "/blog",
    "/school-erp",
    "/ecommerce",
    "/cloud-devops",
  ];

  const [services, projects] = await Promise.all([
    listServices({ includeInactive: false }),
    listPortfolio({ includeUnpublished: false }),
  ]);

  const serviceRoutes = services
    .filter((s) => !staticRoutes.includes(s.href))
    .map((s) => `/services/${s.slug}`);

  const allRoutes = Array.from(new Set([...staticRoutes, ...serviceRoutes]));

  return [
    ...allRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: (route === "/" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: route === "/" ? 1 : 0.85,
    })),
    ...projects.slice(0, 20).map((proj) => ({
      url: `${baseUrl}/portfolio?project=${proj.slug}`,
      lastModified: new Date(proj.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
