import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/server/auth/session";
import { listSeoConfigs, upsertSeoConfig } from "@/server/repositories/cmsRepository";
import { seoUpdateSchema } from "@/server/validation/schemas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdminSession();
    const configs = await listSeoConfigs();
    return NextResponse.json({ configs });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to load SEO configs" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdminSession();
    const body = await req.json().catch(() => null);
    const parsed = seoUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid SEO payload" },
        { status: 400 }
      );
    }

    const config = await upsertSeoConfig(parsed.data);
    revalidatePath(config.route);
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ config });
  } catch (err) {
    if (err instanceof Error && err.message === "UNAUTHORIZED") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Failed to save SEO config" }, { status: 500 });
  }
}
