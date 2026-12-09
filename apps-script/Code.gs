/**
 * Gifty prototypes: comment capture + Figma pins.
 * Bound to the Google Sheet "Gifty prototypes · comments" (Extensions > Apps Script).
 * Deploy > Manage deployments > pencil > Version: New version > Deploy (keeps the same /exec URL).
 *
 * Script property needed for Figma pins: FIGMA_TOKEN (Figma personal access token, scopes file_comments:read + write).
 * Without it, comments still go to the Sheet and the Figma column says "no token".
 */
var FIGMA_FILE_KEY = 'Cla5sOfJ9jGsNdGu6mYOeR';
// Sheet columns A..N, then status/note (O,P) are filled by hand, then Q..S are added here.
var COLS = ['id','ts','flow','screenId','screenName','figmaNode','breakpoint','occasion','amount','name','type','comment','page'];
var COL_PINX = 17, COL_PINY = 18, COL_FIGMA = 19;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var r = JSON.parse(e.postData.contents);
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    // skip duplicates (the prototype retries unsent comments)
    var ids = sh.getRange(2, 2, Math.max(sh.getLastRow() - 1, 1), 1).getValues().map(function (x) { return x[0]; });
    if (ids.indexOf(r.id) === -1) {
      var row = sh.getLastRow() + 1;
      var vals = [new Date()].concat(COLS.map(function (c) { return r[c] === undefined ? '' : r[c]; }));
      sh.getRange(row, 7).setNumberFormat('@');            // keep node ids like 1657:21 as text, not a time
      sh.getRange(row, 1, 1, vals.length).setValues([vals]);
      ensureHeaders_(sh);
      sh.getRange(row, COL_PINX, 1, 2).setValues([[r.pinX === undefined ? '' : r.pinX, r.pinY === undefined ? '' : r.pinY]]);
      var res = postToFigma_(r);
      sh.getRange(row, COL_FIGMA).setValue(res);
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function ensureHeaders_(sh) {
  if (!sh.getRange(1, COL_PINX).getValue()) sh.getRange(1, COL_PINX, 1, 3).setValues([['pinX', 'pinY', 'figma']]);
}

/** Posts the comment as a pin on the screen's frame. Never throws: the result text goes in the "figma" column. */
function postToFigma_(r) {
  try {
    var token = PropertiesService.getScriptProperties().getProperty('FIGMA_TOKEN');
    if (!token) return 'no token';
    var node = String(r.figmaNode || '').replace(/:00$/, '');
    if (!node) return 'no node';
    var onMobile = r.breakpoint === 'mobile';
    var hasPin = r.pinX !== undefined && r.pinX !== '' && onMobile;   // the registry holds mobile node ids only
    var msg = '[' + r.type + '] ' + (r.name || 'Anonymous') + ' · ' + r.screenId + ' ' + r.screenName +
      ' · ' + r.breakpoint + (r.pinX !== undefined && r.pinX !== '' ? ' (pin ' + r.pinX + ', ' + r.pinY + ')' : '') +
      '\n' + r.comment;
    var body = { message: msg, client_meta: { node_id: node, node_offset: { x: hasPin ? Number(r.pinX) : 0, y: hasPin ? Number(r.pinY) : 0 } } };
    var resp = UrlFetchApp.fetch('https://api.figma.com/v1/files/' + FIGMA_FILE_KEY + '/comments', {
      method: 'post', contentType: 'application/json', headers: { 'X-Figma-Token': token },
      payload: JSON.stringify(body), muteHttpExceptions: true
    });
    var code = resp.getResponseCode();
    if (code === 200) return 'pinned ' + (JSON.parse(resp.getContentText()).id || '');
    return 'error ' + code + ' ' + resp.getContentText().slice(0, 120);
  } catch (err) {
    return 'error ' + String(err).slice(0, 120);
  }
}

/** Run once from the editor (Run > testFigma) to check the token works. Posts one test pin. */
function testFigma() {
  Logger.log(postToFigma_({ id: 'test', type: 'Question', name: 'Claude test', screenId: 'S03', screenName: 'Personalize your gift', figmaNode: '1646:681', breakpoint: 'mobile', pinX: 40, pinY: 60, comment: 'Test pin from the prototype comment system. Safe to delete.' }));
}
