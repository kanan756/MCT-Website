import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  isGoogleConfigured,
  getSheetsClient,
  SPREADSHEET_ID,
  DRIVE_FOLDER_ID,
  uploadFileToDrive,
  saveResumeToSheet,
} from "@/lib/googleSheets";
import { renderExecutiveEmailTemplate, getMctEmailAttachments, getMctSiteUrl } from "@/lib/emailTemplates";

const ALLOWED_RESUME_EXTENSIONS = [".pdf", ".doc", ".docx"];
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5MB

async function sendCareersEmails(application: {
  id: string;
  applyingFor: string;
  areaOfInterest: string;
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  totalExperience: string;
  noticePeriod: string;
  currentCtc?: string;
  expectedCtc?: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  resumeUrl?: string;
  resumeAttachment?: { filename: string; content: Buffer; contentType: string };
  coverNote?: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const hrEmail = process.env.HR_NOTIFICATION_EMAIL || process.env.CONTACT_NOTIFICATION_EMAIL || "hr@miraclecloud-technology.com";

  if (!host || !user || !pass) {
    console.log("[Notice] SMTP not configured. Application emails logged to console:", {
      applicant: application.email,
      hr: hrEmail,
      role: application.applyingFor,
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
    const resolvedResumeUrl = application.resumeUrl
      ? application.resumeUrl.startsWith("/")
        ? `${siteUrl}${application.resumeUrl}`
        : application.resumeUrl
      : "";

    // 1. Notification email to MCT HR / Talent Acquisition
    const hrNotificationHtml = renderExecutiveEmailTemplate({
      title: `[New Job Application] ${application.applyingFor} - ${application.fullName}`,
      badgeText: "New Candidate",
      badgeBg: "#eff6ff",
      badgeColor: "#1d4ed8",
      headerSubtitle: "Internal Talent Acquisition System",
      recipientName: "HR & Talent Team",
      greetingText: `New Job Application — ${application.applyingFor}`,
      mainContentHtml: `
        <p style="margin: 0 0 14px 0; font-size: 14px; color: #334155;">
          <strong>${application.fullName}</strong> has submitted a career application for <strong>${application.applyingFor}</strong>.
        </p>
      `,
      summaryBoxHtml: `
        <div style="font-size: 12px; font-weight: 800; color: #0b1b3d; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 10px;">
          Candidate Profile Details
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 6px 0; color: #64748b; width: 155px; border-bottom: 1px solid #e2e8f0;"><strong>Position Applied:</strong></td><td style="padding: 6px 0; color: #3482b9; font-weight: 700; border-bottom: 1px solid #e2e8f0;">${application.applyingFor}</td></tr>
          ${application.areaOfInterest ? `<tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Area of Interest:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.areaOfInterest}</td></tr>` : ""}
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Candidate Name:</strong></td><td style="padding: 6px 0; color: #0b1b3d; font-weight: 700; border-bottom: 1px solid #e2e8f0;">${application.fullName}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Email:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${application.email}" style="color: #3482b9; text-decoration: none;">${application.email}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Phone:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;"><a href="tel:${application.phone}" style="color: #0b1b3d; text-decoration: none;">${application.phone}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Current Location:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.currentLocation}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Total Experience:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.totalExperience}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Notice Period:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.noticePeriod}</td></tr>
          ${application.currentCtc ? `<tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Current CTC:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.currentCtc}</td></tr>` : ""}
          ${application.expectedCtc ? `<tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Expected CTC:</strong></td><td style="padding: 6px 0; color: #0b1b3d; border-bottom: 1px solid #e2e8f0;">${application.expectedCtc}</td></tr>` : ""}
          ${application.portfolioUrl ? `<tr><td style="padding: 6px 0; color: #64748b; border-bottom: 1px solid #e2e8f0;"><strong>Portfolio / LinkedIn:</strong></td><td style="padding: 6px 0; border-bottom: 1px solid #e2e8f0;"><a href="${application.portfolioUrl}" target="_blank" style="color: #3482b9;">${application.portfolioUrl}</a></td></tr>` : ""}
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Resume File:</strong></td><td style="padding: 6px 0; color: #0b1b3d;">${application.resumeFileName || "Not specified"}${resolvedResumeUrl ? ` &mdash; <a href="${resolvedResumeUrl}" target="_blank" style="color:#3482b9;font-weight:700;">View / Download CV</a>` : ""}</td></tr>
        </table>
        ${
          application.coverNote
            ? `
          <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #cbd5e1;">
            <strong style="color: #0b1b3d; display: block; margin-bottom: 6px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px;">Candidate Cover Note:</strong>
            <p style="color: #334155; margin: 0; line-height: 1.6; font-size: 13px; white-space: pre-wrap;">${application.coverNote}</p>
          </div>
        `
            : ""
        }
      `,
      referenceId: application.id,
      ctaButton: {
        label: "Open Applicant in Admin Portal",
        url: `${siteUrl}/admin`,
      },
    });

    await transporter.sendMail({
      from: `"MCT Careers" <${user}>`,
      to: hrEmail,
      replyTo: application.email,
      subject: `[New Job Application] ${application.applyingFor} - ${application.fullName}`,
      attachments: getMctEmailAttachments(
        application.resumeAttachment ? [application.resumeAttachment] : []
      ),
      html: hrNotificationHtml,
    });

    // 2. Automated Confirmation email to the Candidate
    const candidateConfirmHtml = renderExecutiveEmailTemplate({
      title: `Application Confirmation: ${application.applyingFor} — MCT IT Solutions`,
      badgeText: "Application Received",
      badgeBg: "#f0fdf4",
      badgeColor: "#15803d",
      headerSubtitle: "Global Talent Acquisition & People Operations",
      recipientName: application.fullName,
      mainContentHtml: `
        <p style="margin: 0 0 16px 0; font-size: 15px; color: #334155;">
          Thank you for applying to MCT IT Solutions. We have successfully registered your candidacy for the position of <strong>${application.applyingFor}</strong>.
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #475569;">
          Our talent acquisition team and engineering leadership are actively screening profiles. If your background aligns with our immediate client engagements, our recruiter will contact you directly.
        </p>
      `,
      summaryBoxHtml: `
        <div style="font-size: 12px; font-weight: 800; color: #0b1b3d; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px;">
          Application Profile Overview:
        </div>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
          <tr><td style="padding: 4px 0; color: #64748b; width: 140px;"><strong>Role:</strong></td><td style="color: #0f172a; font-weight: 700;">${application.applyingFor}</td></tr>
          ${application.areaOfInterest ? `<tr><td style="padding: 4px 0; color: #64748b;"><strong>Area of Interest:</strong></td><td style="color: #0f172a;">${application.areaOfInterest}</td></tr>` : ""}
          <tr><td style="padding: 4px 0; color: #64748b;"><strong>Experience:</strong></td><td style="color: #0f172a;">${application.totalExperience}</td></tr>
          <tr><td style="padding: 4px 0; color: #64748b;"><strong>Notice Period:</strong></td><td style="color: #0f172a;">${application.noticePeriod}</td></tr>
        </table>
      `,
      nextStepsHtml: `
        1. <strong>Profile Assessment:</strong> Matching against technical architecture needs.<br>
        2. <strong>Recruiter Screening:</strong> An initial discussion on your goals &amp; experience.<br>
        3. <strong>Technical Evaluation:</strong> In-depth interaction with our practice leaders.
      `,
      referenceId: application.id,
      ctaButton: {
        label: "Discover Life & Careers at MCT",
        url: `${siteUrl}/about/careers`,
      },
    });

    await transporter.sendMail({
      from: `"MCT Careers Team" <${user}>`,
      to: application.email,
      replyTo: hrEmail,
      subject: `Application Confirmation: ${application.applyingFor} at MCT IT Solutions`,
      html: candidateConfirmHtml,
      attachments: getMctEmailAttachments(),
    });

    console.log("Candidate confirmation and HR notification emails dispatched successfully for", application.id);
  } catch (err) {
    console.warn("Failed to dispatch career notification emails:", err);
  }
}

async function ensureApplicationsSheet() {
  if (!isGoogleConfigured()) return;
  const sheets = getSheetsClient();
  try {
    const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
    const existing = meta.data.sheets?.map((s) => s.properties?.title) || [];
    if (!existing.includes("JobApplications")) {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId: SPREADSHEET_ID,
        requestBody: { requests: [{ addSheet: { properties: { title: "JobApplications" } } }] },
      });
      await sheets.spreadsheets.values.update({
        spreadsheetId: SPREADSHEET_ID,
        range: "JobApplications!A1",
        valueInputOption: "RAW",
        requestBody: {
          values: [
            [
              "id",
              "applyingFor",
              "areaOfInterest",
              "fullName",
              "email",
              "phone",
              "currentLocation",
              "totalExperience",
              "noticePeriod",
              "currentCtc",
              "expectedCtc",
              "portfolioUrl",
              "resumeFileName",
              "coverNote",
              "submittedAt",
              "status"
            ]
          ],
        },
      });
    }
  } catch (err) {
    console.warn("Could not ensure JobApplications sheet:", err);
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let fields: Record<string, any> = {};
    let resumeFile: File | null = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      formData.forEach((value, key) => {
        if (key === "resume" && value instanceof File && value.size > 0) {
          resumeFile = value;
        } else if (typeof value === "string") {
          fields[key] = value;
        }
      });
      fields.consent = fields.consent === "true" || fields.consent === true;
    } else {
      fields = await request.json();
    }

    const {
      applyingFor,
      areaOfInterest,
      fullName,
      email,
      phone,
      currentLocation,
      totalExperience,
      noticePeriod,
      currentCtc,
      expectedCtc,
      portfolioUrl,
      resumeFileName,
      coverNote,
      website, // honeypot
      consent,
    } = fields;

    // Honeypot spam protection
    if (website) {
      return NextResponse.json({ success: true, message: "Application received." });
    }

    if (!fullName || !email || !phone || !currentLocation || !applyingFor || !totalExperience || !noticePeriod) {
      return NextResponse.json(
        { error: "Please fill in all required fields marked with an asterisk (*)." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: "Please accept the privacy policy to submit your application." },
        { status: 400 }
      );
    }

    const applicationId = `APP-${Date.now()}`;
    let finalResumeFileName = resumeFileName || "Not attached";
    let resumeUrl = "";
    let resumeAttachment: { filename: string; content: Buffer; contentType: string } | undefined;

    if (resumeFile) {
      const fileObj = resumeFile as File;
      const lowerName = fileObj.name.toLowerCase();
      const hasValidExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
      if (!hasValidExt) {
        return NextResponse.json(
          { error: "Invalid resume format. Please upload a PDF, DOC, or DOCX file." },
          { status: 400 }
        );
      }
      if (fileObj.size > MAX_RESUME_BYTES) {
        return NextResponse.json(
          { error: "Resume file exceeds the 5 MB size limit." },
          { status: 400 }
        );
      }

      const arrayBuffer = await fileObj.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const mimeType = fileObj.type || "application/octet-stream";

      resumeAttachment = {
        filename: fileObj.name,
        content: buffer,
        contentType: mimeType,
      };
      finalResumeFileName = fileObj.name;

      if (isGoogleConfigured()) {
        if (DRIVE_FOLDER_ID) {
          try {
            const uploaded = await uploadFileToDrive(buffer, fileObj.name, mimeType);
            resumeUrl = uploaded.viewUrl;
            finalResumeFileName = `${fileObj.name} | ${resumeUrl}`;
          } catch (driveErr) {
            console.warn("Could not upload resume to Google Drive, falling back to Google Sheets storage:", driveErr);
          }
        }

        if (!resumeUrl) {
          try {
            await saveResumeToSheet(applicationId, fileObj.name, mimeType, buffer);
            resumeUrl = `/api/admin/applications/resume?id=${applicationId}`;
            finalResumeFileName = `${fileObj.name} | ${resumeUrl}`;
          } catch (sheetSaveErr) {
            console.warn("Could not store resume in JobResumes sheet (still attached via email):", sheetSaveErr);
          }
        }
      }
    }

    const application = {
      id: applicationId,
      applyingFor: applyingFor || "Product Manager",
      areaOfInterest: areaOfInterest || "",
      fullName,
      email,
      phone,
      currentLocation,
      totalExperience,
      noticePeriod,
      currentCtc: currentCtc || "",
      expectedCtc: expectedCtc || "",
      portfolioUrl: portfolioUrl || "",
      resumeFileName: finalResumeFileName,
      coverNote: coverNote || "",
      submittedAt: new Date().toISOString(),
      status: "New",
    };

    if (isGoogleConfigured()) {
      try {
        await ensureApplicationsSheet();
        const sheets = getSheetsClient();
        await sheets.spreadsheets.values.append({
          spreadsheetId: SPREADSHEET_ID,
          range: "JobApplications!A:P",
          valueInputOption: "RAW",
          insertDataOption: "INSERT_ROWS",
          requestBody: {
            values: [
              [
                application.id,
                application.applyingFor,
                application.areaOfInterest,
                application.fullName,
                application.email,
                application.phone,
                application.currentLocation,
                application.totalExperience,
                application.noticePeriod,
                application.currentCtc,
                application.expectedCtc,
                application.portfolioUrl,
                application.resumeFileName,
                application.coverNote,
                application.submittedAt,
                application.status,
              ],
            ],
          },
        });
      } catch (sheetErr) {
        console.warn("Failed to save application to Google Sheet:", sheetErr);
      }
    }

    // Trigger dual automated email delivery: candidate confirmation + HR recruiter alert (with attached CV)
    await sendCareersEmails({
      ...application,
      resumeFileName: resumeFile ? (resumeFile as File).name : application.resumeFileName,
      resumeUrl,
      resumeAttachment,
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully! Our talent acquisition team will review your application and contact you soon.",
      data: {
        ...application,
        resumeUrl: resumeUrl || undefined,
      },
    });
  } catch (err: any) {
    console.error("Application submission error:", err);
    return NextResponse.json(
      { error: "Internal Server Error", detail: err.message },
      { status: 500 }
    );
  }
}
