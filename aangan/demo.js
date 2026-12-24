// Aangan Desk demo: the guest chat, the page's own booking rules and the hotel desk. Everything a visitor does stays in this browser.
import { ROOMS, FACTS, SET, AHEAD, WD, MON, BM, day, iso, nepal, isDate, bs, neNum, enNum, money, nice, sampleHeld } from "./hotel.mjs";

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const btn = (text, fn, cls = "") => el("button", { type: "button", textContent: text, className: cls, onclick: fn });
const room = id => ROOMS.find(r => r.id === id);
const rid = n => Array.from({ length: n }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.random() * 31 | 0]).join("");
const wide = matchMedia("(min-width:1000px)");

// ---------- words on the cards, in the guest's language ----------
const W = {
  en: { quote: "Finish your booking", booked: "Booking confirmed", off: "Booking cancelled", room: "Room", in: "Check-in", out: "Check-out", day: "Day", guests: "Guests", name: "Full name", phone: "Phone", note: "Note", ref: "Booking number", total: "Total", pay: "Pay at the hotel. Bring an original ID for each adult.", go: "Confirm booking", change: "Change", night: n => n + (n > 1 ? " nights" : " night"), per: "a night", day7: "10 AM to 5 PM", day9: "10 AM to 7 PM", stop: "Stop", desk: "From the hotel desk", nocard: "Choose a room first, then you can confirm it.", sent: "Sent to the hotel desk. The answer will show up here.", see: "See it at the hotel desk", pick: "Choose", left: n => n + " left", none: "Full", people: n => "Up to " + n + " people", fake: "It's a demo, so use a made-up name and number.",
    err: { room: "That room type doesn't exist here.", date: "Please check the dates.", past: "That date has already passed.", far: `Bookings open ${AHEAD} days ahead.`, long: "For more than 14 nights, please ask the desk.", many: "That is too many people for this room.", noday: "This room isn't sold as a day room.", late: "Less than 4 hours of that slot are left today.", full: "That room is not free for those dates.", who: "Please give a full name.", tel: "Please check the phone number." }, near: "Next free date:", other: "Free on your dates:" },
  ne: { quote: "बुकिङ पूरा गर्नुहोस्", booked: "बुकिङ पक्का भयो", off: "बुकिङ रद्द भयो", room: "कोठा", in: "चेक-इन", out: "चेक-आउट", day: "दिन", guests: "पाहुना", name: "पूरा नाम", phone: "फोन", note: "टिपोट", ref: "बुकिङ नम्बर", total: "जम्मा", pay: "पैसा होटलमै तिर्नुहोस्। हरेक वयस्कको सक्कल परिचयपत्र ल्याउनुहोला।", go: "बुकिङ पक्का गर्नुहोस्", change: "बदल्नुहोस्", night: n => neNum(n) + " रात", per: "प्रति रात", day7: "बिहान १० देखि साँझ ५ बजे", day9: "बिहान १० देखि साँझ ७ बजे", stop: "रोक्नुहोस्", desk: "होटलको डेस्कबाट", nocard: "पहिले कोठा छान्नुहोस्, अनि पक्का गर्न मिल्छ।", sent: "होटलको डेस्कमा पठाइयो। जवाफ यहीँ आउँछ।", see: "होटलको डेस्कमा हेर्नुहोस्", pick: "छान्नुहोस्", left: n => neNum(n) + " वटा खाली", none: "भरियो", people: n => neNum(n) + " जनासम्म", fake: "यो डेमो हो, नक्कली नाम र नम्बर राख्नुहोला।",
    err: { room: "त्यस्तो कोठा यहाँ छैन।", date: "मिति एकपटक जाँच्नुहोला।", past: "त्यो मिति गइसक्यो।", far: `बुकिङ ${neNum(AHEAD)} दिन अगाडिसम्म मात्र खुल्छ।`, long: "१४ रातभन्दा बढीको लागि डेस्कमा सोध्नुहोला।", many: "यो कोठामा यति धेरै जना मिल्दैन।", noday: "यो कोठा दिनको लागि दिइँदैन।", late: "आज त्यो समयको ४ घण्टाभन्दा कम बाँकी छ।", full: "त्यो मितिमा यो कोठा खाली छैन।", who: "पूरा नाम लेख्नुहोला।", tel: "फोन नम्बर जाँच्नुहोला।" }, near: "अर्को खाली मिति:", other: "तपाईंको मितिमा खाली:" },
  rom: { quote: "Booking pura garnuhos", booked: "Booking pakka bhayo", off: "Booking cancel bhayo", room: "Kotha", in: "Check-in", out: "Check-out", day: "Din", guests: "Pahuna", name: "Pura naam", phone: "Phone", note: "Note", ref: "Booking number", total: "Jamma", pay: "Paisa hotel mai tirnuhos. Harek adult ko original ID lyaunuhola.", go: "Booking pakka garnuhos", change: "Change garnuhos", night: n => n + " raat", per: "prati raat", day7: "10 AM dekhi 5 PM", day9: "10 AM dekhi 7 PM", stop: "Roknuhos", desk: "Hotel desk bata", nocard: "Pahile kotha channuhos, ani confirm garna milcha.", sent: "Hotel desk ma pathaiyo. Jawaf yahi aaucha.", see: "Hotel desk ma hernuhos", pick: "Channuhos", left: n => n + " ota khali", none: "Bhariyo", people: n => n + " jana samma", fake: "Yo demo ho, nakkali naam ra number rakhnuhola.",
    err: { room: "Tyasto kotha yaha chaina.", date: "Miti ek choti check garnuhola.", past: "Tyo miti gaisakyo.", far: `Booking ${AHEAD} din agadi samma matra khulcha.`, long: "14 raat bhanda badhi lai desk ma sodhnuhola.", many: "Yo kotha ma yati dherai jana mildaina.", noday: "Yo kotha din ko lagi didainau.", late: "Aaja tyo slot ko 4 ghanta bhanda kam baki cha.", full: "Tyo miti ma yo kotha khali chaina.", who: "Pura naam lekhnuhola.", tel: "Phone number check garnuhola." }, near: "Arko khali miti:", other: "Tapaiko miti ma khali:" },
};
const rname = (r, l) => l === "ne" ? r.ne : r.en;
const TAGS = { std: ["2 single beds", "Fan", "Garden side"], dlx: ["Double bed", "AC", "Balcony"], lake: ["2 double beds", "AC", "Lake view"] };
const guess = t => /[\u0900-\u097f]/.test(t) ? "ne" : /\b(cha|chha|xa|chaina|kati|hajur|kotha|lai|huncha|hunxa|bholi|parsi|aaja|chaiyo|chahiyo|paincha|painxa|milcha|garna|garnu|ko|ho|jana|raat)\b/i.test(t) ? "rom" : "en";

