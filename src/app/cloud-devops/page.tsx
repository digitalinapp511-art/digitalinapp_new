import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { listPortfolio } from "@/server/repositories/cmsRepository";
import type { ServiceRecord } from "@/types/cms";
import { getServiceBlueprint } from "@/data/serviceBlueprints";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cloud & DevOps Services | Digital In App Dehradun",
  description:
    "Deploy, monitor, and scale your applications securely with CI/CD pipelines, Docker, Nginx, automated backups, and 99.9% uptime SLA.",
};

export default async function CloudDevOpsPage() {
  const projects = (await listPortfolio({ includeUnpublished: false })).slice(0, 3);

  const service: ServiceRecord = {
    id: "srv-cloud-devops",
    slug: "cloud-devops",
    title: "Cloud & DevOps Services",
    shortTitle: "Cloud & DevOps",
    tagline: "Zero-downtime deployment, CI/CD, Docker containers & 24/7 observability",
    summary:
      "Production cloud architecture, automated CI/CD pipelines, Linux/Nginx hardening, automated MongoDB backups, and uptime monitoring.",
    description:
      "Digital In App ensures your websites, mobile APIs, and ERP dashboards stay online, fast, and protected against traffic spikes and failures.",
    category: "cloud",
    icon: "Cloud",
    accentColor: "blue",
    href: "/cloud-devops",
    features: [
      "Zero-downtime GitHub Actions CI/CD deployment",
      "Docker containerization & Nginx reverse-proxy SSL",
      "Automated daily encrypted MongoDB & media backups",
      "Real-time uptime alerts & latency optimization",
    ],
    deliverables: [
      "Hardened Cloud Server / Cluster Setup",
      "Automated CI/CD Workflow",
      "Backup & Disaster Recovery Policy",
      "Monitoring & Alerting Dashboard",
    ],
    technologies: ["Docker", "AWS", "Linux", "Nginx", "GitHub Actions", "MongoDB Atlas"],
    startingPrice: "$25/mo+",
    timelineEstimate: "1–2 Weeks",
    featured: false,
    isActive: true,
    order: 6,
    createdAt: "2026-01-15T09:00:00.000Z",
    updatedAt: "2026-01-15T09:00:00.000Z",
  };

  return (
    <ServicePageTemplate
      service={service}
      content={{
        ...getServiceBlueprint("cloud-devops", "Cloud & DevOps"),
        badge: "Cloud Infrastructure & DevOps",
        headlinePrefix: "Deploy, Secure & Scale",
        headlineHighlight: "Without Downtime",
        subheadline:
          "Automated CI/CD pipelines, container orchestration, SSL hardening, and 99.9% SLA infrastructure engineered for production workloads.",
      }}
      relatedProjects={projects}
    />
  );
}
