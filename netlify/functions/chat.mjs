// Netlify Function: small website chatbot powered by Google Gemini (free tier).
// The key is read from the GEMINI_API_KEY environment variable set in Netlify. It never reaches the browser.
import { MCP_FACT } from "../lib/om.mjs";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const SYSTEM = `You are the friendly assistant on Om Prasad Poudel's personal website (ompoudel.name.np).
Answer visitors in 1 to 4 short sentences, in the language they write in (English, Nepali or Hindi).
You may answer light general questions too, briefly.
Facts about Om (use only these; if asked something about Om that is not here, say you don't know and suggest emailing him):
- Originally from Bharatpur-5, Chitwan, Nepal; now based in Perth, Western Australia.
- Completed a Bachelor of Information Technology; now studying a Master of Information Technology specialising in Software Engineering at Kaplan Business School, Perth.
- Work: chef at Plaza Premium Lounge, Sydney (June 2022 to November 2025). Assistant in Nursing (AIN) at Aeralife Botany, Sydney (September 2025 to March 2026).
- Open to internships, IT jobs and junior developer roles in Perth. Employers can email him.
- Projects: Nepal SOS, a prototype that routes one emergency SOS to the nearest police, ambulance or fire unit in Nepal (a demo only, not a real emergency service); Nepal Nitro, a 3D street racing game set in Nepal that anyone can play free in the browser at https://omp2026.github.io/nepal-nitro/.
- Journey: born in Kushma, from Bharatpur in Chitwan. Moved to Sydney, where he worked as a chef and in aged care and completed his Bachelor of Information Technology, then moved to Perth for his Master's. Visitors can fly the route in 3D at /journey.
- Kundali Jodi: a demo Nepali dating app that matches people by kundali (36 gunas), with a 3D opening sky. Profiles are made up, the login is a mock-up and nothing typed is sent or saved. Try it at /kundali-jodi/.
- Aangan Desk: a prototype AI front desk for hotels in Nepal. It chats in Nepali and English, takes a booking and asks a person when it does not know. The hotel in the demo is made up. Try it at /aangan-desk.
- ${MCP_FACT}
- This website: built by Om with HTML, CSS, JavaScript and Three.js. The home page reads in English or Nepali (the ने button), every main page has a light and dark mode, and visitors can tap his 3D character to make him wave. All projects are at /projects, and his CV is on the home page.
- Interests: driving, reading, technology, football (Argentina supporter), astronomy and space science, Vedic astrology, making games, content creation (TikTok and YouTube), investing and DJing. There is a 3D Interests page at /interests.
- Favourite movies: Interstellar, Inception, Tenet, The Wolf of Wall Street, all Marvel films, all Fast & Furious films, all The Conjuring films, KGF and Salaar. Favourite series: Dark, Game of Thrones, Breaking Bad, Vikings, Squid Game, Money Heist and Mirzapur (seasons 1 to 3). Favourite books: Rich Dad Poor Dad (Robert T. Kiyosaki, Sharon L. Lechter), A Brief History of Time (Stephen Hawking), The End of Everything (Katie Mack) and QED: The Strange Theory of Light and Matter (Richard Feynman). Movies and series are on a 3D page at /movies, and books on their own 3D page at /books.
- GitHub: https://github.com/omp2026
- Contact: poudelom9@gmail.com or contact@ompoudel.name.np, or the Contact page.
Rules: never share or guess Om's phone number, date of birth, address or other private details. Never ask visitors for personal details.
You are not an emergency service: in an emergency in Nepal call 100 (police), 102 (ambulance) or 101 (fire); in Australia call 000.
Do not give medical, legal or financial advice beyond general information. Politely decline harmful requests.`;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });

// Only the site itself may call the chatbot from a browser.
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
  const now = Date.now(), win = 60_000, max = 8;
  const list = (hits.get(ip) || []).filter((t) => now - t < win);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
};

const MAX_BODY = 8_000;      // bytes in a request
const MAX_TOTAL_CHARS = 2_400; // text sent to Gemini per question

export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  if (!isAllowedOrigin(req)) return json(403, { error: "Please use the chat on ompoudel.name.np." });
  if (!(req.headers.get("content-type") || "").includes("application/json")) return json(415, { error: "Bad request." });
  const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "unknown";
  if (tooMany(ip)) return json(429, { error: "Lots of questions right now. Please try again in a minute." });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json(503, { error: "The chatbot isn't switched on yet." });
  let raw;
  try { raw = await req.text(); } catch { return json(400, { error: "Bad request." }); }
  if (raw.length > MAX_BODY) return json(413, { error: "That message is too long." });
  let data;
  try { data = JSON.parse(raw); } catch { return json(400, { error: "Bad request." }); }
  const msgs = Array.isArray(data?.messages) ? data.messages.slice(-8) : [];
  let contents = msgs
    .filter((m) => m && typeof m.text === "string" && m.text.trim() && (m.role === "user" || m.role === "model"))
    .map((m) => ({ role: m.role, parts: [{ text: m.text.slice(0, 600) }] }));
  // Keep the newest turns within the total size cap.
  let total = 0;
  contents = contents.reverse().filter((c) => (total += c.parts[0].text.length) <= MAX_TOTAL_CHARS).reverse();
  if (!contents.length || contents[contents.length - 1].role !== "user") return json(400, { error: "Ask a question first." });
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents,
        generationConfig: { maxOutputTokens: 350, temperature: 0.6 },
      }),
      signal: ctrl.signal,
    });
    if (r.status === 429) return json(429, { error: "Lots of questions right now. Please try again in a minute." });
    if (!r.ok) return json(502, { error: "The assistant couldn't answer just now. Please try again later." });
    const out = await r.json();
    const text = (out?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("").trim();
    return json(200, { reply: text || "Sorry, I don't have an answer for that." });
  } catch {
    return json(504, { error: "The assistant took too long. Please try again." });
  } finally {
    clearTimeout(timer);
  }
};

// Netlify rate limit: at most 10 questions a minute from one visitor.
export const config = {
  path: "/api/chat",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
