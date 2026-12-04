/**
 * MySQL Adapter (replacing Google Sheets CRUD operations)
 * Original Google Sheets implementation is preserved in: src/lib/googleSheets.backup.ts
 */

import { isMySQLConfigured, queryRows, executeQuery } from "@/lib/mysql";

export const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID || "mysql:mct_website";
export const DRIVE_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID || "";

export function isGoogleConfigured(): boolean {
  return isMySQLConfigured();
}

export const KNOWN_SHEET_HEADERS: Record<string, string[]> = {
  Blogs: ["slug", "title", "category", "author", "date", "readTime", "image", "summary", "content", "tags", "published"],
  Projects: ["slug", "name", "solutionCategory", "tagline", "client", "industry", "duration", "image", "summary", "challenge", "solution", "results", "technologies", "published"],
  Careers: ["id", "title", "department", "location", "type", "experience", "summary", "responsibilities", "requirements", "status", "createdAt"],
  Applications: ["id", "jobId", "jobTitle", "name", "email", "phone", "linkedin", "portfolio", "experience", "coverLetter", "resumeUrl", "status", "submittedAt"],
  Comments: ["id", "slug", "name", "email", "website", "message", "submittedAt", "status"],
  Subscribers: ["id", "email", "subscribedAt", "status"],
  Enquiries: ["id", "name", "email", "phone", "company", "service", "subject", "message", "status", "submittedAt"],
};

const TABLE_MAP: Record<string, string> = {
  blogs: "blogs",
  projects: "projects",
  careers: "careers",
  applications: "applications",
  jobapplications: "applications",
  comments: "comments",
  subscribers: "subscribers",
  enquiries: "enquiries",
};

function resolveTable(sheetName: string): string {
  const key = sheetName.trim().toLowerCase();
  const table = TABLE_MAP[key];
  if (!table) {
    throw new Error(`Unknown table/sheet name: ${sheetName}`);
  }
  return table;
}

function serializeValue(val: unknown): string | number | null {
  if (val === undefined || val === null) return "";
  if (typeof val === "boolean") return val ? 1 : 0;
  if (Array.isArray(val) || typeof val === "object") return JSON.stringify(val);
  return String(val);
}

export async function ensureSheetTab(sheetName: string): Promise<string[]> {
  return KNOWN_SHEET_HEADERS[sheetName] || [];
}

export async function initializeSheetTabs() {
  return { ok: true, mode: "mysql" };
}

export async function getSheetRows(sheetName: string): Promise<Record<string, any>[]> {
  const table = resolveTable(sheetName);
  const rows = await queryRows<Record<string, any>>(`SELECT * FROM \`${table}\` ORDER BY \`created_at\` DESC`);
  return rows.map((r) => {
    const out = { ...r };
    for (const key of ["tags", "technologies"]) {
      if (typeof out[key] === "string") {
        const raw = out[key].trim();
        if (raw.startsWith("[")) {
          try {
            out[key] = JSON.parse(raw);
          } catch {
            out[key] = raw ? raw.split(",").map((s: string) => s.trim()).filter(Boolean) : [];
          }
        } else {
          out[key] = raw ? raw.split(",").map((s: string) => s.trim()).filter(Boolean) : [];
        }
      }
    }
    if (table === "applications" && !out.resumeFileName && out.resumeUrl) {
      out.resumeFileName = out.resumeUrl;
    }
    return out;
  });
}

export async function getBatchSheetRows(
  sheetNames: string[]
): Promise<Record<string, Record<string, any>[]>> {
  const result: Record<string, Record<string, any>[]> = {};
  await Promise.all(
    sheetNames.map(async (name) => {
      try {
        result[name] = await getSheetRows(name);
      } catch {
        result[name] = [];
      }
    })
  );
  return result;
}

export async function appendSheetRow(sheetName: string, rowData: Record<string, any>) {
  const table = resolveTable(sheetName);
  const allowedCols = KNOWN_SHEET_HEADERS[sheetName] || Object.keys(rowData);
  const cols = allowedCols.filter((c) => rowData[c] !== undefined);
  if (cols.length === 0) return { ok: true };

  const colSql = cols.map((c) => `\`${c}\``).join(", ");
  const placeholders = cols.map(() => "?").join(", ");
  const values = cols.map((c) => serializeValue(rowData[c]));

  await executeQuery(`INSERT INTO \`${table}\` (${colSql}) VALUES (${placeholders})`, values);
  return { ok: true };
}

