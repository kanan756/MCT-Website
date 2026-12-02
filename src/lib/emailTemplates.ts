import fs from "fs";
import path from "path";
import type Mail from "nodemailer/lib/mailer";

/**
 * MCT IT Solutions — Square Corporate Email Design System
 * Sharp 0px square geometry, official MCT logo, and responsive table layout
 */

export const MCT_LOGO_CID = "mct-logo@mctitsolutions";

export function getMctSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/$/, "")}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return "https://mctwebsite-theta.vercel.app";
}

function getLocalMctLogoPath(): string | null {
  try {
    const logoPath = path.join(process.cwd(), "public", "mct_icon.png");
    if (fs.existsSync(logoPath)) {
      return logoPath;
    }
  } catch {
    // Ignore filesystem errors in restricted runtimes and fall back to HTTPS logo URL
  }
  return null;
}

export function getMctEmailAttachments(
  extraAttachments: Mail.Attachment[] = []
): Mail.Attachment[] {
  const attachments: Mail.Attachment[] = [...extraAttachments];
  const logoPath = getLocalMctLogoPath();
  if (logoPath) {
    attachments.push({
      filename: "mct_icon.png",
      path: logoPath,
      cid: MCT_LOGO_CID,
      contentDisposition: "inline",
    });
  }
  return attachments;
}

interface BaseEmailOptions {
  title: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  recipientName: string;
  greetingText?: string;
  headerSubtitle?: string;
  mainContentHtml: string;
  referenceId?: string;
  summaryBoxHtml?: string;
  nextStepsHtml?: string;
  ctaButton?: {
    label: string;
    url: string;
  };
}