// ---------- saving, in this browser only ----------
const COLS = ["bookings", "questions", "held"];
const ls = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const S = Object.assign({ bookings: {}, questions: {}, held: {} }, ls.get("aangan.data"));
function put(col, id, data) { S[col] = { ...S[col] }; if (data) S[col][id] = data; else delete S[col][id]; ls.set("aangan.data", S); changed(); }
addEventListener("storage", e => { if (e.key === "aangan.data" && e.newValue) { Object.assign(S, JSON.parse(e.newValue)); changed(); } });

// ---------- the hotel's rules, checked by the page and never by the AI ----------
const live = () => Object.values(S.bookings).filter(b => b.status !== "cancelled");
const heldOf = (r, s) => S.held[s + "_" + r.id]?.n ?? sampleHeld(r, s);
const nightsOf = b => b.type === "night" ? Array.from({ length: Math.max(0, day(b.out) - day(b.in)) }, (_, i) => iso(day(b.in) + i)) : [b.in];
const takenOf = (r, s) => live().reduce((n, b) => n + (b.room === r.id && nightsOf(b).includes(s) ? b.rooms : 0), 0);
const free = (r, s) => Math.max(0, r.left - heldOf(r, s) - takenOf(r, s));
const changedDays = () => { const o = {}; for (const k of Object.keys(S.held)) { const [s, id] = k.split("_"); o[k] = free(room(id), s); } for (const b of live()) for (const s of nightsOf(b)) o[s + "_" + b.room] = free(room(b.room), s); return o; };
function check(x) {
  const b = { type: ["night", "day7", "day9"].includes(x.type) ? x.type : "night", room: String(x.room ?? ""), rooms: Math.max(1, Math.min(20, parseInt(x.rooms) || 1)), guests: Math.max(1, parseInt(x.guests) || 1), in: String(x.in ?? ""), out: String(x.out ?? ""), name: String(x.name ?? "").trim().slice(0, 80), phone: String(x.phone ?? "").slice(0, 24), note: String(x.note ?? "").trim().slice(0, 200) };
  const r = room(b.room), now = nepal(), t = day(now.date), bad = (e, more = {}) => ({ b, err: e, ...more });
  if (!r) return bad("room");
  if (b.type !== "night") b.out = b.in; else if (!b.out && isDate(b.in)) b.out = iso(day(b.in) + 1);
  if (!isDate(b.in) || !isDate(b.out)) return bad("date");
  if (day(b.in) < t) return bad("past");
  const n = b.type === "night" ? day(b.out) - day(b.in) : 1;
  if (n < 1) return bad("date"); if (n > 14) return bad("long");
  if (day(b.in) + n - 1 > t + AHEAD) return bad("far");
  if (b.type !== "night" && !r[b.type]) return bad("noday");
  if (b.type !== "night" && day(b.in) === t && now.min > (b.type === "day7" ? 13 : 15) * 60) return bad("late");
  if (b.guests > r.max * b.rooms) return bad("many");
  const fits = (q, from) => Array.from({ length: n }, (_, i) => iso(from + i)).every(s => free(q, s) >= b.rooms);
  if (!fits(r, day(b.in))) {
    let near = ""; for (let i = day(b.in) + 1; i + n - 1 <= t + AHEAD; i++) if (fits(r, i)) { near = iso(i); break; }
    return bad("full", { near, other: ROOMS.filter(q => q !== r && fits(q, day(b.in)) && b.guests <= q.max * b.rooms && (b.type === "night" || q[b.type])) });
  }
  b.nights = n; b.total = (b.type === "night" ? r.night * n : r[b.type]) * b.rooms;
  return { b };
}
const tel = p => enNum(p).replace(/[^\d+]/g, "");
const telOk = p => /^(\+?977)?9\d{9}$/.test(p) || (/^\+\d{8,15}$/.test(p) && !/^\+977/.test(p)) || /^0\d{7,10}$/.test(p);
const errText = (c, l) => W[l].err[c.err] + (c.near ? " " + W[l].near + " " + nice(c.near, l) + "." : "") + (c.other?.length ? " " + W[l].other + " " + c.other.map(r => rname(r, l)).join(", ") + "." : "");

