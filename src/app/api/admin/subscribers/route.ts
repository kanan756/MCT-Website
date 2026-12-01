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
    const rows = await getSheetRows("Subscribers");
    const sorted = [...(rows || [])].reverse();
    return NextResponse.json(
      { data: sorted, source: "google_sheets", count: sorted.length },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (err: any) {
    console.error("GET /api/admin/subscribers error:", err);
    return NextResponse.json(
      { error: "Failed to load subscribers from Google Sheets." },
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
    if (!body.email && !body.id) {
      return NextResponse.json({ error: "Missing subscriber identifier" }, { status: 400 });
    }

    await ensureSheetTab("Subscribers");
    if (body.id) {
      await upsertSheetRow("Subscribers", "id", body.id, body);
    } else {
      await upsertSheetRow("Subscribers", "email", body.email, body);
    }

    return NextResponse.json({
      success: true,
      message: `Subscriber status updated to ${body.status || "Active"}`,
    });
  } catch (err: any) {
    console.error("POST /api/admin/subscribers error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to update subscriber" },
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
  const email = url.searchParams.get("email");
  if (!id && !email) {
    return NextResponse.json({ error: "Missing subscriber id or email" }, { status: 400 });
  }

  try {
    await ensureSheetTab("Subscribers");
    if (id) {
      await deleteSheetRow("Subscribers", "id", id);
    } else if (email) {
      await deleteSheetRow("Subscribers", "email", email);
    }
    return NextResponse.json({ success: true, message: "Subscriber deleted successfully" });
  } catch (err: any) {
    console.error("DELETE /api/admin/subscribers error:", err);
    return NextResponse.json(
      { error: err.message || "Failed to delete subscriber" },
      { status: 500 }
    );
  }
}
