import ServicePageTemplate from "@/components/services/ServicePageTemplate";
import { listPortfolio } from "@/server/repositories/cmsRepository";
import type { ServiceRecord } from "@/types/cms";
import { getServiceBlueprint } from "@/data/serviceBlueprints";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "eCommerce Development Company | Digital In App Dehradun",
  description:
    "Launch high-converting eCommerce websites and mobile stores with catalog management, Razorpay/Stripe checkout, order tracking, and SEO.",
};

export default async function ECommercePage() {
  const projects = (await listPortfolio({ includeUnpublished: false })).filter(
    (p) => p.category === "web"
  );

  const service: ServiceRecord = {
    id: "srv-ecommerce",
    slug: "ecommerce",
    title: "eCommerce Solutions",
    shortTitle: "eCommerce",
    tagline: "High-converting online stores with payments, inventory & 3D product previews",
    summary:
      "End-to-end eCommerce websites & mobile apps featuring fast product filtering, cart/checkout, Razorpay/Stripe gateways, and admin inventory control.",
    description:
      "We build modern headless and custom eCommerce platforms designed for high checkout conversion, instant page loads, GST invoicing, and effortless order management.",
    category: "web",
    icon: "Globe",
    accentColor: "blue",
    href: "/ecommerce",
    features: [
      "Interactive product catalog & 3D showcase support",
      "Cart, wishlist, coupons & multi-currency checkout",
      "Razorpay, Stripe & UPI payment gateway integration",
      "Admin order fulfillment, GST bills & stock alerts",
    ],
    deliverables: [
      "Conversion-Focused Storefront UI",
      "Payment & Shipping API Integration",
      "Admin Inventory & Order Dashboard",
      "Google Shopping & Technical SEO",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Razorpay", "Stripe"],
    startingPrice: "₹25,000 / $300+",
    timelineEstimate: "3–6 Weeks",
    featured: true,
    isActive: true,
    order: 2,
    createdAt: "2026-01-15T09:00:00.000Z",
    updatedAt: "2026-01-15T09:00:00.000Z",
  };

  return (
    <ServicePageTemplate
      service={service}
      content={{
        ...getServiceBlueprint("website-development", "eCommerce Development"),
        badge: "eCommerce Engineering • Web & Mobile",
        headlinePrefix: "Launch an Online Store",
        headlineHighlight: "Engineered to Sell",
        subheadline:
          "Sub-second storefront performance, frictionless UPI/card checkout, inventory automation, and rich SEO built for D2C & B2B brands.",
      }}
      relatedProjects={projects}
    />
  );
}
