/**
 * Shwe Myanmar — Google Sheet backend (Google Apps Script)
 *
 * Google Sheet → Extensions → Apps Script ထဲမှာ ဒီကုတ်ကို ကူးထည့်ပါ။
 * ပြီးရင် setup() ကို တစ်ခါ Run ပါ (Sheet ၄ ခု အလိုအလျောက် ဖန်တီးပေးပါမယ်)။
 * Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone → Deploy
 * ရလာတဲ့ URL ကို index.html ထဲက API_URL မှာ ထည့်ပါ။
 */

const OWNER_EMAIL = "";           // Order / ပြေစာ ဝင်ရင် alert ပို့မယ့် email (ဗလာထားရင် Sheet ပိုင်ရှင်ကို ပို့)
const SLIP_FOLDER = "Shwe Myanmar Slips"; // ပြေစာပုံတွေ သိမ်းမယ့် Drive folder

/* ---------- one-time setup ---------- */
function setup() {
  const ss = SpreadsheetApp.getActive();
  setupSettings(); setupGallery(); setupReviews();
  const make = (name, header, rows) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.appendRow(header);
      if (rows && rows.length) sh.getRange(2, 1, rows.length, header.length).setValues(rows);
      sh.getRange(1, 1, 1, header.length).setFontWeight("bold").setBackground("#c9a86a");
      sh.setFrozenRows(1);
    }
    return sh;
  };
  const menu = make("Menu",
    ["id","category","name_my","name_en","name_ko","desc_my","desc_en","desc_ko","price","stock","available","image","signature","tag"],
    [
      ["m1","noodle","မုန့်ဟင်းခါး","Mohinga","모힝가","ငါးဟင်းရည် ခေါက်ဆွဲ၊ ပဲကြော်၊ ဘဲဥ","Fish broth rice noodles, fritters, egg","생선 육수 쌀국수, 튀김, 달걀",12000,9,true,"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=75",true,""],
      ["m2","starter","လက်ဖက်သုပ်","Tea Leaf Salad","러펫 똑","ရှမ်းလက်ဖက်၊ ပဲကြော်စုံ၊ ခရမ်းချဉ်","Shan tea leaves, crunchy beans, tomato","샨 찻잎, 바삭한 콩, 토마토",11000,15,true,"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=75",true,""],
      ["m3","main","ကြက်သားဆီပြန်","Chicken Curry","치킨 커리","မြန်မာ့ရိုးရာ ဆီပြန်ဟင်း၊ ထမင်းနှင့်","Classic Burmese oil curry with rice","전통 미얀마식 커리와 밥",16000,6,true,"https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=75",true,""],
      ["m4","noodle","ရှမ်းခေါက်ဆွဲ","Shan Noodles","샨 누들","ကြက်သား/ဝက်သား ခေါက်ဆွဲ၊ မုန်ညင်းချဉ်","Rice noodles, minced meat, pickles","다진 고기 쌀국수, 피클",13000,10,true,"",false,"Shan"],
      ["m5","starter","ပဲကြော်စုံ","Mixed Fritters","모둠 튀김","ဘူးသီးကြော်၊ ပဲကြော်၊ ကြက်သွန်ကြော်","Gourd, bean & onion fritters","박, 콩, 양파 튀김",7000,20,true,"",false,""],
      ["m6","main","ဝက်သားနီ","Pork Belly Curry","돼지고기 커리","အနှစ်ကျ ဝက်သားဟင်း၊ ထမင်းနှင့်","Slow-cooked pork belly with rice","오래 익힌 삼겹 커리와 밥",18000,5,true,"",false,""],
      ["m7","drink","လက်ဖက်ရည်","Burmese Milk Tea","미얀마 밀크티","ချိုဆိမ့် လက်ဖက်ရည်","Sweet and creamy","달콤하고 부드러운",4500,30,true,"",false,""]
    ]);
  menu.getRange("K2:K").insertCheckboxes();
  menu.getRange("M2:M").insertCheckboxes();

  const tables = make("Tables", ["table","open"], Array.from({length: 12}, (_, i) => [i + 1, true]));
  tables.getRange("B2:B").insertCheckboxes();

  const orders = make("Orders", ["time","order_id","table","items","total","note","status","slip","confirmed","type","to_pay"], []);
  orders.getRange("I2:I1000").insertCheckboxes();

  make("Reservations", ["time","name","phone","date","time_slot","guests","note"], []);
}

