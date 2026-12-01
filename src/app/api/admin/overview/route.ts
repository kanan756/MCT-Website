import { NextResponse } from "next/server";
import { verifyAdminSession } from "@/lib/adminAuth";
import { isGoogleConfigured, getBatchSheetRows } from "@/lib/googleSheets";
import { INITIAL_BLOGS } from "@/data/blogs";
import { PROJECTS } from "@/data/projects";
import { INITIAL_CAREERS } from "@/data/careers";

export const dynamic = "force-dynamic";

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isGoogleConfigured()) {
    return NextResponse.json(
      {
        blogs: INITIAL_BLOGS,
        projects: PROJECTS,
        careers: INITIAL_CAREERS,
        applications: [],
        enquiries: [],
        comments: [],
        subscribers: [],
        source: "static_fallback",
      },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  }

  try {
    const batch = await getBatchSheetRows([
      "Blogs",
      "Projects",
      "Careers",
      "JobApplications",
      "Enquiries",
      "Comments",
      "Subscribers",
    ]);

    return NextResponse.json(
      {
        blogs: batch.Blogs || [],
        projects: batch.Projects || [],
        careers: batch.Careers || [],
        applications: [...(batch.JobApplications || [])].reverse(),
        enquiries: [...(batch.Enquiries || [])].reverse(),
        comments: [...(batch.Comments || [])].reverse(),
        subscribers: [...(batch.Subscribers || [])].reverse(),
        source: "google_sheets",
      },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (err: any) {
    console.error("GET /api/admin/overview error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to load admin overview from Google Sheets." },
      { status: 503, headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  }
}