export async function upsertSheetRow(
  sheetName: string,
  primaryKey: string,
  primaryValue: string,
  rowData: Record<string, any>
) {
  const table = resolveTable(sheetName);
  const existing = await queryRows<Record<string, any>>(
    `SELECT * FROM \`${table}\` WHERE \`${primaryKey}\` = ? LIMIT 1`,
    [primaryValue]
  );

  const allowedCols = KNOWN_SHEET_HEADERS[sheetName] || Object.keys(rowData);
  const merged = { ...rowData, [primaryKey]: primaryValue };
  const cols = allowedCols.filter((c) => merged[c] !== undefined);

  if (existing.length > 0) {
    const updateCols = cols.filter((c) => c !== primaryKey);
    if (updateCols.length === 0) return { ok: true, action: "updated" as const };
    const setSql = updateCols.map((c) => `\`${c}\` = ?`).join(", ");
    const values = [...updateCols.map((c) => serializeValue(merged[c])), primaryValue];
    await executeQuery(`UPDATE \`${table}\` SET ${setSql} WHERE \`${primaryKey}\` = ?`, values);
    return { ok: true, action: "updated" as const };
  } else {
    const colSql = cols.map((c) => `\`${c}\``).join(", ");
    const placeholders = cols.map(() => "?").join(", ");
    const values = cols.map((c) => serializeValue(merged[c]));
    await executeQuery(`INSERT INTO \`${table}\` (${colSql}) VALUES (${placeholders})`, values);
    return { ok: true, action: "inserted" as const };
  }
}

export async function deleteSheetRow(
  sheetName: string,
  primaryKey: string,
  primaryValue: string
) {
  const table = resolveTable(sheetName);
  await executeQuery(`DELETE FROM \`${table}\` WHERE \`${primaryKey}\` = ?`, [primaryValue]);
  return { ok: true, deleted: true };
}

export async function uploadFileToDrive(
  _fileBuffer: Buffer,
  fileName: string,
  _mimeType: string
): Promise<{ id: string; webViewLink: string; viewUrl: string }> {
  return { id: fileName, webViewLink: `/uploads/${fileName}`, viewUrl: `/uploads/${fileName}` };
}

export async function uploadImageToDrive(
  fileBuffer: Buffer,
  _fileName: string,
  mimeType: string
): Promise<string> {
  const safeMime = mimeType || "image/png";
  return `data:${safeMime};base64,${fileBuffer.toString("base64")}`;
}

export async function saveResumeToSheet(
  applicationId: string,
  fileName: string,
  mimeType: string,
  fileData: Buffer | string
) {
  await executeQuery(`
    CREATE TABLE IF NOT EXISTS \`resumes\` (
      \`applicationId\` VARCHAR(100) PRIMARY KEY,
      \`fileName\` VARCHAR(255) NOT NULL,
      \`mimeType\` VARCHAR(150) NOT NULL,
      \`base64Data\` LONGTEXT NOT NULL,
      \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);
  const b64 = Buffer.isBuffer(fileData) ? fileData.toString("base64") : String(fileData);
  await executeQuery(
    `INSERT INTO \`resumes\` (\`applicationId\`, \`fileName\`, \`mimeType\`, \`base64Data\`)
     VALUES (?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE \`fileName\` = VALUES(\`fileName\`), \`mimeType\` = VALUES(\`mimeType\`), \`base64Data\` = VALUES(\`base64Data\`)`,
    [applicationId, fileName, mimeType, b64]
  );
  return { ok: true };
}

export async function getResumeFromSheet(applicationId: string): Promise<{
  fileName: string;
  mimeType: string;
  buffer: Buffer;
} | null> {
  try {
    const rows = await queryRows<Record<string, any>>(
      "SELECT `fileName`, `mimeType`, `base64Data` FROM `resumes` WHERE `applicationId` = ? LIMIT 1",
      [applicationId]
    );
    if (!rows.length) return null;
    const row = rows[0];
    return {
      fileName: String(row.fileName || "resume.pdf"),
      mimeType: String(row.mimeType || "application/pdf"),
      buffer: Buffer.from(String(row.base64Data || ""), "base64"),
    };
  } catch {
    return null;
  }
}