// ---------- the chat ----------
const blank = () => ({ id: rid(8), log: [], lang: "en", quick: [], draft: "", seen: [] });
let C = ls.get("aangan.chat") ?? blank(), busy = null, form = null, off = false;
const save = () => ls.set("aangan.chat", C);
const add = item => { item.at ??= Date.now(); C.log.push(item); save(); drawLog(); return item; };
const factsOf = b => `${b.type}, ${b.rooms} x ${b.room}, ${b.in}${b.type === "night" ? " to " + b.out : ""}, ${b.guests} guests, total Rs ${b.total}`;
// What the AI is sent. Names and phone numbers from the card are left out.
const turns = () => C.log.slice(-24).map(i => i.k === "me" ? { role: "user", text: i.t.replace(/^\s*\[page\]/i, "") || "?" } : i.k === "ai" ? { role: "model", text: i.raw || i.t }
  : i.k === "card" ? (i.st === "old" ? null : { role: "user", text: `[page] ${i.st === "booked" ? "Booked and confirmed, number " + i.ref : "Card shown, waiting for the guest to fill in name and phone and press the button"}: ${factsOf(i.b)}` })
  : i.k === "desk" ? { role: "user", text: `[page] The hotel staff answered in the chat. Question: ${i.q} Answer: ${i.t}` }
  : i.say ? { role: "user", text: "[page] " + i.say } : null).filter(Boolean);
const learned = () => Object.values(S.questions).filter(q => q.a && q.learn).map(({ q, a }) => ({ q, a }));

