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

export const KNOWN_SHEET_HEADERS: Record<string, string[]> = {
  Blogs: ["slug", "title", "category", "author", "date", "readTime", "image", "summary", "content", "tags", "published"],
  Projects: ["slug", "name", "solutionCategory", "tagline", "client", "location", "duration", "year", "image", "heroImage", "tags", "summary", "overview", "businessChallenges", "solutionDelivered", "capabilities", "businessValues", "technologies"],
  Services: ["id", "number", "title", "slug", "badge", "tagline", "summary", "accentColor", "bgGradient", "iconName", "subgroups", "items", "additionalItems"],
  Careers: ["id", "title", "department", "tags", "experience", "location", "qualification", "roleObjective", "roleResponsibilities", "keyResponsibilities", "whyJoinUs", "published"],
  JobApplications: ["id", "applyingFor", "areaOfInterest", "fullName", "email", "phone", "currentLocation", "totalExperience", "noticePeriod", "currentCtc", "expectedCtc", "portfolioUrl", "resumeFileName", "coverNote", "submittedAt", "status"],
  Enquiries: ["id", "name", "email", "phone", "company", "country", "service", "message", "submittedAt", "status"],
  Comments: ["id", "slug", "name", "email", "website", "message", "submittedAt", "status"],
  Subscribers: ["id", "email", "name", "source", "subscribedAt", "status"],
  JobResumes: ["applicationId", "chunkIndex", "fileName", "mimeType", "data"],
};

const BOOLEAN_FIELDS = new Set(["published"]);
const ENQUIRY_STATUSES = new Set(["new", "in progress", "replied", "closed"]);

