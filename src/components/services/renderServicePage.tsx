import { notFound } from "next/navigation";
import {
  getServiceBySlug,
  listPortfolio,
} from "@/server/repositories/cmsRepository";
import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { getServiceBlueprint } from "@/data/serviceBlueprints";
import { DEFAULT_SERVICES } from "@/server/seed/defaultData";

export async function renderServiceDetailPage(slug: string) {
  const [dbService, allProjects] = await Promise.all([
    getServiceBySlug(slug),
    listPortfolio({ includeUnpublished: false }),
  ]);

  const service =
    dbService ?? DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null;

  if (!service) {
    notFound();
  }

  const related = allProjects
    .filter((p) => p.category === service.category)
    .slice(0, 3);

  const blueprint = getServiceBlueprint(service.slug, service.title);

  return (
    <ServicePageTemplate
      service={service}
      content={blueprint}
      relatedProjects={related}
    />
  );
}