export function renderExecutiveEmailTemplate({
  title,
  badgeText,
  badgeBg,
  badgeColor,
  recipientName,
  greetingText,
  headerSubtitle = "Enterprise Consulting & Technical Services",
  mainContentHtml,
  referenceId,
  summaryBoxHtml,
  nextStepsHtml,
  ctaButton,
}: BaseEmailOptions): string {
  const siteUrl = getMctSiteUrl();
  const logoSrc = getLocalMctLogoPath()
    ? `cid:${MCT_LOGO_CID}`
    : `${siteUrl}/mct_icon.png`;
  const greetingLine = greetingText ?? `Dear ${recipientName},`;

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .mct-email-outer { padding: 16px 8px !important; }
      .mct-email-pad { padding: 22px 18px !important; }
      .mct-header-stack { display: block !important; width: 100% !important; text-align: left !important; }
      .mct-badge-cell { padding-top: 14px !important; }
      .mct-footer-right { padding-top: 12px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" class="mct-email-outer" style="background-color: #f1f5f9; padding: 32px 16px;">
    <tr>
      <td align="center">
        <!-- Main Square Card Wrapper -->
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 640px; background-color: #ffffff; border-radius: 0px; border: 1px solid #cbd5e1; border-collapse: collapse;">

          <!-- Top Coral Accent Bar -->
          <tr>
            <td style="height: 4px; background-color: #f0624a; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <!-- Official Deep Navy Brand Header with Square White MCT Logo Block -->
          <tr>
            <td class="mct-email-pad" style="padding: 24px 32px; background-color: #0b1b3d; border-bottom: 3px solid #3482b9;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td class="mct-header-stack" valign="middle">
                    <table role="presentation" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="background-color: #ffffff; padding: 8px 14px; border: 1px solid #e2e8f0; border-radius: 0px;">
                          <a href="${siteUrl}" target="_blank" style="text-decoration: none; display: inline-block;">
                            <img src="${logoSrc}" alt="MCT IT Solutions (P) Ltd." height="38" style="display: block; height: 38px; width: auto; max-width: 190px; border: 0; outline: none;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                    <div style="margin-top: 10px; font-size: 11px; font-weight: 700; color: #93c5fd; text-transform: uppercase; letter-spacing: 1.2px;">
                      ${headerSubtitle}
                    </div>
                  </td>
                  <td class="mct-header-stack mct-badge-cell" align="right" valign="top">
                    <span style="display: inline-block; padding: 6px 14px; background-color: ${badgeBg}; color: ${badgeColor}; border-radius: 0px; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.9px; border: 1px solid ${badgeColor};">
                      ${badgeText}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content Area -->
          <tr>
            <td class="mct-email-pad" style="padding: 30px 32px; background-color: #ffffff;">
              <!-- Greeting -->
              <p style="margin: 0 0 16px 0; font-size: 16px; font-weight: 700; color: #0b1b3d;">
                ${greetingLine}
              </p>

              <!-- Main Content -->
              <div style="font-size: 14px; line-height: 1.7; color: #334155;">
                ${mainContentHtml}
              </div>

              <!-- Summary or Highlights Box (if provided) -->
              ${
                summaryBoxHtml
                  ? `
                <div style="margin: 22px 0; padding: 18px 20px; background-color: #f8fafc; border-radius: 0px; border: 1px solid #cbd5e1; border-left: 4px solid #3482b9;">
                  ${summaryBoxHtml}
                </div>
              `
                  : ""
              }

              <!-- Next Steps Roadmap (if provided) -->
              ${
                nextStepsHtml
                  ? `
                <div style="margin: 22px 0 16px 0; padding: 18px 20px; background-color: #f0fdf4; border-radius: 0px; border: 1px solid #bbf7d0; border-left: 4px solid #16a34a;">
                  <div style="font-size: 12px; font-weight: 800; color: #166534; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">
                    Next Steps:
                  </div>
                  <div style="font-size: 13px; line-height: 1.6; color: #14532d;">
                    ${nextStepsHtml}
                  </div>
                </div>
              `
                  : ""
              }

              <!-- Action Button (if provided) -->
              ${
                ctaButton
                  ? `
                <div style="margin: 28px 0 8px 0; text-align: center;">
                  <a href="${ctaButton.url}" target="_blank" style="display: inline-block; padding: 12px 28px; background-color: #3482b9; border: 1px solid #256898; color: #ffffff; text-decoration: none; border-radius: 0px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px;">
                    ${ctaButton.label} &rarr;
                  </a>
                </div>
              `
                  : ""
              }

              <!-- Reference Tag -->
              ${
                referenceId
                  ? `
                <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top: 26px; padding-top: 14px; border-top: 1px solid #e2e8f0;">
                  <tr>
                    <td style="padding-top: 14px; font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.8px; font-weight: 700;">
                      Tracking Identifier:
                    </td>
                    <td align="right" style="padding-top: 14px;">
                      <span style="font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; font-weight: 700; color: #0b1b3d; background-color: #f1f5f9; border: 1px solid #cbd5e1; padding: 4px 10px; border-radius: 0px; display: inline-block;">${referenceId}</span>
                    </td>
                  </tr>
                </table>
              `
                  : ""
              }
            </td>
          </tr>

          <!-- Corporate Footer matching Porto Website Footer -->
          <tr>
            <td class="mct-email-pad" style="padding: 24px 32px; background-color: #0b1b3d; border-top: 3px solid #3482b9; text-align: left;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td class="mct-header-stack" valign="top">
                    <div style="font-size: 14px; font-weight: 800; color: #ffffff; margin-bottom: 4px; letter-spacing: 0.3px;">
                      MCT IT Solutions (P) Ltd.
                    </div>
                    <div style="font-size: 12px; color: #cbd5e1; margin-bottom: 12px;">
                      Where Ideas Meet Execution &bull; Microsoft Dynamics 365 &amp; Enterprise AI
                    </div>
                    <div style="font-size: 12px;">
                      <a href="${siteUrl}" target="_blank" style="font-weight: 700; color: #7dd3fc; text-decoration: none; margin-right: 16px;">
                        Website
                      </a>
                      <a href="${siteUrl}/contact" target="_blank" style="font-weight: 700; color: #7dd3fc; text-decoration: none; margin-right: 16px;">
                        Contact Us
                      </a>
                      <a href="${siteUrl}/about/careers" target="_blank" style="font-weight: 700; color: #7dd3fc; text-decoration: none; margin-right: 16px;">
                        Careers
                      </a>
                      <a href="${siteUrl}/support" target="_blank" style="font-weight: 700; color: #7dd3fc; text-decoration: none;">
                        Support
                      </a>
                    </div>
                  </td>
                  <td class="mct-header-stack mct-footer-right" align="right" valign="bottom">
                    <span style="font-size: 11px; color: #94a3b8; line-height: 1.5; display: inline-block;">
                      &copy; ${new Date().getFullYear()} MCT IT Solutions.<br>All rights reserved.
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `;
}
