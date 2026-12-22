/**
 * Shwe Myanmar visitor counter (separate script, bound to the "Shwe Myanmar Visits" sheet)
 * @OnlyCurrentDoc
 */
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

function doGet() { return json(visitStats()); }

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.action !== "visit") return json({ ok: false, error: "unknown action" });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return json(addVisit(d)); } finally { lock.releaseLock(); }
}

/* ---------- visitor counter: "Visits" sheet (one row per browser per day) ---------- */
function visitSheet() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName("Visits");
  if (!sh) { sh = ss.insertSheet("Visits"); sh.appendRow(["date", "time", "visitor"]); sh.setFrozenRows(1); }
  return sh;
}
const visitDay = v => v instanceof Date ? Utilities.formatDate(v, "Asia/Seoul", "yyyy-MM-dd") : String(v);
function addVisit(d) {
  const id = String(d.id || "").replace(/[^a-z0-9-]/g, "").slice(0, 40);
  if (id.length < 8) return { ok: false, error: "bad id" };
  const sh = visitSheet(), now = new Date();
  const today = Utilities.formatDate(now, "Asia/Seoul", "yyyy-MM-dd");
  const seen = sh.getDataRange().getValues().some((r, i) => i && visitDay(r[0]) === today && r[2] === id);
  if (!seen) sh.appendRow(["'" + today, "'" + Utilities.formatDate(now, "Asia/Seoul", "HH:mm:ss"), id]);
  return visitStats();
}
function visitStats() {
  const v = visitSheet().getDataRange().getValues().slice(1);
  const people = {}, days = {};
  v.forEach(r => { people[r[2]] = 1; const d = visitDay(r[0]); days[d] = (days[d] || 0) + 1; });
  const today = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd");
  return { ok: true, total: Object.keys(people).length, today: days[today] || 0,
    days: Object.keys(days).sort().reverse().slice(0, 7).map(d => ({ date: d, count: days[d] })) };
}
