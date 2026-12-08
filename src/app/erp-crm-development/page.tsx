import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/erp-crm-development");
}

export default async function ErpCrmDevelopmentPage() {
  return renderServiceDetailPage("erp-crm-development");
}
