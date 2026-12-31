// Netlify Function: a small read-only MCP (Model Context Protocol) server at /mcp.
// AI apps such as Claude can connect to it and ask about Om. It needs no key and calls no AI itself.
// It speaks the 2026-07-28 version (no handshake) and the older versions that start with "initialize".
import { PROFILE, PROJECTS, SKILLS, CONTACT } from "../lib/om.mjs";

const MODERN = "2026-07-28";
const LEGACY = ["2025-11-25", "2025-06-18"];
const META = "io.modelcontextprotocol/";
const INFO = { name: "om-poudel-portfolio", title: "Om Prasad Poudel", version: "1.0.0", websiteUrl: PROFILE.website };
const INSTRUCTIONS = "Public facts about Om Prasad Poudel, a software engineering student and web developer in Perth, Australia. If something is not in these tools, say you don't know and suggest emailing him.";
const CAPABILITIES = { tools: {} };
const MAX_BODY = 16_000;

const none = { type: "object", properties: {}, additionalProperties: false };
const tool = (name, title, description, run, inputSchema = none) => ({
  run,
  def: { name, title, description, inputSchema, annotations: { title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } },
});
const ids = PROJECTS.map((p) => p.id);
const TOOLS = [
  tool("get_profile", "Om's profile", "Who Om Prasad Poudel is: headline, location, education, work experience, the roles he is open to and CV link.", () => PROFILE),
  tool("list_projects", "Om's projects", "Short list of the projects Om has built, with the id to pass to get_project.",
    () => PROJECTS.map(({ id, name, type, summary }) => ({ id, name, type, summary }))),
  tool("get_project", "One project", "Full details of one project: what it does, what it is built with and its links.",
    ({ id }) => PROJECTS.find((p) => p.id === id),
    { type: "object", properties: { id: { type: "string", enum: ids, description: "Project id from list_projects" } }, required: ["id"], additionalProperties: false }),
  tool("get_skills", "Om's skills", "Technologies Om has used in his projects, and his people skills.", () => SKILLS),
  tool("get_contact", "Contact Om", "Public ways to contact Om: email, contact page, LinkedIn and GitHub.", () => CONTACT),
];

const send = (status, body, extra) => new Response(body === null ? null : JSON.stringify(body), {
  status,
  headers: { ...(body === null ? {} : { "content-type": "application/json" }), "cache-control": "no-store", "x-content-type-options": "nosniff", ...extra },
});
const fail = (status, id, code, message, data) => send(status, { jsonrpc: "2.0", id: id ?? null, error: { code, message, ...(data ? { data } : {}) } });

// AI apps call from their servers and send no Origin. Browsers do, so only known sites may.
const originOk = (origin) => {
  if (!origin) return true;
  try {
    const { hostname: h, protocol } = new URL(origin);
    if (h === "localhost" || h === "127.0.0.1") return true;
    return protocol === "https:" && ["ompoudel.name.np", "www.ompoudel.name.np", "claude.ai", "claude.com", "chatgpt.com"].includes(h);
  } catch { return false; }
};

const isObj = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

// The new version repeats the version, method and tool name in headers, and they must match the body.
const headerProblem = (req, method, params, version) => {
  if (req.headers.get("mcp-protocol-version") !== version) return "MCP-Protocol-Version header does not match the request";
  if (req.headers.get("mcp-method") !== method) return "Mcp-Method header does not match the request";
  if (method !== "tools/call") return "";
  let name = req.headers.get("mcp-name") || "";
  const b64 = /^=\?base64\?(.*)\?=$/.exec(name);
  if (b64) name = Buffer.from(b64[1], "base64").toString("utf8");
  return name === params.name ? "" : "Mcp-Name header does not match the request";
};

const callTool = (params) => {
  const t = TOOLS.find((x) => x.def.name === params.name);
  if (!t) return null;
  const args = isObj(params.arguments) ? params.arguments : {};
  const out = t.run(args);
  if (out === undefined) return { content: [{ type: "text", text: `No project with that id. Use one of: ${ids.join(", ")}.` }], isError: true };
  return { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] };
};

export default async (req) => {
  if (!originOk(req.headers.get("origin"))) return fail(403, null, -32600, "This site may not call the server.");
  if (req.method !== "POST") {
    // Someone opened the address in a browser: show them the explanation instead of an error.
    if (req.method === "GET" && (req.headers.get("accept") || "").includes("text/html"))
      return send(302, null, { location: "/projects#mcp" });
    return send(405, { error: "This is an MCP server. Send POST requests." }, { allow: "POST" });
  }
  if (!(req.headers.get("content-type") || "").includes("application/json")) return fail(415, null, -32600, "Send application/json.");

  let msg;
  const raw = await req.text().catch(() => "");
  if (raw.length > MAX_BODY) return fail(413, null, -32600, "Request is too long.");
  try { msg = JSON.parse(raw); } catch { return fail(400, null, -32700, "Parse error"); }
  if (!isObj(msg) || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return fail(400, null, -32600, "Invalid request");

  const { id, method } = msg;
  if (id === undefined) return send(202, null); // a notification needs no answer
  if (typeof id !== "string" && typeof id !== "number") return fail(400, null, -32600, "Invalid request id");
  const params = isObj(msg.params) ? msg.params : {};

  const header = req.headers.get("mcp-protocol-version");
  const asked = isObj(params._meta) ? params._meta[META + "protocolVersion"] : undefined;
  const modern = method !== "initialize" && (asked !== undefined || method === "server/discover" || (header !== null && !LEGACY.includes(header) && header !== "2025-03-26"));

  if (modern) {
    const version = asked ?? header;
    const problem = headerProblem(req, method, params, asked);
    if (problem) return fail(400, id, -32020, problem);
    if (version !== MODERN) return fail(400, id, -32022, "Unsupported protocol version", { supported: [MODERN, ...LEGACY], requested: String(version) });
  }
  const ok = (result, cache) => send(200, { jsonrpc: "2.0", id, result: modern
    ? { resultType: "complete", ...result, ...(cache ? { ttlMs: 3_600_000, cacheScope: "public" } : {}), _meta: { [META + "serverInfo"]: INFO } }
    : result });

  if (method === "tools/list") return ok({ tools: TOOLS.map((t) => t.def) }, true);
  if (method === "tools/call") {
    const result = callTool(params);
    return result ? ok(result) : fail(modern ? 400 : 200, id, -32602, "Unknown tool");
  }
  if (modern && method === "server/discover") return ok({ supportedVersions: [MODERN, ...LEGACY], capabilities: CAPABILITIES, instructions: INSTRUCTIONS }, true);
  if (!modern && method === "initialize") {
    const v = params.protocolVersion;
    return ok({ protocolVersion: LEGACY.includes(v) ? v : LEGACY[0], capabilities: CAPABILITIES, serverInfo: INFO, instructions: INSTRUCTIONS });
  }
  if (!modern && method === "ping") return ok({});
  return fail(modern ? 404 : 200, id, -32601, "Method not found");
};

// Generous, because one AI app can send many people's requests from the same address.
export const config = {
  path: "/mcp",
  rateLimit: { windowLimit: 120, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
