/**
 * RSVP + guest check-in for the Stella & Ugochukwu wedding site.
 * Paste this whole file into Extensions > Apps Script in your Google Sheet.
 * 1) Change STAFF_KEY below to a private word only your wedding team knows.
 * 2) Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone.
 * 3) Paste the Web app URL into CONFIG.rsvp.endpoint in script.js.
 * After ANY change here: Deploy > Manage deployments > Edit > New version.
 */
var STAFF_KEY = 'CHANGE-ME-TO-A-PRIVATE-WORD';
var SHEET_NAME = 'RSVPs';
var HEADERS = ['Timestamp', 'Ticket ID', 'Name', 'Phone', 'Attending', 'Guests', 'Message', 'Checked in', 'Checked in at'];
var TICKET_RE = /^[A-Z0-9]{2,6}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); }
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sh.setFrozenRows(1);
    // keep ticket, name, phone, message as plain text (preserves leading zeros)
    [2, 3, 4, 7].forEach(function (c) { sh.getRange(2, c, sh.getMaxRows() - 1, 1).setNumberFormat('@'); });
  }
  return sh;
}

// Stop spreadsheet formulas being injected through guest input
function clean_(v, max) {
  var s = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function newTicket_() {
  var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', s = '';
  for (var i = 0; i < 8; i++) s += A.charAt(Math.floor(Math.random() * A.length));
  return 'AU27-' + s.slice(0, 4) + '-' + s.slice(4);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var d = JSON.parse((e.postData && e.postData.contents) || '{}');
    if (d.company) return json_({ ok: true });                  // honeypot
    var name = clean_(d.name, 80);
    if (!name) return json_({ ok: false, error: 'name' });
    var phone = String(d.phone || '').replace(/[^0-9+ ()\-]/g, '').slice(0, 25);
    var attending = d.attending === 'Yes' ? 'Yes' : 'No';
    var guests = attending === 'Yes' ? Math.max(1, Math.min(20, parseInt(d.guests, 10) || 1)) : 0;
    var ticket = String(d.ticket || '').toUpperCase();
    if (attending === 'Yes' && !TICKET_RE.test(ticket)) ticket = newTicket_();
    if (attending === 'No') ticket = '';
    var msg = clean_(d.message, 400);

    var sh = getSheet_();
    var row = [new Date(), ticket, name, phone, attending, guests, msg];
    var found = 0;
    if (ticket && sh.getLastRow() > 1) {
      var ids = sh.getRange(2, 2, sh.getLastRow() - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === ticket) { found = i + 2; break; }
    }
    if (found) { sh.getRange(found, 1, 1, 7).setValues([row]); }    // same pass updated (guest changed their reply)
    else {
      var r = sh.getLastRow() + 1;
      sh.getRange(r, 1, 1, 9).setNumberFormat('@');
      sh.getRange(r, 1, 1, 7).setValues([row]);
      sh.getRange(r, 1).setNumberFormat('yyyy-mm-dd hh:mm');
      sh.getRange(r, 6).setNumberFormat('0');
    }
    return json_({ ok: true, ticket: ticket });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

// Used by checkin.html (wedding team only) and for a quick health check
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (!p.action || p.action === 'ping') return json_({ ok: true, service: 'rsvp' });
  if (p.key !== STAFF_KEY) return json_({ ok: false, error: 'unauthorized' });
  var ticket = String(p.ticket || '').toUpperCase();
  if (!TICKET_RE.test(ticket)) return json_({ ok: true, found: false });
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sh = getSheet_();
    if (sh.getLastRow() < 2) return json_({ ok: true, found: false });
    var vals = sh.getRange(2, 1, sh.getLastRow() - 1, 9).getValues();
    for (var i = 0; i < vals.length; i++) {
      if (vals[i][1] !== ticket) continue;
      var r = i + 2, v = vals[i];
      if (p.action === 'checkin' && !v[7]) {
        var when = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
        sh.getRange(r, 8, 1, 2).setValues([['Yes', when]]); v[7] = 'Yes'; v[8] = when;
      }
      return json_({ ok: true, found: true, name: v[2], attending: v[4], guests: v[5], checkedIn: v[7] === 'Yes', checkedInAt: String(v[8] || '') });
    }
    return json_({ ok: true, found: false });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}