function serializeCellValue(val: any): string {
  if (val === undefined || val === null) return "";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

function parseCellValue(header: string, rawVal: any): any {
  let val = rawVal !== undefined ? rawVal : "";
  if (typeof val === "string" && (val.startsWith("[") || val.startsWith("{"))) {
    try {
      return JSON.parse(val);
    } catch {
      return val;
    }
  }
  if (BOOLEAN_FIELDS.has(header) && typeof val === "string") {
    const lower = val.toLowerCase();
    if (lower === "true" || val === "1") return true;
    if (lower === "false" || val === "0") return false;
  }
  return val;
}

function looksLikeIsoDate(val: any): boolean {
  return typeof val === "string" && /^\d{4}-\d{2}-\d{2}(T|\s)/.test(val.trim());
}

function looksLikeEnquiryStatus(val: any): boolean {
  return typeof val === "string" && ENQUIRY_STATUSES.has(val.trim().toLowerCase());
}

function buildRowObject(headers: string[], row: any[], rowNumber: number): Record<string, any> {
  const item: Record<string, any> = { _rowIndex: rowNumber };
  headers.forEach((h, index) => {
    item[h] = parseCellValue(h, row[index]);
  });
  return item;
}

function normalizeEnquiryRow(
  headers: string[],
  row: any[],
  rowNumber: number
): { item: Record<string, any>; migratedFromMismatch: boolean } {
  const canonical = KNOWN_SHEET_HEADERS.Enquiries;
  const hasCompanyHeader = headers.includes("company") && headers.includes("country");

  // Case 1: Legacy 8-column header row, but this row contains a 10-column payload
  if (
    !hasCompanyHeader &&
    row.length >= 9 &&
    !looksLikeIsoDate(row[6]) &&
    (looksLikeIsoDate(row[8]) || looksLikeEnquiryStatus(row[9]))
  ) {
    return {
      item: buildRowObject(canonical, row, rowNumber),
      migratedFromMismatch: true,
    };
  }

  // Case 2: Canonical 10-column header row (or legacy header), and row is a legacy 8-column row
  if (
    hasCompanyHeader &&
    row.length <= 8 &&
    looksLikeIsoDate(row[6]) &&
    !looksLikeIsoDate(row[8])
  ) {
    const padded = [
      row[0] ?? "",
      row[1] ?? "",
      row[2] ?? "",
      row[3] ?? "",
      "",
      "",
      row[4] ?? "",
      row[5] ?? "",
      row[6] ?? "",
      row[7] ?? "New",
    ];
    return {
      item: buildRowObject(canonical, padded, rowNumber),
      migratedFromMismatch: true,
    };
  }

  return {
    item: buildRowObject(headers, row, rowNumber),
    migratedFromMismatch: false,
  };
}

function parseSheetValuesWithMeta(
  sheetName: string,
  values: any[][] | null | undefined
): { rows: Record<string, any>[]; needsSchemaRepair: boolean; headers: string[] } {
  if (!values || values.length === 0) {
    return { rows: [], needsSchemaRepair: false, headers: KNOWN_SHEET_HEADERS[sheetName] || [] };
  }

  const defaultHeaders = KNOWN_SHEET_HEADERS[sheetName] || [];
  const firstRow = values[0] as string[];

  const hasValidHeader =
    defaultHeaders.length > 0 &&
    firstRow &&
    firstRow[0] &&
    (firstRow[0].toLowerCase() === defaultHeaders[0].toLowerCase() ||
      defaultHeaders.some((dh) => dh.toLowerCase() === (firstRow[0] || "").toLowerCase()));

  let headers: string[];
  let startIndex: number;
  let needsSchemaRepair = false;

  if (hasValidHeader) {
    headers = firstRow;
    startIndex = 1;
    if (defaultHeaders.some((dh) => !headers.includes(dh))) {
      needsSchemaRepair = true;
    }
  } else if (defaultHeaders.length > 0) {
    headers = defaultHeaders;
    startIndex = 0;
    needsSchemaRepair = true;
    console.warn(`[Auto-Recovery] Sheet ${sheetName} was missing row 1 headers. Applying known headers.`);
  } else {
    headers = firstRow;
    startIndex = 1;
  }

  const rows: Record<string, any>[] = [];

  for (let i = startIndex; i < values.length; i++) {
    const row = values[i];
    if (!row || row.length === 0 || !row[0]) continue;

    if (sheetName === "Enquiries") {
      const { item, migratedFromMismatch } = normalizeEnquiryRow(headers, row, i + 1);
      if (migratedFromMismatch) needsSchemaRepair = true;
      rows.push(item);
    } else {
      rows.push(buildRowObject(headers, row, i + 1));
    }
  }

  return { rows, needsSchemaRepair, headers };
}

function parseSheetValues(sheetName: string, values: any[][] | null | undefined): Record<string, any>[] {
  return parseSheetValuesWithMeta(sheetName, values).rows;
}

async function repairEnquiriesSheetIfNeeded(values: any[][] | null | undefined) {
  const canonical = KNOWN_SHEET_HEADERS.Enquiries;
  const parsed = parseSheetValuesWithMeta("Enquiries", values);
  if (!parsed.needsSchemaRepair) return;

  try {
    const sheets = getSheetsClient();
    const matrix: string[][] = [canonical];
    for (const item of parsed.rows) {
      matrix.push(canonical.map((h) => serializeCellValue(item[h])));
    }
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: "Enquiries!A1",
      valueInputOption: "RAW",
      requestBody: { values: matrix },
    });
    console.log(`[Schema Sync] Migrated Enquiries sheet header and ${parsed.rows.length} row(s) to canonical 10-column schema.`);
  } catch (err) {
    console.warn("Could not auto-repair Enquiries sheet schema:", err);
  }
}

/**
 * Ensures a single sheet tab exists and its row 1 headers include all canonical columns.
 */