/* ---------- helpers ---------- */
const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const sheet = n => SpreadsheetApp.getActive().getSheetByName(n);
const rows = n => { const v = sheet(n).getDataRange().getValues(); const h = v.shift(); return { h, v }; };
const ownerMail = () => OWNER_EMAIL || Session.getEffectiveUser().getEmail();
const bool = x => x === true || String(x).toUpperCase() === "TRUE" || x === 1;

function readMenu() {
  const { h, v } = rows("Menu");
  const c = k => h.indexOf(k);
  return v.filter(r => r[c("id")] !== "").map(r => ({
    id: String(r[c("id")]), cat: r[c("category")] || "main",
    name: { my: r[c("name_my")], en: r[c("name_en")] || r[c("name_my")], ko: r[c("name_ko")] || r[c("name_en")] },
    desc: { my: r[c("desc_my")], en: r[c("desc_en")], ko: r[c("desc_ko")] },
    price: Number(r[c("price")]) || 0,
    stock: r[c("stock")] === "" ? "" : Number(r[c("stock")]),
    available: bool(r[c("available")]),
    img: imgOf(r[c("image")]), sig: bool(r[c("signature")]), tag: r[c("tag")] || ""
  }));
}
/* image column: Sheet ထဲ ပုံထည့်ထားတာ (Insert → Image → Image in cell)၊ Drive link၊ ဒါမှမဟုတ် ပုံ URL — ဘယ်ဟာမဆို ရ */
function imgOf(v) {
  if (!v) return "";
  if (typeof v === "object" && v.getContentUrl) { try { return v.getContentUrl() || v.getUrl() || ""; } catch (e) { return ""; } }
  const s = String(v).trim();
  const m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]+)/);
  if (m) return "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w800";
  return s;
}
function readTables() {
  const { v } = rows("Tables");
  return v.filter(r => r[0] !== "").map(r => ({ no: Number(r[0]), open: bool(r[1]) }));
}

/* ---------- GET: menu / status ---------- */
function doGet(e) {
  const a = (e.parameter.action || "menu");
  if (a === "status") {
    const { h, v } = rows("Orders");
    const r = v.find(x => String(x[h.indexOf("order_id")]) === String(e.parameter.id));
    if (!r) return json({ ok: false });
    return json({ ok: true, status: r[h.indexOf("status")], confirmed: bool(r[h.indexOf("confirmed")]) });
  }
  if (a === "visits") return json(visitStats());
  if (a === "reviews") return json({ ok: true, reviews: readReviews() });
  return json({ ok: true, menu: readMenu(), tables: readTables(), settings: readSettings(), gallery: readGallery() });
}

/* ---------- POST: order / slip / reserve ---------- */
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (d.action === "order") return json(placeOrder(d));
    if (d.action === "slip") return json(saveSlip(d));
    if (d.action === "reserve") return json(reserve(d));
    if (d.action === "reserveAdd") return json(reserveAdd(d));
    if (d.action === "review") return json(addReview(d));
    if (d.action === "visit") return json(addVisit(d));
    return json({ ok: false, error: "unknown action" });
  } finally { lock.releaseLock(); }
}

