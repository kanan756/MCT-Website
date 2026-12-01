import { NextResponse } from "next/server";
import {
  isGoogleConfigured,
  getSheetsClient,
  SPREADSHEET_ID,
} from "@/lib/googleSheets";
import nodemailer from "nodemailer";
import { renderExecutiveEmailTemplate, getMctEmailAttachments, getMctSiteUrl } from "@/lib/emailTemplates";

async function ensureEnquiriesSheet() {
  if (!isGoogleConfigured()) return;
  const sheets = getSheetsClient();
  try {
    const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
    const existing = meta.data.sheets?.map((s) => s.properties?.title) || [];
    if (!existing.includes("Enquiries")) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: SPREADSHEET_ID,
        requestBody: { requests: [{ addSheet: { properties: { title: "Enquiries" } } }] },
      });
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: "Enquiries!A1",
        valueInputOption: "RAW",
        requestBody: {
          values: [["id", "name", "email", "phone", "company", "country", "service", "message", "submittedAt", "status"]],
        },
      });
    }
  } catch (err) {
    console.warn("Could not ensure Enquiries sheet:", err);
  }
}

async function sendEnquiryEmails(enquiry: {
  id: string;
  name: string;
  email: string;
  company?: string;
  country?: string;
  phone?: string;
  service?: string;
  message: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const targetEmail = process.env.CONTACT_NOTIFICATION_EMAIL || "contact@miraclecloud-technology.com";

  if (!host || !user || !pass) {
    console.log("[Notice] SMTP environment variables not configured. Logging enquiry dispatch to team:", {
      to: targetEmail,
      subject: `New Enterprise Inquiry from ${enquiry.name}`,
    });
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

    // 1. Send Internal Alert Notification to MCT Business Team
    const internalAlertHtml = renderExecutiveEmailTemplate({
      title: `[New Inquiry] ${enquiry.service || "Enterprise Service"} - ${enquiry.name}`,
      badgeText: "New Business Lead",
      badgeBg: "#fef2f2",
      badgeColor: "#b91c1c",
      headerSubtitle: "Enterprise Lead Notification System",
      recipientName: "Solutions Team",
      greetingText: `New Business Inquiry — ${enquiry.service || "Enterprise Service"}`,
      mainContentHtml: `
        <p style="margin: 0 0 14px 0; font-size: 14px; color: #334155;">
          An inquiry was submitted via the MCT IT Solutions website by <strong>${enquiry.name}</strong>.
        </p>
      `,
      summaryBoxHtml: `
        <div style="font-size: 12px; font-weight: 800; color: #0b1b3d; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 10px;">
          Contact &amp; Requirement Details
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 135px; border-bottom: 1px solid #e2e8f0;"><strong>Full Name:</strong></td><td style="padding: 6px 0; color: #0b1b3d; font-weight: 700; border-bottom: 1px solid #e2e8f0;">${enquiry.name}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Email:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${enquiry.email}" style="color: #3482b9; text-decoration: none;">${enquiry.email}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Phone:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${enquiry.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Company:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${enquiry.company || "Not provided"}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Country:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${enquiry.country || "Not provided"}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Service:</strong></td><td style="padding: 6px 0; color: #3482b9; font-weight: 700;">${enquiry.service || "General"}</td></tr>
        </table>
        <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #cbd5e1;">
          <strong style="color: #0b1b3d; display: block; margin-bottom: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Client Message:</strong>
          <p style="color: #334155; margin: 0; line-height: 1.6; white-space: pre-wrap; font-size: 13px;">${enquiry.message}</p>
        </div>
      `,
      referenceId: enquiry.id,
      ctaButton: {
        label: "Reply in Admin Portal",
        url: `${siteUrl}/admin`,
      },
    });

    await transporter.sendMail({
      from: `"MCT Inquiries" <${user}>`,
      to: targetEmail,
      replyTo: enquiry.email,
      subject: `[New Inquiry] ${enquiry.service || "Enterprise Service"} - ${enquiry.name}`,
      html: internalAlertHtml,
      attachments: getMctEmailAttachments(),
    });

    // 2. Automated Confirmation Email directly to the Client/User
    const confirmationHtml = renderExecutiveEmailTemplate({
      title: `Inquiry Confirmation — MCT IT Solutions [${enquiry.id}]`,
      badgeText: "Inquiry Received",
      badgeBg: "#f0fdf4",
      badgeColor: "#15803d",
      recipientName: enquiry.name,
      mainContentHtml: `
        <p style="margin: 0 0 16px 0; font-size: 15px; color: #334155;">
          Thank you for reaching out to MCT IT Solutions. We have successfully registered your inquiry regarding <strong>${enquiry.service || "our enterprise solutions"}</strong>.
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #475569;">
          Our certified solutions architects and domain specialists are currently evaluating your requirements. A senior consultant will follow up with you within <strong>24 business hours</strong>.
        </p>
      `,
      summaryBoxHtml: `
        <div style="font-size: 12px; font-weight: 800; color: #0b1b3d; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
          Submitted Engagement Overview:
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 4px 0; color: #64748b; width: 120px;"><strong>Topic / Area:</strong></td><td style="color: #0f172a; font-weight: 700;">${enquiry.service || "General Consulting"}</td></tr>
          ${enquiry.company ? `<tr><td style="padding: 4px 0; color: #64748b;"><strong>Company:</strong></td><td style="color: #0f172a;">${enquiry.company}</td></tr>` : ""}
          ${enquiry.country ? `<tr><td style="padding: 4px 0; color: #64748b;"><strong>Region:</strong></td><td style="color: #0f172a;">${enquiry.country}</td></tr>` : ""}
        </table>
      `,
      nextStepsHtml: `
        &bull; <strong>Discovery Triage:</strong> Triage against verified architecture patterns.<br>
        &bull; <strong>Direct Contact:</strong> A consultant will reach out via email or phone.<br>
        &bull; <strong>Optional 5-Day POC:</strong> Miniature turnaround validation before formal commitment.
      `,
      referenceId: enquiry.id,
      ctaButton: {
        label: "Explore Case Studies & Solutions",
        url: `${siteUrl}/case-studies`,
      },
    });

    await transporter.sendMail({
      from: `"MCT IT Solutions" <${user}>`,
      to: enquiry.email,
      replyTo: targetEmail,
      subject: `Thank You for Contacting MCT IT Solutions — Ref: ${enquiry.id}`,
      html: confirmationHtml,
      attachments: getMctEmailAttachments(),
    });

    console.log("Inquiry emails dispatched to team and client successfully for", enquiry.id);
  } catch (mailErr) {
    console.warn("Failed to dispatch enquiry emails:", mailErr);
  }
}

async function verifyRecaptchaToken(token: unknown): Promise<{ valid: boolean; error?: string }> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.log("[Notice] RECAPTCHA_SECRET_KEY not configured; skipping server-side reCAPTCHA check.");
    return { valid: true };
  }

  if (!token || typeof token !== "string" || token.trim().length === 0) {
    return { valid: false, error: "Please complete the reCAPTCHA verification." };
  }

  try {
    const params = new URLSearchParams({
      secret,
      response: token.trim(),
    });

    const verifyRes = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
      cache: "no-store",
    });

    if (!verifyRes.ok) {
      return { valid: false, error: "Could not verify reCAPTCHA. Please try again." };
    }

    const verifyData = (await verifyRes.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };

    if (!verifyData.success) {
      console.warn("reCAPTCHA verification failed:", verifyData["error-codes"] || []);
      return { valid: false, error: "reCAPTCHA verification failed. Please try again." };
    }

    return { valid: true };
  } catch (err) {
    console.error("Error verifying reCAPTCHA token:", err);
    return { valid: false, error: "Could not verify reCAPTCHA. Please try again." };
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, country, service, message, honeypot, recaptchaToken } = body;

    // 1. Anti-spam bot honeypot detection
    if (honeypot) {
      console.warn("Bot submission trapped via honeypot field:", body);
      return NextResponse.json({ success: true, message: "Message sent" });
    }

    // 2. Google reCAPTCHA v2 server-side verification
    const recaptchaCheck = await verifyRecaptchaToken(recaptchaToken);
    if (!recaptchaCheck.valid) {
      return NextResponse.json(
        { error: recaptchaCheck.error || "reCAPTCHA verification failed." },
        { status: 400 }
      );
    }

    // 3. Server-side validation
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json({ error: "Full Name is required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      return NextResponse.json({ error: "A valid business email address is required" }, { status: 400 });
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json({ error: "Please enter a descriptive message (at least 5 characters)" }, { status: 400 });
    }

    const enquiry = {
      id: `ENQ-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: (phone || "").trim(),
      company: (company || "").trim(),
      country: (country || "").trim(),
      service: (service || "").trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
      status: "New",
    };

    // 3. Save to Google Sheets if configured
    if (isGoogleConfigured()) {
      try {
        await ensureEnquiriesSheet();
        const sheets = getSheetsClient();
        await sheets.spreadsheets.values.append({
          spreadsheetId: SPREADSHEET_ID,
          range: "Enquiries!A:J",
          valueInputOption: "USER_ENTERED",
          insertDataOption: "INSERT_ROWS",
          requestBody: {
            values: [[
              enquiry.id,
              enquiry.name,
              enquiry.email,
              enquiry.phone,
              enquiry.company,
              enquiry.country,
              enquiry.service,
              enquiry.message,
              enquiry.submittedAt,
              enquiry.status,
            ]],
          },
        });
      } catch (sheetErr) {
        console.warn("Could not save enquiry to Google Sheets:", sheetErr);
      }
    }

    // 4. Automated Dual Email dispatch (notification to MCT team + confirmation to client)
    await sendEnquiryEmails(enquiry);

    console.log("Contact form submission logged:", enquiry);

    return NextResponse.json(
      { success: true, message: "Your message has been sent successfully!", id: enquiry.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return NextResponse.json(
      { error: "Failed to submit form. Please try again." },
      { status: 500 }
    );
  }
}
