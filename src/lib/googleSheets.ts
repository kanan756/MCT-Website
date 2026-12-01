import { google } from "googleapis";
import { Readable } from "stream";

// Environment variables needed:
// GOOGLE_SERVICE_ACCOUNT_EMAIL
// GOOGLE_PRIVATE_KEY
// GOOGLE_SHEET_ID
// GOOGLE_DRIVE_FOLDER_ID (optional, for image uploads)

export function isGoogleConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_SHEET_ID
  );
}

function formatPrivateKey(key: string): string {
  let cleaned = key.trim();
  // Strip wrapping single or double quotes
  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }
  // Replace literal '\n' sequences with real newlines
  cleaned = cleaned.replace(/\\n/g, "\n");
  // Normalize Windows \r\n to \n
  cleaned = cleaned.replace(/\r\n/g, "\n");
  return cleaned;
}

function getAuth() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  let rawKey = process.env.GOOGLE_PRIVATE_KEY;

  if (!email || !rawKey) {
    throw new Error("Missing Google Service Account credentials");
  }

  const privateKey = formatPrivateKey(rawKey);

  return new google.auth.JWT({
    email,
    key: privateKey,
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets",
      "https://www.googleapis.com/auth/drive",
    ],
  });
}

export function getSheetsClient() {
  const auth = getAuth();
  return google.sheets({ version: "v4", auth });
}

export function getDriveClient() {
  const auth = getAuth();
  return google.drive({ version: "v3", auth });
}

export const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID || "";
export const DRIVE_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID || "";

/**
 * Ensures required tabs (Blogs, Projects, Services) exist with headers
 */
export async function initializeSheetTabs() {
  if (!isGoogleConfigured()) return;
  const sheets = getSheetsClient();
  const spreadsheetId = SPREADSHEET_ID;

  const metadata = await sheets.spreadsheets.get({ spreadsheetId });
  const existingSheets = metadata.data.sheets?.map(s => s.properties?.title) || [];

  const requiredSheets: { name: string; headers: string[] }[] = [
    {
      name: "Blogs",
      headers: ["slug", "title", "category", "author", "date", "readTime", "image", "summary", "content", "tags", "published"]
    },
    {
      name: "Projects",
      headers: ["slug", "name", "solutionCategory", "tagline", "client", "location", "duration", "year", "image", "heroImage", "tags", "summary", "overview", "businessChallenges", "solutionDelivered", "capabilities", "businessValues", "technologies"]
    },
    {
      name: "Services",
      headers: ["id", "number", "title", "slug", "badge", "tagline", "summary", "accentColor", "bgGradient", "iconName", "subgroups", "items", "additionalItems"]
    },
    {
      name: "Careers",
      headers: ["id", "title", "department", "tags", "experience", "location", "qualification", "roleObjective", "roleResponsibilities", "keyResponsibilities", "whyJoinUs", "published"]
    },
    {
      name: "JobApplications",
      headers: ["id", "applyingFor", "areaOfInterest", "fullName", "email", "phone", "currentLocation", "totalExperience", "noticePeriod", "currentCtc", "expectedCtc", "portfolioUrl", "resumeFileName", "coverNote", "submittedAt", "status"]
    },
    {
      name: "Enquiries",
      headers: ["id", "name", "email", "phone", "company", "country", "service", "message", "submittedAt", "status"]
    }
  ];

  const addSheetRequests: any[] = [];
  for (const req of requiredSheets) {
    if (!existingSheets.includes(req.name)) {
      addSheetRequests.push({
        addSheet: {
          properties: { title: req.name }
        }
      });
    }
  }

  if (addSheetRequests.length > 0) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: addSheetRequests }
    });
  }

  // Populate headers if empty
  for (const req of requiredSheets) {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${req.name}!A1:Z1`,
    });
    if (!res.data.values || res.data.values.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${req.name}!A1`,
        valueInputOption: "RAW",
        requestBody: {
          values: [req.headers]
        }
      });
    }
  }
}

