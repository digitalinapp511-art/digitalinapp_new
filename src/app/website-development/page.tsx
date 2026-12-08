import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/website-development");
}

export default async function WebsiteDevelopmentPage() {
  return renderServiceDetailPage("website-development");
}
