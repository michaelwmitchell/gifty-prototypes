/**
 * Gifty prototypes: comment capture.
 * Bound to the Google Sheet "Gifty prototypes · comments" (Extensions > Apps Script).
 * Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone. Copy the /exec URL.
 */
var COLS = ['id','ts','flow','screenId','screenName','figmaNode','breakpoint','occasion','amount','name','type','comment','page'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var r = JSON.parse(e.postData.contents);
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    // skip duplicates (the prototype retries unsent comments)
    var ids = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (x) { return x[0]; });
    if (ids.indexOf(r.id) === -1) {
      sh.appendRow([new Date()].concat(COLS.map(function (c) { return r[c] === undefined ? '' : r[c]; })));
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