const KNOWN_SHEET_HEADERS: Record<string, string[]> = {
  Blogs: ["slug", "title", "category", "author", "date", "readTime", "image", "summary", "content", "tags", "published"],
  Projects: ["slug", "name", "solutionCategory", "tagline", "client", "location", "duration", "year", "image", "heroImage", "tags", "summary", "overview", "businessChallenges", "solutionDelivered", "capabilities", "businessValues", "technologies"],
  Services: ["id", "number", "title", "slug", "badge", "tagline", "summary", "accentColor", "bgGradient", "iconName", "subgroups", "items", "additionalItems"],
  Careers: ["id", "title", "department", "tags", "experience", "location", "qualification", "roleObjective", "roleResponsibilities", "keyResponsibilities", "whyJoinUs", "published"],
  JobApplications: ["id", "applyingFor", "areaOfInterest", "fullName", "email", "phone", "currentLocation", "totalExperience", "noticePeriod", "currentCtc", "expectedCtc", "portfolioUrl", "resumeFileName", "coverNote", "submittedAt", "status"],
  Enquiries: ["id", "name", "email", "phone", "company", "country", "service", "message", "submittedAt", "status"],
  Comments: ["id", "slug", "name", "email", "website", "message", "submittedAt", "status"],
};

function parseSheetValues(sheetName: string, values: any[][] | null | undefined): Record<string, any>[] {
  if (!values || values.length === 0) return [];

  const defaultHeaders = KNOWN_SHEET_HEADERS[sheetName] || [];
  const firstRow = values[0] as string[];

  const hasValidHeader = defaultHeaders.length > 0 && firstRow && firstRow[0] && (
    firstRow[0].toLowerCase() === defaultHeaders[0].toLowerCase() ||
    defaultHeaders.some(dh => dh.toLowerCase() === (firstRow[0] || "").toLowerCase())
  );

  let headers: string[];
  let startIndex: number;

  if (hasValidHeader) {
    headers = firstRow;
    startIndex = 1;
  } else if (defaultHeaders.length > 0) {
    headers = defaultHeaders;
    startIndex = 0;
    if (!firstRow || firstRow.length === 0 || !hasValidHeader) {
      console.warn(`[Auto-Recovery] Sheet ${sheetName} was missing row 1 headers. Applying known headers.`);
    }
  } else {
    headers = firstRow;
    startIndex = 1;
  }

  const rows: Record<string, any>[] = [];

  for (let i = startIndex; i < values.length; i++) {
    const row = values[i];
    if (!row || row.length === 0 || !row[0]) continue;
    const item: Record<string, any> = { _rowIndex: i + 1 };
    headers.forEach((h, index) => {
      let val = row[index] !== undefined ? row[index] : "";
      if (typeof val === "string" && (val.startsWith("[") || val.startsWith("{"))) {
        try {
          val = JSON.parse(val);
        } catch {
          // Keep as string
        }
      } else if (typeof val === "string" && (val.toLowerCase() === "true" || val === "1")) {
        val = true;
      } else if (typeof val === "string" && (val.toLowerCase() === "false" || val === "0")) {
        val = false;
      }
      item[h] = val;
    });
    rows.push(item);
  }
  return rows;
}

/**
 * Fetch rows as array of objects mapping headers -> values
 * Auto-detects if row 1 is data instead of headers and self-heals
 */
