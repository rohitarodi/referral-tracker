import { NextRequest, NextResponse } from "next/server";
import { google } from "googleapis";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, company, jobTitle, notes } =
      body;

    if (!firstName || !lastName || !email || !company) {
      return NextResponse.json(
        { error: "Missing required fields: firstName, lastName, email, company" },
        { status: 400 }
      );
    }

    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
    const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!spreadsheetId || !serviceAccountEmail || !privateKey) {
      console.error("Missing Google Sheets environment variables");
      return NextResponse.json(
        { error: "Server configuration error — missing Google Sheets credentials" },
        { status: 500 }
      );
    }

    const auth = new google.auth.JWT({
      email: serviceAccountEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    const date = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Sydney",
      dateStyle: "short",
      timeStyle: "short",
    });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: "Sheet1!A:H",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [date, firstName, lastName, email, phone ?? "", company, jobTitle ?? "", notes ?? ""],
        ],
      },
    });

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("Submit error:", err);
    const message =
      err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