function placeOrder(d) {
  const type = d.type || "dine";                       // dine = ဆိုင်ထဲစား, take = ပါဆယ်, book = ခုံကြိုယူ
  d.items = d.items || [];
  if (type !== "take") {
    const t = readTables().find(x => x.no === Number(d.table));
    if (!t || !t.open) return { ok: false, error: "table closed" };
  }
  if (!d.items.length && type !== "book") return { ok: false, error: "empty" };

  const sh = sheet("Menu");
  const { h, v } = rows("Menu");
  const ci = h.indexOf("id"), cs = h.indexOf("stock"), ca = h.indexOf("available");
  for (const it of d.items) {
    const r = v.find(x => String(x[ci]) === it.id);
    if (!r || !bool(r[ca])) return { ok: false, error: "soldout", id: it.id };
    if (r[cs] !== "" && Number(r[cs]) < it.qty) return { ok: false, error: "soldout", id: it.id };
  }
  // ပွဲရေ နုတ်ခြင်း — 0 ရောက်ရင် website မှာ "ကုန်သွားပါပြီ" အလိုအလျောက်ပြ
  for (const it of d.items) {
    const i = v.findIndex(x => String(x[ci]) === it.id);
    if (v[i][cs] !== "") sh.getRange(i + 2, cs + 1).setValue(Number(v[i][cs]) - it.qty);
  }
  const id = "SM" + Utilities.formatDate(new Date(), "Asia/Seoul", "MMddHHmmss");
  const typeTx = { dine: "🍽 ဆိုင်ထဲစား", take: "🛍 ပါဆယ်", book: "📅 ခုံကြိုယူ" }[type];
  const text = d.items.length ? d.items.map(i => `${i.name} x${i.qty}`).join("\n") : "(ခုံသာ — ဟင်းမမှာ)";
  const who = [d.name, d.phone ? "📞 " + d.phone : "", d.when ? "လာမည်: " + String(d.when).replace("T", " ") : ""].filter(Boolean).join(" · ");
  const note = [who, d.note || ""].filter(Boolean).join("\n");
  const tableTx = type === "take" ? "🛍 ပါဆယ်" : d.table;
  const o = sheet("Orders");
  if (o.getRange(1, 10).getValue() !== "type") o.getRange(1, 10, 1, 2).setValues([["type", "to_pay"]]).setFontWeight("bold").setBackground("#c8a165");
  // The confirmed column already holds checkboxes (FALSE) far down, so
  // appendRow would add the order below row 1000. Use the first row whose
  // order_id is empty instead.
  const r = firstEmptyRow(o, 2);
  o.getRange(r, 1, 1, 11).setValues([[new Date(), id, tableTx, text, d.total, note, "new", "", false, typeTx, d.due || d.total]]);
  o.getRange(r, 9).insertCheckboxes();
  o.getRange(r, 1, 1, 11).setBackground("#fff4d6");
  // ခုံကြိုယူရင် ခုံကို အလိုအလျောက်ပိတ် (website မှာ ခုံလွတ် အရေအတွက် လျော့) — ပြန်လွတ်ရင် Tables မှာ open ✓ ပြန်ခြစ်ပါ
  if (type === "book") {
    const tv = sheet("Tables").getRange(2, 1, Math.max(sheet("Tables").getLastRow() - 1, 1), 1).getValues();
    const ti = tv.findIndex(x => Number(x[0]) === Number(d.table));
    if (ti >= 0) sheet("Tables").getRange(ti + 2, 2).setValue(false);
  }
  MailApp.sendEmail(ownerMail(), `🍜 ${typeTx} ${id} — ${tableTx}`, `${text}\n\nစုစုပေါင်း: ${d.total}\nယခုလွှဲရမည်: ${d.due || d.total}\n${note}`);
  return { ok: true, orderId: id };
}

