import { NextResponse } from "next/server";
import {
  isGoogleConfigured,
  appendSheetRow,
  ensureSheetTab,
} from "@/lib/googleSheets";
import { getLiveComments } from "@/lib/contentRepo";
import { verifyRecaptchaToken } from "@/lib/recaptcha";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { slug, name, email, website, message, recaptchaToken } = body;

    const recaptchaCheck = await verifyRecaptchaToken(recaptchaToken);
    if (!recaptchaCheck.valid) {
      return NextResponse.json(
        { error: recaptchaCheck.error || "reCAPTCHA verification failed." },
        { status: 400 }
      );
    }

    if (!message || !name || !email) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const comment = {
      id: `COM-${Date.now()}`,
      slug: slug || "general",
      name,
      email,
      website: website || "",
      message,
      submittedAt: new Date().toISOString(),
      status: "Approved",
    };

    // Save to Google Sheets if configured
    if (isGoogleConfigured()) {
      try {
        await appendSheetRow("Comments", comment);
      } catch (sheetErr) {
        console.warn("Failed to save comment to Google Sheets:", sheetErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Comment submitted successfully!",
      comment,
    });
  } catch (err: any) {
    console.error("Comment submission error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to submit comment" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug") || undefined;

  if (!isGoogleConfigured()) {
    return NextResponse.json({ comments: [] });
  }

  try {
    await ensureSheetTab("Comments");
    const comments = await getLiveComments(slug);
    return NextResponse.json({ comments });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