export async function getSheetRows(sheetName: string): Promise<Record<string, any>[]> {
  if (!isGoogleConfigured()) return [];
  const sheets = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1:ZZ`,
  });
  return parseSheetValues(sheetName, res.data.values);
}

/**
 * Fetch multiple sheets in a single Google Sheets batchGet API call (avoids 429 rate limits).
 */
export async function getBatchSheetRows(
  sheetNames: string[]
): Promise<Record<string, Record<string, any>[]>> {
  const result: Record<string, Record<string, any>[]> = {};
  sheetNames.forEach((n) => {
    result[n] = [];
  });
  if (!isGoogleConfigured() || sheetNames.length === 0) return result;

  const sheets = getSheetsClient();
  const meta = await sheets.spreadsheets.get({
    spreadsheetId: SPREADSHEET_ID,
    fields: "sheets.properties.title",
  });
  const existingTitles = new Set(
    (meta.data.sheets || []).map((s) => s.properties?.title).filter(Boolean) as string[]
  );

  const validSheets = sheetNames.filter((n) => existingTitles.has(n));
  if (validSheets.length === 0) return result;

  const batchRes = await sheets.spreadsheets.values.batchGet({
    spreadsheetId: SPREADSHEET_ID,
    ranges: validSheets.map((n) => `${n}!A1:ZZ`),
  });

  const valueRanges = batchRes.data.valueRanges || [];
  validSheets.forEach((name, idx) => {
    result[name] = parseSheetValues(name, valueRanges[idx]?.values);
  });

  return result;
}

/**
 * Upsert row in Google Sheet by primary key (slug or id)
 */
export async function upsertSheetRow(
  sheetName: string,
  primaryKey: string,
  primaryValue: string,
  rowData: Record<string, any>
) {
  if (!isGoogleConfigured()) {
    throw new Error("Google credentials are not configured in environment.");
  }
  const sheets = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1:ZZ`,
  });

  const values = res.data.values || [];
  if (values.length === 0) {
    throw new Error(`Sheet ${sheetName} has no header row.`);
  }

  const headers = values[0] as string[];
  const keyIndex = headers.indexOf(primaryKey);
  if (keyIndex === -1) {
    throw new Error(`Primary key ${primaryKey} not found in headers of ${sheetName}`);
  }

  // Find existing row index
  let foundRowIndex = -1;
  for (let i = 1; i < values.length; i++) {
    if (values[i] && values[i][keyIndex] === primaryValue) {
      foundRowIndex = i + 1; // 1-based index in sheet
      break;
    }
  }

  // Build row array according to headers
  const rowValues = headers.map(header => {
    const val = rowData[header];
    if (val === undefined || val === null) return "";
    if (typeof val === "object") return JSON.stringify(val);
    return String(val);
  });

  if (foundRowIndex > 0) {
    // Update existing row (using RAW so phone numbers with + don't trigger formula errors)
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A${foundRowIndex}`,
      valueInputOption: "RAW",
      requestBody: {
        values: [rowValues]
      }
    });
    return { action: "updated", rowIndex: foundRowIndex };
  } else {
    // Append new row (using RAW)
    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A1`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [rowValues]
      }
    });
    return { action: "created" };
  }
}

/**
 * Delete row in Google Sheet by primary key
 */
export async function deleteSheetRow(sheetName: string, primaryKey: string, primaryValue: string) {
  if (!isGoogleConfigured()) {
    throw new Error("Google credentials are not configured in environment.");
  }
  const sheets = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1:ZZ`,
  });

  const values = res.data.values || [];
  if (values.length <= 1) return false;

  const headers = values[0] as string[];
  const keyIndex = headers.indexOf(primaryKey);
  if (keyIndex === -1) return false;

  let rowToDeleteZeroBased = -1;
  for (let i = 1; i < values.length; i++) {
    if (values[i] && values[i][keyIndex] === primaryValue) {
      rowToDeleteZeroBased = i;
      break;
    }
  }

  if (rowToDeleteZeroBased === -1) return false;

  // Get sheetId for sheetName
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
  const sheetObj = meta.data.sheets?.find(s => s.properties?.title === sheetName);
  const sheetId = sheetObj?.properties?.sheetId;

  if (sheetId === undefined) {
    throw new Error(`Sheet ID for ${sheetName} could not be determined.`);
  }

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    requestBody: {
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: "ROWS",
              startIndex: rowToDeleteZeroBased,
              endIndex: rowToDeleteZeroBased + 1,
            }
          }
        }
      ]
    }
  });

  return true;
}

/**
 * Upload any file (image, PDF, DOC, DOCX) to Google Drive and return Drive URLs
 */
export async function uploadFileToDrive(
  fileBuffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<{ fileId: string; viewUrl: string; directImageUrl: string }> {
  if (!isGoogleConfigured()) {
    throw new Error("Google credentials are not configured in environment.");
  }
  const drive = getDriveClient();

  const fileMetadata: any = {
    name: `${Date.now()}_${fileName}`,
  };

  if (DRIVE_FOLDER_ID) {
    fileMetadata.parents = [DRIVE_FOLDER_ID];
  }

  const media = {
    mimeType,
    body: Readable.from(fileBuffer),
  };

  const file = await drive.files.create({
    requestBody: fileMetadata,
    media,
    fields: "id, webViewLink, webContentLink",
  });

  const fileId = file.data.id;
  if (!fileId) {
    throw new Error("Failed to obtain file ID from Drive upload.");
  }

  // Make file readable via link for HR / website access
  try {
    await drive.permissions.create({
      fileId,
      requestBody: {
        role: "reader",
        type: "anyone",
      },
    });
  } catch (err) {
    console.warn("Could not set anyone-reader permission (check Drive shared folder permissions):", err);
  }

  return {
    fileId,
    viewUrl: file.data.webViewLink || `https://drive.google.com/file/d/${fileId}/view`,
    directImageUrl: `https://lh3.googleusercontent.com/d/${fileId}`,
  };
}