function saveSlip(d) {
  const { h, v } = rows("Orders");
  const i = v.findIndex(x => String(x[h.indexOf("order_id")]) === String(d.orderId));
  if (i < 0) return { ok: false, error: "order not found" };
  const it = DriveApp.getFoldersByName(SLIP_FOLDER);
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder(SLIP_FOLDER);
  const blob = Utilities.newBlob(Utilities.base64Decode(d.image.split(",")[1]), "image/jpeg", d.orderId + ".jpg");
  const file = folder.createFile(blob);
  const o = sheet("Orders"), row = i + 2;
  o.getRange(row, h.indexOf("status") + 1).setValue("💰 slip received");
  const slipCell = o.getRange(row, h.indexOf("slip") + 1);
  try {
    // ပြေစာပုံကို ဇယားထဲမှာ တိုက်ရိုက်ပြ
    slipCell.setValue(SpreadsheetApp.newCellImage().setSourceUrl(d.image).setAltTextTitle(d.orderId).build());
    SpreadsheetApp.flush();
  } catch (err) {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    slipCell.setFormula('=IMAGE("https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w400")');
  }
  slipCell.setNote("ပုံအကြီး: " + file.getUrl());
  o.setColumnWidth(h.indexOf("slip") + 1, 160);
  o.setRowHeight(row, 160);
  o.getRange(row, 1, 1, Math.max(h.length, 11)).setBackground("#ffd6d6");   // ပြေစာဝင် = အနီရောင် highlight (alert)
  MailApp.sendEmail(ownerMail(), `💰 ငွေလွှဲပြေစာ ဝင်လာပါပြီ — ${d.orderId}`,
    `Order ${d.orderId} (${v[i][h.indexOf("table")]}) အတွက် ပြေစာ ရောက်ပါပြီ။\n${file.getUrl()}\n\nစစ်ပြီးရင် Orders sheet မှာ "confirmed" ကို ✓ ခြစ်ပါ။ ဝယ်သူဆီ "လက်ခံရရှိပါပြီ" ပေါ်သွားပါမယ်။`,
    { attachments: [blob] });
  return { ok: true };
}

/* confirmed ✓ ခြစ်ရင် အစိမ်းရောင် ပြောင်း (Installable trigger မလိုပါ) */
function onEdit(e) {
  const sh = e.range.getSheet();
  if (sh.getName() !== "Orders" || e.range.getColumn() !== 9 || e.range.getRow() < 2) return;
  const on = e.range.getValue() === true;
  sh.getRange(e.range.getRow(), 7).setValue(on ? "✅ confirmed" : "💰 slip received");
  sh.getRange(e.range.getRow(), 1, 1, 11).setBackground(on ? "#d9f2dd" : "#ffd6d6");
}


/** First row (after the header) whose given column is empty. */
function firstEmptyRow(sh, col) {
  const vals = sh.getRange(2, col, Math.max(sh.getMaxRows() - 1, 1), 1).getValues();
  for (let i = 0; i < vals.length; i++) if (vals[i][0] === "" || vals[i][0] === null) return i + 2;
  return sh.getMaxRows() + 1;
}

/**
 * One-time fix: orders that were written below row 1000 are moved up
 * to the top of the Orders sheet. Run it once from the Apps Script editor.
 */
function fixOrders() {
  const o = sheet("Orders");
  const last = o.getLastRow();
  if (last < 2) return;
  const rng = o.getRange(2, 1, last - 1, 11);
  const vals = rng.getValues();
  const rows = vals.filter(r => r[1] !== "" && r[1] !== null);   // rows with an order_id
  const formulas = rng.getFormulas().filter((f, i) => vals[i][1] !== "" && vals[i][1] !== null);
  rng.clearContent().setBackground(null);
  rows.forEach((r, i) => {
    const row = 2 + i;
    o.getRange(row, 1, 1, 11).setValues([r]);
    if (formulas[i][7]) o.getRange(row, 8).setFormula(formulas[i][7]);
    o.getRange(row, 1, 1, 11).setBackground(r[8] === true ? "#d9f2dd" : "#fff4d6");
  });
  o.getRange(2, 9, Math.max(rows.length, 1), 1).insertCheckboxes();
  rows.forEach((r, i) => o.getRange(2 + i, 9).setValue(r[8] === true));
  SpreadsheetApp.getActive().toast(rows.length + " orders moved to the top");
}


