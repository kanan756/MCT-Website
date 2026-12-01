import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  isGoogleConfigured,
  ensureSheetTab,
  upsertSheetRow,
} from "@/lib/googleSheets";
import {
  renderExecutiveEmailTemplate,
  getMctEmailAttachments,
  getMctSiteUrl,
} from "@/lib/emailTemplates";

async function sendSubscriberWelcomeEmail(subscriber: {
  id: string;
  email: string;
  name?: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.log("[Notice] SMTP not configured. Newsletter welcome email logged:", subscriber.email);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Boolean(process.env.SMTP_SECURE === "true"),
      auth: { user, pass },
    });

    const siteUrl = getMctSiteUrl();
    const displayName = subscriber.name?.trim() || "Subscriber";

    const html = renderExecutiveEmailTemplate({
      title: "Subscription Confirmed — MCT IT Solutions Insights",
      badgeText: "Subscribed",
      badgeBg: "#f0fdf4",
      badgeColor: "#15803d",
      headerSubtitle: "Enterprise Insights & Technical Bulletins",
      recipientName: displayName,
      mainContentHtml: `
        <p style="margin: 0 0 14px 0; font-size: 15px; color: #334155;">
          Thank you for subscribing to the <strong>MCT IT Solutions</strong> Enterprise Insights &amp; Technical Bulletin!
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #475569;">
          You will receive periodic updates covering Microsoft Dynamics 365 Business Central &amp; CRM engineering, UAE/ZATCA E-Invoicing compliance, and Enterprise AI automation.
        </p>
      `,
      summaryBoxHtml: `
        <div style="font-size: 12px; font-weight: 800; color: #0b1b3d; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
          Subscription Details
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 4px 0; color: #64748b; width: 120px;"><strong>Email:</strong></td><td style="color: #0b1b3d; font-weight: 700;">${subscriber.email}</td></tr>
          <tr><td style="padding: 4px 0; color: #64748b;"><strong>Status:</strong></td><td style="color: #15803d; font-weight: 700;">Active</td></tr>
        </table>
      `,
      referenceId: subscriber.id,
      ctaButton: {
        label: "Browse Latest Insights",
        url: `${siteUrl}/blog`,
      },
    });

    await transporter.sendMail({
      from: `"MCT Insights" <${user}>`,
      to: subscriber.email,
      replyTo: process.env.CONTACT_NOTIFICATION_EMAIL || user,
      subject: "Welcome to MCT IT Solutions — Insights Subscription Confirmed",
      html,
      attachments: getMctEmailAttachments(),
    });
  } catch (mailErr) {
    console.warn("Failed to dispatch newsletter confirmation email:", mailErr);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, source, honeypot } = body;

    if (honeypot) {
      return NextResponse.json({ success: true, message: "Subscribed successfully!" });
    }

    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!normalizedEmail || !emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const subscriber = {
      id: `SUB-${Date.now()}`,
      email: normalizedEmail,
      name: typeof name === "string" ? name.trim() : "",
      source: typeof source === "string" && source.trim() ? source.trim() : "blog",
      subscribedAt: new Date().toISOString(),
      status: "Active",
    };

    if (isGoogleConfigured()) {
      try {
        await ensureSheetTab("Subscribers");
        await upsertSheetRow("Subscribers", "email", normalizedEmail, subscriber);
      } catch (sheetErr) {
        console.warn("Could not save subscriber to Google Sheets:", sheetErr);
      }
    }

    await sendSubscriberWelcomeEmail(subscriber);

    return NextResponse.json({
      success: true,
      message: "Subscribed! Check your inbox for confirmation.",
      subscriber,
    });
  } catch (err: any) {
    console.error("POST /api/newsletter error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to subscribe. Please try again." },
      { status: 500 }
    );
  }
}