function mode(t, warn) { $("ad-mode").textContent = t; $("ad-dot").classList.toggle("warn", !!warn); }
const LIVE = "AI front desk";
async function askAI(onText, signal) {
  const r = await fetch("/api/hotel", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: turns(), left: changedDays(), learned: learned() }), signal });
  if (!r.ok) throw Object.assign(new Error("no AI"), { code: r.status });
  const rd = r.body.getReader(), dec = new TextDecoder(); let t = "";
  for (;;) { const { done, value } = await rd.read(); t += done ? dec.decode() : dec.decode(value, { stream: true }); if (done) break; onText(t); }
  if (!t.trim()) throw new Error("empty");
  return t;
}
async function send(text) {
  text = text.trim(); if (!text || busy) return;
  form = null; C.lang = /^[\d\s+,.:/-]*$/.test(text) ? C.lang : guess(text); C.draft = ""; C.quick = []; $("ad-msg").value = "";
  busy = new AbortController(); const mine = busy; add({ k: "me", t: text.slice(0, 600) }); drawChips();
  let shown = ""; const wait = drawWait();
  try {
    if (off) { await new Promise(r => setTimeout(r, 350)); setAnswer(text); return; }
    const raw = await askAI(t => { shown = t.split("@@")[0].replace(/@\s*$/, "").trim(); if (shown) wait(shown); }, mine.signal);
    if (mine.signal.aborted) return;
    mode(LIVE); act(raw);
  } catch (e) {
    if (mine.signal.aborted) { if (shown && C.log.at(-1)?.t === text.slice(0, 600)) add({ k: "ai", t: shown }); return; }
    if (e.code === 503 || e.code === 404 || e.code === 405) off = true;
    mode(off ? "Set answers only, the AI isn't on here" : "The AI is busy, so this is a set answer", true);
    setAnswer(text);
  } finally { if (busy === mine) busy = null; drawLog(); drawChips(); }
}
// Any rupee amount the AI writes must be one the hotel lists, on a card, or typed by the guest.
function oddPrice(t) {
  const ok = new Set((JSON.stringify(ROOMS) + FACTS.join() + JSON.stringify(learned()) + C.log.map(i => i.k === "me" ? i.t : i.b ? " " + i.b.total : "").join(" ")).replace(/(\d),(?=\d)/g, "$1").match(/\d+/g));
  return [...enNum(t).replace(/(\d),(?=\d)/g, "$1").matchAll(/(?:Rs\.?|NPR|रु\.?|रू\.?)\s*(\d{3,})/gi)].some(m => !ok.has(m[1]));
}
function act(raw) {
  const at = raw.lastIndexOf("@@"); let a = {}, t = (at < 0 ? raw : raw.slice(0, at)).trim();
  if (at >= 0) try { a = JSON.parse(raw.slice(raw.indexOf("{", at), raw.lastIndexOf("}") + 1)); } catch {}
  if (W[a.lang]) C.lang = a.lang;
  C.quick = (Array.isArray(a.quick) ? a.quick : []).filter(q => typeof q === "string" && q.trim()).slice(0, 3).map(q => q.trim().slice(0, 40));
  if (t) add({ k: "ai", t, raw });
  if (t && oddPrice(t)) add({ k: "note", t: { en: "Please go by the prices on the cards. The one in that message isn't on the hotel's list.", ne: "कार्डमा भएको मूल्य मात्र मान्नुहोला। माथिको मूल्य होटलको सूचीमा छैन।", rom: "Card ma bhayeko price matra mannuhola. Mathi ko price hotel ko list ma chaina." }[C.lang], say: "The last price you wrote isn't on the hotel's list. Use only listed prices." });
  if (a.do === "rooms") showRooms(a);
  else if (a.do === "card") offer(a);
  else if (a.do === "confirm") { const c = C.log.findLast(i => i.k === "card" && i.st === "quote"); if (c && !missing(c)) book(c); else if (c) { drawLog(); $("log-name")?.focus(); } else add({ k: "note", t: W[C.lang].nocard, say: "Nothing to confirm: no card has been shown." }); }
  else if (a.do === "ask" && a.q) toDesk(String(a.q));
}
function showRooms(x = {}) {
  const type = ["day7", "day9"].includes(x.type) ? x.type : "night", inn = isDate(x.in) && day(x.in) >= day(nepal().date) && day(x.in) <= day(nepal().date) + AHEAD ? x.in : "";
  const out = inn && isDate(x.out) && day(x.out) > day(inn) && day(x.out) - day(inn) <= 14 ? x.out : "";
  C.log.forEach(i => { if (i.k === "rooms") i.st = "old"; });
  add({ k: "rooms", l: C.lang, x: { type, in: inn, out, guests: Math.max(1, parseInt(x.guests) || 2) }, say: "Rooms with prices and Choose buttons are shown" + (inn ? " for " + inn : "") });
}
function offer(x) {
  const c = check(x), l = C.lang;
  if (c.err) return add({ k: "note", t: errText(c, l), say: "Card refused: " + errText(c, "en") });
  const prev = C.log.findLast(i => i.k === "card" && i.st === "quote");
  C.log.forEach(i => { if (i.k === "rooms" || (i.k === "card" && i.st === "quote")) i.st = "old"; });
  c.b.name ||= prev?.b.name ?? ""; c.b.phone ||= prev?.b.phone ?? "";
  C.quick = []; add({ k: "card", b: c.b, l, st: "quote" });
}
const missing = i => i.b.name.trim().length < 2 ? "who" : !telOk(tel(i.b.phone)) ? "tel" : "";
function book(item) {
  const l = item.l, c = check(item.b);
  if (c.err) { item.st = "old"; return add({ k: "note", t: errText(c, l), say: "Booking refused: " + errText(c, "en") }); }
  const ref = "HK-" + rid(4), b = { ref, ...c.b, name: c.b.name.trim(), phone: tel(c.b.phone), lang: l, status: "new", at: Date.now() };
  Object.assign(item, { ref, st: "booked", at: Date.now(), b: { ...c.b, phone: b.phone } });
  C.log = [...C.log.filter(i => i !== item), item]; C.quick = []; save(); fresh = ref; put("bookings", ref, b); drawLog(); drawChips();
}
function toDesk(q) {
  const last = C.log.findLast(i => i.k === "me");
  put("questions", rid(8), { q: q.slice(0, 200), said: last?.t.slice(0, 300) ?? "", lang: C.lang, chat: C.id, a: "", learn: false, at: Date.now() });
  add({ k: "note", t: W[C.lang].sent, go: true });
}
function setAnswer(text) {
  const l = C.lang === "ne" ? "ne" : "en", hit = SET.find(s => s.k.test(text));
  if (hit) { add({ k: "ai", t: hit[l] }); if (hit.rooms) showRooms({ type: hit.rooms }); }
  else if (off) toDesk(text);
  else add({ k: "note", t: "I couldn't answer that just now. Try again in a minute, or book with the form.", form: true });
}
function hearDesk() { for (const [id, q] of Object.entries(S.questions)) if (q.chat === C.id && q.a && !C.seen.includes(id)) { C.seen.push(id); C.log.push({ k: "desk", t: q.a, q: q.q, at: Date.now() }); save(); } }

