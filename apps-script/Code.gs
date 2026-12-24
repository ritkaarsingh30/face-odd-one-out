// Code.gs: paste this into Extensions > Apps Script in your Google Sheet.
// It receives one answer per request from the game and adds it as a row.

/**
 * @OnlyCurrentDoc
 * Limits the script's permission to this one spreadsheet,
 * instead of every spreadsheet in your Drive.
 */

const SHEET_NAME = "Answers";

const COLUMNS = [
  "received_at", "player_id", "player_name", "round_no", "personality",
  "picked_image", "picked_position", "lookalike_position",
  "correct", "unsure", "time_ms", "device",
];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = getSheet_();
  const row = COLUMNS.map((col) =>
    col === "received_at" ? new Date() : clean_(data[col])
  );
  sheet.appendRow(row);
  return ContentService.createTextOutput("ok");
}

// Creates the Answers tab with a header row the first time.
function getSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    sheet.appendRow(COLUMNS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Keeps cells short and stops text that starts with = from running as a formula.
function clean_(value) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return value;
  const s = value.slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