/* ================= Settings (ဆိုင်ရှင် စိတ်ကြိုက်ပြင်ရန်) =================
 * Settings tab ထဲက စာတွေကို ပြင်လိုက်တာနဲ့ website မှာ စက္ကန့် ၁၅ အတွင်း ပြောင်းပါမယ်။
 * key ကော်လံကို မပြင်ပါနဲ့။ my / en / ko ကော်လံတွေကိုပဲ ပြင်ပါ။ ဘာသာတစ်ခုတည်း ဖြည့်ရင် ကျန်ဘာသာမှာလည်း အဲဒါပဲ ပြပါမယ်။
 * Tab မရှိသေးရင် website က ပထမဆုံးဖွင့်တဲ့အခါ အလိုလို ဖန်တီးပေးပါမယ်။
 */
const SETTINGS_ROWS = [
  ["brand", "ရွှေမြန်မာ", "", "", "ဆိုင်နာမည် (website ထိပ်ဆုံး logo)"],
  ["brandEn", "SHWE MYANMAR", "", "", "ဆိုင်နာမည် အင်္ဂလိပ်လို (logo အောက်က စာလုံးသေး)"],
  ["notice", "", "", "", "ကြေညာချက် — ဖြည့်ရင် website ထိပ်မှာ ရွှေရောင်ဘားနဲ့ ပြမယ် (ဥပမာ: ဒီနေ့ ၂၀% လျှော့စျေး)။ အလွတ်ထားရင် မပြ"],
  ["heroTitle", "မြန်မာ့အရသာ<br>ရွှေရောင်ပွဲတော်", "The Golden Feast<br>of Myanmar", "미얀마의<br>황금빛 만찬", "ပထမစာမျက်နှာ ခေါင်းစဉ်ကြီး (<br> = စာကြောင်းခွဲ)"],
  ["heroSub", "ရန်ကုန် <i>|</i> မန္တလေး <i>|</i> ရှမ်း <i>|</i> ရခိုင် <i>|</i> မွန် <i>|</i> ကချင်", "Yangon <i>|</i> Mandalay <i>|</i> Shan <i>|</i> Rakhine <i>|</i> Mon <i>|</i> Kachin", "양곤 <i>|</i> 만달레이 <i>|</i> 샨 <i>|</i> 라카인 <i>|</i> 몬 <i>|</i> 카친", "ခေါင်းစဉ်အောက်က စာကြောင်း"],
  ["journeyDesc", "", "", "", "ဆိုင်အကြောင်း ရှင်းလင်းချက် (အလွတ်ထားရင် နမူနာစာ ပြ)"],
  ["phone", "+82 00-0000-0000", "", "", "ဆိုင်ဖုန်းနံပါတ်"],
  ["address", "ရွှေမြန်မာ, [ဆိုင်လိပ်စာ]", "Shwe Myanmar, [Address]", "쉐 미얀마, [주소]", "ဆိုင်လိပ်စာ"],
  ["mapUrl", "https://maps.google.com/", "", "", "Google Maps link"],
  ["resHours", "နေ့စဉ် 11:30 – 22:00", "Daily 11:30 – 22:00", "매일 11:30 – 22:00", "ဖွင့်ချိန် (အတိုချုပ်)"],
  ["hours1", "11:30 – 15:00", "", "", "နေ့လယ်စာ အချိန်"],
  ["hours2", "17:30 – 22:00", "", "", "ညစာ (တနင်္ဂနွေ–ကြာသပတေး)"],
  ["hours3", "17:30 – 23:30", "", "", "ညစာ (သောကြာ–စနေ)"],
  ["payLabel1", "KBZPay / WavePay", "", "", "ငွေလွှဲ app နာမည်"],
  ["payNo1", "09-000-000-000", "", "", "ငွေလွှဲ ဖုန်းနံပါတ်"],
  ["bank", "KBZ Bank", "", "", "ဘဏ်နာမည်"],
  ["payNo2", "000-0000-0000-00", "", "", "ဘဏ်အကောင့်နံပါတ်"],
  ["payName", "Shwe Myanmar", "", "", "အကောင့်ပိုင်ရှင် နာမည်"],
  ["instagram", "https://instagram.com/", "", "", "Instagram link"],
  ["facebook", "https://facebook.com/", "", "", "Facebook link"],
  ["kakao", "https://pf.kakao.com/", "", "", "KakaoTalk link"]
];
function setupSettings() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName("Settings");
  if (sh) return sh;
  sh = ss.insertSheet("Settings", 0);
  sh.getRange(1, 1, 1, 5).setValues([["key", "my (မြန်မာ)", "en (English)", "ko (한국어)", "ရှင်းလင်းချက်"]]).setFontWeight("bold").setBackground("#c8a165");
  sh.getRange(2, 1, SETTINGS_ROWS.length, 5).setValues(SETTINGS_ROWS);
  sh.getRange(2, 1, SETTINGS_ROWS.length, 1).setFontColor("#888888");
  sh.getRange(2, 5, SETTINGS_ROWS.length, 1).setFontColor("#888888").setFontStyle("italic");
  sh.setColumnWidths(2, 3, 260); sh.setColumnWidth(5, 420); sh.setFrozenRows(1);
  return sh;
}
function readSettings() {
  const sh = SpreadsheetApp.getActive().getSheetByName("Settings") || setupSettings();
  const v = sh.getDataRange().getValues(); v.shift();
  const out = {};
  v.forEach(r => { if (r[0] !== "") out[String(r[0])] = { my: String(r[1] ?? ""), en: String(r[2] ?? ""), ko: String(r[3] ?? "") }; });
  return out;
}

