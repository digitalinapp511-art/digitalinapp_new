import { NextResponse } from "next/server";
import { leadCreateSchema } from "@/server/validation/schemas";
import { checkRateLimit, getClientIp } from "@/server/security/rateLimit";
import { createLead, getSiteSettings, updateLead } from "@/server/repositories/cmsRepository";
import { sendLeadNotificationEmail } from "@/server/mail/mailer";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req.headers);
    const limit = checkRateLimit(`lead:${ip}`, 8, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please try again in ${limit.retryAfterSeconds} seconds.`,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    const parsed = leadCreateSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || "Please check all required fields" },
        { status: 400 }
      );
    }

    // Honeypot bot check — pretend success silently without storing spam
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
    }

    const { website: _honeypot, ...leadInput } = parsed.data;
    const settings = await getSiteSettings();
    const lead = await createLead({
      ...leadInput,
      emailNotified: false,
    });

    const mailResult = await sendLeadNotificationEmail(lead, settings.contactEmail);
    if (mailResult.sent) {
      await updateLead(lead.id, { emailNotified: true });
    }

    const whatsappDigits = settings.whatsappNumber.replace(/[^\d]/g, "");
    const whatsappMessage = encodeURIComponent(
      `Hi Digital In App! I just submitted a project inquiry (#${lead.id}).\nName: ${lead.name}\nService: ${lead.serviceInterest}\nBudget: ${lead.budget}\nBrief: ${lead.message}`
    );

    return NextResponse.json(
      {
        ok: true,
        leadId: lead.id,
        emailNotification: mailResult,
        whatsappUrl: `https://wa.me/${whatsappDigits}?text=${whatsappMessage}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/leads failed:", error);
    return NextResponse.json(
      { error: "Unable to submit inquiry right now. Please try WhatsApp or email directly." },
      { status: 500 }
    );
  }
}
