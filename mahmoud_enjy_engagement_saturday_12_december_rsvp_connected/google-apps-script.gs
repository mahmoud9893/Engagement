/**
 * Google Sheets RSVP receiver for Mahmoud & Enjy.
 * Create this script from Extensions > Apps Script inside the destination Sheet.
 * Deploy as Web app: Execute as Me; Who has access: Anyone.
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Submitted at", "Guest name", "Response", "Guests", "Message", "Event"]);
  }
  const params = (e && e.parameter) ? e.parameter : {};
  sheet.appendRow([
    new Date(), params.name || "", params.attendance || "",
    params.guests || "1", params.message || "",
    params.event || "Mahmoud & Enjy Engagement"
  ]);
  return ContentService.createTextOutput("OK").setMimeType(ContentService.MimeType.TEXT);
}
