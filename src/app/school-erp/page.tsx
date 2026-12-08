import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { listPortfolio } from "@/server/repositories/cmsRepository";
import type { ServiceRecord } from "@/types/cms";
import { getServiceBlueprint } from "@/data/serviceBlueprints";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "School ERP Software in Dehradun | Digital In App",
  description:
    "Complete cloud School ERP with student management, fee collection, attendance, parent communication, homework notices, and automated certificates.",
};

export default async function SchoolErpPage() {
  const projects = (await listPortfolio({ includeUnpublished: false })).filter(
    (p) => p.category === "erp-crm"
  );

  const service: ServiceRecord = {
    id: "srv-school-erp",
    slug: "school-erp",
    title: "School & Institute ERP",
    shortTitle: "School ERP",
    tagline: "Complete digital operating system for schools, students, parents & staff",
    summary:
      "Unify admissions, fee workflows, daily attendance, report cards, certificates, homework notices, and parent mobile alerts.",
    description:
      "Digital In App builds tailored School & Institute ERPs across Dehradun and India—eliminating paper registers and spreadsheet delays with automated fees, parent apps, and role-based teacher portals.",
    category: "erp-crm",
    icon: "Layers",
    accentColor: "gold",
    href: "/school-erp",
    features: [
      "Student admissions, ID cards & academic records",
      "Online fee collection, GST receipts & auto reminders",
      "Daily attendance & instant WhatsApp/app parent alerts",
      "Exams, mark sheets, certificates & transport tracking",
    ],
    deliverables: [
      "School Website + Admin ERP Portal",
      "Parent & Teacher Mobile App",
      "Legacy Excel Student Import",
      "On-Site Dehradun Staff Training",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "React Native", "RBAC"],
    startingPrice: "₹1,60,000 / $1,900+",
    timelineEstimate: "4–8 Weeks",
    featured: true,
    isActive: true,
    order: 4,
    createdAt: "2026-01-15T09:00:00.000Z",
    updatedAt: "2026-01-15T09:00:00.000Z",
  };

  return (
    <ServicePageTemplate
      service={service}
      content={{
        ...getServiceBlueprint("erp-crm-development", "School ERP"),
        badge: "School & Institute ERP • Dehradun",
        headlinePrefix: "Complete School ERP for",
        headlineHighlight: "Students, Parents & Staff",
        subheadline:
          "Manage admissions, fee payments, attendance, notices, exams, certificates, and parent communication from one unified 3D-inspired cloud portal.",
      }}
      relatedProjects={projects}
    />
  );
}
