/**
 * Falcon Force Academy — website contact form → this spreadsheet
 *
 * Setup (one time):
 * 1. Open your sheet: https://docs.google.com/spreadsheets/d/1rNbLDOFwXbUyibTFsZIsqphQu5F1XMJvlwUd-1ayJcM/edit
 * 2. Extensions → Apps Script → paste this file → Save (disk icon).
 * 3. Deploy → New deployment → type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone (needed for the public website form)
 * 4. Copy the Web app URL (ends with /exec) and paste it into index.html as FALCON_FORCE_SHEETS_WEB_APP_URL
 * 5. First time: Authorize when prompted (Advanced → Go to … if Google warns).
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp", "Name", "Email", "Phone", "Program", "Message"]);
    }

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.program || "",
      data.message || "",
    ]);

    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
