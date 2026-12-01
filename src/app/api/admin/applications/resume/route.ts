import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/adminAuth";
import { getResumeFromSheet } from "@/lib/googleSheets";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const isAuth = await verifyAdminSession(req);
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const applicationId = req.nextUrl.searchParams.get("id")?.trim();
  if (!applicationId) {
    return NextResponse.json({ error: "Missing application id" }, { status: 400 });
  }

  const fileData = await getResumeFromSheet(applicationId);
  if (!fileData) {
    return NextResponse.json({ error: "Resume file not found for this application" }, { status: 404 });
  }

  const safeFilename = fileData.fileName.replace(/["\r\n\\]/g, "_");
  const isPdf = fileData.mimeType.includes("pdf") || safeFilename.toLowerCase().endsWith(".pdf");
  const forceDownload = req.nextUrl.searchParams.get("download") === "1";

  return new NextResponse(new Uint8Array(fileData.buffer), {
    status: 200,
    headers: {
      "Content-Type": fileData.mimeType || (isPdf ? "application/pdf" : "application/octet-stream"),
      "Content-Disposition": `${!forceDownload && isPdf ? "inline" : "attachment"}; filename="${safeFilename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}

