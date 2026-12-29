import type { GitHubProject } from "../types/content"

export const CATEGORIES = [
  "AI & Agents",
  "Dev Tools",
  "Social Good",
  "Learning",
  "Data & Finance",
  "3D & Creative",
  "Video & Audio",
  "Automation",
] as const

export type Category = (typeof CATEGORIES)[number]

/** Repo name → topics. A repo that isn't listed is matched by KEYWORDS instead. */
const REPO_CATEGORIES: Record<string, Category[]> = {
  "AgentGuard": ["AI & Agents"],
  "BumpTrue": ["Social Good"],
  "Limbo": ["AI & Agents", "Dev Tools"],
  "Lipwise": ["Learning", "Video & Audio"],
  "Paypilot-AI": ["AI & Agents", "Data & Finance"],
  "PromptPrune": ["AI & Agents", "Dev Tools"],
  "ProveCode": ["Learning", "Dev Tools"],
  "QPulse": ["Dev Tools"],
  "Rangoli": ["3D & Creative", "Learning"],
  "Re-entry": ["Learning"],
  "RecallLedger": ["AI & Agents"],
  "RepoRadar": ["Dev Tools"],
  "SafeMap": ["Social Good"],
  "SlopDesk": ["AI & Agents", "Dev Tools"],
  "SoundBrush": ["Social Good", "Video & Audio"],
  "Trishul": ["AI & Agents", "Dev Tools"],
  "agent-canary": ["AI & Agents", "Dev Tools"],
  "air_pen": ["Video & Audio"],
  "arka": ["AI & Agents", "Automation"],
  "automations": ["Automation"],
  "battlebots-analytics": ["Data & Finance"],
  "beautiful_3d_space": ["3D & Creative", "Learning"],
  "blind-santa-gift-court": ["AI & Agents"],
  "browser_agent": ["AI & Agents", "Automation"],
  "calc-kit": ["Dev Tools"],
  "charts": ["Data & Finance"],
  "computer-history": ["Learning"],
  "css-samosa-kitchen": ["3D & Creative"],
  "ctg_escalate": ["Social Good"],
  "cutover": ["Dev Tools"],
  "date_seriously": ["Video & Audio"],
  "dub_movie": ["Video & Audio", "Automation"],
  "echopulse": ["Video & Audio", "Social Good", "Learning"],
  "first-witness": ["Social Good", "Learning"],
  "flashpay": ["Data & Finance"],
  "garam-godi": ["Social Good", "AI & Agents"],
  "gitube": ["Dev Tools", "Learning"],
  "gmail_notifier": ["Automation"],
  "hireability-platform": ["Data & Finance"],
  "hireability-prediction": ["Data & Finance"],
  "jadoo_studio": ["Video & Audio"],
  "kept": ["Dev Tools", "Automation"],
  "linkedin_connection_bot": ["Automation"],
  "memora": ["Learning"],
  "mirror-world-robots": ["3D & Creative"],
  "rubble-lab": ["3D & Creative", "Social Good"],
  "scrapwisest": ["Data & Finance"],
  "shadow-akhara": ["3D & Creative"],
  "sigmaAgent": ["AI & Agents"],
  "spotpulse": ["Data & Finance"],
  "stock_analyzer": ["Data & Finance"],
  "summarize_pdfs": ["AI & Agents", "Learning"],
  "tasty_noodles": ["3D & Creative"],
  "techfocus": ["Learning", "Video & Audio"],
  "threejs_demo": ["3D & Creative"],
  "vibebuddy": ["AI & Agents", "Video & Audio"],
  "youtube_bulk_downloader": ["Video & Audio", "Automation"],
}

const KEYWORDS: Record<Category, RegExp> = {
  "AI & Agents": /\b(ai|agents?|agentic|llms?|rag|mcp|chatbot)\b/,
  "Dev Tools": /\b(developers?|codebase|code review|cli|sdk|github|testing|debug\w*)\b/,
  "Social Good": /\b(health|medical|patients?|hospital|accessib\w*|a11y|blind|safety)\b/,
  "Learning": /\b(learn\w*|education\w*|study|students?|tutorials?|courses?|trainer)\b/,
  "Data & Finance": /\b(data|analytics|dashboard|charts?|stocks?|finance|payments?|prices?|forecast\w*)\b/,
  "3D & Creative": /\b(3d|three\.?js|unity|games?|webgl|simulation|physics)\b/,
  "Video & Audio": /\b(video|audio|music|voice|speech|camera|webcam|computer[- ]vision)\b/,
  "Automation": /\b(automat\w*|bots?|scraper|scheduled|notifier|workflow)\b/,
}

export function getCategories(project: GitHubProject): Category[] {
  const known = REPO_CATEGORIES[project.url.split("/").pop() ?? ""]
  if (known) return known
  const text = [project.title, ...project.description, ...project.tags].join(" ").toLowerCase()
  return CATEGORIES.filter((category) => KEYWORDS[category].test(text))
}
