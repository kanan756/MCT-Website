import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const htmlPath = path.join(
    process.cwd(),
    "advanced-website-security-node",
    "dashboard",
    "index.html"
  );
  const html = fs.readFileSync(htmlPath, "utf8");
  return new NextResponse(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
