import type { ReactNode } from "react";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import {
  getSiteSettings,
  listServices,
} from "@/server/repositories/cmsRepository";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppWidget from "@/components/layout/WhatsAppWidget";
import GoogleAnalytics from "@/components/analytics/GoogleAnalytics";
import { buildPageMetadata } from "@/server/seo/metadata";

export async function generateMetadata() {
  return buildPageMetadata("/");
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [services, settings] = await Promise.all([
    listServices({ includeInactive: false }),
    getSiteSettings(),
  ]);

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: settings.companyName,
    description:
      "Premium 3D Web, Mobile App, AI, ERP/CRM & Digital Marketing company headquartered in Dehradun, serving international enterprises.",
    slogan: settings.tagline,
    url: baseUrl,
    email: settings.contactEmail,
    telephone: settings.contactPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressRegion: settings.state,
      addressCountry: settings.country,
    },
    areaServed: ["IN", "US", "GB", "AE", "Global"],
    sameAs: Object.values(settings.socialLinks).filter(Boolean),
  };

  return (
    <html lang="en">
      <body className="bg-cosmic-grid min-h-screen antialiased selection:bg-cyan-400/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <GoogleAnalytics measurementId={settings.gaMeasurementId} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Navbar services={services} />

        <main id="main-content" className="relative">
          {children}
        </main>

        <Footer services={services} settings={settings} />

        <WhatsAppWidget
          whatsappNumber={settings.whatsappNumber}
          defaultMessage={settings.whatsappDefaultMessage}
        />
      </body>
    </html>
  );
}