/* ================= Gallery (website ဓာတ်ပုံပြခန်း) =================
 * image ကော်လံမှာ ပုံထည့်ပါ: Insert → Image → Image in cell၊ ဒါမှမဟုတ် Drive link / ပုံ URL။
 * ပုံ ၆ ပုံအထိ website ရဲ့ ဓာတ်ပုံပြခန်းမှာ ပြပါမယ်။ အလွတ်ထားရင် နမူနာပုံတွေ ပြပါမယ်။
 */
function setupGallery() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName("Gallery");
  if (sh) return sh;
  sh = ss.insertSheet("Gallery");
  sh.getRange(1, 1, 1, 2).setValues([["image", "caption"]]).setFontWeight("bold").setBackground("#c8a165");
  sh.setColumnWidth(1, 220); sh.setColumnWidth(2, 260); sh.setFrozenRows(1);
  return sh;
}
function readGallery() {
  const sh = SpreadsheetApp.getActive().getSheetByName("Gallery") || setupGallery();
  const v = sh.getDataRange().getValues(); v.shift();
  return v.map(r => ({ img: imgOf(r[0]), cap: String(r[1] || "") })).filter(x => x.img).slice(0, 6);
}


/* ================= ခုံ Booking =================
 * ခုံ ၁ ခုံ သို့မဟုတ် အများ (ဥပမာ "7,8") ရွေးလို့ရ။ ယူလိုက်တဲ့ခုံကို Tables မှာ အလိုလိုပိတ်ပါတယ်
 * (website မှာ ထပ်နှိပ်လို့မရ)။ ဧည့်သည် ပြန်သွားပြီး ခုံလွတ်ရင် Tables ရဲ့ open ✓ ကို ပြန်ခြစ်ပါ။
 */
