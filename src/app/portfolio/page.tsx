import {
  getSiteSettings,
  listPortfolio,
} from "@/server/repositories/cmsRepository";
import { buildPageMetadata } from "@/server/seo/metadata";
import SectionHeading from "@/components/ui/SectionHeading";
import PortfolioGallery from "@/components/portfolio/PortfolioGallery";
import CtaBanner from "@/components/home/CtaBanner";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildPageMetadata("/portfolio");
}

export default async function PortfolioPage() {
  const [projects, settings] = await Promise.all([
    listPortfolio({ includeUnpublished: false }),
    getSiteSettings(),
  ]);

  return (
    <div className="pt-28 pb-10">
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            as="h1"
            eyebrow="Case Studies & Shipped Systems"
            title="Engineering Impact"
            highlight="Across Industries"
            description="Filter our live portfolio across 3D Web Platforms, Mobile Apps, Enterprise AI, Custom ERP/CRM suites, and Digital Growth engagements."
          />

          <div className="mt-12">
            <PortfolioGallery projects={projects} enableFilters />
          </div>
        </div>
      </section>

      <CtaBanner
        whatsappNumber={settings.whatsappNumber}
        title="Have a Project Ready for Case-Study Impact?"
        description="Let's architect a custom web, mobile, AI, or ERP platform that moves your core revenue and efficiency metrics."
      />
    </div>
  );
}
