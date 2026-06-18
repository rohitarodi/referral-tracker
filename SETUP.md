# Setup Guide — Referral Tracker

## What you'll do
1. Create a Google Sheet to hold your data
2. Create a Google Cloud service account (free)
3. Add credentials to the app
4. Deploy to Vercel

---

## Step 1 — Create your Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
2. Name it anything (e.g. **Referrals**).
3. In **Row 1**, add these headers exactly (one per column A–H):

   | A | B | C | D | E | F | G | H |
   |---|---|---|---|---|---|---|---|
   | Date | First Name | Last Name | Email | Phone | Company | Job Title | Notes |

4. Copy the **Spreadsheet ID** from the URL — it's the long string between `/d/` and `/edit`:
   ```
   https://docs.google.com/spreadsheets/d/THIS_IS_YOUR_ID/edit
   ```

---

## Step 2 — Create a Google Cloud Service Account

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and sign in.
2. Click **Select a project** → **New Project** → give it a name → **Create**.
3. In the left menu go to **APIs & Services → Library**.
4. Search for **Google Sheets API** and click **Enable**.
5. Go to **APIs & Services → Credentials**.
6. Click **+ Create Credentials → Service account**.
7. Give it any name (e.g. `referral-tracker`) → **Create and Continue** → **Done**.
8. Click the service account you just created.
9. Go to the **Keys** tab → **Add Key → Create new key → JSON → Create**.
10. A `.json` file downloads automatically — **keep it safe, don't share it**.

---

## Step 3 — Share the spreadsheet with the service account

1. Open the downloaded JSON file. Find the `"client_email"` field — it looks like:
   ```
   referral-tracker@your-project.iam.gserviceaccount.com
   ```
2. Open your Google Sheet.
3. Click **Share** (top right) and paste that email address.
4. Set permission to **Editor** and click **Send**.

---

## Step 4 — Configure environment variables

Open `.env.local` in this project and fill in:

```env
GOOGLE_SHEETS_SPREADSHEET_ID=paste_your_spreadsheet_id_here

GOOGLE_SERVICE_ACCOUNT_EMAIL=paste_client_email_from_json_here

GOOGLE_PRIVATE_KEY="paste_private_key_from_json_here"
```

The `private_key` field in the JSON looks like:
```
"-----BEGIN RSA PRIVATE KEY-----\nMIIE...\n-----END RSA PRIVATE KEY-----\n"
```
Copy the entire value **including** the `-----BEGIN` and `-----END` lines and the `\n` characters.

---

## Step 5 — Run locally to test

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), fill in the form, hit **Save referral**, and check your spreadsheet.

---

## Step 6 — Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repo.
3. Before deploying, go to **Environment Variables** and add the same three variables:
   - `GOOGLE_SHEETS_SPREADSHEET_ID`
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `GOOGLE_PRIVATE_KEY`
4. Click **Deploy**.

Vercel gives you a public URL like `https://your-app.vercel.app` — accessible from anywhere.

---

## Spreadsheet columns

| Column | Value |
|--------|-------|
| A | Date & time of submission |
| B | First name |
| C | Last name |
| D | Email |
| E | Phone |
| F | Company |
| G | Job title |
| H | Notes |