function parseTables(x) { return String(x || "").split(",").map(Number).filter(n => n > 0); }
function closeTables(list) {
  const ts = sheet("Tables"), tv = ts.getRange(2, 1, Math.max(ts.getLastRow() - 1, 1), 2).getValues();
  for (const n of list) { const i = tv.findIndex(x => Number(x[0]) === n); if (i >= 0) ts.getRange(i + 2, 2).setValue(false); }
}
function allOpen(list) { const t = readTables(); return list.every(n => { const r = t.find(x => x.no === n); return r && r.open; }); }
function resSheet() {
  const rs = sheet("Reservations");
  if (rs.getRange(1, 8).getValue() !== "table" || rs.getRange(1, 9).getValue() !== "res_id")
    rs.getRange(1, 8, 1, 2).setValues([["table", "res_id"]]).setFontWeight("bold").setBackground("#c8a165");
  return rs;
}
function reserve(d) {
  const list = parseTables(d.table);
  if (list.length && !allOpen(list)) return { ok: false, error: "table closed" };
  const id = "R" + Utilities.formatDate(new Date(), "Asia/Seoul", "MMddHHmmss");
  const rs = resSheet();
  rs.getRange(firstEmptyRow(rs, 1), 1, 1, 9).setValues([[new Date(), d.name, "'" + d.phone, d.date, d.time, d.guests, d.note || "", list.join(", "), id]]);
  if (list.length) closeTables(list);
  MailApp.sendEmail(ownerMail(), "📅 ကြိုတင်မှာယူမှုအသစ် - " + d.name,
    `${d.name} (${d.phone})\n${d.date} ${d.time} · ${d.guests} ယောက် · ခုံ ${list.join(", ") || "ဆိုင်က ရွေးပေး"}\n${d.note || ""}\nBooking: ${id}`);
  return { ok: true, id };
}
function reserveAdd(d) {
  const list = parseTables(d.tables);
  if (!list.length) return { ok: false, error: "empty" };
  if (!allOpen(list)) return { ok: false, error: "table closed" };
  const rs = resSheet(), v = rs.getDataRange().getValues();
  const i = v.findIndex((r, k) => k > 0 && String(r[8]) === String(d.id));
  if (i < 0) return { ok: false, error: "booking not found" };
  const now = parseTables(String(v[i][7]).replace(/\s/g, ""));
  const all = [...new Set(now.concat(list))].sort((a, b) => a - b);
  rs.getRange(i + 1, 8).setValue(all.join(", "));
  rs.getRange(i + 1, 1, 1, 9).setBackground("#fff4d6");
  closeTables(list);
  MailApp.sendEmail(ownerMail(), `📅 ခုံထပ်ယူ - ${v[i][1]} (${d.id})`, `${v[i][1]} က ခုံ ${list.join(", ")} ကို ထပ်ယူပါတယ်။\nစုစုပေါင်း ခုံ: ${all.join(", ")}\n${v[i][3]} ${v[i][4]}`);
  return { ok: true, tables: all };
}

/* ---------- Customer memories & feedback ----------
   Reviews tab: time | name | rating | message | show
   "show" ကို ✓ ဖြုတ်လိုက်ရင် website မှာ မပြတော့ပါ (မသင့်တော်တဲ့ စာတွေ ဖျောက်ဖို့)။ */
function setupReviews() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName("Reviews");
  if (sh) return sh;
  sh = ss.insertSheet("Reviews");
  sh.getRange(1, 1, 1, 5).setValues([["time", "name", "rating", "message", "show"]]).setFontWeight("bold").setBackground("#c9a86a");
  sh.setColumnWidth(1, 150); sh.setColumnWidth(2, 140); sh.setColumnWidth(4, 420); sh.setFrozenRows(1);
  return sh;
}
function addReview(d) {
  const sh = SpreadsheetApp.getActive().getSheetByName("Reviews") || setupReviews();
  const name = String(d.name || "").trim().slice(0, 60);
  const msg = String(d.msg || "").trim().slice(0, 500);
  if (!name || !msg) return { ok: false, error: "empty" };
  const rating = Math.max(0, Math.min(5, Math.round(Number(d.rating) || 0)));
  const clean = x => /^[=+\-@]/.test(x) ? "'" + x : x;   // formula injection ကာကွယ်
  const r = firstEmptyRow(sh, 1);
  sh.getRange(r, 1, 1, 5).setValues([[new Date(), clean(name), rating, clean(msg), true]]);
  sh.getRange(r, 5).insertCheckboxes().setValue(true);
  return { ok: true };
}
function readReviews() {
  const sh = SpreadsheetApp.getActive().getSheetByName("Reviews");
  if (!sh) return [];
  const v = sh.getDataRange().getValues(); v.shift();
  return v.filter(r => r[1] && r[3] && r[4] !== false)
    .map(r => ({ time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]), name: String(r[1]).replace(/^'/, ""), rating: Number(r[2]) || 0, msg: String(r[3]).replace(/^'/, "") }))
    .reverse().slice(0, 60);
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
