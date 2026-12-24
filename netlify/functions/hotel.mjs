// Netlify Function: AI replies for the Aangan Desk hotel demo (aangan-desk.html), powered by Google Gemini (free tier).
// It uses the same GEMINI_API_KEY as Ask AI, but a different model, because Google counts the free allowance per model.
// So a busy demo doesn't use up Ask AI's replies. The key never reaches the browser.
import { guess, ROOMS, AHEAD, rules, sampleHeld, isDate, day, nepal } from "../../aangan/hotel.mjs";

const MODEL = process.env.HOTEL_GEMINI_MODEL || "gemini-3.1-flash-lite";

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });

// Only the site itself may call this from a browser.
const ALLOWED_HOSTS = new Set(["ompoudel.name.np", "www.ompoudel.name.np"]);
const isAllowedOrigin = (req) => {
  const src = req.headers.get("origin") || req.headers.get("referer") || "";
  try {
    const h = new URL(src).hostname;
    return ALLOWED_HOSTS.has(h) || h.endsWith("--fancy-alfajores-d27a3a.netlify.app") || h === "fancy-alfajores-d27a3a.netlify.app";
  } catch { return false; }
};

// Backup limit inside each running copy of the function (Netlify's rate limit below is the main one).
const hits = new Map();
const tooMany = (ip) => {
  const now = Date.now(), win = 60_000, max = 10;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
};

const MAX_BODY = 24_000;       // characters in a request
const MAX_TOTAL_CHARS = 7_000; // conversation text sent to Gemini per reply
const clean = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  if (!isAllowedOrigin(req)) return json(403, { error: "Please use the demo on ompoudel.name.np." });
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json(415, { error: "Bad request." });
  const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "unknown";
  if (tooMany(ip)) return json(429, { error: "busy" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json(503, { error: "off" });
  let raw, data;
  try { raw = await req.text(); } catch { return json(400, { error: "Bad request." }); }
  if (raw.length > MAX_BODY) return json(413, { error: "Too long." });
  try { data = JSON.parse(raw); } catch { return json(400, { error: "Bad request." }); }

  // The conversation: newest turns that fit, same-speaker turns joined, starting with the guest.
  const kept = (Array.isArray(data?.messages) ? data.messages.slice(-24) : [])
    .filter((m) => m && typeof m.text === "string" && m.text.trim() && (m.role === "user" || m.role === "model"))
    .map((m) => ({ role: m.role, text: m.text.slice(0, 900) }));
  while (kept.length && kept.reduce((n, m) => n + m.text.length, 0) > MAX_TOTAL_CHARS) kept.shift();
  while (kept.length && kept[0].role !== "user") kept.shift();
  const contents = [];
  for (const m of kept) {
    const last = contents[contents.length - 1];
    if (last && last.role === m.role) last.parts.push({ text: m.text }); else contents.push({ role: m.role, parts: [{ text: m.text }] });
  }
  if (!contents.length || contents[contents.length - 1].role !== "user") return json(400, { error: "Ask a question first." });
  // Gemini sometimes answers Romanized Nepali in English, so say which one the guest used.
  const lang = guess(kept[kept.length - 1].text);
  if (lang !== "en") contents[contents.length - 1].parts.push({ text: lang === "ne"
    ? "[page] The guest wrote in Nepali. Write the reply and \"quick\" in Nepali in Devanagari, not in English."
    : "[page] The guest wrote Nepali in Roman letters. Write the reply and \"quick\" in Nepali in Roman letters, not in English and not in Devanagari." });

  // What this visitor's own demo bookings and room changes left free, and answers they gave at the demo desk.
  const today = day(nepal().date), left = new Map();
  for (const [k, n] of Object.entries(data.left && typeof data.left === "object" ? data.left : {}).slice(0, 120)) {
    const [s, id] = k.split("_"), r = ROOMS.find((x) => x.id === id);
    if (r && isDate(s) && day(s) >= today && day(s) <= today + AHEAD && Number.isInteger(n)) left.set(k, Math.max(0, Math.min(r.left, n)));
  }
  const free = (r, s) => left.get(s + "_" + r.id) ?? Math.max(0, r.left - sampleHeld(r, s));
  const learned = (Array.isArray(data.learned) ? data.learned.slice(0, 8) : [])
    .map((q) => ({ q: clean(q?.q, 200), a: clean(q?.a, 300) })).filter((q) => q.q && q.a);

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  let r;
  try {
    r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:streamGenerateContent?alt=sse`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: rules(free, learned) }] },
        contents,
        generationConfig: { maxOutputTokens: 900, temperature: 0.3, thinkingConfig: { thinkingLevel: "low" } },
      }),
      signal: ctrl.signal,
    });
  } catch { clearTimeout(timer); return json(504, { error: "slow" }); }
  if (!r.ok || !r.body) {
    clearTimeout(timer);
    console.error("Gemini answered", r.status); // status only, never the key or the guest's words
    return json(r.status === 429 ? 429 : 502, { error: r.status === 429 ? "busy" : "failed" });
  }

  // Pass the words on as they are written.
  const reader = r.body.getReader(), dec = new TextDecoder(), enc = new TextEncoder();
  let buf = "";
  const words = (line) => {
    if (!line.startsWith("data:")) return "";
    try { return (JSON.parse(line.slice(5))?.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join(""); } catch { return ""; }
  };
  const body = new ReadableStream({
    async pull(c) {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          buf += done ? dec.decode() + "\n" : dec.decode(value, { stream: true });
          const lines = buf.split(/\r?\n/); buf = lines.pop();
          const t = lines.map(words).join("");
          if (t) c.enqueue(enc.encode(t));
          if (done) { clearTimeout(timer); c.close(); return; }
          if (t) return;
        }
      } catch (e) { clearTimeout(timer); c.error(e); }
    },
    cancel() { clearTimeout(timer); ctrl.abort(); },
  });
  return new Response(body, { status: 200, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" } });
};

// Netlify rate limit: at most 12 replies a minute for one visitor.
export const config = {
  path: "/api/hotel",
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
