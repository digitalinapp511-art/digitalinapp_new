import { buildPageMetadata } from "@/server/seo/metadata";
import { renderServiceDetailPage } from "@/components/services/renderServicePage";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/ai-development");
}

export default async function AiDevelopmentPage() {
  return renderServiceDetailPage("ai-development");
}
