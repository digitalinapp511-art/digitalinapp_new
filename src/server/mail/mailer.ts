import nodemailer from "nodemailer";
import type { LeadRecord } from "@/types/cms";

export interface EmailNotificationResult {
  sent: boolean;
  mode: "smtp" | "preview-log";
  reason?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendLeadNotificationEmail(
  lead: LeadRecord,
  adminEmailOverride?: string
): Promise<EmailNotificationResult> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || "587");
  const secure = process.env.SMTP_SECURE === "true";
  const from =
    process.env.SMTP_FROM?.trim() || "Digital In App <hello@digitalinapp.com>";
  const to =
    process.env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
    adminEmailOverride ||
    "hello@digitalinapp.com";

  if (!host || !user || !pass) {
    console.info(
      `[Digital In App Mailer Preview] New Lead #${lead.id}: ${lead.name} (${lead.email}) interested in ${lead.serviceInterest}`
    );
    return {
      sent: false,
      mode: "preview-log",
      reason: "SMTP credentials not configured; lead persisted and logged.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject: `New Project Lead: ${lead.name} — ${lead.serviceInterest}`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#070612; color:#f3f4f6; padding:28px; border-radius:12px;">
          <h2 style="color:#00d4ff; margin:0 0 8px;">Digital In App — New Lead Alert</h2>
          <p style="color:#f5b731; margin:0 0 20px;">We Build Digital Future.</p>
          <table style="width:100%; border-collapse:collapse; font-size:14px;">
            <tr><td style="padding:8px 0; color:#9ca3af;">Name</td><td style="padding:8px 0;"><strong>${escapeHtml(lead.name)}</strong></td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Email</td><td style="padding:8px 0;">${escapeHtml(lead.email)}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Phone / WhatsApp</td><td style="padding:8px 0;">${escapeHtml(lead.phone || "N/A")}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Company</td><td style="padding:8px 0;">${escapeHtml(lead.company || "N/A")}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Service</td><td style="padding:8px 0;">${escapeHtml(lead.serviceInterest)}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Budget</td><td style="padding:8px 0;">${escapeHtml(lead.budget)}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Timeline</td><td style="padding:8px 0;">${escapeHtml(lead.timeline)}</td></tr>
            <tr><td style="padding:8px 0; color:#9ca3af;">Source Page</td><td style="padding:8px 0;">${escapeHtml(lead.sourcePage)}</td></tr>
          </table>
          <div style="margin-top:20px; padding:16px; background:#121024; border:1px solid #2b2450; border-radius:8px;">
            <div style="font-size:12px; color:#9ca3af; margin-bottom:6px;">PROJECT BRIEF</div>
            <div style="white-space:pre-wrap; line-height:1.6;">${escapeHtml(lead.message)}</div>
          </div>
        </div>
      `,
    });

    await transporter.sendMail({
      from,
      to: lead.email,
      subject: `We received your inquiry — Digital In App`,
      html: `
        <div style="font-family: Arial, sans-serif; background:#070612; color:#f3f4f6; padding:28px; border-radius:12px;">
          <h2 style="color:#00d4ff; margin:0 0 8px;">Thank you, ${escapeHtml(lead.name)}!</h2>
          <p style="line-height:1.6; color:#d1d5db;">
            Our engineering &amp; solution architecture team in Dehradun has received your brief for
            <strong>${escapeHtml(lead.serviceInterest)}</strong>. A senior technical lead will review your requirements
            and respond within 24 business hours.
          </p>
          <p style="color:#f5b731; margin-top:24px; font-weight:bold;">Digital In App — We Build Digital Future.</p>
        </div>
      `,
    });

    return { sent: true, mode: "smtp" };
  } catch (err) {
    console.error("[Digital In App Mailer Error]", err);
    return {
      sent: false,
      mode: "preview-log",
      reason: err instanceof Error ? err.message : "SMTP send error",
    };
  }
}
