import { NextResponse } from "next/server";
import { connectDatabase } from "@/server/db/connect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const db = await connectDatabase();
  return NextResponse.json({
    ok: true,
    service: "digital-in-app-api",
    databaseMode: db.mode,
    databaseNote: db.lastError ?? null,
    timestamp: new Date().toISOString(),
  });
}
