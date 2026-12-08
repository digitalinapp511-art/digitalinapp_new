import { NextResponse } from "next/server";
import { listPortfolio } from "@/server/repositories/cmsRepository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") ?? undefined;
  const featured = searchParams.get("featured") === "true";

  const projects = await listPortfolio({
    includeUnpublished: false,
    category,
    featuredOnly: featured,
  });

  return NextResponse.json({ projects });
}
