import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/digital-marketing");
}

export default async function DigitalMarketingPage() {
  return renderServiceDetailPage("digital-marketing");
}
