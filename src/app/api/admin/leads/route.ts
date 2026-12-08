import { NextResponse } from "next/server";
import { requireAdminSession } from "@/server/auth/session";
import { listLeads } from "@/server/repositories/cmsRepository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function csvCell(value: unknown): string {
  const s = String(value ?? "").replaceAll('"', '""');
  return `"${s}"`;
}

export async function GET(req: Request) {
  try {
    await requireAdminSession();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") ?? "all";
    const search = searchParams.get("search") ?? "";
    const format = searchParams.get("format") ?? "json";

    const leads = await listLeads({ status, search });

    if (format === "csv") {
      const headers = [
        "ID",
        "Name",
        "Email",
        "Phone",
        "Company",
        "Service",
        "Budget",
        "Timeline",
        "Status",
        "Source Page",
        "Created At",
        "Message",
      ];
      const rows = leads.map((l) =>
        [
          l.id,
          l.name,
          l.email,
          l.phone,
          l.company,
          l.serviceInterest,
          l.budget,
          l.timeline,
          l.status,
          l.sourcePage,
          l.createdAt,
          l.message,
        ]
          .map(csvCell)
          .join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      return new NextResponse(csv, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="digital-in-app-leads.csv"`,
        },
      });
    }

    return NextResponse.json({ leads });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load leads" }, { status: 500 });
  }
}