export async function ensureSheetTab(sheetName: string): Promise<string[]> {
  if (!isGoogleConfigured()) return KNOWN_SHEET_HEADERS[sheetName] || [];
  const sheets = getSheetsClient();
  const spreadsheetId = SPREADSHEET_ID;
  const canonical = KNOWN_SHEET_HEADERS[sheetName] || [];

  const metadata = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties.title",
  });
  const existingSheets = metadata.data.sheets?.map((s) => s.properties?.title) || [];

  if (!existingSheets.includes(sheetName)) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: [{ addSheet: { properties: { title: sheetName } } }] },
    });
    if (canonical.length > 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${sheetName}!A1`,
        valueInputOption: "RAW",
        requestBody: { values: [canonical] },
      });
    }
    return canonical;
  }

  if (sheetName === "Enquiries") {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "Enquiries!A1:ZZ",
    });
    const values = res.data.values || [];
    if (values.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: "Enquiries!A1",
        valueInputOption: "RAW",
        requestBody: { values: [canonical] },
      });
      return canonical;
    }
    await repairEnquiriesSheetIfNeeded(values);
    return canonical;
  }

  const headerRes = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!A1:ZZ1`,
  });
  const currentHeaders = (headerRes.data.values?.[0] as string[]) || [];
  if (currentHeaders.length === 0 && canonical.length > 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1`,
      valueInputOption: "RAW",
      requestBody: { values: [canonical] },
    });
    return canonical;
  }

  const missingHeaders = canonical.filter((h) => !currentHeaders.includes(h));
  if (missingHeaders.length > 0) {
    const updatedHeaders = [...currentHeaders, ...missingHeaders];
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${sheetName}!A1`,
      valueInputOption: "RAW",
      requestBody: { values: [updatedHeaders] },
    });
    return updatedHeaders;
  }

  return currentHeaders;
}

/**
 * Ensures required tabs exist with canonical headers
 */
export async function initializeSheetTabs() {
  if (!isGoogleConfigured()) return;
  const sheets = getSheetsClient();
  const spreadsheetId = SPREADSHEET_ID;

  const metadata = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties.title",
  });
  const existingSheets = metadata.data.sheets?.map((s) => s.properties?.title) || [];

  const requiredNames = ["Blogs", "Projects", "Services", "Careers", "JobApplications", "Enquiries", "Comments", "Subscribers"];
  const addSheetRequests = requiredNames
    .filter((name) => !existingSheets.includes(name))
    .map((name) => ({ addSheet: { properties: { title: name } } }));

  if (addSheetRequests.length > 0) {
    await sheets.spreadsheets.batchUpdate({
      spreadsheetId,
      requestBody: { requests: addSheetRequests },
    });
  }

  for (const name of requiredNames) {
    await ensureSheetTab(name);
  }
}

/**
 * Fetch rows as array of objects mapping headers -> values
 * Auto-detects if row 1 is missing or misaligned and self-heals
 */
export async function getSheetRows(sheetName: string): Promise<Record<string, any>[]> {
  if (!isGoogleConfigured()) return [];
  const sheets = getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1:ZZ`,
  });
  const values = res.data.values;
  if (sheetName === "Enquiries") {
    await repairEnquiriesSheetIfNeeded(values);
  }
  return parseSheetValues(sheetName, values);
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
  for (let idx = 0; idx < validSheets.length; idx++) {
    const name = validSheets[idx];
    const values = valueRanges[idx]?.values;
    if (name === "Enquiries") {
      await repairEnquiriesSheetIfNeeded(values);
    }
    result[name] = parseSheetValues(name, values);
  }

  return result;
}

/**
 * Append a row strictly aligned to the sheet tab's Row 1 headers (RAW so + phones & text never break)
 */
export async function appendSheetRow(sheetName: string, rowData: Record<string, any>) {
  if (!isGoogleConfigured()) {
    throw new Error("Google credentials are not configured in environment.");
  }
  const headers = await ensureSheetTab(sheetName);
  const sheets = getSheetsClient();
  const rowValues = headers.map((header) => serializeCellValue(rowData[header]));

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: `${sheetName}!A1`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [rowValues],
    },
  });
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
  await ensureSheetTab(sheetName);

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

  let foundRowIndex = -1;
  for (let i = 1; i < values.length; i++) {
    if (values[i] && String(values[i][keyIndex] || "").trim() === String(primaryValue).trim()) {
      foundRowIndex = i + 1;
      break;
    }
  }

  const rowValues = headers.map((header) => serializeCellValue(rowData[header]));

  if (foundRowIndex > 0) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A${foundRowIndex}`,
      valueInputOption: "RAW",
      requestBody: {
        values: [rowValues],
      },
    });
    return { action: "updated", rowIndex: foundRowIndex };
  } else {
    await sheets.spreadsheets.values.append({
      spreadsheetId: SPREADSHEET_ID,
      range: `${sheetName}!A1`,
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [rowValues],
      },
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