// ---------- drawing the chat ----------
const bottom = () => { const L = $("ad-log"), z = L.lastElementChild; L.scrollTop = L.scrollHeight; if (z && z.offsetHeight > L.clientHeight - 20) L.scrollTop = z.offsetTop - 8; };
function drawWait() {
  const b = el("div", { className: "ad-m dots" }, el("i"), el("i"), el("i")), s = btn(W[C.lang].stop, () => busy?.abort(), "lnk");
  b.setAttribute("aria-label", "Writing a reply"); $("ad-log").append(b, s); bottom();
  return t => { b.className = "ad-m"; b.textContent = t; bottom(); };
}
const clock = at => { const d = new Date(at); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };
const bubble = (t, cls, at) => el("div", { className: "ad-m " + cls }, t, at ? el("time", { textContent: clock(at) }) : null);
const WHERE = { std: '<path d="M0 40h96v24H0z" fill="#2c7a5e"/><path d="M12 24h26v18H12zM56 24h26v18H56z" fill="#fff"/><path d="M12 32h26v10H12zM56 32h26v10H56z" fill="#5eead4"/><path d="M10 42h30v5H10zM54 42h30v5H54z" fill="#0b5d55"/><circle cx="48" cy="12" r="7" fill="#f6b21b"/>', dlx: '<path d="M0 44h96v20H0z" fill="#8b5a3c"/><path d="M60 6h28v34H60z" fill="#8fd0dc"/><path d="M74 6v34M60 24h28" stroke="#fff" stroke-width="2"/><path d="M8 22h44v22H8z" fill="#fff"/><path d="M8 32h44v12H8z" fill="#6366f1"/><path d="M6 44h48v6H6z" fill="#3f2a1d"/>', lake: '<path d="M0 0h96v64H0z" fill="#8fd0dc"/><path d="m18 38 22-28 8 8 6-6 24 26z" fill="#fff"/><path d="M0 36c30-10 60-8 96 0v8H0z" fill="#2c7a5e"/><path d="M0 42h96v22H0z" fill="#1a7f8c"/><path d="M34 50c10 5 22 5 32 0l-4 7H38z" fill="#f6b21b"/>' };
const pic = id => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 96 64"); s.setAttribute("aria-hidden", "true"); s.setAttribute("preserveAspectRatio", "xMidYMid slice"); s.innerHTML = '<path d="M0 0h96v64H0z" fill="#e9f5f3"/>' + WHERE[id]; return s; };
function drawRooms(i) {
  const { x, l } = i, w = W[l], box = el("div", { className: "ad-rooms" });
  if (x.in) box.append(el("p", { className: "ad-when", textContent: nice(x.in, l) + (x.out ? " – " + nice(x.out, l) : "") + (x.type !== "night" ? ", " + w[x.type] : "") }));
  for (const r of ROOMS) {
    if (x.type !== "night" && !r[x.type]) continue;
    const days = x.in ? (x.out ? Array.from({ length: day(x.out) - day(x.in) }, (_, k) => iso(day(x.in) + k)) : [x.in]) : null, n = days ? Math.min(...days.map(s => free(r, s))) : null;
    const go = btn(n === 0 ? w.none : w.pick, () => x.in ? offer({ ...x, room: r.id, rooms: Math.ceil(x.guests / r.max) }) : openForm({ ...x, room: r.id }), "go sm"); go.disabled = n === 0 || !!busy; go.setAttribute("aria-label", go.textContent + ": " + r.en);
    box.append(el("div", { className: "ad-room" + (n === 0 ? " full" : "") }, pic(r.id), el("div", {}, el("b", { textContent: rname(r, l) }), el("span", { textContent: money(r[x.type], l) + (x.type === "night" ? " " + w.per : "") }), el("small", { textContent: [n ? w.left(n) : null, w.people(r.max), ...(l === "en" ? TAGS[r.id].slice(1) : [])].filter(Boolean).join(" · ") })), go));
  }
  return box;
}
function drawCard(i) {
  const { b, l } = i, w = W[l] ?? W.en, r = room(b.room), done = i.st === "booked", gone = done && (!S.bookings[i.ref] || S.bookings[i.ref].status === "cancelled");
  const d = el("dl"), line = (k, v) => v && d.append(el("dt", { textContent: k }), el("dd", { textContent: v }));
  if (done) line(w.ref, i.ref);
  line(w.room, (b.rooms > 1 ? (l === "ne" ? neNum(b.rooms) : b.rooms) + " x " : "") + rname(r, l));
  if (b.type === "night") { line(w.in, nice(b.in, l)); line(w.out, nice(b.out, l)); } else line(w.day, nice(b.in, l) + ", " + w[b.type]);
  line(w.guests, l === "ne" ? neNum(b.guests) : String(b.guests)); line(w.note, b.note); if (done) { line(w.name, b.name); line(w.phone, b.phone); }
  const c = el("div", { className: "ad-card" + (gone ? " gone" : done ? " ok" : "") }, el("h4", { textContent: gone ? w.off : done ? w.booked : w.quote }), d,
    el("div", { className: "tot" }, el("span", { textContent: w.total + (b.type === "night" ? ", " + w.night(b.nights) : "") }), el("b", { textContent: money(b.total, l) })));
  if (done) { if (!gone) c.append(el("p", { className: "small", textContent: w.pay })); if (!wide.matches) c.append(el("div", { className: "row" }, btn(w.see, () => tab("desk")))); return c; }
  const name = el("input", { id: "log-name", value: b.name, placeholder: w.name, maxLength: 80, autocomplete: "off", oninput: e => { b.name = e.target.value; save(); } });
  const phone = el("input", { id: "log-tel", type: "tel", value: b.phone, placeholder: "98XXXXXXXX", maxLength: 24, autocomplete: "off", oninput: e => { b.phone = e.target.value; save(); } });
  const err = el("p", { className: "bad" }); err.setAttribute("role", "alert");
  const go = () => { const m = missing(i); if (m) { err.textContent = w.err[m]; (m === "who" ? name : phone).focus(); return; } book(i); };
  for (const x of [name, phone]) x.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); go(); } };
  c.append(el("div", { className: "who" }, el("label", {}, w.name, name), el("label", {}, w.phone, phone), el("p", { className: "small", textContent: w.fake }), err), el("div", { className: "row" }, btn(w.go, go, "go"), btn(w.change, () => openForm(b))));
  return c;
}
function drawLog() {
  const L = $("ad-log"), had = document.activeElement?.id, sel = document.activeElement?.selectionStart; L.textContent = "";
  L.append(bubble("नमस्ते! Hotel Kalpanik मा स्वागत छ। म होटलको AI सहायक हुँ।\n\nHello! Ask me about rooms, prices or a booking, in Nepali or English.", ""));
  if (!C.log.length) L.append(el("div", { className: "ad-start" }, ...TRY.map(([h, t]) => btn("", () => send(t))).map((b, i) => { b.append(el("small", { textContent: TRY[i][0] }), TRY[i][1]); return b; })));
  for (const i of C.log) {
    if (i.k === "me") L.append(bubble(i.t, "me", i.at));
    else if (i.k === "ai") L.append(bubble(i.t, "", i.at));
    else if (i.k === "desk") { const b = bubble(i.t, "desk", i.at); b.prepend(el("small", { textContent: W[C.lang].desk })); L.append(b); }
    else if (i.st === "old") continue;
    else if (i.k === "rooms") L.append(drawRooms(i));
    else if (i.k === "card") L.append(drawCard(i));
    else if (i.k === "note") L.append(el("div", { className: "ad-note" }, i.t, i.go && !wide.matches ? btn(W[C.lang].see, () => tab("desk"), "lnk") : null, i.form ? btn("Booking form", () => openForm(), "lnk") : null));
  }
  if (form) L.append(form);
  bottom(); if (had?.startsWith("log-") && $(had)) { $(had).focus({ preventScroll: true }); try { $(had).setSelectionRange(sel, sel); } catch {} }
}
const TRY = [["नेपाली", "भोलि २ जनालाई कोठा छ?"], ["Romanized", "Bihe nabhayeko couple lai milcha?"], ["English", "Do you have a day room tomorrow?"], ["Not in its facts", "Is there a swimming pool?"]];
function drawChips() {
  const N = $("ad-chips"); N.textContent = ""; $("ad-send").disabled = !!busy;
  const l = C.lang === "ne" ? "ne" : "en", list = busy ? [] : C.quick.length ? C.quick : off ? SET.map(s => s.chip[l]) : [];
  N.hidden = !list.length; for (const t of list) N.append(btn(t, () => send(t)));
}
function openForm(b = {}) {
  const opt = (v, t) => el("option", { value: v, textContent: t }), now = nepal().date, f = (text, input, w) => el("label", { className: w ? "w" : "" }, text, input);
  const err = el("p", { className: "bad w" }); err.setAttribute("role", "alert");
  const type = el("select", {}, opt("night", "Night stay"), opt("day7", "Day room, 10 AM to 5 PM"), opt("day9", "Day room, 10 AM to 7 PM"));
  const rm = el("select", {}, ...ROOMS.map(r => opt(r.id, r.en))), nights = el("select", {}, ...Array.from({ length: 14 }, (_, i) => opt(i + 1, i + 1)));
  const inn = el("input", { type: "date", min: now, max: iso(day(now) + AHEAD), value: b.in || iso(day(now) + 1) });
  const guests = el("select", {}, ...Array.from({ length: 10 }, (_, i) => opt(i + 1, i + 1))), rooms = el("select", {}, ...[1, 2, 3, 4].map(i => opt(i, i)));
  type.value = b.type || "night"; rm.value = b.room || "std"; nights.value = Math.max(1, b.type === "night" && b.in && b.out ? day(b.out) - day(b.in) : 1); guests.value = Math.min(10, b.guests || 2); rooms.value = Math.min(4, b.rooms || 1);
  const nl = f("Nights", nights), sum = el("p", { className: "sum w" });
  const read = () => ({ type: type.value, room: rm.value, rooms: rooms.value, guests: guests.value, in: inn.value, out: isDate(inn.value) ? iso(day(inn.value) + (parseInt(nights.value) || 1)) : "", name: b.name, phone: b.phone, note: b.note });
  const tell = () => { nl.hidden = type.value !== "night"; const c = check(read()); err.textContent = c.err ? errText(c, "en") : ""; sum.textContent = c.err ? "" : `${nice(c.b.in, "en")}: ${money(c.b.total)}`; go.disabled = !!c.err; };
  const go = el("button", { className: "go", textContent: "Continue" });
  form = el("form", { className: "ad-card", noValidate: true }, el("h4", { textContent: "Choose your stay" }), el("div", { className: "fgrid" }, f("Stay", type, 1), f("Room", rm, 1), f("Date", inn), nl, f("Guests", guests), f("Rooms", rooms), sum, err, go, btn("Close", () => { form = null; drawLog(); })));
  form.oninput = tell; form.onsubmit = e => { e.preventDefault(); const x = read(); if (check(x).err) return tell(); form = null; offer(x); drawChips(); };
  tell(); drawLog();
}
$("ad-box").onsubmit = e => { e.preventDefault(); send($("ad-msg").value); };
$("ad-msg").onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(e.target.value); } };
$("ad-msg").oninput = e => { C.draft = e.target.value; save(); };
$("ad-form").onclick = () => openForm(C.log.findLast(i => i.k === "card" && i.st === "quote")?.b);
const newChat = () => { busy?.abort(); busy = null; C = blank(); form = null; save(); drawLog(); drawChips(); };
$("ad-new").onclick = newChat;

