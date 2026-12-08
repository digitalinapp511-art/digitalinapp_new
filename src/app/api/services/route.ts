import { NextResponse } from "next/server";
import { listServices } from "@/server/repositories/cmsRepository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const services = await listServices({ includeInactive: false });
  return NextResponse.json({ services });
}
