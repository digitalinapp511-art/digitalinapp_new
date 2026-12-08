import { NextResponse } from "next/server";
import { getSiteSettings } from "@/server/repositories/cmsRepository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const settings = await getSiteSettings();
  return NextResponse.json({
    companyName: settings.companyName,
    tagline: settings.tagline,
    whatsappNumber: settings.whatsappNumber,
    whatsappDefaultMessage: settings.whatsappDefaultMessage,
    contactEmail: settings.contactEmail,
    contactPhone: settings.contactPhone,
    address: settings.address,
    city: settings.city,
    state: settings.state,
    country: settings.country,
    socialLinks: settings.socialLinks,
    stats: settings.stats,
  });
}
