import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/mobile-app-development");
}

export default async function MobileAppDevelopmentPage() {
  return renderServiceDetailPage("mobile-app-development");
}
