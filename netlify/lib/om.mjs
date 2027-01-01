// The public facts the MCP server shares. Ask AI (functions/chat.mjs) uses MCP_FACT from here too.
// Everything in this file can be read by anyone: no phone number, date of birth, street address or IDs.
const SITE = "https://ompoudel.name.np";

export const PROFILE = {
  name: "Om Prasad Poudel",
  headline: "Software engineering student and web developer",
  location: "Perth, Western Australia",
  from: "Bharatpur, Chitwan, Nepal",
  summary: "Builds AI assistants, web apps and 3D browser games. Also has working experience as a chef and in aged care.",
  education: [
    "Master of Information Technology, specialising in Software Engineering, Kaplan Business School, Perth (studying now)",
    "Bachelor of Information Technology (completed)",
  ],
  experience: ["Chef, Plaza Premium Lounge, Sydney (June 2022 to November 2025)", "Assistant in Nursing (AIN), Aeralife Botany, Sydney (September 2025 to March 2026)"],
  open_to: "Internships, IT jobs and junior developer roles in Perth",
  website: SITE,
  cv: `${SITE}/om_poudel_cv.pdf`,
};

export const PROJECTS = [
  { id: "nepal-nitro", name: "Nepal Nitro", type: "3D browser game",
    summary: "A free 3D street racing game set in Nepal.",
    details: "Race sports cars with nitro through Kathmandu, Pokhara and Bharatpur, or along the Prithvi and Mahendra highways. Works on a laptop or phone and has two-player split screen.",
    built_with: ["JavaScript", "Three.js"], links: { play: "https://omp2026.github.io/nepal-nitro/", about: `${SITE}/nepal-nitro` } },
  { id: "kundali-jodi", name: "Kundali Jodi", type: "Demo web app",
    summary: "A Nepali dating app demo that matches people by kundali.",
    details: "Add your birth details once and it ranks the people who fit both ways, by 36 guna score. Opens on a 3D sky with a kundali and nine planets. All profiles are made up, the login is a mock-up, and nothing typed is sent or saved.",
    built_with: ["JavaScript", "Three.js"], links: { demo: `${SITE}/kundali-jodi/` } },
  { id: "aangan-desk", name: "Aangan Desk", type: "Prototype",
    summary: "An AI front desk for hotels in Nepal.",
    details: "A guest chat that answers in Nepali and English, takes a booking, and asks a person when it does not know. The hotel in the demo is made up.",
    built_with: ["JavaScript", "Google Gemini", "Netlify Functions"], links: { demo: `${SITE}/aangan-desk` } },
  { id: "nepal-sos", name: "Nepal SOS", type: "Prototype",
    summary: "Sends one emergency SOS to the nearest police, ambulance or fire unit in Nepal.",
    details: "Has live dashboards, a 60-second backup and handovers between units. It is a demo only, not a real emergency service. In a real emergency in Nepal call 100 (police), 102 (ambulance) or 101 (fire).",
    built_with: ["HTML", "CSS", "JavaScript", "SVG maps"], links: { demo: `${SITE}/nepal-sos-demo`, case_study: `${SITE}/nepal-sos` } },
  { id: "my-journey", name: "My journey", type: "3D story",
    summary: "A 3D story you scroll, following Om's move from Nepal to Sydney and then Perth.",
    details: "A plane, a globe and three small islands, drawn live in the browser.",
    built_with: ["Three.js", "WebGL"], links: { open: `${SITE}/journey` } },
  { id: "mcp-server", name: "Portfolio MCP server", type: "AI integration",
    summary: "Lets AI apps such as Claude read Om's profile and projects directly.",
    details: "A read-only Model Context Protocol server running as a Netlify Function with no dependencies. It is the server answering this request.",
    built_with: ["JavaScript", "Model Context Protocol", "Netlify Functions"], links: { endpoint: `${SITE}/mcp`, about: `${SITE}/projects#mcp` } },
];

export const SKILLS = {
  code: ["JavaScript", "HTML", "CSS", "Three.js", "WebGL", "SVG maps"],
  ai_and_servers: ["Google Gemini", "Netlify Functions", "Model Context Protocol"],
  people: ["Cooking", "Aged care"],
};

export const CONTACT = {
  email: "contact@ompoudel.name.np",
  contact_page: `${SITE}/contact`,
  linkedin: "https://www.linkedin.com/in/omprasadpoudel",
  github: "https://github.com/omp2026",
};

export const MCP_FACT = `Portfolio MCP server: people can connect AI apps such as Claude to ${SITE}/mcp and ask about Om's profile and projects there. It is read-only. Details are at /projects#mcp.`;