// ---------- the hotel desk ----------
let fresh = "", cell = null; const kept = {};
function list(box, items, make, empty) { // reuses a row that hasn't changed, so typing in one is never lost
  const old = kept[box] ??= new Map(), now = new Map();
  for (const [id, data] of items) { const sig = JSON.stringify(data), o = old.get(id); now.set(id, o?.sig === sig ? o : { sig, node: make(id, data) }); }
  kept[box] = now; const nodes = items.length ? [...now.values()].map(o => o.node) : [el("p", { className: "empty", textContent: empty })], B = $(box);
  if (nodes.length !== B.childNodes.length || nodes.some((n, i) => n !== B.childNodes[i])) B.replaceChildren(...nodes);
}
const LN = { en: "English", ne: "Nepali", rom: "Romanized Nepali" };
function bookRow(id, b) {
  const r = room(b.room), gone = b.status === "cancelled", d = new Date(day(b.in) * 864e5), k = bs(b.in), n = el("div", { className: "bk" + (gone ? " gone" : "") + (id === fresh ? " flash" : "") });
  const set = status => put("bookings", id, { ...b, status });
  n.append(el("div", { className: "date" }, el("b", { textContent: d.getUTCDate() }), MON[d.getUTCMonth()], k ? el("small", { textContent: BM[k.m - 1].slice(0, 3) + " " + k.d }) : null),
    el("div", {}, el("h4", {}, b.name + " ", el("span", { className: "tag" + (gone ? " off" : b.status === "new" ? " new" : ""), textContent: b.eg ? "Example" : gone ? "Cancelled" : b.status === "new" ? "New" : "Seen" })),
      el("p", { textContent: `${b.rooms > 1 ? b.rooms + " x " : ""}${r.en}, ${b.type === "night" ? W.en.night(b.nights) : "day room " + W.en[b.type]}, ${b.guests} ${b.guests > 1 ? "guests" : "guest"}` }),
      el("p", { className: "small", textContent: b.eg ? "Already in the hotel's book before the chat." : `${b.phone} · ${id} · chatted in ${LN[b.lang] ?? "English"}${b.note ? " · " + b.note : ""}` })),
    el("b", { className: "amt", textContent: money(b.total) }));
  if (!b.eg) n.append(el("div", { className: "row" }, gone ? btn("Undo cancel", () => { const c = check(b); if (c.err) { if (!n.querySelector(".bad")) n.append(el("p", { className: "bad", textContent: errText(c, "en") })); } else set("seen"); }) : b.status === "new" ? btn("Mark as seen", () => set("seen")) : null, gone ? null : btn("Cancel booking", () => set("cancelled"), "lnk")));
  return n;
}
function askRow(id, q) {
  const n = el("div", { className: "ask" }, el("div", { className: "top" }, el("h4", { textContent: q.q }), el("span", { className: "tag" + (q.a ? "" : " new"), textContent: q.a ? "Answered" : "Waiting" })), el("p", { className: "small", textContent: "Guest wrote: " + q.said }));
  if (q.a) { n.append(el("p", { textContent: "You: " + q.a }), el("div", { className: "row" }, q.learn ? el("small", { textContent: "The assistant now uses this answer." }) : null, btn(q.learn ? "Stop using it" : "Teach it to the assistant", () => put("questions", id, { ...q, learn: !q.learn }), "lnk"))); return n; }
  const t = el("textarea", { rows: 2, placeholder: "Your answer, for example: No, but the lake is a short walk away." }), c = el("input", { type: "checkbox", checked: true }); t.setAttribute("aria-label", "Your answer to: " + q.q);
  n.append(t, el("label", { className: "ck" }, c, "Teach the assistant, so it can tell the next guest"), el("div", { className: "row" }, btn("Send to guest", () => { if (!t.value.trim()) return t.focus(); put("questions", id, { ...q, a: t.value.trim().slice(0, 300), learn: c.checked }); if (!wide.matches) tab("guest"); }, "go"))); return n;
}
function drawGrid() {
  const t = day(nepal().date), days = Array.from({ length: 21 }, (_, i) => iso(t + i)), box = $("ad-grid"), x = box.scrollLeft;
  const head = el("tr", {}, el("th"), ...days.map(s => { const d = new Date(day(s) * 864e5), b = bs(s); return el("th", { scope: "col", className: d.getUTCDay() === 6 ? "sat" : "" }, WD[d.getUTCDay()], el("b", { textContent: d.getUTCDate() }), b ? BM[b.m - 1].slice(0, 3) + " " + b.d : ""); }));
  box.replaceChildren(el("table", {}, el("thead", {}, head), el("tbody", {}, ...ROOMS.map(r => el("tr", {}, el("th", { scope: "row", textContent: r.en }), ...days.map(s => {
    const n = free(r, s), mine = takenOf(r, s), on = cell?.r === r.id && cell.s === s, b = btn(String(n), () => { cell = on ? null : { r: r.id, s }; drawGrid(); }, (n === 0 ? "z" : n / r.left <= .5 ? "h" : "") + (mine ? " mine" : ""));
    b.setAttribute("aria-label", `${r.en}, ${nice(s, "en")}: ${n} left${mine ? ", " + mine + " booked in the chat" : ""}`); b.setAttribute("aria-pressed", String(on)); return el("td", {}, b);
  }))))));
  box.scrollLeft = x; const E = $("ad-edit"); E.textContent = ""; if (!cell) return;
  const r = room(cell.r), n = free(r, cell.s), mine = takenOf(r, cell.s), step = d => put("held", cell.s + "_" + r.id, { n: Math.max(0, Math.min(r.left, r.left - mine - n - d)) });
  const less = btn("One less", () => step(-1)), more = btn("One more", () => step(1)); less.disabled = !n; more.disabled = n >= r.left - mine;
  E.append(el("div", { className: "edit" }, el("span", { textContent: `${r.en}, ${nice(cell.s, "en")}: ${n} of ${r.left} left to sell${mine ? `, ${mine} booked in the chat` : ""}.` }), less, more));
}
// Two bookings from the hotel's made-up book, so the desk isn't empty. They are part of the rooms already sold.
const examples = () => { const t = day(nepal().date), out = []; for (const [id, name, g] of [["dlx", "Asha and Kiran", 2], ["std", "Dorje", 1]]) for (let i = 1; i < 30; i++) { const s = iso(t + i), r = room(id); if (sampleHeld(r, s) > out.filter(b => b.room === id && b.in === s).length && free(r, s) < r.left) { out.push({ eg: 1, type: "night", room: id, rooms: 1, guests: g, in: s, out: iso(t + i + 1), nights: 1, name, total: r.night }); break; } } return out; };
function drawDesk() {
  const B = Object.entries(S.bookings).sort((a, b) => b[1].at - a[1].at), Q = Object.entries(S.questions).sort((a, b) => !!a[1].a - !!b[1].a || b[1].at - a[1].at);
  const L = live(), open = Q.filter(q => !q[1].a).length, news = B.filter(b => b[1].status === "new").length;
  $("ad-figs").replaceChildren(...[[String(L.length), L.length === 1 ? "booking from the chat" : "bookings from the chat"], [money(L.reduce((n, b) => n + b.total, 0)), "to collect at the hotel"], [String(open), open === 1 ? "question waiting" : "questions waiting"]].map(([n, t]) => el("p", {}, el("b", { textContent: n }), t)));
  const n = $("ad-count"); n.textContent = news + open; n.hidden = !(news + open);
  $("ad-qwrap").classList.toggle("first", open > 0);
  list("ad-books", [...B, ...examples().map((b, i) => ["eg" + i, b])], bookRow, "");
  list("ad-qs", Q, askRow, "Nothing waiting. Ask the chat about a swimming pool to see one arrive.");
  drawGrid();
}
$("ad-facts").append(...ROOMS.map(r => el("li", { textContent: `${r.en}: ${money(r.night)} a night${r.day7 ? `, day room ${money(r.day7)} for 7 hours or ${money(r.day9)} for 9 hours` : ""}. ${r.left} rooms, up to ${r.max} people each. ${r.about}` })), ...FACTS.map(f => el("li", { textContent: f })));
let arm = 0;
$("ad-wipe").onclick = e => {
  const b = e.target; if (!arm) { b.textContent = "Tap again to clear your bookings, questions and chat"; arm = setTimeout(() => { arm = 0; b.textContent = "Start the demo again"; }, 5000); return; }
  clearTimeout(arm); arm = 0; b.textContent = "Start the demo again"; cell = null; for (const c of COLS) S[c] = {}; ls.set("aangan.data", S); newChat(); changed(); tab("guest");
};
function changed() { hearDesk(); drawDesk(); if (!busy && !form) drawLog(); }
function tab(t) { for (const x of ["guest", "desk"]) { $("ad-" + x).classList.toggle("on", x === t); $("ad-t-" + x).setAttribute("aria-selected", String(x === t)); } if (t === "guest") bottom(); if (!wide.matches) $("demo").scrollIntoView({ block: "start" }); }
$("ad-t-guest").onclick = () => tab("guest"); $("ad-t-desk").onclick = () => tab("desk"); wide.addEventListener("change", () => drawLog());
$("ad-msg").value = C.draft ?? ""; mode(LIVE); drawChips(); changed();