/**
 * Upload image file to Google Drive and return direct content link
 */
export async function uploadImageToDrive(fileBuffer: Buffer, fileName: string, mimeType: string): Promise<string> {
  const uploaded = await uploadFileToDrive(fileBuffer, fileName, mimeType);
  return uploaded.directImageUrl;
}

const RESUME_CHUNK_SIZE = 40000;

async function ensureJobResumesSheet() {
  const sheets = getSheetsClient();
  const meta = await sheets.spreadsheets.get({ spreadsheetId: SPREADSHEET_ID });
  const existing = meta.data.sheets?.map((s) => s.properties?.title) || [];
  if (!existing.includes("JobResumes")) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId: SPREADSHEET_ID,
      requestBody: { requests: [{ addSheet: { properties: { title: "JobResumes" } } }] },
    });
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "JobResumes!A1",
      valueInputOption: "RAW",
      requestBody: {
        values: [["applicationId", "chunkIndex", "fileName", "mimeType", "data"]],
      },
    });
  }
}

/**
 * Store a candidate's resume file in Google Sheets ("JobResumes" tab) as base64 chunks
 * so HR/Admin can view & download resumes directly even without a Google Drive Shared Drive.
 */
export async function saveResumeToSheet(
  applicationId: string,
  fileName: string,
  mimeType: string,
  fileBuffer: Buffer
): Promise<void> {
  if (!isGoogleConfigured()) {
    throw new Error("Google credentials are not configured in environment.");
  }
  await ensureJobResumesSheet();
  const sheets = getSheetsClient();
  const base64 = fileBuffer.toString("base64");
  const rows: string[][] = [];

  for (let i = 0, chunkIdx = 0; i < base64.length; i += RESUME_CHUNK_SIZE, chunkIdx++) {
    rows.push([
      applicationId,
      String(chunkIdx),
      chunkIdx === 0 ? fileName : "",
      chunkIdx === 0 ? mimeType : "",
      base64.slice(i, i + RESUME_CHUNK_SIZE),
    ]);
  }

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: "JobResumes!A:E",
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: rows },
  });
}

/**
 * Retrieve and reassemble a candidate's resume Buffer from the "JobResumes" sheet tab.
 */
export async function getResumeFromSheet(
  applicationId: string
): Promise<{ fileName: string; mimeType: string; buffer: Buffer } | null> {
  if (!isGoogleConfigured()) return null;
  try {
    const sheets = getSheetsClient();
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: "JobResumes!A2:E",
    });
    const rows = (res.data.values || [])
      .filter((r) => r && r[0] === applicationId)
      .sort((a, b) => Number(a[1] || 0) - Number(b[1] || 0));

    if (rows.length === 0) return null;

    const fileName = String(rows[0][2] || "resume.pdf");
    const mimeType = String(rows[0][3] || "application/pdf");
    const base64 = rows.map((r) => String(r[4] || "")).join("");
    return {
      fileName,
      mimeType,
      buffer: Buffer.from(base64, "base64"),
    };
  } catch (err) {
    console.warn("Failed to read resume from JobResumes sheet:", err);
    return null;
  }
}
