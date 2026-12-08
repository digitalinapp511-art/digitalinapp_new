import { getServiceBySlug } from "@/server/repositories/cmsRepository";
import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  return buildPageMetadata(`/services/${slug}`, {
    title: service
      ? `${service.title} | Digital In App`
      : "Service | Digital In App",
    description:
      service?.summary ||
      "Custom digital product engineering and growth services from Digital In App.",
  });
}

export default async function DynamicServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return renderServiceDetailPage(slug);
}
