import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/adminAuth";
import {
  isGoogleConfigured,
  getSheetRows,
  ensureSheetTab,
  upsertSheetRow,
  deleteSheetRow,
} from "@/lib/googleSheets";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isGoogleConfigured()) {
    return NextResponse.json({ data: [], source: "not_configured", count: 0 });
  }

  try {
    const rows = await getSheetRows("Comments");
    const sorted = [...(rows || [])].reverse();
    return NextResponse.json(
      { data: sorted, source: "google_sheets", count: sorted.length },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (err: any) {
    console.error("GET /api/admin/comments error:", err);
    return NextResponse.json(
      { error: "Failed to load comments from Google Sheets." },
      { status: 503, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  }
}

export async function POST(req: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ error: "Missing comment ID" }, { status: 400 });
    }

    await ensureSheetTab("Comments");
    await upsertSheetRow("Comments", "id", body.id, body);

    return NextResponse.json({
      success: true,
      message: `Comment marked as ${body.status || "Approved"}`,
    });
  } catch (err: any) {
    console.error("POST /api/admin/comments error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to update comment" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing comment ID" }, { status: 400 });
  }

  try {
    await ensureSheetTab("Comments");
    await deleteSheetRow("Comments", "id", id);
    return NextResponse.json({ success: true, message: "Comment deleted successfully" });
  } catch (err: any) {
    console.error("DELETE /api/admin/comments error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to delete comment" },
      { status: 500 }
    );
  }
}
